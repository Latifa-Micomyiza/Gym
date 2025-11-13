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

    const { date, duration, pricePerHour } = await request.json()

    if (!date || !duration || !pricePerHour) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const trainer = await prisma.trainer.findUnique({
      where: { id: params.id },
    })

    if (!trainer) {
      return NextResponse.json(
        { error: 'Trainer not found' },
        { status: 404 }
      )
    }

    const totalPrice = pricePerHour * duration

    const booking = await prisma.trainerBooking.create({
      data: {
        userId: user.id,
        trainerId: params.id,
        date: new Date(date),
        duration: parseInt(duration),
        totalPrice,
        status: 'PENDING',
      },
      include: {
        trainer: true,
      },
    })

    return NextResponse.json({ booking })
  } catch (error) {
    console.error('Failed to create trainer booking:', error)
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}

