import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    const user = await getUserFromToken(token || null)

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const membership = await prisma.membership.findUnique({
      where: { userId: user.id },
    })

    return NextResponse.json({ membership })
  } catch (error) {
    console.error('Failed to fetch membership:', error)
    return NextResponse.json(
      { error: 'Failed to fetch membership' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    const user = await getUserFromToken(token || null)

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { price } = await request.json()

    if (!price || price <= 0) {
      return NextResponse.json(
        { error: 'Invalid price' },
        { status: 400 }
      )
    }

    // Check if user already has an active membership
    const existingMembership = await prisma.membership.findUnique({
      where: { userId: user.id },
    })

    const startDate = new Date()
    const endDate = new Date()
    endDate.setMonth(endDate.getMonth() + 1) // 1 month from now

    let membership
    if (existingMembership) {
      // Update existing membership
      membership = await prisma.membership.update({
        where: { userId: user.id },
        data: {
          status: 'ACTIVE',
          startDate,
          endDate,
          price,
        },
      })
    } else {
      // Create new membership
      membership = await prisma.membership.create({
        data: {
          userId: user.id,
          status: 'ACTIVE',
          startDate,
          endDate,
          price,
        },
      })
    }

    return NextResponse.json({ membership })
  } catch (error) {
    console.error('Failed to create/update membership:', error)
    return NextResponse.json(
      { error: 'Failed to process membership' },
      { status: 500 }
    )
  }
}

