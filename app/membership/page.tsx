'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaCheck, FaCreditCard, FaCalendar, FaCrown } from 'react-icons/fa'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'

interface MembershipPlan {
  id: string
  name: string
  price: number
  duration: number // months
  features: string[]
  popular?: boolean
}

const plans: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 49.99,
    duration: 1,
    features: [
      'Full gym access',
      'All equipment included',
      'Locker room access',
      'Free Wi-Fi',
      'Basic fitness assessment'
    ]
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: 129.99,
    duration: 3,
    features: [
      'Everything in Monthly',
      '10% discount on all services',
      'Priority booking for classes',
      'Free sauna access (2x/week)',
      'Nutrition consultation (1x)'
    ],
    popular: true
  },
  {
    id: 'annual',
    name: 'Annual',
    price: 449.99,
    duration: 12,
    features: [
      'Everything in Quarterly',
      '20% discount on all services',
      'Unlimited sauna access',
      'Free personal training session (1x/month)',
      'Free massage session (1x/month)',
      'Exclusive member events'
    ]
  }
]

export default function MembershipPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [membership, setMembership] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null)

  useEffect(() => {
    if (user) {
      fetchMembership()
    } else {
      setLoading(false)
    }
  }, [user])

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

  const handlePurchase = async (plan: MembershipPlan) => {
    if (!user) {
      router.push('/login')
      return
    }

    setSelectedPlan(plan)
    setProcessing(true)

    try {
      const res = await fetch('/api/membership', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: plan.id,
          price: plan.price,
          duration: plan.duration
        })
      })

      if (res.ok) {
        const data = await res.json()
        alert('Membership purchased successfully!')
        await fetchMembership()
        setSelectedPlan(null)
      } else {
        const error = await res.json()
        alert(error.error || 'Failed to purchase membership')
      }
    } catch (error) {
      console.error('Purchase error:', error)
      alert('Failed to purchase membership')
    } finally {
      setProcessing(false)
    }
  }

  if (loading) {
    return (
      <div className="pt-20 pb-16 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading membership information...</p>
        </div>
      </div>
    )
  }

  const isActive = membership && new Date(membership.endDate) > new Date()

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
            Membership Plans
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan for your fitness journey
          </p>
        </motion.div>

        {/* Current Membership Status */}
        {membership && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className={`bg-gradient-to-br ${isActive ? 'from-green-500 to-green-700' : 'from-gray-500 to-gray-700'} rounded-2xl p-8 text-white shadow-2xl`}>
              <div className="flex items-center justify-between flex-wrap">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Current Membership</h2>
                  <p className="text-xl mb-4">
                    Status: <span className="font-semibold">{isActive ? 'Active' : 'Expired'}</span>
                  </p>
                  <div className="space-y-2">
                    <p className="flex items-center">
                      <FaCalendar className="mr-2" />
                      Start Date: {new Date(membership.startDate).toLocaleDateString()}
                    </p>
                    <p className="flex items-center">
                      <FaCalendar className="mr-2" />
                      End Date: {new Date(membership.endDate).toLocaleDateString()}
                    </p>
                    <p className="flex items-center">
                      <FaCreditCard className="mr-2" />
                      Price: ${membership.price.toFixed(2)}
                    </p>
                  </div>
                </div>
                {!isActive && (
                  <button
                    onClick={() => setSelectedPlan(plans[0])}
                    className="px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors mt-4"
                  >
                    Renew Membership
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden ${
                plan.popular ? 'border-4 border-primary-500' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary-500 text-white px-4 py-2 rounded-bl-lg font-semibold flex items-center">
                  <FaCrown className="mr-2" />
                  Most Popular
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2 text-gray-900">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-primary-600">${plan.price}</span>
                  <span className="text-gray-600">/{plan.duration === 1 ? 'month' : `${plan.duration} months`}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <FaCheck className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePurchase(plan)}
                  disabled={processing && selectedPlan?.id === plan.id}
                  className={`w-full px-6 py-3 rounded-lg font-semibold transition-all ${
                    plan.popular
                      ? 'bg-primary-600 hover:bg-primary-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {processing && selectedPlan?.id === plan.id ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Processing...
                    </div>
                  ) : (
                    'Purchase Now'
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Payment Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold mb-4 text-gray-900">Secure Payment</h3>
          <p className="text-gray-600 mb-4">
            All payments are processed securely. Your membership will be activated immediately upon purchase.
          </p>
          <div className="flex items-center justify-center space-x-4 text-gray-500">
            <FaCreditCard className="text-2xl" />
            <span>Secure Payment Gateway</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

