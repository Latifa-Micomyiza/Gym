'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaCalendar, FaClock, FaUsers, FaCheckCircle, FaTimes, FaSpa, FaLeaf } from 'react-icons/fa'
import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'
import Image from 'next/image'

interface GymSession {
  id: string
  title: string
  description: string
  type: string
  date: string
  duration: number
  maxParticipants: number
  trainerId?: string
  trainer?: {
    name: string
  }
  bookings?: Array<{ userId: string }>
}

export default function SessionsPage() {
  const { user } = useAuth()
  const [sessions, setSessions] = useState<GymSession[]>([])
  const [loading, setLoading] = useState(true)
  const [bookingLoading, setBookingLoading] = useState<string | null>(null)
  const [showSessions, setShowSessions] = useState(false)

  useEffect(() => {
    fetchSessions()
  }, [])

  const fetchSessions = async () => {
    try {
      const res = await fetch('/api/sessions')
      if (res.ok) {
        const data = await res.json()
        setSessions(data.sessions || [])
      }
    } catch (error) {
      console.error('Failed to fetch sessions:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBook = async (sessionId: string) => {
    if (!user) {
      alert('Please login to book a session')
      return
    }

    setBookingLoading(sessionId)
    try {
      const res = await fetch(`/api/sessions/${sessionId}/book`, {
        method: 'POST'
      })

      if (res.ok) {
        alert('Session booked successfully!')
        await fetchSessions()
      } else {
        const error = await res.json()
        alert(error.error || 'Failed to book session')
      }
    } catch (error) {
      console.error('Booking error:', error)
      alert('Failed to book session')
    } finally {
      setBookingLoading(null)
    }
  }

  const isBooked = (session: GymSession) => {
    if (!user || !session.bookings) return false
    return session.bookings.some(b => b.userId === user.id)
  }

  const isFull = (session: GymSession) => {
    const bookingsCount = session.bookings?.length || 0
    return bookingsCount >= session.maxParticipants
  }

  if (loading) {
    return (
      <div className="pt-20 pb-16 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading sessions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            Sessions & Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our group fitness sessions, book sauna sessions, or schedule a massage. Everything you need for your wellness journey!
          </p>
        </motion.div>

        {/* Special Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <Link href="/sauna">
              <div className="relative h-64">
                <Image
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200"
                  alt="Herb-Based Sauna"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-green-600/20"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 z-10">
                  <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                    <FaLeaf className="text-3xl text-white drop-shadow-lg" />
                  </div>
                  <h2 className="text-3xl font-bold mb-2 drop-shadow-lg">Herb-Based Sauna</h2>
                  <p className="text-center text-white/95 drop-shadow-md">Healing sauna experience for body and mind</p>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <Link href="/massage">
              <div className="relative h-64">
                <Image
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200"
                  alt="Massage Services"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-purple-600/20"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 z-10">
                  <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                    <FaSpa className="text-3xl text-white drop-shadow-lg" />
                  </div>
                  <h2 className="text-3xl font-bold mb-2 drop-shadow-lg">Massage Services</h2>
                  <p className="text-center text-white/95 drop-shadow-md">Professional massage therapy with home service option</p>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* View Sessions Button */}
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900">Gym Sessions</h2>
          <button
            onClick={() => setShowSessions(true)}
            className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium text-base transition-all transform hover:scale-105 shadow-lg inline-flex items-center space-x-2"
          >
            <FaCalendar />
            <span>View Sessions</span>
          </button>
        </div>

        {/* Sessions Grid */}
        {showSessions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            id="gym-sessions"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 scroll-mt-20"
          >
            {sessions.map((session, index) => {
            const booked = isBooked(session)
            const full = isFull(session)
            const bookingsCount = session.bookings?.length || 0

            return (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{session.title}</h3>
                      <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                        {session.type.replace('_', ' ')}
                      </span>
                    </div>
                    {booked && (
                      <div className="flex items-center text-green-600">
                        <FaCheckCircle className="text-xl" />
                      </div>
                    )}
                  </div>

                  <p className="text-gray-600 mb-6 line-clamp-3">{session.description}</p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-gray-700">
                      <FaCalendar className="mr-3 text-primary-600" />
                      <span>{new Date(session.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <FaClock className="mr-3 text-primary-600" />
                      <span>
                        {new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        {' '}({session.duration} min)
                      </span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <FaUsers className="mr-3 text-primary-600" />
                      <span>
                        {bookingsCount} / {session.maxParticipants} participants
                      </span>
                    </div>
                    {session.trainer && (
                      <div className="text-sm text-gray-600">
                        Trainer: <span className="font-semibold">{session.trainer.name}</span>
                      </div>
                    )}
                  </div>

                  {full && !booked && (
                    <div className="mb-4 px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-semibold text-center">
                      Session Full
                    </div>
                  )}

                  {booked ? (
                    <div className="px-6 py-3 bg-green-100 text-green-700 rounded-lg font-semibold text-center">
                      You're Booked!
                    </div>
                  ) : (
                    <button
                      onClick={() => handleBook(session.id)}
                      disabled={full || bookingLoading === session.id}
                      className={`w-full px-6 py-3 rounded-lg font-semibold transition-colors ${
                        full
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-primary-600 hover:bg-primary-700 text-white'
                      }`}
                    >
                      {bookingLoading === session.id ? (
                        <div className="flex items-center justify-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Booking...
                        </div>
                      ) : full ? (
                        'Full'
                      ) : (
                        'Book Session'
                      )}
                    </button>
                  )}
                </div>
              </motion.div>
            )
            })}
            
            {sessions.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl shadow-lg col-span-full">
                <p className="text-gray-600 text-base mb-2">No upcoming sessions available.</p>
                <p className="text-gray-500 text-sm">Check back later for new sessions!</p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}

