'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaClock, FaStar, FaCalendar, FaDollarSign } from 'react-icons/fa'
import { useAuth } from '@/hooks/useAuth'

interface Trainer {
  id: string
  name: string
  email: string
  phone: string
  photo: string
  description: string
  specialization: string
  workingDays: string[]
  workingHours: string
  experience: number
  rating: number
  pricePerHour?: number
}

export default function TrainersPage() {
  const { user } = useAuth()
  const [trainers, setTrainers] = useState<Trainer[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    duration: 1,
  })
  const [bookingLoading, setBookingLoading] = useState(false)

  useEffect(() => {
    fetchTrainers()
  }, [])

  const fetchTrainers = async () => {
    try {
      const res = await fetch('/api/trainers')
      if (res.ok) {
        const data = await res.json()
        setTrainers(data.trainers || [])
      }
    } catch (error) {
      console.error('Failed to fetch trainers:', error)
    } finally {
      setLoading(false)
    }
  }

  const parseWorkingDays = (days: string | string[]): string[] => {
    if (Array.isArray(days)) return days
    try {
      return JSON.parse(days)
    } catch {
      return days.split(',').map(d => d.trim())
    }
  }

  if (loading) {
    return (
      <div className="pt-20 pb-16 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading trainers...</p>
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
            Meet Our Expert Trainers
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our certified trainers are here to guide you on your fitness journey with personalized attention and expertise
          </p>
        </motion.div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => {
            const workingDays = parseWorkingDays(trainer.workingDays)
            return (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setSelectedTrainer(trainer)}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer overflow-hidden"
              >
                <div className="relative h-64">
                  <Image
                    src={trainer.photo || 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600'}
                    alt={trainer.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-bold mb-1">{trainer.name}</h3>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`text-sm ${
                              i < Math.round(trainer.rating)
                                ? 'text-yellow-400'
                                : 'text-gray-400'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm">({trainer.rating.toFixed(1)})</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                      {trainer.specialization}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">{trainer.description}</p>
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <FaClock className="mr-2" />
                    <span>{trainer.workingHours}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <FaCalendar className="mr-2" />
                    <span>{workingDays.join(', ')}</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500">
                      {trainer.experience} years of experience
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {trainers.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No trainers available at the moment.</p>
          </div>
        )}

        {/* Trainer Detail Modal */}
        {selectedTrainer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedTrainer(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="relative h-64">
                <Image
                  src={selectedTrainer.photo || 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600'}
                  alt={selectedTrainer.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <h2 className="text-3xl font-bold mb-2">{selectedTrainer.name}</h2>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`${
                            i < Math.round(selectedTrainer.rating)
                              ? 'text-yellow-400'
                              : 'text-gray-400'
                          }`}
                        />
                      ))}
                    </div>
                    <span>({selectedTrainer.rating.toFixed(1)})</span>
                  </div>
                  <span className="inline-block px-3 py-1 bg-primary-500 text-white rounded-full text-sm font-semibold">
                    {selectedTrainer.specialization}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedTrainer(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors z-20"
                >
                  ×
                </button>
              </div>

              <div className="p-8">
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">About</h3>
                  <p className="text-gray-600 leading-relaxed">{selectedTrainer.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold mb-2 text-gray-900">Experience</h4>
                    <p className="text-gray-600">{selectedTrainer.experience} years</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-gray-900">Specialization</h4>
                    <p className="text-gray-600">{selectedTrainer.specialization}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-gray-900">Working Hours</h4>
                    <p className="text-gray-600 flex items-center">
                      <FaClock className="mr-2" />
                      {selectedTrainer.workingHours}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-gray-900">Working Days</h4>
                    <p className="text-gray-600 flex items-center">
                      <FaCalendar className="mr-2" />
                      {parseWorkingDays(selectedTrainer.workingDays).join(', ')}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <h4 className="font-semibold mb-4 text-gray-900">Contact Information</h4>
                  <div className="space-y-3">
                    <a
                      href={`mailto:${selectedTrainer.email}`}
                      className="flex items-center text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      <FaEnvelope className="mr-3" />
                      {selectedTrainer.email}
                    </a>
                    <a
                      href={`tel:${selectedTrainer.phone}`}
                      className="flex items-center text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      <FaPhone className="mr-3" />
                      {selectedTrainer.phone}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

