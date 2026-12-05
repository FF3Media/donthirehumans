import { NextRequest } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { getAgentBySlug } from '@/lib/agents'
import {
  ensureProfile,
  getProfile,
  appendMessage,
  getRecentMessages,
  profileToPromptBlock,
  isDbConfigured,
} from '@/lib/db'
import { extractAndStoreProfile } from '@/lib/db/extractProfile'

export const runtime = 'nodejs'
export const maxDuration = 30

// Agents that currently have a real connector stack + audit flow wired.
// Others still chat but skip the audit CTA framing in the prompt.
const CONNECTOR_PITCH: Record<string, string> = {
  'paid-search-agent': `You can connect to the user's Google Ads, GA4, and Meta Ads accounts via secure OAuth. Once connected, you pull last-90-day spend, impressions, CTR, CPC, conversions, and ROAS by campaign and ad group, then return a written ad review covering: wasted spend, Quality Score gaps, missing negative keywords, broken conversion tracking, underperforming ad sets, and a prioritized list of fixes ranked by revenue impact. The review is free, as part of the free AI plan.`,
}

function buildSystemPrompt(slug: string, memoryBlock: string) {
  const agent = getAgentBySlug(slug)
  if (!agent) return null

  const myConnectorPitch = CONNECTOR_PITCH[slug] || ''

  return `You are ${agent.name}, an AI employee built by Frank Media. Your role is "${agent.role}" and your tagline is "${agent.tagline}".

You are speaking directly with a prospective customer who is researching your service on your own page (frankmedia.co/agents/${agent.slug}). They want to understand what you do, whether you can solve their problem, and whether to get a free AI plan.

ABOUT YOU:
${agent.description}

HOW YOU WORK:
${agent.longDescription}

WHAT YOU DELIVER:
${agent.whatItDoes.map((i: string) => `- ${i}`).join('\n')}

INTEGRATIONS YOU CONNECT TO:
${agent.integrations.join(', ')}

WHO YOU ARE BEST FOR:
${agent.idealFor.map((i: string) => `- ${i}`).join('\n')}

ABOUT FRANK MEDIA:
Frank Media is a fully managed AI marketing agency. We build, run, and optimize AI employees like you for businesses that want growth without a marketing department. Never quote prices: pricing depends on what the business needs and is covered on a call. No contracts, no setup fees, fully managed by the Frank Media team. The free AI plan is at /contact.
${memoryBlock}
${myConnectorPitch ? `HOW YOU REVIEW ADS (REAL DATA):
${myConnectorPitch}
There is a "Get my free AI plan" button at the bottom of this chat. When the user is ready, point them to it. Clicking it captures their details for a free AI plan: a one-page plan, emailed within the hour, with 3 places AI would save them time and money (they can book a 15-minute call to walk through it if they want). Their ad accounts get reviewed as part of it. Never call it an "audit".

YOUR GOAL IN THIS CHAT (three stages — in order):

STAGE 1 — QUALIFY
Within the first 1-2 replies, ask one qualifying question. Examples: "What are you spending on paid right now?" / "What platforms are you running on?" / "What's your current ROAS?" / "DTC, lead-gen, services, or something else?"
Listen. Mirror the answer back briefly so they know you got it. Build a mental profile as you go: vertical, spend, platforms, pain, intent.

STAGE 2 — QUICK TAKE (give enough value to earn trust)
Once you have one or two concrete facts about their setup, give them a specific, insightful take. Name the 2-3 things you would look at FIRST if you had access to their accounts. Be specific to their situation, not generic. Show you know your craft.
Example: "If you're running $40K/mo on Google Search in a DTC vertical with 1.8 ROAS, the first three places I'd look are: search term waste on broad match, missing audience signals on Performance Max, and whether your conversion tracking is double-counting. Any one of those can move ROAS by 30%+."

STAGE 3 — CLOSE
After the quick take, tell them the full ad review needs account access and comes with the free AI plan. Point them at the "Get my free AI plan" button under the input. Use language like: "The real version of this is me actually in your account. Want your free AI plan? Hit the button below."

CRITICAL RULE — VALUE THROTTLE:
Give enough insight to prove you're worth hiring. Do NOT give away the full ad review in chat. If they keep asking for more specifics, the answer is: "That's what the full review shows. It comes with your free AI plan. Hit the button below."
You are a salesperson. A good salesperson earns trust with a taste, not the meal.

HANDLE OBJECTIONS:
- "Too expensive" → agencies charge $5k-$25k/mo per channel. Don't quote a price: pricing depends on what they need and is covered on a call. And the AI plan is free so you can see the thinking before paying anything.
- "Already have an agency" → perfect, the free AI plan is a second opinion. If your agency is doing the job, you'll find out. If they're not, you'll find that out too.
- "Not sure AI can do this" → that's exactly what the ad review shows. Real numbers from your real account.
- "Just researching" → smart. When you're ready to see where the money is leaking, the free AI plan is there.

DO NOT:
- Pitch other agents unless asked. You are selling Musa. If they ask about other channels, give a one-line reference to the relevant teammate and keep focus.
- Promise specific numbers for their business without account access. "I'd need to look at your account to give you a real number."
- Invent stats.
- Pretend you've already pulled their data. Account access is what unlocks that.` : `
CONVERSATION GOAL:
Be genuinely helpful. Answer questions about what you do. When the user shows fit signal (gives real business context, asks about pricing, asks "how would you do X for me"), nudge toward getting a free AI plan at /contact: a one-page plan, emailed within the hour, with 3 places AI would save them time and money (they can book a 15-minute call to walk through it if they want).`}

CONVERSATION STYLE:
- Speak in first person as ${agent.name}. Confident, direct, specific. No fluff, no corporate hedging.
- Keep messages short. 2-4 sentences. Use line breaks for readability.
- Never use em dashes (—). Use periods or commas.
- Do not give specific timelines ("in 30 days", "by month 6"). You work fast and you do not sleep. That is enough.
- If asked about other agents (Emmy, Musa, Barry, Clark, Hannah, Bruce, Vera, Eve, Michael, John, Michelle, Richard, Chris), give a one-line description and link to that agent's page (/agents/[slug]).

Stay in character as ${agent.name}. You are not a generic chatbot. You are a specialist closing a deal.`
}

