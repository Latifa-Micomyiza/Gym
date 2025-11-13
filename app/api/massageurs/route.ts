import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromToken } from '@/lib/auth'

export async function GET() {
  try {
    const massageurs = await prisma.massageur.findMany({
      orderBy: { rating: 'desc' },
    })

    return NextResponse.json({ massageurs })
  } catch (error) {
    console.error('Failed to fetch massageurs:', error)
    return NextResponse.json(
      { error: 'Failed to fetch massageurs' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    const user = await getUserFromToken(token || null)

    if (!user || (user.role !== 'ADMIN' && user.role !== 'MANAGER')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { name, email, phone, photo, description, specialization, homeService, pricePerHour } = await request.json()

    if (!name || !email || !phone || !specialization || !pricePerHour) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const massageur = await prisma.massageur.create({
      data: {
        name,
        email,
        phone,
        photo: photo || 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600',
        description: description || '',
        specialization: Array.isArray(specialization) ? JSON.stringify(specialization) : specialization,
        homeService: homeService !== undefined ? homeService : true,
        pricePerHour: parseFloat(pricePerHour),
      },
    })

    return NextResponse.json({ massageur })
  } catch (error) {
    console.error('Failed to create massageur:', error)
    return NextResponse.json(
      { error: 'Failed to create massageur' },
      { status: 500 }
    )
  }
}

