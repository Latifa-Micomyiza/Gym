'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaStar, FaPhone, FaEnvelope, FaHome, FaMapMarkerAlt, FaClock, FaCalendar } from 'react-icons/fa'
import { useAuth } from '@/hooks/useAuth'

interface Massageur {
  id: string
  name: string
  email: string
  phone: string
  photo: string
  description: string
  specialization: string[]
  homeService: boolean
  rating: number
  pricePerHour: number
}

interface BookingForm {
  date: string
  time: string
  duration: number
  homeService: boolean
  address?: string
}

export default function MassagePage() {
  const { user } = useAuth()
  const [massageurs, setMassageurs] = useState<Massageur[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMassageur, setSelectedMassageur] = useState<Massageur | null>(null)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    date: '',
    time: '',
    duration: 1,
    homeService: false,
    address: ''
  })

  useEffect(() => {
    fetchMassageurs()
  }, [])

  const fetchMassageurs = async () => {
    try {
      const res = await fetch('/api/massageurs')
      if (res.ok) {
        const data = await res.json()
        setMassageurs(data.massageurs || [])
      }
    } catch (error) {
      console.error('Failed to fetch massageurs:', error)
    } finally {
      setLoading(false)
    }
  }

  const parseSpecialization = (spec: string | string[]): string[] => {
    if (Array.isArray(spec)) return spec
    try {
      return JSON.parse(spec)
    } catch {
      return spec.split(',').map(s => s.trim())
    }
  }

  const handleBook = async () => {
    if (!user) {
      alert('Please login to book a massage')
      return
    }

    if (!selectedMassageur) return

    if (bookingForm.homeService && !bookingForm.address) {
      alert('Please provide your address for home service')
      return
    }

    try {
      const res = await fetch(`/api/massageurs/${selectedMassageur.id}/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: bookingForm.date,
          time: bookingForm.time,
          duration: bookingForm.duration,
          homeService: bookingForm.homeService,
          address: bookingForm.address || null
        })
      })

      if (res.ok) {
        alert('Massage booked successfully!')
        setShowBookingForm(false)
        setSelectedMassageur(null)
        setBookingForm({
          date: '',
          time: '',
          duration: 1,
          homeService: false,
          address: ''
        })
      } else {
        const error = await res.json()
        alert(error.error || 'Failed to book massage')
      }
    } catch (error) {
      console.error('Booking error:', error)
      alert('Failed to book massage')
    }
  }

  const totalPrice = selectedMassageur 
    ? selectedMassageur.pricePerHour * bookingForm.duration 
    : 0

  if (loading) {
    return (
      <div className="pt-20 pb-16 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading massage therapists...</p>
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
            Professional Massage Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience relaxation and healing with our expert massage therapists. Home service available!
          </p>
        </motion.div>

        {/* Massageurs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {massageurs.map((massageur, index) => {
            const specializations = parseSpecialization(massageur.specialization)
            return (
              <motion.div
                key={massageur.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative h-64">
                  <Image
                    src={massageur.photo || 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600'}
                    alt={massageur.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-bold mb-1">{massageur.name}</h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`text-sm ${
                              i < Math.round(massageur.rating)
                                ? 'text-yellow-400'
                                : 'text-gray-400'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm">({massageur.rating.toFixed(1)})</span>
                    </div>
                    <div className="text-lg font-semibold">${massageur.pricePerHour}/hour</div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {specializations.map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">{massageur.description}</p>
                  
                  {massageur.homeService && (
                    <div className="flex items-center text-sm text-primary-600 mb-4">
                      <FaHome className="mr-2" />
                      <span>Home service available</span>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      setSelectedMassageur(massageur)
                      setShowBookingForm(true)
                    }}
                    className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors"
                  >
                    Book Session
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {massageurs.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No massage therapists available at the moment.</p>
          </div>
        )}

        {/* Booking Modal */}
        {selectedMassageur && showBookingForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => {
              setShowBookingForm(false)
              setSelectedMassageur(null)
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="relative h-48">
                <Image
                  src={selectedMassageur.photo || 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600'}
                  alt={selectedMassageur.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <h2 className="text-3xl font-bold mb-2">{selectedMassageur.name}</h2>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`${
                            i < Math.round(selectedMassageur.rating)
                              ? 'text-yellow-400'
                              : 'text-gray-400'
                          }`}
                        />
                      ))}
                    </div>
                    <span>({selectedMassageur.rating.toFixed(1)})</span>
                  </div>
                  <div className="text-xl font-semibold">${selectedMassageur.pricePerHour}/hour</div>
                </div>
                <button
                  onClick={() => {
                    setShowBookingForm(false)
                    setSelectedMassageur(null)
                  }}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors z-20"
                >
                  ×
                </button>
              </div>

              <div className="p-8">
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">About</h3>
                  <p className="text-gray-600 leading-relaxed">{selectedMassageur.description}</p>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">Specializations</h3>
                  <div className="flex flex-wrap gap-2">
                    {parseSpecialization(selectedMassageur.specialization).map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">Contact</h3>
                  <div className="space-y-2">
                    <a
                      href={`mailto:${selectedMassageur.email}`}
                      className="flex items-center text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      <FaEnvelope className="mr-3" />
                      {selectedMassageur.email}
                    </a>
                    <a
                      href={`tel:${selectedMassageur.phone}`}
                      className="flex items-center text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      <FaPhone className="mr-3" />
                      {selectedMassageur.phone}
                    </a>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">Book Your Session</h3>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-700">
                          <FaCalendar className="inline mr-2" />
                          Date
                        </label>
                        <input
                          type="date"
                          value={bookingForm.date}
                          onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-gray-700">
                          <FaClock className="inline mr-2" />
                          Time
                        </label>
                        <input
                          type="time"
                          value={bookingForm.time}
                          onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2 text-gray-700">
                        Duration (hours)
                      </label>
                      <select
                        value={bookingForm.duration}
                        onChange={(e) => setBookingForm({ ...bookingForm, duration: parseInt(e.target.value) })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value={1}>1 hour</option>
                        <option value={1.5}>1.5 hours</option>
                        <option value={2}>2 hours</option>
                        <option value={2.5}>2.5 hours</option>
                        <option value={3}>3 hours</option>
                      </select>
                    </div>

                    {selectedMassageur.homeService && (
                      <>
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            id="homeService"
                            checked={bookingForm.homeService}
                            onChange={(e) => setBookingForm({ ...bookingForm, homeService: e.target.checked })}
                            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                          />
                          <label htmlFor="homeService" className="ml-2 text-gray-700 flex items-center">
                            <FaHome className="mr-2" />
                            Home service (therapist will come to you)
                          </label>
                        </div>

                        {bookingForm.homeService && (
                          <div>
                            <label className="block text-sm font-semibold mb-2 text-gray-700">
                              <FaMapMarkerAlt className="inline mr-2" />
                              Address
                            </label>
                            <textarea
                              value={bookingForm.address}
                              onChange={(e) => setBookingForm({ ...bookingForm, address: e.target.value })}
                              placeholder="Enter your full address"
                              rows={3}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                              required={bookingForm.homeService}
                            />
                          </div>
                        )}
                      </>
                    )}

                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold text-gray-700">Total Price:</span>
                        <span className="text-2xl font-bold text-primary-600">${totalPrice.toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      onClick={handleBook}
                      className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors"
                    >
                      Confirm Booking
                    </button>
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

