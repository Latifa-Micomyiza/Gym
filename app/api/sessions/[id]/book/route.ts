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

    const session = await prisma.gymSession.findUnique({
      where: { id: params.id },
      include: { bookings: true },
    })

    if (!session) {
      return NextResponse.json(
        { error: 'Session not found' },
        { status: 404 }
      )
    }

    // Check if session is full
    if (session.bookings.length >= session.maxParticipants) {
      return NextResponse.json(
        { error: 'Session is full' },
        { status: 400 }
      )
    }

    // Check if user already booked
    const existingBooking = session.bookings.find((b) => b.userId === user.id)
    if (existingBooking) {
      return NextResponse.json(
        { error: 'You have already booked this session' },
        { status: 400 }
      )
    }

    const booking = await prisma.sessionBooking.create({
      data: {
        userId: user.id,
        sessionId: params.id,
      },
      include: {
        session: true,
      },
    })

    return NextResponse.json({ booking })
  } catch (error) {
    console.error('Failed to create session booking:', error)
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}

