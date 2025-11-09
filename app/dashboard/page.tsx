import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '../../lib/auth'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session) {
    redirect('/login')
  }
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p className="mb-6">Welcome{session.user?.name ? `, ${session.user.name}` : ''}!</p>
      <a
        href="/build"
        className="inline-block px-6 py-3 rounded bg-primary text-white hover:bg-primary-dark"
      >
        Build Your CV
      </a>
    </div>
  )
}