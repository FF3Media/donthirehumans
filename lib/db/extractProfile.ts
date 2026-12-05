import Anthropic from '@anthropic-ai/sdk'
import { sql } from '@vercel/postgres'
import { isDbConfigured, type StoredMessage } from './index'

// Extract structured profile fields from recent conversation and merge
// into lead_profiles. Runs in the background after each turn so it never
// blocks the streaming response. Best-effort.

const EXTRACT_TOOL = {
  name: 'update_lead_profile',
  description:
    'Update what we know about this lead based on the conversation. Only set fields you are confident about. Leave others null. Never invent.',
  input_schema: {
    type: 'object' as const,
    properties: {
      name: { type: 'string', description: 'First name or full name if shared' },
      email: { type: 'string', description: 'Email address if shared' },
      business: { type: 'string', description: 'Brand or company name' },
      vertical: { type: 'string', description: 'e.g. ecommerce, dtc, lead-gen, services, b2b, real-estate, trades, healthcare' },
      monthly_spend: { type: 'string', description: 'Current monthly paid-media spend, free text e.g. "$40K/mo" or "around 5k"' },
      current_roas: { type: 'string', description: 'Current ROAS or CAC if mentioned' },
      platforms: {
        type: 'array',
        items: { type: 'string' },
        description: "Ad platforms they're running on, e.g. ['google-ads','meta','tiktok']",
      },
      pain_points: {
        type: 'array',
        items: { type: 'string' },
        description: 'Specific complaints or problems they raised',
      },
      intent: {
        type: 'string',
        enum: ['researching', 'comparing', 'ready', 'unknown'],
        description: 'Where they are in the buying journey',
      },
      fit_score: {
        type: 'integer',
        minimum: 1,
        maximum: 5,
        description: '1=tire-kicker / no spend / no business, 3=qualified prospect, 5=ready to buy with budget and pain',
      },
      status: {
        type: 'string',
        enum: ['new', 'qualified', 'audit_requested', 'customer', 'dead'],
        description: 'Lead status. Default new. Bump to qualified when they share spend + platforms. Bump to audit_requested if they ask for the audit.',
      },
      notes: {
        type: 'string',
        description: 'One-paragraph rolling summary of context not captured elsewhere. Replace previous notes; do not append.',
      },
    },
  },
}

export async function extractAndStoreProfile(
  visitorId: string,
  agentSlug: string,
  recent: StoredMessage[],
) {
  if (!isDbConfigured()) return
  if (!process.env.ANTHROPIC_API_KEY) return
  if (recent.length === 0) return

  const transcript = recent
    .map((m) => `${m.role === 'user' ? 'User' : 'Agent'}: ${m.content}`)
    .join('\n\n')

  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
    const res = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 512,
      tools: [EXTRACT_TOOL],
      tool_choice: { type: 'tool', name: 'update_lead_profile' },
      system:
        'You analyze a sales conversation between a prospect (User) and a marketing agent (Agent). Extract only what is explicitly stated or strongly implied. Never invent. Call update_lead_profile exactly once with the fields you can fill in confidently.',
      messages: [
        {
          role: 'user',
          content: `Conversation so far (chronological):\n\n${transcript}\n\nCall update_lead_profile with what you've learned. Skip fields you're not confident about.`,
        },
      ],
    })

    const toolUse = res.content.find((b) => b.type === 'tool_use') as
      | { type: 'tool_use'; name: string; input: Record<string, unknown> }
      | undefined
    if (!toolUse) return

    const p = toolUse.input
    // Postgres array literal helper. @vercel/postgres' tagged-template
    // accepts only primitives, so we serialise string[] to '{a,b,c}'.
    const toPgArray = (v: unknown): string | null => {
      if (!Array.isArray(v) || v.length === 0) return null
      const escaped = v
        .filter((x) => typeof x === 'string' && x.length > 0)
        .map((x) => `"${(x as string).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`)
      return escaped.length ? `{${escaped.join(',')}}` : null
    }

    const platformsPg = toPgArray(p.platforms)
    const painPointsPg = toPgArray(p.pain_points)

    // Coalesce: only overwrite columns when the model returned a value.
    // We use COALESCE in SQL to keep prior known values when null comes in.
    await sql`
      UPDATE lead_profiles SET
        name           = COALESCE(${(p.name as string) ?? null},           name),
        email          = COALESCE(${(p.email as string) ?? null},          email),
        business       = COALESCE(${(p.business as string) ?? null},       business),
        vertical       = COALESCE(${(p.vertical as string) ?? null},       vertical),
        monthly_spend  = COALESCE(${(p.monthly_spend as string) ?? null},  monthly_spend),
        current_roas   = COALESCE(${(p.current_roas as string) ?? null},   current_roas),
        platforms      = COALESCE(${platformsPg}::text[],                  platforms),
        pain_points    = COALESCE(${painPointsPg}::text[],                 pain_points),
        intent         = COALESCE(${(p.intent as string) ?? null},         intent),
        fit_score      = COALESCE(${(p.fit_score as number) ?? null},      fit_score),
        status         = COALESCE(${(p.status as string) ?? null},         status),
        notes          = COALESCE(${(p.notes as string) ?? null},          notes),
        agent_slug     = ${agentSlug},
        updated_at     = NOW()
      WHERE id = ${visitorId}
    `
  } catch (err) {
    // Profile extraction is best-effort. Never fail the chat over it.
    console.error('extractAndStoreProfile failed:', err)
  }
}
