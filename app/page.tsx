'use client'

import Link from 'next/link'
import { FaDumbbell, FaUsers, FaFire, FaHeartbeat, FaSpa, FaShoppingBag, FaCalendar } from 'react-icons/fa'
import { motion } from 'framer-motion'
import SessionCountdown from '@/components/SessionCountdown'

export default function Home() {
  const features = [
    {
      icon: FaDumbbell,
      title: 'State-of-the-Art Equipment',
      description: 'Premium gym equipment for all your fitness needs',
      link: '/gym-sections',
      color: 'from-primary-500 to-primary-700'
    },
    {
      icon: FaUsers,
      title: 'Expert Trainers',
      description: 'Professional trainers to guide your fitness journey',
      link: '/trainers',
      color: 'from-secondary-500 to-secondary-700'
    },
    {
      icon: FaCalendar,
      title: 'Sessions & Services',
      description: 'Gym sessions, sauna, and massage services',
      link: '/sessions',
      color: 'from-indigo-500 to-indigo-700'
    },
    {
      icon: FaShoppingBag,
      title: 'Drinks Shop',
      description: 'Refreshing drinks and supplements',
      link: '/shop',
      color: 'from-green-500 to-green-700'
    },
    {
      icon: FaHeartbeat,
      title: 'Membership Plans',
      description: 'Flexible monthly membership options',
      link: '/membership',
      color: 'from-red-500 to-red-700'
    }
  ]

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-primary-500/20 via-primary-400/15 to-primary-600/20 text-white">
        <div className="absolute inset-0 bg-black/5"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920')] bg-cover bg-center opacity-90"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-balance drop-shadow-2xl">
            Transform Your Body,
            <span className="block text-white">Transform Your Life</span>
          </h1>
          <p className="text-base md:text-lg mb-5 text-white drop-shadow-lg">
            Join The Great Warriors Gym - Where strength meets wellness
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              href="/membership"
              className="px-6 py-3 bg-accent-500 hover:bg-accent-600 rounded-lg font-medium text-base transition-all transform hover:scale-105 shadow-xl"
            >
              Get Started
            </Link>
            <Link 
              href="/gym-sections"
              className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg font-medium text-base transition-all border-2 border-white/30"
            >
              Explore Gym
            </Link>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, repeat: Infinity, repeatType: "reverse", duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Session Countdown */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SessionCountdown />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-semibold mb-3 text-gray-900">
              Everything You Need
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Discover our comprehensive fitness and wellness facilities
            </p>
          </motion.div>

          {/* Pyramid Layout for 5 cards with cute animations */}
          <div className="flex flex-col items-center gap-4">
            {/* Top row - 1 card */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
              className="w-full md:max-w-md lg:max-w-md"
            >
              <Link href={features[0].link}>
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${features[0].color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}></div>
                  <div className={`relative w-14 h-14 bg-gradient-to-br ${features[0].color} rounded-xl flex items-center justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                    {(() => {
                      const Icon = features[0].icon
                      return <Icon className="text-white text-xl" />
                    })()}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 group-hover:text-primary-600 transition-colors">
                    {features[0].title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {features[0].description}
                  </p>
                </motion.div>
              </Link>
            </motion.div>

            {/* Middle row - 2 cards */}
            <div className="flex flex-col md:flex-row gap-4 w-full md:max-w-[60rem] lg:max-w-2xl md:justify-center">
              {[1, 2].map((idx) => (
                <motion.div
                  key={features[idx].title}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1, type: "spring", bounce: 0.4 }}
                  className="w-full md:w-[28rem] md:max-w-md"
                >
                  <Link href={features[idx].link}>
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${features[idx].color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}></div>
                      <div className={`relative w-12 h-12 bg-gradient-to-br ${features[idx].color} rounded-xl flex items-center justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                        {(() => {
                          const Icon = features[idx].icon
                          return <Icon className="text-white text-lg" />
                        })()}
                      </div>
                      <h3 className="text-base font-semibold mb-2 text-gray-900 group-hover:text-primary-600 transition-colors">
                        {features[idx].title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {features[idx].description}
                      </p>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom row - 2 cards */}
            <div className="flex flex-col md:flex-row gap-4 w-full md:max-w-[60rem] lg:max-w-2xl md:justify-center">
              {[3, 4].map((idx) => (
                <motion.div
                  key={features[idx].title}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (idx - 2) * 0.1, type: "spring", bounce: 0.4 }}
                  className="w-full md:w-[28rem] md:max-w-md"
                >
                  <Link href={features[idx].link}>
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 1 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${features[idx].color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}></div>
                      <div className={`relative w-12 h-12 bg-gradient-to-br ${features[idx].color} rounded-xl flex items-center justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                        {(() => {
                          const Icon = features[idx].icon
                          return <Icon className="text-white text-lg" />
                        })()}
                      </div>
                      <h3 className="text-base font-semibold mb-2 text-gray-900 group-hover:text-primary-600 transition-colors">
                        {features[idx].title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {features[idx].description}
                      </p>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { number: '500+', label: 'Active Members', icon: '👥' },
              { number: '20+', label: 'Expert Trainers', icon: '💪' },
              { number: '50+', label: 'Equipment Types', icon: '🏋️' },
              { number: '24/7', label: 'Access Available', icon: '⏰' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-200"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold mb-2 text-primary-600">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

