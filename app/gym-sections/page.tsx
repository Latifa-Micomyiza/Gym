'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaDumbbell, FaFire, FaHeartbeat, FaRunning, FaWeight, FaSwimmingPool, FaBolt, FaSpa } from 'react-icons/fa'

interface GymSection {
  id: string
  name: string
  description: string
  image: string
  equipment: Array<{
    name: string
    description: string
    image: string
  }>
  icon: any
  color: string
}

const sections: GymSection[] = [
  {
    id: 'cardio',
    name: 'Cardio Zone',
    description: 'High-energy cardio equipment to boost your heart rate and burn calories',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200',
    icon: FaRunning,
    color: 'from-red-400/30 to-red-600/30',
    equipment: [
      {
        name: 'Treadmills',
        description: 'State-of-the-art treadmills with incline options up to 15%, heart rate monitoring, interactive touchscreen displays, and built-in workout programs. Perfect for running, jogging, or walking at your own pace.',
        image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800'
      },
      {
        name: 'Elliptical Trainers',
        description: 'Low-impact elliptical machines that provide a full-body workout. Ideal for those with joint concerns, offering smooth motion, adjustable resistance levels, and built-in heart rate sensors.',
        image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800'
      },
      {
        name: 'Stationary Bikes',
        description: 'Premium upright and recumbent stationary bikes with various programs, resistance levels, and digital displays. Great for building leg strength and cardiovascular endurance.',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800'
      },
      {
        name: 'Rowing Machines',
        description: 'Full-body rowing machines that engage your legs, core, and arms. Excellent for building strength and improving cardiovascular fitness. Features adjustable resistance and performance tracking.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
      },
      {
        name: 'Stair Climbers',
        description: 'Vertical climbing machines that simulate stair climbing. Provides intense lower body workout and excellent calorie burn. Features adjustable speed and resistance.',
        image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800'
      },
      {
        name: 'Arc Trainers',
        description: 'Hybrid cardio machines combining elliptical and stair climber movements. Low-impact yet high-intensity workout targeting multiple muscle groups simultaneously.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
      }
    ]
  },
  {
    id: 'strength',
    name: 'Strength Training',
    description: 'Comprehensive weight training area with free weights and machines',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200',
    icon: FaDumbbell,
    color: 'from-blue-400/30 to-blue-600/30',
    equipment: [
      {
        name: 'Free Weights',
        description: 'Complete range of dumbbells (5-150 lbs), barbells, Olympic bars, weight plates, and bumper plates. Perfect for building muscle mass, strength, and improving functional movement patterns.',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800'
      },
      {
        name: 'Smith Machine',
        description: 'Guided barbell system for safe solo training. Ideal for squats, bench presses, and other compound movements with built-in safety catches and adjustable hooks.',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800'
      },
      {
        name: 'Cable Machines',
        description: 'Multi-functional cable stations with adjustable pulleys for versatile resistance training. Allows for various angles and movements targeting different muscle groups with smooth cable resistance.',
        image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800'
      },
      {
        name: 'Weight Machines',
        description: 'Isolated movement machines for targeted muscle development. Includes leg press, chest press, lat pulldown, leg extension, leg curl, shoulder press, and more specialized equipment.',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800'
      },
      {
        name: 'Power Racks',
        description: 'Heavy-duty power racks with safety bars for squats, bench presses, and overhead presses. Includes pull-up bars and dip stations for complete upper body training.',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800'
      },
      {
        name: 'Plate-Loaded Machines',
        description: 'Plate-loaded equipment for natural strength curve training. Includes leg press, hack squat, chest press, and rowing machines with Olympic plate compatibility.',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800'
      }
    ]
  },
  {
    id: 'functional',
    name: 'Functional Training',
    description: 'Dynamic training area for functional movements and HIIT workouts',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200',
    icon: FaFire,
    color: 'from-orange-400/30 to-orange-600/30',
    equipment: [
      {
        name: 'Battle Ropes',
        description: 'Heavy ropes (1.5" and 2" diameter) for high-intensity interval training. Builds upper body strength, core stability, and cardiovascular endurance. Perfect for explosive power training.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
      },
      {
        name: 'Kettlebells',
        description: 'Complete set of kettlebells (8-100 lbs) for dynamic movements. Perfect for swings, snatches, Turkish get-ups, and goblet squats that improve power, coordination, and functional strength.',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800'
      },
      {
        name: 'TRX Suspension Trainers',
        description: 'Bodyweight suspension training system. Uses your body weight and gravity to build strength, balance, and flexibility. Adjustable straps for various difficulty levels.',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800'
      },
      {
        name: 'Plyometric Boxes',
        description: 'Various height boxes (12", 16", 20", 24") for explosive jumping exercises. Develops power, speed, and athletic performance. Includes soft and wooden options.',
        image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800'
      },
      {
        name: 'Medicine Balls',
        description: 'Weighted medicine balls (4-30 lbs) for dynamic throwing and slamming exercises. Excellent for core strength, rotational power, and full-body conditioning.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
      },
      {
        name: 'Sleds & Prowlers',
        description: 'Heavy-duty sleds and prowlers for pushing and pulling exercises. Builds lower body power, conditioning, and mental toughness. Various weight options available.',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800'
      },
      {
        name: 'Sandbags',
        description: 'Adjustable sandbags for unconventional strength training. Improves grip strength, core stability, and functional movement patterns. Perfect for loaded carries.',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800'
      }
    ]
  },
  {
    id: 'stretching',
    name: 'Stretching & Flexibility',
    description: 'Dedicated space for stretching, yoga, and mobility work',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200',
    icon: FaSpa,
    color: 'from-green-400/30 to-green-600/30',
    equipment: [
      {
        name: 'Yoga Mats',
        description: 'Premium non-slip yoga mats for floor exercises and stretching. Provides cushioning and grip for safe practice. Various thicknesses available for comfort.',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800'
      },
      {
        name: 'Foam Rollers',
        description: 'Various density foam rollers (soft, medium, firm) for self-myofascial release. Helps reduce muscle tension, improve recovery, and increase flexibility.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
      },
      {
        name: 'Resistance Bands',
        description: 'Elastic resistance bands in multiple resistance levels for stretching and strength exercises. Portable and versatile for full-body workouts and rehabilitation.',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800'
      },
      {
        name: 'Stability Balls',
        description: 'Exercise balls in various sizes (45cm, 55cm, 65cm, 75cm) for core strengthening and balance training. Enhances proprioception and core stability.',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800'
      },
      {
        name: 'Yoga Blocks & Straps',
        description: 'Cork and foam yoga blocks with yoga straps for assisted stretching and proper alignment. Helps deepen stretches and improve flexibility safely.',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800'
      },
      {
        name: 'Lacrosse Balls',
        description: 'Dense lacrosse balls for targeted trigger point release and deep tissue massage. Excellent for foot, shoulder, and back mobility work.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
      }
    ]
  },
  {
    id: 'powerlifting',
    name: 'Powerlifting Zone',
    description: 'Dedicated area for powerlifting with competition-grade equipment',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200',
    icon: FaWeight,
    color: 'from-purple-400/30 to-purple-600/30',
    equipment: [
      {
        name: 'Competition Bench Press',
        description: 'Professional-grade bench press with adjustable safety catches and competition specifications. Perfect for training the big three powerlifting movements.',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800'
      },
      {
        name: 'Deadlift Platform',
        description: 'Raised deadlift platform with bumper plates and competition bars. Designed for safe heavy deadlifting with proper form and technique.',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800'
      },
      {
        name: 'Squat Racks',
        description: 'Heavy-duty squat racks with safety bars and spotter arms. Accommodates all body types and lifting styles for safe squat training.',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800'
      },
      {
        name: 'Competition Bars',
        description: 'Olympic competition bars (20kg) with proper knurling and spin. Meets IPF and USAPL competition standards for serious lifters.',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800'
      }
    ]
  },
  {
    id: 'recovery',
    name: 'Recovery & Wellness',
    description: 'Dedicated recovery zone with specialized equipment for post-workout recovery',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200',
    icon: FaHeartbeat,
    color: 'from-pink-400/30 to-pink-600/30',
    equipment: [
      {
        name: 'Hyperice Massage Guns',
        description: 'Professional-grade percussion massage devices for deep tissue therapy. Helps reduce muscle soreness and improve recovery time between workouts.',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800'
      },
      {
        name: 'NormaTec Compression Boots',
        description: 'Pneumatic compression therapy system for legs and arms. Enhances circulation, reduces inflammation, and accelerates recovery.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
      },
      {
        name: 'Cold Plunge Tubs',
        description: 'Ice-cold water immersion tubs for cryotherapy recovery. Reduces inflammation, speeds up muscle recovery, and boosts immune function.',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800'
      },
      {
        name: 'Infrared Sauna Pods',
        description: 'Individual infrared sauna pods for heat therapy. Promotes detoxification, improves circulation, and enhances muscle recovery.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800'
      },
      {
        name: 'Stretching Stations',
        description: 'Dedicated stretching areas with mirrors, resistance bands, and stretching aids. Perfect for post-workout flexibility and mobility work.',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800'
      },
      {
        name: 'Recovery Chairs',
        description: 'Zero-gravity recovery chairs with built-in massage and heat therapy. Ideal for complete relaxation and muscle recovery.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
      }
    ]
  }
]

