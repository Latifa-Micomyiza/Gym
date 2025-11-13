'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaCalendar, FaClock, FaFire } from 'react-icons/fa'
import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'

interface BookedSession {
  id: string
  title: string
  date: string
  type: string
}

export default function SessionCountdown() {
  const { user } = useAuth()
  const [bookedSessions, setBookedSessions] = useState<BookedSession[]>([])
  const [timeRemaining, setTimeRemaining] = useState<{ [key: string]: { days: number; hours: number; minutes: number; seconds: number } }>({})

  useEffect(() => {
    if (user) {
      fetchBookedSessions()
    }
  }, [user])

  useEffect(() => {
    const interval = setInterval(() => {
      updateCountdowns()
    }, 1000)

    return () => clearInterval(interval)
  }, [bookedSessions])

  const fetchBookedSessions = async () => {
    try {
      const res = await fetch('/api/sessions')
      if (res.ok) {
        const data = await res.json()
        const sessions = data.sessions || []
        // Filter sessions where user has booked
        const booked = sessions.filter((session: any) => 
          session.bookings?.some((b: any) => b.userId === user?.id)
        )
        setBookedSessions(booked.map((s: any) => ({
          id: s.id,
          title: s.title,
          date: s.date,
          type: s.type
        })))
        updateCountdowns()
      }
    } catch (error) {
      console.error('Failed to fetch booked sessions:', error)
    }
  }

  const updateCountdowns = () => {
    const now = new Date().getTime()
    const newTimeRemaining: { [key: string]: { days: number; hours: number; minutes: number; seconds: number } } = {}

    bookedSessions.forEach(session => {
      const sessionTime = new Date(session.date).getTime()
      const difference = sessionTime - now

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)

        newTimeRemaining[session.id] = { days, hours, minutes, seconds }
      } else {
        // Session has passed, remove it
        setBookedSessions(prev => prev.filter(s => s.id !== session.id))
      }
    })

    setTimeRemaining(newTimeRemaining)
  }

  if (!user || bookedSessions.length === 0) return null

  return (
    <div className="mb-4">
      {bookedSessions.map((session) => {
        const time = timeRemaining[session.id]
        if (!time) return null

        return (
          <motion.div
            key={session.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg px-4 py-2.5 text-white shadow-md inline-flex items-center space-x-3"
          >
            <FaFire className="text-accent-300 text-sm flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{session.title}</p>
              <p className="text-[10px] text-white/80">
                {new Date(session.date).toLocaleDateString()} • {new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <div className="flex items-center space-x-1.5 text-xs font-semibold bg-white/20 px-2 py-1 rounded">
              {time.days > 0 && <span>{time.days}d</span>}
              <span>{String(time.hours).padStart(2, '0')}:{String(time.minutes).padStart(2, '0')}:{String(time.seconds).padStart(2, '0')}</span>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

