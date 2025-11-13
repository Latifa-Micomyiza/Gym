'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBell, FaCalendar, FaClock, FaCheckCircle, FaFire, FaStar, FaArrowRight } from 'react-icons/fa'
import { useNotifications } from '@/hooks/useNotifications'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Notification {
  id: string
  title: string
  message: string
  read: boolean
  createdAt: string
  sessionId?: string
  session?: {
    title: string
    date: string
  }
}

export default function NotificationsPage() {
  const { user } = useAuth()
  const { notifications, markAsRead, markAllAsRead } = useNotifications()
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/login')
    } else {
      setLoading(false)
    }
  }, [user, router])

  const handleMarkAsRead = async (notificationId: string) => {
    await markAsRead(notificationId)
  }

  const handleMarkAllAsRead = async () => {
    await markAllAsRead()
  }

  const unreadCount = notifications.filter(n => !n.read).length

  if (loading) {
    return (
      <div className="pt-20 pb-16 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading notifications...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-16 px-4 min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg">
                <FaBell className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Notifications
                </h1>
                {unreadCount > 0 && (
                  <p className="text-sm text-gray-600 mt-1">
                    {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                  </p>
                )}
              </div>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-xl font-medium text-sm transition-all shadow-md hover:shadow-lg transform hover:scale-105 flex items-center space-x-2"
              >
                <FaCheckCircle />
                <span>Mark All Read</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Notifications List */}
        <AnimatePresence>
          {notifications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl shadow-xl p-16 text-center border border-gray-100"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaBell className="text-5xl text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">All Caught Up!</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                You're all set! New gym session announcements and updates will appear here.
              </p>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {notifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  className={`relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${
                    !notification.read 
                      ? 'bg-gradient-to-br from-primary-50 via-white to-primary-50 border-2 border-primary-200' 
                      : 'bg-white border border-gray-100'
                  }`}
                >
                  {/* Decorative Elements */}
                  {!notification.read && (
                    <>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-200/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                      <div className="absolute top-4 right-4">
                        <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse"></div>
                      </div>
                    </>
                  )}

                  <div className="relative p-6">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                        !notification.read 
                          ? 'bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg' 
                          : 'bg-gray-100'
                      }`}>
                        {!notification.read ? (
                          <FaFire className="text-white text-lg" />
                        ) : (
                          <FaBell className="text-gray-400 text-lg" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className={`text-lg font-bold ${
                                !notification.read ? 'text-gray-900' : 'text-gray-600'
                              }`}>
                                {notification.title}
                              </h3>
                              {!notification.read && (
                                <span className="px-2.5 py-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full text-xs font-bold shadow-md flex items-center gap-1">
                                  <FaStar className="text-[10px]" />
                                  NEW
                                </span>
                              )}
                            </div>
                            <p className={`text-sm leading-relaxed mb-3 ${
                              !notification.read ? 'text-gray-700' : 'text-gray-500'
                            }`}>
                              {notification.message}
                            </p>
                          </div>
                          
                          {!notification.read && (
                            <button
                              onClick={() => handleMarkAsRead(notification.id)}
                              className="ml-3 p-2 hover:bg-primary-100 rounded-lg transition-colors flex-shrink-0"
                              title="Mark as read"
                            >
                              <FaCheckCircle className="text-primary-600 text-lg" />
                            </button>
                          )}
                        </div>

                        {/* Session Info */}
                        {notification.session && (
                          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mb-4 border border-gray-200">
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-2 text-gray-700">
                                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                                  <FaCalendar className="text-primary-600 text-xs" />
                                </div>
                                <span className="font-medium">
                                  {new Date(notification.session.date).toLocaleDateString('en-US', { 
                                    weekday: 'short', 
                                    month: 'short', 
                                    day: 'numeric' 
                                  })}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-700">
                                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                                  <FaClock className="text-primary-600 text-xs" />
                                </div>
                                <span className="font-medium">
                                  {new Date(notification.session.date).toLocaleTimeString([], { 
                                    hour: '2-digit', 
                                    minute: '2-digit' 
                                  })}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Action Button */}
                        {notification.session && (
                          <Link
                            href="/sessions"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-xl font-semibold text-sm transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                          >
                            <span>View Sessions</span>
                            <FaArrowRight className="text-xs" />
                          </Link>
                        )}

                        {/* Timestamp */}
                        <p className="text-xs text-gray-400 mt-4">
                          {new Date(notification.createdAt).toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

