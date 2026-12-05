import { NextResponse } from 'next/server'
import { sql } from '@vercel/postgres'
import { isDbConfigured } from '@/lib/db'

export const runtime = 'nodejs'

// Returns the most-recently-active leads with their structured profiles.
// Protected by the same site-auth cookie that gates the rest of the site.
export async function GET(req: Request) {
  if (!isDbConfigured()) {
    return NextResponse.json({ leads: [], dbConfigured: false })
  }

  // Cheap auth: require the site-auth cookie to match SITE_PASSWORD.
  // No fallback by design — if SITE_PASSWORD is unset, deny rather than
  // accepting a default (see middleware.ts).
  const expected = process.env.SITE_PASSWORD
  if (!expected) {
    return NextResponse.json({ error: 'not configured' }, { status: 503 })
  }

  const cookieHeader = req.headers.get('cookie') || ''
  const match = /(?:^|;\s*)site-auth=([^;]+)/.exec(cookieHeader)
  if (!match || decodeURIComponent(match[1]) !== expected) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  try {
    const { rows } = await sql`
      SELECT p.*,
        (SELECT COUNT(*) FROM conversations c WHERE c.visitor_id = p.id) AS message_count,
        (SELECT MAX(created_at) FROM conversations c WHERE c.visitor_id = p.id) AS last_message_at
      FROM lead_profiles p
      ORDER BY p.updated_at DESC
      LIMIT 100
    `
    return NextResponse.json({ leads: rows, dbConfigured: true })
  } catch (err) {
    console.error('admin leads error:', err)
    return NextResponse.json({ leads: [], error: 'query failed' }, { status: 500 })
  }
}
