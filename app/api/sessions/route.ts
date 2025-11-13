import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromToken } from '@/lib/auth'

export async function GET() {
  try {
    const sessions = await prisma.gymSession.findMany({
      where: {
        date: {
          gte: new Date(), // Only future sessions
        },
      },
      include: {
        trainer: {
          select: {
            id: true,
            name: true,
          }
        },
        bookings: {
          select: {
            userId: true,
          }
        },
      },
      orderBy: { date: 'asc' },
    })

    return NextResponse.json({ sessions })
  } catch (error) {
    console.error('Failed to fetch sessions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch sessions' },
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

    const { title, description, type, date, duration, maxParticipants, trainerId } = await request.json()

    if (!title || !type || !date || !duration || !maxParticipants) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const session = await prisma.gymSession.create({
      data: {
        title,
        description: description || '',
        type,
        date: new Date(date),
        duration: parseInt(duration),
        maxParticipants: parseInt(maxParticipants),
        trainerId: trainerId || null,
      },
      include: {
        trainer: true,
      },
    })

    // Create notifications for all logged-in users
    const allUsers = await prisma.user.findMany()
    const notifications = await Promise.all(
      allUsers.map((u) =>
        prisma.notification.create({
          data: {
            userId: u.id,
            sessionId: session.id,
            title: 'New Gym Session Available!',
            message: `${session.title} - ${new Date(session.date).toLocaleDateString()} at ${new Date(session.date).toLocaleTimeString()}`,
            read: false,
          },
        })
      )
    )

    return NextResponse.json({ session, notificationsCreated: notifications.length })
  } catch (error) {
    console.error('Failed to create session:', error)
    return NextResponse.json(
      { error: 'Failed to create session' },
      { status: 500 }
    )
  }
}

