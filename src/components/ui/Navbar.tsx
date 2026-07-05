'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore()
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    document.cookie = 'token=; path=/; max-age=0'
    setOpen(false)
    router.push('/login')
  }

  const dashboardHref = user?.role === 'employer' ? '/employer' : '/jobseeker'

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-blue-600 text-lg" onClick={() => setOpen(false)}>
          JobBoard
        </Link>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link href={dashboardHref} className="text-sm text-gray-600 hover:text-gray-900">
                Dashboard
              </Link>
              <span className="text-gray-200">|</span>
              <span className="text-sm text-gray-400">{user?.name}</span>
              <button onClick={handleLogout} className="text-sm text-red-500 hover:text-red-700">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">Masuk</Link>
              <Link href="/register" className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg transition-colors">
                Daftar
              </Link>
            </>
          )}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="sm:hidden p-2 rounded-lg hover:bg-gray-100"
          aria-label="Toggle menu"
        >
          {open ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="sm:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
          {isAuthenticated ? (
            <>
              <p className="text-xs text-gray-400 py-1">{user?.name} · {user?.role}</p>
              <Link href={dashboardHref} onClick={() => setOpen(false)} className="block text-sm text-gray-700 py-2 hover:text-blue-600">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="block text-sm text-red-500 py-2 w-full text-left">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" onClick={() => setOpen(false)} className="block text-sm text-gray-700 py-2">
                Masuk
              </Link>
              <Link href="/register" onClick={() => setOpen(false)} className="block text-sm text-blue-600 font-medium py-2">
                Daftar
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  )
}
