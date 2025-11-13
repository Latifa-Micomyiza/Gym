'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBell, FaTimes, FaCalendar, FaClock, FaArrowRight } from 'react-icons/fa'
import { useNotifications } from '@/hooks/useNotifications'
import Link from 'next/link'

export default function NotificationPopup() {
  const { notifications, fetchNotifications } = useNotifications()
  const [showPopup, setShowPopup] = useState(false)
  const [currentNotification, setCurrentNotification] = useState<any>(null)
  const [lastNotificationId, setLastNotificationId] = useState<string | null>(null)

  useEffect(() => {
    // Check for new unread notifications with session
    const unreadSessionNotifications = notifications.filter(n => !n.read && n.session)
    if (unreadSessionNotifications.length > 0) {
      // Sort by creation date, newest first
      const sorted = unreadSessionNotifications.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      const latest = sorted[0]
      
      // Only show popup if it's a new notification (different from last shown)
      if (latest.id !== lastNotificationId) {
        setCurrentNotification(latest)
        setShowPopup(true)
        setLastNotificationId(latest.id)
        // Auto-hide after 8 seconds
        const timer = setTimeout(() => {
          setShowPopup(false)
        }, 8000)
        return () => clearTimeout(timer)
      }
    }
  }, [notifications, lastNotificationId])

  const handleClose = () => {
    setShowPopup(false)
  }

  const handleViewSession = () => {
    setShowPopup(false)
  }

  if (!currentNotification || !showPopup) return null

  return (
    <AnimatePresence>
      {showPopup && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.9 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed top-24 right-4 z-[100] max-w-md w-full"
        >
          <div className="bg-white rounded-2xl shadow-2xl border-2 border-primary-200 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <FaBell className="text-white text-lg" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">New Session Available!</h3>
                  <p className="text-white/90 text-sm">Just announced</p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <FaTimes className="text-white text-sm" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                {currentNotification.title}
              </h4>
              <p className="text-gray-600 mb-4">
                {currentNotification.message}
              </p>

              {currentNotification.session && (
                <div className="bg-gray-50 rounded-lg p-4 mb-4 space-y-2">
                  <div className="flex items-center text-gray-700">
                    <FaCalendar className="mr-2 text-primary-600" />
                    <span className="text-sm">
                      {new Date(currentNotification.session.date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <FaClock className="mr-2 text-primary-600" />
                    <span className="text-sm">
                      {new Date(currentNotification.session.date).toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                </div>
              )}

              <Link
                href="/sessions"
                onClick={handleViewSession}
                className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors"
              >
                <span>View Sessions</span>
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

