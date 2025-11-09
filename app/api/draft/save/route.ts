import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../../lib/auth'
import { randomUUID } from 'crypto'

// Helper to extract a cookie value by name from the cookie header
function parseCookie(cookieHeader: string | null, name: string): string | undefined {
  if (!cookieHeader) return undefined
  const cookies = cookieHeader.split(';').map((c) => c.trim())
  for (const cookie of cookies) {
    const [key, value] = cookie.split('=')
    if (key === name) return decodeURIComponent(value)
  }
  return undefined
}

export async function GET(request: Request) {
  const session = await getServerSession(authOptions as any, request as any)
  if (session?.user?.id) {
    const draft = await prisma.draft.findFirst({ where: { userId: session.user.id } })
    return NextResponse.json({ data: draft?.data ?? null, templateId: null })
  }
  // Anonymous
  const anonId = parseCookie(request.headers.get('cookie'), 'cv-draft-id')
  if (anonId) {
    const draft = await prisma.draft.findFirst({ where: { anonId } })
    return NextResponse.json({ data: draft?.data ?? null, templateId: null })
  }
  return NextResponse.json({ data: null, templateId: null })
}

export async function POST(request: Request) {
  const body = await request.json()
  const { data } = body
  const session = await getServerSession(authOptions as any, request as any)
  let response = NextResponse.json({ ok: true })
  if (session?.user?.id) {
    // If there is an anonymous draft, reassign it to the user
    const anonId = parseCookie(request.headers.get('cookie'), 'cv-draft-id')
    if (anonId) {
      await prisma.draft.updateMany({ where: { anonId }, data: { userId: session.user.id, anonId: null } })
      // Clear the anon cookie
      response = NextResponse.json({ ok: true }, { status: 200 })
      response.cookies.set('cv-draft-id', '', { maxAge: -1, path: '/' })
    }
    // Upsert the user's draft
    await prisma.draft.upsert({
      where: { userId: session.user.id },
      update: { data },
      create: { userId: session.user.id, data },
    })
    return response
  }
  // Anonymous user: use anonId cookie
  const anonId = parseCookie(request.headers.get('cookie'), 'cv-draft-id') || randomUUID()
  await prisma.draft.upsert({
    where: { anonId },
    update: { data },
    create: { anonId, data },
  })
  // Set cookie with 30 day expiry
  response = NextResponse.json({ ok: true })
  response.cookies.set('cv-draft-id', anonId, { maxAge: 60 * 60 * 24 * 30, path: '/' })
  return response
}