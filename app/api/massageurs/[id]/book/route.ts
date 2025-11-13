import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromToken } from '@/lib/auth'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = request.cookies.get('token')?.value
    const user = await getUserFromToken(token || null)

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { date, duration, homeService, address } = await request.json()

    if (!date || !duration) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const massageur = await prisma.massageur.findUnique({
      where: { id: params.id },
    })

    if (!massageur) {
      return NextResponse.json(
        { error: 'Massageur not found' },
        { status: 404 }
      )
    }

    const totalPrice = massageur.pricePerHour * duration

    const booking = await prisma.massageBooking.create({
      data: {
        userId: user.id,
        massageurId: params.id,
        date: new Date(date),
        duration,
        homeService: homeService || false,
        address: homeService ? address : null,
        totalPrice,
        status: 'PENDING',
      },
      include: {
        massageur: true,
      },
    })

    return NextResponse.json({ booking })
  } catch (error) {
    console.error('Failed to create massage booking:', error)
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}

