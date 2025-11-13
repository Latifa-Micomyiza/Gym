'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaPlus, FaCalendar, FaClock, FaUsers, FaTimes, FaEdit } from 'react-icons/fa'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'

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

const sessionTypes = [
  'AEROBICS',
  'YOGA',
  'PILATES',
  'SPINNING',
  'STRENGTH_TRAINING',
  'CARDIO',
  'OTHER'
]

export default function AdminPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [sessions, setSessions] = useState<GymSession[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingSession, setEditingSession] = useState<GymSession | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'AEROBICS',
    date: '',
    time: '',
    duration: 60,
    maxParticipants: 20,
    trainerId: ''
  })

  useEffect(() => {
    if (user && (user.role === 'ADMIN' || user.role === 'MANAGER')) {
      fetchSessions()
    } else if (user) {
      router.push('/')
    } else {
      router.push('/login')
    }
  }, [user, router])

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const sessionDateTime = new Date(`${formData.date}T${formData.time}`)
    
    try {
      const url = editingSession 
        ? `/api/sessions/${editingSession.id}`
        : '/api/sessions'
      
      const method = editingSession ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          type: formData.type,
          date: sessionDateTime.toISOString(),
          duration: formData.duration,
          maxParticipants: formData.maxParticipants,
          trainerId: formData.trainerId || null
        })
      })

      if (res.ok) {
        alert(editingSession ? 'Session updated successfully!' : 'Session created and announced!')
        setShowForm(false)
        setEditingSession(null)
        resetForm()
        await fetchSessions()
      } else {
        const error = await res.json()
        alert(error.error || 'Failed to save session')
      }
    } catch (error) {
      console.error('Save error:', error)
      alert('Failed to save session')
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: 'AEROBICS',
      date: '',
      time: '',
      duration: 60,
      maxParticipants: 20,
      trainerId: ''
    })
  }

  const handleEdit = (session: GymSession) => {
    const sessionDate = new Date(session.date)
    setFormData({
      title: session.title,
      description: session.description,
      type: session.type,
      date: sessionDate.toISOString().split('T')[0],
      time: sessionDate.toTimeString().slice(0, 5),
      duration: session.duration,
      maxParticipants: session.maxParticipants,
      trainerId: session.trainerId || ''
    })
    setEditingSession(session)
    setShowForm(true)
  }

  const handleDelete = async (sessionId: string) => {
    if (!confirm('Are you sure you want to delete this session?')) return

    try {
      const res = await fetch(`/api/sessions/${sessionId}`, {
        method: 'DELETE'
      })

      if (res.ok) {
        alert('Session deleted successfully!')
        await fetchSessions()
      } else {
        alert('Failed to delete session')
      }
    } catch (error) {
      console.error('Delete error:', error)
      alert('Failed to delete session')
    }
  }

  if (loading) {
    return (
      <div className="pt-20 pb-16 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900">
              Admin Dashboard
            </h1>
            <p className="text-xl text-gray-600">
              Manage gym sessions and announcements
            </p>
          </div>
          <button
            onClick={() => {
              resetForm()
              setEditingSession(null)
              setShowForm(true)
            }}
            className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold flex items-center space-x-2 shadow-lg"
          >
            <FaPlus />
            <span>Create Session</span>
          </button>
        </div>

        {/* Sessions List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((session, index) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{session.title}</h3>
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                    {session.type.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(session)}
                    className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(session.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">{session.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-700">
                  <FaCalendar className="mr-2" />
                  <span>{new Date(session.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FaClock className="mr-2" />
                  <span>{new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <span className="ml-2">({session.duration} min)</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FaUsers className="mr-2" />
                  <span>{(session.bookings?.length || 0)} / {session.maxParticipants} participants</span>
                </div>
                {session.trainer && (
                  <div className="text-sm text-gray-600">
                    Trainer: {session.trainer.name}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {sessions.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
            <p className="text-gray-600 text-lg">No sessions created yet.</p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold"
            >
              Create Your First Session
            </button>
          </div>
        )}

        {/* Create/Edit Form Modal */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => {
              setShowForm(false)
              setEditingSession(null)
              resetForm()
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-900">
                  {editingSession ? 'Edit Session' : 'Create New Session'}
                </h2>
                <button
                  onClick={() => {
                    setShowForm(false)
                    setEditingSession(null)
                    resetForm()
                  }}
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">
                      Type *
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    >
                      {sessionTypes.map((type) => (
                        <option key={type} value={type}>
                          {type.replace('_', ' ')}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">
                      Duration (minutes) *
                    </label>
                    <input
                      type="number"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                      min={15}
                      step={15}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">
                      Date *
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">
                      Time *
                    </label>
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    Max Participants *
                  </label>
                  <input
                    type="number"
                    value={formData.maxParticipants}
                    onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
                    min={1}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    Trainer ID (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.trainerId}
                    onChange={(e) => setFormData({ ...formData, trainerId: e.target.value })}
                    placeholder="Leave empty if no trainer assigned"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors"
                  >
                    {editingSession ? 'Update Session' : 'Create & Announce Session'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

