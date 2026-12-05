import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@vercel/postgres'
import { Resend } from 'resend'
import { isDbConfigured } from '@/lib/db'

export const runtime = 'nodejs'

// Free AI plan form (Frank, Dec 5, 2026: "yes, go ahead with all three").
// Every submission is saved to the database AND emailed to Frank, so a lead is
// never lost if one of the two fails. Step 1 creates the lead; step 2 (the
// optional extra answers) updates it and sends a short follow-up email.
const NOTIFY_TO = 'ff@ff3media.com'

const MAX = 500
const clean = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, MAX) : '')
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

async function ensureTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS plan_requests (
      id TEXT PRIMARY KEY,
      website TEXT, name TEXT, email TEXT, revenue TEXT,
      marketing_opt_in BOOLEAN DEFAULT FALSE,
      platform TEXT, competitor TEXT, time_waster TEXT, agent_note TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `
}

function row(label: string, value: string) {
  if (!value) return ''
  return `<tr><td style="padding:8px 0;color:#6E6E73;width:150px;vertical-align:top">${label}</td><td style="padding:8px 0;font-weight:600">${esc(value)}</td></tr>`
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }

  const stage = body.stage === 'details' ? 'details' : 'store'
  const id = clean(body.id)
  const d = {
    website: clean(body.website),
    name: clean(body.name),
    email: clean(body.email),
    revenue: clean(body.revenue),
    optIn: body.marketingOptIn === true,
    platform: clean(body.platform),
    competitor: clean(body.competitor),
    timeWaster: clean(body.timeWaster),
    agentNote: clean(body.agentNote),
  }

  if (!/^[a-zA-Z0-9-]{8,64}$/.test(id)) {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }
  if (!d.website || !d.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) || !d.revenue) {
    return NextResponse.json({ error: 'Please fill in every field.' }, { status: 400 })
  }

  let saved = false
  if (isDbConfigured()) {
    try {
      await ensureTable()
      await sql`
        INSERT INTO plan_requests (id, website, name, email, revenue, marketing_opt_in, platform, competitor, time_waster, agent_note)
        VALUES (${id}, ${d.website}, ${d.name}, ${d.email}, ${d.revenue}, ${d.optIn}, ${d.platform}, ${d.competitor}, ${d.timeWaster}, ${d.agentNote})
        ON CONFLICT (id) DO UPDATE SET
          platform = EXCLUDED.platform, competitor = EXCLUDED.competitor,
          time_waster = EXCLUDED.time_waster, updated_at = NOW()
      `
      saved = true
    } catch (err) {
      console.error('Lead save failed:', err)
    }
  }

  // Step 2 with nothing filled in: no second email.
  const hasExtras = Boolean(d.platform || d.competitor || d.timeWaster)
  let emailed = false
  if (stage === 'store' || hasExtras) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY)
      const subject =
        stage === 'store'
          ? `New plan request: ${d.name} (${d.website})`
          : `More detail from ${d.name} (${d.website})`
      const { error } = await resend.emails.send({
        from: 'Frank Media <onboarding@resend.dev>',
        to: NOTIFY_TO,
        replyTo: d.email,
        subject,
        html: `<div style="font-family:sans-serif;max-width:560px;color:#1D1D1F">
          <h2 style="margin:0 0 12px">${stage === 'store' ? 'New free AI plan request' : 'Extra answers'}</h2>
          <p style="margin:0 0 16px;color:#6E6E73">Promised: plan within 24 hours. Reply to this email to reach them.</p>
          <table style="width:100%;border-collapse:collapse;font-size:15px">
            ${row('Name', d.name)}${row('Email', d.email)}${row('Website', d.website)}
            ${row('Monthly sales', d.revenue)}${row('Email list opt-in', d.optIn ? 'Yes' : 'No')}
            ${row('Platform', d.platform)}${row('Competitor', d.competitor)}
            ${row('Biggest time-waster', d.timeWaster)}${row('Note', d.agentNote)}
          </table>
          <p style="margin-top:16px;color:#6E6E73;font-size:13px">Saved to database: ${saved ? 'yes' : 'NO, this email is the only copy'}</p>
        </div>`,
      })
      if (error) console.error('Lead email failed:', error)
      else emailed = true
    } catch (err) {
      console.error('Lead email failed:', err)
    }
  }

  if (!saved && !emailed && (stage === 'store' || hasExtras)) {
    return NextResponse.json({ error: 'We could not send that. Please try again.' }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
