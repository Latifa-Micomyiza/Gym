import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from './auth'

export function authMiddleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value

  if (!token) {
    return null
  }

  const payload = verifyToken(token)
  return payload
}

export function requireAuth(request: NextRequest) {
  const payload = authMiddleware(request)
  
  if (!payload) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  return payload
}

export function requireRole(request: NextRequest, allowedRoles: string[]) {
  const payload = requireAuth(request)
  
  if (typeof payload === 'object' && 'role' in payload) {
    if (!allowedRoles.includes(payload.role)) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      )
    }
  }

  return payload
}

