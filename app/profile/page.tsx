'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCrown, FaCalendar } from 'react-icons/fa'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'

export default function ProfilePage() {
  const { user, refreshUser } = useAuth()
  const router = useRouter()
  const [membership, setMembership] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }
    fetchMembership()
  }, [user, router])

  const fetchMembership = async () => {
    try {
      const res = await fetch('/api/membership')
      if (res.ok) {
        const data = await res.json()
        setMembership(data.membership)
      }
    } catch (error) {
      console.error('Failed to fetch membership:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !user) {
    return (
      <div className="pt-20 pb-16 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    )
  }

  const isMembershipActive = membership && new Date(membership.endDate) > new Date()

  return (
    <div className="pt-20 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            My Profile
          </h1>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-4xl font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h2>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  user.role === 'ADMIN' 
                    ? 'bg-red-100 text-red-700'
                    : user.role === 'MANAGER'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {user.role}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <FaEnvelope className="text-primary-600 text-xl mt-1" />
              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <p className="text-gray-900 font-semibold">{user.email}</p>
              </div>
            </div>

            {user.phone && (
              <div className="flex items-start space-x-4">
                <FaPhone className="text-primary-600 text-xl mt-1" />
                <div>
                  <p className="text-sm text-gray-500 mb-1">Phone</p>
                  <p className="text-gray-900 font-semibold">{user.phone}</p>
                </div>
              </div>
            )}

            {user.address && (
              <div className="flex items-start space-x-4 md:col-span-2">
                <FaMapMarkerAlt className="text-primary-600 text-xl mt-1" />
                <div>
                  <p className="text-sm text-gray-500 mb-1">Address</p>
                  <p className="text-gray-900 font-semibold">{user.address}</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Membership Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`bg-gradient-to-br rounded-2xl shadow-lg p-8 text-white ${
            isMembershipActive
              ? 'from-green-500 to-green-700'
              : 'from-gray-500 to-gray-700'
          }`}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <FaCrown className="text-3xl" />
              <h3 className="text-2xl font-bold">Membership</h3>
            </div>
            <span className={`px-4 py-2 rounded-full font-semibold ${
              isMembershipActive
                ? 'bg-white/20 backdrop-blur-sm'
                : 'bg-white/10 backdrop-blur-sm'
            }`}>
              {isMembershipActive ? 'Active' : 'Expired'}
            </span>
          </div>

          {membership ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FaCalendar />
                  <span>Start Date</span>
                </div>
                <span className="font-semibold">
                  {new Date(membership.startDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FaCalendar />
                  <span>End Date</span>
                </div>
                <span className="font-semibold">
                  {new Date(membership.endDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Price Paid</span>
                <span className="font-semibold">${membership.price.toFixed(2)}</span>
              </div>
              {!isMembershipActive && (
                <a
                  href="/membership"
                  className="block mt-6 px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold text-center hover:bg-gray-100 transition-colors"
                >
                  Renew Membership
                </a>
              )}
            </div>
          ) : (
            <div>
              <p className="mb-6">You don't have an active membership yet.</p>
              <a
                href="/membership"
                className="block px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold text-center hover:bg-gray-100 transition-colors"
              >
                Get Membership
              </a>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

