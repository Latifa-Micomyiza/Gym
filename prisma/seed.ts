import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create default users
  const adminPassword = await bcrypt.hash('admin123', 10)
  const managerPassword = await bcrypt.hash('manager123', 10)
  const userPassword = await bcrypt.hash('user123', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@gym.com' },
    update: {},
    create: {
      email: 'admin@gym.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'ADMIN',
      phone: '+1234567890',
    },
  })

  const manager = await prisma.user.upsert({
    where: { email: 'manager@gym.com' },
    update: {},
    create: {
      email: 'manager@gym.com',
      password: managerPassword,
      name: 'Manager User',
      role: 'MANAGER',
      phone: '+1234567891',
    },
  })

  const user = await prisma.user.upsert({
    where: { email: 'user@gym.com' },
    update: {},
    create: {
      email: 'user@gym.com',
      password: userPassword,
      name: 'Regular User',
      role: 'USER',
      phone: '+1234567892',
    },
  })

  console.log('Created users:', { admin: admin.email, manager: manager.email, user: user.email })

  // Create sample trainers
  const trainers = [
    {
      name: 'John Smith',
      email: 'john.smith@trainer.com',
      phone: '+1234567900',
      photo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
      description: 'Certified personal trainer with 10 years of experience in strength training and bodybuilding. Specializes in helping clients build muscle mass and improve overall strength.',
      specialization: 'Strength Training',
      workingDays: JSON.stringify(['Monday', 'Wednesday', 'Friday']),
      workingHours: '09:00-17:00',
      experience: 10,
      rating: 4.8,
    },
    {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@trainer.com',
      phone: '+1234567901',
      photo: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600',
      description: 'Yoga and Pilates instructor with a focus on flexibility, balance, and mindfulness. Helps clients achieve inner peace while building core strength.',
      specialization: 'Yoga & Pilates',
      workingDays: JSON.stringify(['Tuesday', 'Thursday', 'Saturday']),
      workingHours: '10:00-18:00',
      experience: 7,
      rating: 4.9,
    },
    {
      name: 'Mike Davis',
      email: 'mike.davis@trainer.com',
      phone: '+1234567902',
      photo: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
      description: 'Cardio and HIIT specialist. Expert in helping clients burn fat, improve cardiovascular health, and achieve weight loss goals through high-intensity workouts.',
      specialization: 'Cardio & HIIT',
      workingDays: JSON.stringify(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']),
      workingHours: '06:00-14:00',
      experience: 8,
      rating: 4.7,
    },
    {
      name: 'Emma Wilson',
      email: 'emma.wilson@trainer.com',
      phone: '+1234567903',
      photo: 'https://images.unsplash.com/photo-1597347343908-502b603a8d00?w=600',
      description: 'Functional fitness coach specializing in movement patterns and injury prevention. Helps athletes and everyday people move better and perform at their best.',
      specialization: 'Functional Training',
      workingDays: JSON.stringify(['Monday', 'Wednesday', 'Friday', 'Saturday']),
      workingHours: '08:00-16:00',
      experience: 6,
      rating: 4.8,
    },
    {
      name: 'David Brown',
      email: 'david.brown@trainer.com',
      phone: '+1234567904',
      photo: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
      description: 'Powerlifting and Olympic lifting coach. Competes at national level and helps athletes reach their maximum strength potential.',
      specialization: 'Powerlifting',
      workingDays: JSON.stringify(['Tuesday', 'Thursday', 'Saturday']),
      workingHours: '14:00-22:00',
      experience: 12,
      rating: 4.9,
    },
    {
      name: 'Lisa Anderson',
      email: 'lisa.anderson@trainer.com',
      phone: '+1234567905',
      photo: 'https://images.unsplash.com/photo-1546483875-ad9288401735?w=600',
      description: 'Nutrition and wellness coach. Combines fitness training with nutritional guidance to help clients achieve sustainable lifestyle changes.',
      specialization: 'Nutrition & Wellness',
      workingDays: JSON.stringify(['Monday', 'Tuesday', 'Thursday', 'Friday']),
      workingHours: '10:00-18:00',
      experience: 9,
      rating: 4.8,
    },
    {
      name: 'James Taylor',
      email: 'james.taylor@trainer.com',
      phone: '+1234567906',
      photo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
      description: 'Senior fitness specialist focusing on active aging. Helps older adults maintain strength, mobility, and independence through tailored exercise programs.',
      specialization: 'Senior Fitness',
      workingDays: JSON.stringify(['Monday', 'Wednesday', 'Friday']),
      workingHours: '09:00-15:00',
      experience: 15,
      rating: 4.9,
    },
    {
      name: 'Maria Garcia',
      email: 'maria.garcia@trainer.com',
      phone: '+1234567907',
      photo: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600',
      description: 'Dance fitness and Zumba instructor. Makes workouts fun and engaging while helping clients burn calories and improve coordination.',
      specialization: 'Dance Fitness',
      workingDays: JSON.stringify(['Tuesday', 'Thursday', 'Saturday']),
      workingHours: '17:00-21:00',
      experience: 5,
      rating: 4.7,
    },
  ]

  for (const trainer of trainers) {
    await prisma.trainer.upsert({
      where: { email: trainer.email },
      update: {},
      create: trainer,
    })
  }

  console.log('Created trainers')

  // Create sample massageurs
  const massageurs = [
    {
      name: 'Emma Wilson',
      email: 'emma.wilson@massage.com',
      phone: '+1234568000',
      photo: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600',
      description: 'Licensed massage therapist specializing in deep tissue and sports massage. Helps athletes recover faster and relieve chronic pain.',
      specialization: JSON.stringify(['DEEP_TISSUE', 'SPORTS', 'THERAPEUTIC']),
      homeService: true,
      rating: 4.9,
      pricePerHour: 80,
    },
    {
      name: 'David Brown',
      email: 'david.brown@massage.com',
      phone: '+1234568001',
      photo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
      description: 'Experienced massage therapist offering Swedish and relaxation massage. Creates a peaceful environment for stress relief and rejuvenation.',
      specialization: JSON.stringify(['SWEDISH', 'RELAXATION', 'HOT_STONE']),
      homeService: true,
      rating: 4.8,
      pricePerHour: 70,
    },
  ]

  for (const massageur of massageurs) {
    await prisma.massageur.upsert({
      where: { email: massageur.email },
      update: {},
      create: massageur,
    })
  }

  console.log('Created massageurs')

  // Create sample products
  const products = [
    {
      name: 'Protein Shake',
      description: 'High-quality whey protein shake for post-workout recovery',
      price: 5.99,
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600',
      category: 'DRINK',
      stock: 50,
    },
    {
      name: 'Energy Drink',
      description: 'Natural energy boost with vitamins and caffeine',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600',
      category: 'DRINK',
      stock: 100,
    },
    {
      name: 'Water Bottle',
      description: 'Premium reusable water bottle',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600',
      category: 'DRINK',
      stock: 30,
    },
    {
      name: 'Protein Bar',
      description: 'High-protein snack bar with natural ingredients',
      price: 4.99,
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600',
      category: 'SNACK',
      stock: 75,
    },
    {
      name: 'BCAA Supplement',
      description: 'Branched-chain amino acids for muscle recovery',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600',
      category: 'SUPPLEMENT',
      stock: 40,
    },
  ]

  for (const product of products) {
    try {
      await prisma.product.create({ data: product })
    } catch (error) {
      // Product might already exist, skip
      console.log(`Product ${product.name} might already exist`)
    }
  }

  console.log('Created products')
  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