export default function GymSectionsPage() {
  const [selectedSection, setSelectedSection] = useState<GymSection | null>(null)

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
            Our Gym Facilities
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our comprehensive range of state-of-the-art equipment and training zones designed to help you achieve your fitness goals
          </p>
        </motion.div>

        {/* Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {sections.map((section, index) => {
            const Icon = section.icon
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setSelectedSection(section)}
                className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-80">
                  <Image
                    src={section.image}
                    alt={section.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${section.color} transition-opacity`}></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 z-10">
                    <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="text-3xl text-white drop-shadow-lg" />
                    </div>
                    <h2 className="text-3xl font-bold mb-2 drop-shadow-lg">{section.name}</h2>
                    <p className="text-center text-white/95 drop-shadow-md">{section.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Equipment Details Modal */}
        {selectedSection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedSection(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="relative h-64">
                <Image
                  src={selectedSection.image}
                  alt={selectedSection.name}
                  fill
                  className="object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${selectedSection.color}`}></div>
                <div className="absolute inset-0 flex items-center justify-center text-white p-6 z-10">
                  <h2 className="text-4xl font-bold drop-shadow-lg">{selectedSection.name}</h2>
                </div>
                <button
                  onClick={() => setSelectedSection(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors z-20"
                >
                  ×
                </button>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-900">Equipment & Tools</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {selectedSection.equipment.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
                    >
                      <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <h4 className="text-xl font-bold mb-2 text-gray-900">{item.name}</h4>
                      <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