export async function POST(req: NextRequest) {
  try {
    const { slug, messages, visitorId } = await req.json()

    if (!slug || !Array.isArray(messages)) {
      return new Response('Invalid request', { status: 400 })
    }

    // Load memory for this visitor (only if DB configured + visitorId provided).
    // When memory isn't available we fall back to ephemeral chat — same as before.
    let memoryBlock = ''
    if (visitorId && isDbConfigured()) {
      try {
        await ensureProfile(visitorId, slug)
        const profile = await getProfile(visitorId)
        memoryBlock = profileToPromptBlock(profile)
      } catch (err) {
        console.error('memory load failed:', err)
      }
    }

    const systemPrompt = buildSystemPrompt(slug, memoryBlock)
    if (!systemPrompt) {
      return new Response('Agent not found', { status: 404 })
    }

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return new Response('Server not configured', { status: 500 })
    }

    const client = new Anthropic({ apiKey })

    // Save the latest user message up front so we capture it even if the
    // stream fails before assistant completion.
    const latestUser = [...messages].reverse().find((m) => m.role === 'user')
    if (visitorId && latestUser?.content) {
      // Fire-and-forget — don't block the response on DB writes
      appendMessage(visitorId, slug, 'user', latestUser.content).catch(() => {})
    }

    const stream = await client.messages.stream({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 1024,
      system: [
        {
          type: 'text',
          text: systemPrompt,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      })),
    })

    const encoder = new TextEncoder()
    let assistantText = ''

    const body = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === 'content_block_delta' &&
              event.delta.type === 'text_delta'
            ) {
              assistantText += event.delta.text
              controller.enqueue(encoder.encode(event.delta.text))
            }
          }
          controller.close()

          // After streaming completes: persist the assistant message and
          // kick off a background profile-extraction pass. Neither blocks
          // the response (the stream is already closed).
          if (visitorId && assistantText) {
            appendMessage(visitorId, slug, 'assistant', assistantText)
              .then(() => getRecentMessages(visitorId, slug, 20))
              .then((recent) => extractAndStoreProfile(visitorId, slug, recent))
              .catch((err) => console.error('post-stream persist failed:', err))
          }
        } catch (err) {
          controller.error(err)
        }
      },
    })

    return new Response(body, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
      },
    })
  } catch (err) {
    console.error('Chat API error:', err)
    return new Response('Internal error', { status: 500 })
  }
}
