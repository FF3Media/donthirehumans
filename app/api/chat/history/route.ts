import { NextRequest, NextResponse } from 'next/server'
import { ensureProfile, getRecentMessages, isDbConfigured } from '@/lib/db'

export const runtime = 'nodejs'

// Returns the recent chat history for a (visitorId, agentSlug) pair so
// the client can rehydrate the conversation on return visits.
// If the DB is not configured, returns an empty history gracefully.
export async function GET(req: NextRequest) {
  try {
    const visitorId = req.nextUrl.searchParams.get('visitorId')
    const slug = req.nextUrl.searchParams.get('slug')
    if (!visitorId || !slug) {
      return NextResponse.json({ messages: [] })
    }
    if (!isDbConfigured()) {
      return NextResponse.json({ messages: [], dbConfigured: false })
    }
    await ensureProfile(visitorId, slug)
    const messages = await getRecentMessages(visitorId, slug, 40)
    return NextResponse.json({
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
      dbConfigured: true,
    })
  } catch (err) {
    console.error('history route error:', err)
    // Swallow DB errors so the chat still loads even if Postgres is down.
    return NextResponse.json({ messages: [] })
  }
}
