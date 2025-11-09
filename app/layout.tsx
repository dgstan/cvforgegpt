import './globals.css'
import NavBar from '../components/NavBar'
import Providers from '../components/Providers'
import { getServerSession } from 'next-auth'
import { authOptions } from '../lib/auth'

export const metadata = {
  title: 'CVForge',
  description: 'Build professional CVs with ease',
}

// RootLayout runs on the server. We fetch the current session and
// pass it to the SessionProvider so client components can access it.
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers session={session}>
          <NavBar />
          <main className="container mx-auto px-4 py-6">{children}</main>
        </Providers>
      </body>
    </html>
  )
}