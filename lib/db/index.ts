import { sql } from '@vercel/postgres'

// Detect whether Postgres is configured. We let the rest of the site
// keep working even if the DB is not provisioned yet — chat just falls
// back to ephemeral mode (no memory).
export function isDbConfigured() {
  return Boolean(process.env.POSTGRES_URL || process.env.DATABASE_URL)
}

export type LeadProfile = {
  id: string
  email: string | null
  name: string | null
  business: string | null
  vertical: string | null
  monthly_spend: string | null
  current_roas: string | null
  platforms: string[] | null
  pain_points: string[] | null
  intent: string | null
  status: string
  fit_score: number | null
  agent_slug: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export type StoredMessage = {
  role: 'user' | 'assistant'
  content: string
  created_at: string
}

// Make sure a profile row exists for this visitor. Idempotent.
export async function ensureProfile(visitorId: string, agentSlug: string) {
  if (!isDbConfigured()) return
  await sql`
    INSERT INTO lead_profiles (id, agent_slug)
    VALUES (${visitorId}, ${agentSlug})
    ON CONFLICT (id) DO UPDATE
      SET agent_slug = EXCLUDED.agent_slug,
          updated_at = NOW()
  `
}

export async function getProfile(visitorId: string): Promise<LeadProfile | null> {
  if (!isDbConfigured()) return null
  const { rows } = await sql<LeadProfile>`
    SELECT * FROM lead_profiles WHERE id = ${visitorId} LIMIT 1
  `
  return rows[0] ?? null
}

// Store a single message in the rolling history.
export async function appendMessage(
  visitorId: string,
  agentSlug: string,
  role: 'user' | 'assistant',
  content: string,
) {
  if (!isDbConfigured()) return
  if (!content) return
  await sql`
    INSERT INTO conversations (visitor_id, agent_slug, role, content)
    VALUES (${visitorId}, ${agentSlug}, ${role}, ${content})
  `
  // Touch profile so most-recently-active leads bubble up in admin views.
  await sql`
    UPDATE lead_profiles SET updated_at = NOW() WHERE id = ${visitorId}
  `
}

// Pull the last N messages for this visitor + agent, in chronological order.
// We cap to keep the prompt window bounded; older context will eventually
// be summarised into the profile.notes field.
export async function getRecentMessages(
  visitorId: string,
  agentSlug: string,
  limit = 40,
): Promise<StoredMessage[]> {
  if (!isDbConfigured()) return []
  const { rows } = await sql<StoredMessage>`
    SELECT role, content, created_at
    FROM conversations
    WHERE visitor_id = ${visitorId} AND agent_slug = ${agentSlug}
    ORDER BY created_at DESC
    LIMIT ${limit}
  `
  return rows.reverse()
}

// Format a profile into a compact string for system-prompt injection.
// Only fields we actually know are included so we don't lie to the model.
export function profileToPromptBlock(profile: LeadProfile | null): string {
  if (!profile) return ''
  const known: string[] = []
  if (profile.name) known.push(`Name: ${profile.name}`)
  if (profile.email) known.push(`Email: ${profile.email}`)
  if (profile.business) known.push(`Business: ${profile.business}`)
  if (profile.vertical) known.push(`Vertical: ${profile.vertical}`)
  if (profile.monthly_spend) known.push(`Monthly ad spend: ${profile.monthly_spend}`)
  if (profile.current_roas) known.push(`Current ROAS: ${profile.current_roas}`)
  if (profile.platforms?.length) known.push(`Platforms: ${profile.platforms.join(', ')}`)
  if (profile.pain_points?.length) known.push(`Pain points: ${profile.pain_points.join('; ')}`)
  if (profile.intent) known.push(`Intent: ${profile.intent}`)
  if (profile.fit_score) known.push(`Fit score (1-5): ${profile.fit_score}`)
  if (profile.notes) known.push(`Notes: ${profile.notes}`)
  if (known.length === 0) return ''
  return `\nWHAT YOU REMEMBER ABOUT THIS USER (from previous chats):\n${known.map(k => `- ${k}`).join('\n')}\nGreet them appropriately. Do not re-ask things you already know. Move the conversation forward.\n`
}
