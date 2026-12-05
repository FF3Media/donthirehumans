'use client'

import { useState, useEffect } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getAgentBySlug } from '@/lib/agents'
import { CALL_PROMISE } from '@/components/CallPromise'

// The free AI plan form (Frank, Dec 5, 2026: plan first, call second).
// Spec: Frank Media/website/free-ai-plan.md
//
// Live (Frank, Dec 5, 2026: "yes, go ahead with all three"): every submission is
// saved and emailed to Frank by /api/leads. Frank sends each plan himself within
// 24 hours until the plan engine is built.
const DEMO_ONLY = false

// BOOKING CALENDAR SLOT: paste the Google Calendar appointment booking page
// link here once Frank picks the Google account. Empty = marked placeholder.
const BOOKING_URL = ''

// Monthly online sales (Frank, Dec 5, 2026). Never show the cut-off on the page.
const SALES_RANGES = [
  { value: 'under-25k', label: 'Under $25K' },
  { value: '25k-75k', label: '$25K to $75K' },
  { value: '75k-200k', label: '$75K to $200K' },
  { value: '200k-500k', label: '$200K to $500K' },
  { value: '500k-1m', label: '$500K to $1M' },
  { value: '1m+', label: 'Over $1M' },
]
// $75K a month and up get the call calendar (once BOOKING_URL is set).
const FULL_PLAN = new Set(['75k-200k', '200k-500k', '500k-1m', '1m+'])

// Per-agent prefill. Currently: Musa only (from the chat on his page).
const AGENT_PREFILL: Record<string, string> = {
  'paid-search-agent': 'Paid ads: I would like Musa to review my Google Ads, GA4 and Meta Ads accounts as part of my plan.',
}

type Step = 'store' | 'more' | 'done'

const label: React.CSSProperties = {
  display: 'block',
  fontFamily: 'var(--font-display)',
  fontWeight: 500,
  fontSize: '14px',
  color: 'var(--color-text)',
  letterSpacing: '-0.01em',
  marginBottom: '8px',
}

const field: React.CSSProperties = {
  width: '100%',
  fontFamily: 'var(--font-display)',
  fontSize: '16px',
  color: 'var(--color-text)',
  backgroundColor: 'var(--color-surface)',
  border: '1px solid rgba(0,0,0,0.12)',
  borderRadius: '12px',
  padding: '14px 16px',
  letterSpacing: '-0.01em',
  boxSizing: 'border-box',
}

const primaryButton: React.CSSProperties = {
  marginTop: '8px',
  fontFamily: 'var(--font-display)',
  fontWeight: 600,
  fontSize: '16px',
  letterSpacing: '-0.01em',
  color: '#fff',
  backgroundColor: 'var(--color-accent)',
  border: 'none',
  padding: '16px 32px',
  borderRadius: '980px',
  cursor: 'pointer',
  width: '100%',
}

const h1: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 800,
  fontSize: 'clamp(36px, 5vw, 56px)',
  letterSpacing: '-0.04em',
  lineHeight: 1.05,
  color: 'var(--color-text)',
  margin: '0 0 16px',
}

const lead: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(16px, 1.5vw, 18px)',
  color: 'var(--color-muted)',
  lineHeight: 1.6,
  letterSpacing: '-0.01em',
  margin: 0,
}

function DemoNote({ children }: { children: React.ReactNode }) {
  if (!DEMO_ONLY) return null
  return (
    <p
      role="note"
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: '14px',
        lineHeight: 1.5,
        color: '#7A4A00',
        backgroundColor: '#FFF4DB',
        border: '1px solid #F2D38A',
        borderRadius: '12px',
        padding: '12px 14px',
        margin: '0 0 24px',
      }}
    >
      <strong>Demo only:</strong> {children}
    </p>
  )
}

