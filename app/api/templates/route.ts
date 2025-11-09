import { NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const limitParam = searchParams.get('limit')
  const cursor = searchParams.get('cursor')
  const limit = Math.min(Number(limitParam ?? 12), 50)

  const templates = await prisma.template.findMany({
    take: limit + 1,
    ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
    orderBy: { createdAt: 'asc' },
  })
  let nextCursor: string | undefined
  if (templates.length > limit) {
    const nextItem = templates.pop()
    nextCursor = nextItem?.id
  }
  return NextResponse.json({ templates, nextCursor })
}