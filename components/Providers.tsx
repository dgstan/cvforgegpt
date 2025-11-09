"use client"

import { ThemeProvider } from 'next-themes'
import { SessionProvider } from 'next-auth/react'
import type { Session } from 'next-auth'

/**
 * This component encapsulates all client‑side context providers.
 * It should wrap the entire application so components can access the
 * session and theme contexts.
 */
export default function Providers({ children, session }: { children: React.ReactNode; session?: Session | null }) {
  return (
    <SessionProvider session={session}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        {children}
      </ThemeProvider>
    </SessionProvider>
  )
}