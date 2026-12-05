'use client'

import { useState, useEffect } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getAgentBySlug } from '@/lib/agents'

// BOOKING CALENDAR SLOT: paste Frank's Google Calendar appointment booking
// page link here (Iris is sending it). Empty = the marked placeholder shows.
const BOOKING_URL = ''

// Per-agent audit prefill copy. Add an entry as each agent's connector
// stack goes live. Currently: Musa only.
const AUDIT_PREFILL: Record<string, string> = {
  'paid-search-agent': "I'd like Musa to run a free paid-media audit. Please connect to my Google Ads, GA4, and Meta Ads accounts and send back the breakdown.",
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', brand: '', revenue: '', message: '' })
  const [auditAgent, setAuditAgent] = useState<{ name: string; role: string; color: string } | null>(null)

  // Prefill from ?agent=<slug>&intent=audit (used by chat audit CTA).
  // Read from window to avoid the useSearchParams Suspense requirement.
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const slug = params.get('agent')
    const intent = params.get('intent')
    if (slug && intent === 'audit' && AUDIT_PREFILL[slug]) {
      const agent = getAgentBySlug(slug)
      if (agent) setAuditAgent({ name: agent.name, role: agent.role, color: agent.color })
      setForm((f) => f.message ? f : { ...f, message: AUDIT_PREFILL[slug] })
    }
  }, [])

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(false)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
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

          {!submitted ? (
            <>
              {auditAgent && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '14px 16px', marginBottom: '24px',
                  borderRadius: '14px',
                  backgroundColor: `${auditAgent.color}10`,
                  border: `1px solid ${auditAgent.color}40`,
                }}>
                  <span style={{
                    width: '8px', height: '8px', borderRadius: '50%',
                    backgroundColor: auditAgent.color, flexShrink: 0,
                  }} />
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '13px',
                    color: 'var(--color-text)',
                    letterSpacing: '-0.01em',
                  }}>
                    <strong>{auditAgent.name}</strong> ({auditAgent.role}) will run your audit. Just fill in your details below.
                  </span>
                </div>
              )}
              <div style={{ marginBottom: 'clamp(32px, 4vw, 48px)' }}>
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 500,
                  fontSize: '12px',
                  color: 'var(--color-muted)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}>
                  Free 15-minute call
                </p>
                <h1 style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 'clamp(36px, 5vw, 56px)',
                  letterSpacing: '-0.04em',
                  lineHeight: 1.05,
                  color: 'var(--color-text)',
                  marginBottom: '16px',
                }}>
                  Let&apos;s see what your brand is leaving on the table.
                </h1>
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: 'clamp(15px, 1.5vw, 17px)',
                  color: 'var(--color-muted)',
                  lineHeight: 1.6,
                  letterSpacing: '-0.01em',
                }}>
                  Pick a time below. We show you where AI would save you time and money.
                </p>
              </div>

              {/* Booking calendar (Google Calendar appointment page) */}
              <div id="book" style={{ marginBottom: 'clamp(40px, 5vw, 56px)' }}>
                {BOOKING_URL ? (
                  <iframe
                    src={BOOKING_URL}
                    title="Book your free 15-minute call"
                    style={{ border: 0, width: '100%', height: '640px', borderRadius: '16px', backgroundColor: 'var(--color-surface)' }}
                  />
                ) : (
                  <div
                    role="note"
                    style={{
                      border: '2px dashed rgba(26,122,53,0.45)',
                      borderRadius: '16px',
                      backgroundColor: 'rgba(26,122,53,0.04)',
                      padding: '48px 24px',
                      textAlign: 'center',
                      fontFamily: 'var(--font-display)',
                      color: 'var(--color-text)',
                    }}
                  >
                    <strong style={{ display: 'block', fontSize: '16px', marginBottom: '6px' }}>Placeholder: booking calendar goes here</strong>
                    <span style={{ fontSize: '14px', color: 'var(--color-muted)' }}>Google Calendar appointment page, link to come. Not for launch.</span>
                  </div>
                )}
              </div>

              <div style={{ borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: 'clamp(28px, 4vw, 40px)', marginBottom: '20px' }}>
                <h2 style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '22px',
                  letterSpacing: '-0.02em',
                  color: 'var(--color-text)',
                  margin: '0 0 8px',
                }}>
                  No time that works?
                </h2>
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '16px',
                  color: 'var(--color-muted)',
                  lineHeight: 1.6,
                  margin: 0,
                }}>
                  Leave your details and we&apos;ll email you a link to book your 15-minute call.
                </p>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                {[
                  { name: 'name', label: 'Your name', type: 'text', placeholder: 'Your name' },
                  { name: 'email', label: 'Email address', type: 'email', placeholder: 'frank@yourbrand.com' },
                  { name: 'brand', label: 'Brand name', type: 'text', placeholder: 'Your Brand' },
                ].map(field => (
                  <div key={field.name}>
                    <label style={{
                      display: 'block',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 500,
                      fontSize: '13px',
                      color: 'var(--color-text)',
                      letterSpacing: '-0.01em',
                      marginBottom: '8px',
                    }}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={form[field.name as keyof typeof form]}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        fontFamily: 'var(--font-display)',
                        fontSize: '15px',
                        color: 'var(--color-text)',
                        backgroundColor: 'var(--color-surface)',
                        border: '1px solid rgba(0,0,0,0.1)',
                        borderRadius: '12px',
                        padding: '14px 16px',
                        outline: 'none',
                        letterSpacing: '-0.01em',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>
                ))}

                <div>
                  <label style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    fontSize: '13px',
                    color: 'var(--color-text)',
                    letterSpacing: '-0.01em',
                    marginBottom: '8px',
                  }}>
                    Annual revenue range
                  </label>
                  <select
                    name="revenue"
                    value={form.revenue}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      fontFamily: 'var(--font-display)',
                      fontSize: '15px',
                      color: form.revenue ? 'var(--color-text)' : 'var(--color-muted)',
                      backgroundColor: 'var(--color-surface)',
                      border: '1px solid rgba(0,0,0,0.1)',
                      borderRadius: '12px',
                      padding: '14px 16px',
                      outline: 'none',
                      letterSpacing: '-0.01em',
                      boxSizing: 'border-box',
                      appearance: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="" disabled>Select range</option>
                    <option value="under-500k">Under $500k</option>
                    <option value="500k-1m">$500k to $1M</option>
                    <option value="1m-5m">$1M to $5M</option>
                    <option value="5m-10m">$5M to $10M</option>
                    <option value="10m+">$10M+</option>
                  </select>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    fontSize: '13px',
                    color: 'var(--color-text)',
                    letterSpacing: '-0.01em',
                    marginBottom: '8px',
                  }}>
                    Anything else we should know? (optional)
                  </label>
                  <textarea
                    name="message"
                    placeholder="Current team size, biggest pain points, channels you want to improve..."
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    style={{
                      width: '100%',
                      fontFamily: 'var(--font-display)',
                      fontSize: '15px',
                      color: 'var(--color-text)',
                      backgroundColor: 'var(--color-surface)',
                      border: '1px solid rgba(0,0,0,0.1)',
                      borderRadius: '12px',
                      padding: '14px 16px',
                      outline: 'none',
                      letterSpacing: '-0.01em',
                      boxSizing: 'border-box',
                      resize: 'vertical',
                    }}
                  />
                </div>

                {error && (
                  <p style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '13px',
                    color: 'rgba(200,50,50,0.9)',
                    letterSpacing: '-0.01em',
                  }}>
                    Something went wrong. Please try again or email us at ff@ff3media.com
                  </p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  style={{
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
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.6 : 1,
                    width: '100%',
                    transition: 'opacity 200ms',
                  }}
                >
                  {loading ? 'Sending...' : 'Send my details'}
                </button>

              </form>
            </>
          ) : (
            <div style={{ textAlign: 'center', paddingTop: '48px' }}>
              <div style={{ fontSize: '48px', marginBottom: '24px' }}>✓</div>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(28px, 4vw, 40px)',
                letterSpacing: '-0.03em',
                color: 'var(--color-text)',
                marginBottom: '16px',
              }}>
                Thanks. Your details are in.
              </h2>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: '17px',
                color: 'var(--color-muted)',
                lineHeight: 1.6,
                letterSpacing: '-0.01em',
              }}>
                We&apos;ll email you a link to book your free 15-minute call, where we show you where AI would save you time and money.
              </p>
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  )
}
