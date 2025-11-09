import BuildClient from '../../components/BuildClient'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../lib/auth'

// Builder page: optionally checks for a session but allows anonymous users to proceed.
// The client component will handle auto‑saving drafts for anonymous users via cookies.
export default async function BuildPage() {
  // Fetch session on the server to warm up the session object. We do not
  // redirect here so that anonymous users can still build a CV.
  await getServerSession(authOptions)
  return <BuildClient />
}