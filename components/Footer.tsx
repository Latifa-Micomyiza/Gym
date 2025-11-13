'use client'

import Link from 'next/link'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaEnvelope, FaPhone } from 'react-icons/fa'
import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-4">
          {/* Social Media */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-white font-semibold mb-3 text-sm">Follow Us</h3>
            <div className="flex flex-wrap gap-2 sm:gap-3 justify-center sm:justify-start">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors group"
              >
                <FaFacebook className="text-gray-400 group-hover:text-white transition-colors text-sm" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors group"
              >
                <FaTwitter className="text-gray-400 group-hover:text-white transition-colors text-sm" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors group"
              >
                <FaInstagram className="text-gray-400 group-hover:text-white transition-colors text-sm" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors group"
              >
                <FaLinkedin className="text-gray-400 group-hover:text-white transition-colors text-sm" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors group"
              >
                <FaYoutube className="text-gray-400 group-hover:text-white transition-colors text-sm" />
              </a>
            </div>
          </div>

          {/* Links - 3 Columns */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-white font-semibold mb-3 text-sm">Quick Links</h3>
            <div className="grid grid-cols-3 gap-x-3 sm:gap-x-4 gap-y-2 w-full max-w-xs">
              <Link href="/" className="text-xs sm:text-sm hover:text-primary-400 transition-colors text-center sm:text-left">Home</Link>
              <Link href="/gym-sections" className="text-xs sm:text-sm hover:text-primary-400 transition-colors text-center sm:text-left">Gym</Link>
              <Link href="/trainers" className="text-xs sm:text-sm hover:text-primary-400 transition-colors text-center sm:text-left">Trainers</Link>
              <Link href="/sessions" className="text-xs sm:text-sm hover:text-primary-400 transition-colors text-center sm:text-left">Sessions</Link>
              <Link href="/membership" className="text-xs sm:text-sm hover:text-primary-400 transition-colors text-center sm:text-left">Membership</Link>
              <Link href="/sauna" className="text-xs sm:text-sm hover:text-primary-400 transition-colors text-center sm:text-left">Sauna</Link>
              <Link href="/massage" className="text-xs sm:text-sm hover:text-primary-400 transition-colors text-center sm:text-left">Massage</Link>
              <Link href="/shop" className="text-xs sm:text-sm hover:text-primary-400 transition-colors text-center sm:text-left">Shop</Link>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-white font-semibold mb-3 text-sm">Contact</h3>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex items-center space-x-2">
                <FaPhone className="text-primary-400 flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-primary-400 transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <FaEnvelope className="text-primary-400 flex-shrink-0" />
                <a href="mailto:info@elitefitness.com" className="hover:text-primary-400 transition-colors break-all">
                  info@elitefitness.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-3 sm:pt-4 mt-3 sm:mt-4">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0 gap-2">
            <p className="text-xs text-gray-400 text-center sm:text-left">
              © {currentYear} The Great Warriors Gym. All rights reserved.
            </p>
            <div className="flex space-x-4 text-xs">
              <Link href="/privacy" className="hover:text-primary-400 transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-primary-400 transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
