"use client"

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export default function NavBar() {
  const { data: session, status } = useSession()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <nav className="container mx-auto flex items-center justify-between py-4 px-4">
        <Link href="/" className="font-semibold text-xl text-primary">
          CVForge
        </Link>
        <div className="flex items-center gap-4">
          {mounted && (
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </button>
          )}
          {status === 'authenticated' ? (
            <>
              <Link href="/dashboard" className="hover:underline">
                Dashboard
              </Link>
              <button onClick={() => signOut()} className="hover:underline">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:underline">
                Login
              </Link>
              <Link href="/register" className="hover:underline">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}