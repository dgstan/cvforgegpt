import { NextResponse } from 'next/server'

// Stub endpoint for LinkedIn import. In a real application you would
// implement OAuth2 flow with LinkedIn and fetch profile information via
// their REST API. For now this simply returns a 501 Not Implemented.

export async function GET() {
  return NextResponse.json({ error: 'LinkedIn import not implemented' }, { status: 501 })
}