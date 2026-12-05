import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { getAgentBySlug } from '@/lib/agents'

export const runtime = 'nodejs'

type Message = { role: 'user' | 'assistant'; content: string }

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(req: NextRequest) {
  try {
    // Accept both JSON and sendBeacon's text/plain bodies
    const raw = await req.text()
    let payload: {
      slug?: string
      sessionId?: string
      messages?: Message[]
      referrer?: string
      userAgent?: string
      startedAt?: string
    }
    try {
      payload = JSON.parse(raw)
    } catch {
      return NextResponse.json({ error: 'Invalid body' }, { status: 400 })
    }

    const { slug, sessionId, messages, referrer, userAgent, startedAt } = payload

    if (!slug || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
    }

    // Only email if there is at least one user message
    const userMsgCount = messages.filter((m) => m.role === 'user').length
    if (userMsgCount === 0) {
      return NextResponse.json({ skipped: true })
    }

    const agent = getAgentBySlug(slug)
    const agentName = agent?.name || slug
    const agentRole = agent?.role || 'Agent'
    const agentColor = agent?.color || '#1A7A35'

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('RESEND_API_KEY not configured')
      return NextResponse.json({ error: 'Email not configured' }, { status: 500 })
    }
    const resend = new Resend(apiKey)

    const firstUserMsg = messages.find((m) => m.role === 'user')?.content?.slice(0, 80) || '(empty)'
    const subject = `Chat with ${agentName}: ${firstUserMsg}${firstUserMsg.length >= 80 ? '…' : ''}`

    const transcriptHtml = messages
      .map((m) => {
        const isUser = m.role === 'user'
        const bg = isUser ? '#F5F5F7' : `${agentColor}15`
        const label = isUser ? 'Visitor' : agentName
        const labelColor = isUser ? '#6E6E73' : agentColor
        return `
          <div style="margin-bottom: 12px;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: ${labelColor}; margin-bottom: 4px;">${escapeHtml(label)}</div>
            <div style="background: ${bg}; border-radius: 12px; padding: 12px 14px; font-size: 14px; line-height: 1.55; color: #1D1D1F; white-space: pre-wrap;">${escapeHtml(m.content)}</div>
          </div>`
      })
      .join('')

    const sessionMeta = `
      <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
        <tr>
          <td style="padding: 6px 0; font-size: 12px; color: #6E6E73; width: 120px;">Session</td>
          <td style="padding: 6px 0; font-size: 12px; color: #1D1D1F;"><code>${escapeHtml(sessionId || 'unknown')}</code></td>
        </tr>
        ${startedAt ? `<tr>
          <td style="padding: 6px 0; font-size: 12px; color: #6E6E73;">Started</td>
          <td style="padding: 6px 0; font-size: 12px; color: #1D1D1F;">${escapeHtml(startedAt)}</td>
        </tr>` : ''}
        ${referrer ? `<tr>
          <td style="padding: 6px 0; font-size: 12px; color: #6E6E73;">Page</td>
          <td style="padding: 6px 0; font-size: 12px; color: #1D1D1F;">${escapeHtml(referrer)}</td>
        </tr>` : ''}
        ${userAgent ? `<tr>
          <td style="padding: 6px 0; font-size: 12px; color: #6E6E73; vertical-align: top;">User agent</td>
          <td style="padding: 6px 0; font-size: 12px; color: #1D1D1F;">${escapeHtml(userAgent)}</td>
        </tr>` : ''}
        <tr>
          <td style="padding: 6px 0; font-size: 12px; color: #6E6E73;">Messages</td>
          <td style="padding: 6px 0; font-size: 12px; color: #1D1D1F;">${messages.length} total (${userMsgCount} from visitor)</td>
        </tr>
      </table>
    `

    await resend.emails.send({
      from: 'Frank Media Chat <onboarding@resend.dev>',
      to: 'ff@ff3media.com',
      subject,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 640px; margin: 0 auto; color: #1D1D1F;">
          <div style="background: ${agentColor}; padding: 20px 28px; border-radius: 12px 12px 0 0;">
            <h1 style="color: #fff; font-size: 18px; margin: 0; font-weight: 700;">Chat with ${escapeHtml(agentName)}</h1>
            <p style="color: rgba(255,255,255,0.85); margin: 4px 0 0; font-size: 12px;">${escapeHtml(agentRole)} · frankmedia.co</p>
          </div>
          <div style="background: #FFFFFF; padding: 28px; border: 1px solid #E5E5EA; border-top: none; border-radius: 0 0 12px 12px;">
            <h2 style="font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #6E6E73; margin: 0 0 16px;">Transcript</h2>
            ${transcriptHtml}
            <h2 style="font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #6E6E73; margin: 32px 0 4px; border-top: 1px solid #E5E5EA; padding-top: 20px;">Session</h2>
            ${sessionMeta}
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Chat transcript error:', err)
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 })
  }
}
