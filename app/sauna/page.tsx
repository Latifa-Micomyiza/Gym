'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaLeaf, FaHeartbeat, FaSnowflake, FaShower, FaSpa, FaCheckCircle } from 'react-icons/fa'

const benefits = [
  {
    icon: FaHeartbeat,
    title: 'Boosts Immune System',
    description: 'Regular sauna sessions stimulate the production of white blood cells, strengthening your body\'s natural defense mechanisms against illnesses and infections.',
    color: 'from-red-500 to-red-700'
  },
  {
    icon: FaLeaf,
    title: 'Natural Detoxification',
    description: 'The heat promotes deep sweating, helping your body eliminate toxins, heavy metals, and impurities through the skin, leaving you feeling refreshed and cleansed.',
    color: 'from-green-500 to-green-700'
  },
  {
    icon: FaHeartbeat,
    title: 'Improved Cardiovascular Health',
    description: 'Sauna heat increases heart rate and improves circulation, similar to moderate exercise, which can help lower blood pressure and improve heart health over time.',
    color: 'from-blue-500 to-blue-700'
  },
  {
    icon: FaSpa,
    title: 'Stress Relief & Relaxation',
    description: 'The warm, herb-infused environment calms the nervous system, reduces cortisol levels, and promotes deep relaxation, helping you unwind from daily stress.',
    color: 'from-purple-500 to-purple-700'
  },
  {
    icon: FaSnowflake,
    title: 'Pain Relief',
    description: 'Heat therapy helps alleviate muscle soreness, joint pain, and chronic conditions like arthritis by increasing blood flow and reducing inflammation.',
    color: 'from-cyan-500 to-cyan-700'
  },
  {
    icon: FaHeartbeat,
    title: 'Better Sleep Quality',
    description: 'Regular sauna use can help regulate your sleep cycle, leading to deeper, more restorative sleep and improved overall well-being.',
    color: 'from-indigo-500 to-indigo-700'
  },
  {
    icon: FaLeaf,
    title: 'Skin Health',
    description: 'The combination of heat and herbs opens pores, removes dead skin cells, and improves skin elasticity, giving you a natural, healthy glow.',
    color: 'from-pink-500 to-pink-700'
  },
  {
    icon: FaHeartbeat,
    title: 'Enhanced Recovery',
    description: 'Post-workout sauna sessions accelerate muscle recovery by increasing blood flow, reducing lactic acid buildup, and promoting faster healing.',
    color: 'from-orange-500 to-orange-700'
  }
]

const herbs = [
  {
    name: 'Eucalyptus',
    benefit: 'Respiratory health and mental clarity',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400'
  },
  {
    name: 'Lavender',
    benefit: 'Stress relief and relaxation',
    image: 'https://images.unsplash.com/photo-1618394887920-0c0b3b3b3b3b?w=400'
  },
  {
    name: 'Rosemary',
    benefit: 'Mental focus and circulation',
    image: 'https://images.unsplash.com/photo-1618394887920-0c0b3b3b3b3b?w=400'
  },
  {
    name: 'Peppermint',
    benefit: 'Energizing and invigorating',
    image: 'https://images.unsplash.com/photo-1618394887920-0c0b3b3b3b3b?w=400'
  }
]

const afterCareServices = [
  {
    name: 'Shower Facilities',
    description: 'Clean, spacious shower rooms with premium amenities. Hot and cold water options, complimentary towels, and body wash provided.',
    icon: FaShower,
    included: true
  },
  {
    name: 'Dressing Rooms',
    description: 'Private, well-equipped dressing rooms with lockers, mirrors, and comfortable seating. Secure storage for your belongings.',
    icon: FaSpa,
    included: true
  },
  {
    name: 'Scrub Massage',
    description: 'Exfoliating full-body scrub massage to remove dead skin cells and enhance the sauna benefits. Deep cleansing and rejuvenation treatment.',
    icon: FaSpa,
    included: false,
    price: 50
  }
]

export default function SaunaPage() {
  return (
    <div className="pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative h-[60vh] min-h-[500px] rounded-3xl overflow-hidden mb-16 shadow-2xl"
        >
          <Image
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920"
            alt="Herb-based sauna"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/40 via-primary-800/30 to-primary-900/40"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 z-10 text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <FaLeaf className="text-6xl mb-6 mx-auto" />
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Herb-Based Sauna
              </h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
                Experience the healing power of nature with our therapeutic herb-infused sauna
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Introduction */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">What is Herb-Based Sauna?</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Our herb-based sauna combines traditional Finnish sauna practices with the therapeutic benefits of natural herbs. 
              The carefully selected blend of medicinal herbs creates a healing atmosphere that goes beyond simple relaxation.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              The heat activates the essential oils and compounds in the herbs, releasing them into the air where they can be 
              absorbed through your skin and respiratory system, providing a holistic wellness experience that nurtures both body and mind.
            </p>
          </div>
        </motion.section>

        {/* Benefits Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Health Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how our herb-based sauna can transform your health and well-being
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="text-white text-2xl" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* Herbs Used */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Healing Herbs We Use
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Carefully selected natural herbs for maximum therapeutic benefits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {herbs.map((herb, index) => (
              <motion.div
                key={herb.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-48">
                  <Image
                    src={herb.image}
                    alt={herb.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">{herb.name}</h3>
                  <p className="text-gray-600">{herb.benefit}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* After-Care Services */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              After Sauna Care
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete your wellness experience with our premium after-care facilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {afterCareServices.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="text-white text-2xl" />
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{service.name}</h3>
                    {service.included ? (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold flex items-center">
                        <FaCheckCircle className="mr-1" />
                        Included
                      </span>
                    ) : (
                      <span className="text-2xl font-bold text-primary-600">${service.price}</span>
                    )}
                  </div>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  {!service.included && (
                    <button className="mt-6 w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors">
                      Book Now
                    </button>
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary-500/90 to-primary-700/90 rounded-3xl p-12 text-center text-white shadow-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience Healing?
          </h2>
          <p className="text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Book your sauna session today and start your journey to better health and wellness
          </p>
          <button className="px-8 py-4 bg-accent-500 hover:bg-accent-600 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-xl">
            Book Sauna Session
          </button>
        </motion.section>
      </div>
    </div>
  )
}

