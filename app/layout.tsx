import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { NotificationProvider } from '@/hooks/useNotifications'
import { AuthProvider } from '@/hooks/useAuth'
import NotificationPoller from '@/components/NotificationProvider'
import NotificationPopup from '@/components/NotificationPopup'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'The Great Warriors Gym - Your Path to Wellness',
  description: 'Premium gym with state-of-the-art equipment, expert trainers, herb-based sauna, and massage services',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <NotificationProvider>
            <NotificationPoller>
              <Navbar />
              <NotificationPopup />
              <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
                {children}
              </main>
              <Footer />
            </NotificationPoller>
          </NotificationProvider>
        </AuthProvider>
      </body>
    </html>
  )
}