export default function ContactPage() {
  const [step, setStep] = useState<Step>('store')
  const [form, setForm] = useState({
    website: '', name: '', email: '',
    platform: '', revenue: '', competitor: '', timeWaster: '', agentNote: '',
    marketingOptIn: false,
  })
  const [leadId] = useState(() =>
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`,
  )
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [agentNote, setAgentNote] = useState<{ name: string; role: string; color: string } | null>(null)

  // Prefill from ?agent=<slug>&intent=audit (the chat button on Musa's page).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const slug = params.get('agent')
    if (slug && params.get('intent') === 'audit' && AGENT_PREFILL[slug]) {
      const agent = getAgentBySlug(slug)
      if (agent) setAgentNote({ name: agent.name, role: agent.role, color: agent.color })
      setForm((f) => ({ ...f, agentNote: AGENT_PREFILL[slug] }))
    }
  }, [])

  // Move focus to the new screen's heading so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (step === 'store') return
    window.scrollTo(0, 0)
    document.getElementById('step-heading')?.focus({ preventScroll: true })
  }, [step])

  const fullPlan = FULL_PLAN.has(form.revenue)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const t = e.target
    const value = t instanceof HTMLInputElement && t.type === 'checkbox' ? t.checked : t.value
    setForm({ ...form, [t.name]: value })
  }

  // Saves the lead. Called at step 1 (so nobody is lost if they leave on the
  // optional step) and again at the end with the extra answers.
  // DEMO_ONLY: makes no request. When the plan engine is live, POST `data`
  // here and move on only after the server confirms.
  async function saveLead(stage: 'store' | 'details', data: typeof form): Promise<boolean> {
    if (DEMO_ONLY) return true
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, id: leadId, stage }),
      })
      return res.ok
    } catch {
      return false
    }
  }

  async function submitStore(e: React.FormEvent) {
    e.preventDefault()
    if (sending) return
    setSending(true)
    setError('')
    const ok = await saveLead('store', form)
    setSending(false)
    if (!ok) {
      setError('We could not send that. Check your connection and try again.')
      return
    }
    setStep('more')
  }

  async function finish(e?: React.FormEvent) {
    e?.preventDefault()
    if (sending) return
    setSending(true)
    // Step 1 already saved the lead, so the optional answers never block the thank-you screen.
    await saveLead('details', form)
    setSending(false)
    setStep('done')
  }

  return (
    <>
      <Nav />
      <main style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-bg)',
        padding: 'clamp(120px, 12vw, 160px) clamp(24px, 5vw, 80px) clamp(80px, 10vw, 120px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
      }}>
        <div style={{ maxWidth: '560px', width: '100%' }}>

          {step === 'store' && (
            <>
              <div style={{ marginBottom: 'clamp(28px, 4vw, 40px)' }}>
                <h1 style={h1}>Get your free AI plan.</h1>
                <p style={lead}>{CALL_PROMISE}</p>
              </div>

              {agentNote && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '14px 16px', marginBottom: '24px', borderRadius: '14px',
                  backgroundColor: `${agentNote.color}10`, border: `1px solid ${agentNote.color}40`,
                  fontFamily: 'var(--font-display)', fontSize: '14px', color: 'var(--color-text)',
                }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: agentNote.color, flexShrink: 0 }} />
                  <span><strong>{agentNote.name}</strong> ({agentNote.role}) will review your ad accounts as part of your plan.</span>
                </div>
              )}

              <form
                onSubmit={submitStore}
                style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
              >
                <div>
                  <label htmlFor="website" style={label}>Your store&apos;s website</label>
                  <input id="website" name="website" type="text" inputMode="url" autoComplete="url"
                    placeholder="yourstore.com" required value={form.website} onChange={handleChange} style={field} />
                </div>
                <div>
                  <label htmlFor="name" style={label}>Your name</label>
                  <input id="name" name="name" type="text" autoComplete="name"
                    required value={form.name} onChange={handleChange} style={field} />
                </div>
                <div>
                  <label htmlFor="email" style={label}>Email for your plan</label>
                  <input id="email" name="email" type="email" autoComplete="email"
                    placeholder="you@yourstore.com" required value={form.email} onChange={handleChange} style={field} />
                </div>
                <div>
                  <label htmlFor="revenue" style={label}>Monthly online sales</label>
                  <select id="revenue" name="revenue" required value={form.revenue} onChange={handleChange} style={{ ...field, appearance: 'none', cursor: 'pointer' }}>
                    <option value="">Choose a range</option>
                    {SALES_RANGES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
                  </select>
                </div>
                {/* Marketing consent (Canada's anti-spam law): optional, never pre-ticked. The plan email always goes out;
                    only people who tick this join the email list (Frank via Iris, Dec 5, 2026). Save marketingOptIn with the lead. */}
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: '14px', lineHeight: 1.5, color: 'var(--color-muted)' }}>
                  <input type="checkbox" name="marketingOptIn" checked={form.marketingOptIn} onChange={handleChange}
                    style={{ width: '18px', height: '18px', marginTop: '2px', flexShrink: 0, accentColor: 'var(--color-accent)' }} />
                  <span>Also send me occasional emails from Frank Media. Unsubscribe anytime.</span>
                </label>
                {error && (
                  <p role="alert" style={{ ...lead, fontSize: '14px', color: '#FF8A8A', margin: 0 }}>{error}</p>
                )}
                <button type="submit" disabled={sending} style={{ ...primaryButton, opacity: sending ? 0.7 : 1 }}>
                  {sending ? 'Sending…' : 'Get my free AI plan'}
                </button>
                <p style={{ ...lead, fontSize: '14px', textAlign: 'center' }}>
                  No call needed.
                </p>
                {/* No postal address or email here (Frank, Dec 5, 2026: "remove the postal address and email from the contact page"). */}
                <p style={{ ...lead, fontSize: '13px', lineHeight: 1.5, textAlign: 'center', margin: 0 }}>
                  <a href="/privacy" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Privacy policy</a>
                </p>
              </form>
            </>
          )}

          {step === 'more' && (
            <>
              <div style={{ marginBottom: 'clamp(28px, 4vw, 36px)' }}>
                <p style={{ ...lead, fontSize: '14px', fontWeight: 600, color: 'var(--color-accent-on-dark)', marginBottom: '12px' }}>
                  Optional
                </p>
                <h1 id="step-heading" tabIndex={-1} style={{ ...h1, fontSize: 'clamp(30px, 4vw, 44px)', outline: 'none' }}>
                  Want a sharper plan?
                </h1>
                <p style={lead}>Three quick answers make your plan more specific. Skip any of them.</p>
              </div>

              <form onSubmit={finish} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <label htmlFor="platform" style={label}>Store platform</label>
                  <select id="platform" name="platform" value={form.platform} onChange={handleChange} style={{ ...field, appearance: 'none', cursor: 'pointer' }}>
                    <option value="">Choose one</option>
                    <option>Shopify</option>
                    <option>WooCommerce</option>
                    <option>Adobe Commerce (Magento)</option>
                    <option>BigCommerce</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="competitor" style={label}>Your main competitor</label>
                  <input id="competitor" name="competitor" type="text" placeholder="theirstore.com"
                    value={form.competitor} onChange={handleChange} style={field} />
                </div>
                <div>
                  <label htmlFor="timeWaster" style={label}>Your biggest time-waster</label>
                  <textarea id="timeWaster" name="timeWaster" rows={3}
                    placeholder="For example: writing product descriptions, answering order emails"
                    value={form.timeWaster} onChange={handleChange} style={{ ...field, resize: 'vertical' }} />
                </div>
                <button type="submit" disabled={sending} style={{ ...primaryButton, opacity: sending ? 0.7 : 1 }}>Make my plan sharper</button>
                <button type="button" onClick={() => finish()} style={{
                  ...primaryButton, marginTop: 0, color: 'var(--color-text)',
                  backgroundColor: 'transparent', border: '1.5px solid rgba(0,0,0,0.18)',
                }}>
                  Skip these
                </button>
              </form>
            </>
          )}

          {step === 'done' && (
            <>
              <DemoNote>nothing was sent. Plans go out once the plan engine and email sender are ready.</DemoNote>
              <div style={{ marginBottom: 'clamp(32px, 4vw, 44px)' }}>
                <h1 id="step-heading" tabIndex={-1} style={{ ...h1, outline: 'none' }}>
                  Frank will send your plan within 24 hours.
                </h1>
                <p style={lead}>It goes to {form.email || 'your inbox'}.</p>
              </div>

              {fullPlan && BOOKING_URL && (
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.14)', paddingTop: 'clamp(28px, 4vw, 40px)' }}>
                <h2 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '22px',
                  letterSpacing: '-0.02em', color: 'var(--color-text)', margin: '0 0 8px',
                }}>
                  Want to walk through it?
                </h2>
                <p style={{ ...lead, fontSize: '16px', marginBottom: '20px' }}>
                  Book a 15-minute call now. Optional.
                </p>
                {BOOKING_URL ? (
                  <iframe
                    src={BOOKING_URL}
                    title="Book a 15-minute call"
                    style={{ border: 0, width: '100%', height: '640px', borderRadius: '16px', backgroundColor: 'var(--color-surface)' }}
                  />
                ) : (
                  <div role="note" style={{
                    border: '2px dashed rgba(43,140,255,0.45)', borderRadius: '16px',
                    backgroundColor: 'rgba(43,140,255,0.04)', padding: '48px 24px', textAlign: 'center',
                    fontFamily: 'var(--font-display)', color: 'var(--color-text)',
                  }}>
                    <strong style={{ display: 'block', fontSize: '16px', marginBottom: '6px' }}>Placeholder: booking calendar goes here</strong>
                    <span style={{ fontSize: '14px', color: 'var(--color-muted)' }}>Google Calendar appointment page, once Frank picks the account. Not for launch.</span>
                  </div>
                )}
              </div>
              )}
            </>
          )}

        </div>
      </main>
      <Footer />
    </>
  )
}
