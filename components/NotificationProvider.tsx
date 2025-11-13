'use client'

import { useEffect, ReactNode } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useNotifications } from '@/hooks/useNotifications'

export default function NotificationPoller({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const { fetchNotifications } = useNotifications()

  useEffect(() => {
    if (user) {
      fetchNotifications()
      // Poll for new notifications every 30 seconds
      const interval = setInterval(fetchNotifications, 30000)
      return () => clearInterval(interval)
    }
  }, [user, fetchNotifications])

  return <>{children}</>
}

