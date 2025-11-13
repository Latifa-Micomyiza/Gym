'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { FaBars, FaTimes, FaUser, FaSignOutAlt, FaBell, FaCog, FaChevronDown } from 'react-icons/fa'
import { useAuth } from '@/hooks/useAuth'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const router = useRouter()
  const userMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    await logout()
    router.push('/')
  }

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/gym-sections', label: 'Gym' },
    { href: '/trainers', label: 'Trainers' },
    { href: '/sessions', label: 'Sessions' },
    { href: '/shop', label: 'Shop' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/90 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center h-full py-2">
            <div className="h-[110px] w-[300px] rounded-full relative overflow-hidden">
              <Image
                src="/logo.png"
                alt="The Great Warriors Gym Logo"
                fill
                className="object-contain"
                priority
                sizes="110px"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10 ml-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-medium transition-colors hover:text-primary-600 text-gray-700"
              >
                {link.label}
              </Link>
            ))}
          </div>

            {/* User Menu */}
            <div className="hidden md:flex items-center space-x-6 ml-12">
            {user ? (
              <>
                <Link
                  href="/notifications"
                  className="relative p-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
                >
                  <FaBell className="text-xl" />
                </Link>
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
                  >
                    <FaUser />
                    <span>{user.name}</span>
                    <FaChevronDown className={`text-xs transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {userMenuOpen && (
                    <div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-xl z-50 ${
                      isScrolled ? 'bg-white' : 'bg-white/95 backdrop-blur-md'
                    }`}>
                      <Link
                        href="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center space-x-2">
                          <FaUser />
                          <span>Profile</span>
                        </div>
                      </Link>
                      {(user.role === 'ADMIN' || user.role === 'MANAGER') && (
                        <Link
                          href="/admin"
                          onClick={() => setUserMenuOpen(false)}
                          className="block px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center space-x-2">
                            <FaCog />
                            <span>Admin Panel</span>
                          </div>
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          handleLogout()
                          setUserMenuOpen(false)
                        }}
                        className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center space-x-2">
                          <FaSignOutAlt />
                          <span>Logout</span>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg transition-colors text-gray-700"
          >
            {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-700 hover:text-primary-600 font-medium"
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link
                  href="/notifications"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-gray-700 hover:text-primary-600 font-medium"
                >
                  Notifications
                </Link>
                <Link
                  href="/profile"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-gray-700 hover:text-primary-600 font-medium"
                >
                  Profile
                </Link>
                {(user.role === 'ADMIN' || user.role === 'MANAGER') && (
                  <Link
                    href="/admin"
                    onClick={() => setIsOpen(false)}
                    className="block py-2 text-gray-700 hover:text-primary-600 font-medium"
                  >
                    Admin Panel
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout()
                    setIsOpen(false)
                  }}
                  className="block w-full text-left py-2 text-gray-700 hover:text-primary-600 font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="pt-4 space-y-2 border-t border-gray-200">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-center text-gray-700 hover:text-primary-600 font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-center bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

