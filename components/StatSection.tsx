'use client'

import { motion } from 'framer-motion'

// Two columns side-by-side: what brands typically spend on a marketing team
// vs. what they'd spend with Frank Media. No counters, no row stagger —
// one calm fade-in for the whole block. The arithmetic does the work.

type Row = { label: string; cost: number }

const TRADITIONAL: Row[] = [
  { label: 'Head of Marketing / CMO (fractional)', cost: 12000 },
  { label: 'Content team (freelance)', cost: 7500 },
  { label: 'Email marketing manager', cost: 6000 },
  { label: 'SEO agency retainer', cost: 5500 },
  { label: 'Paid social manager', cost: 5500 },
  { label: 'Klaviyo partner agency', cost: 4500 },
  { label: 'Analytics & reporting', cost: 3000 },
  { label: 'Tools & software stack', cost: 3000 },
]

const FRANK: Row[] = [
  { label: 'Email Agent', cost: 1200 },
  { label: 'Paid Search Agent', cost: 1200 },
  { label: 'SEO Agent', cost: 1200 },
  { label: 'CRO Agent', cost: 1200 },
]

const TRAD_TOTAL = TRADITIONAL.reduce((s, r) => s + r.cost, 0)
const FRANK_TOTAL = FRANK.reduce((s, r) => s + r.cost, 0)
const SAVINGS = TRAD_TOTAL - FRANK_TOTAL

const vp = { once: true, margin: '-100px' as const }

export default function StatSection() {
  return (
    <section
      aria-label="Cost comparison: traditional marketing team vs Frank Media"
      style={{
        width: '100%',
        backgroundColor: 'var(--color-bg)',
        padding: 'clamp(80px, 12vw, 140px) clamp(24px, 5vw, 80px)',
        borderTop: '1px solid #222222',
        borderBottom: '1px solid #222222',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(48px, 7vw, 80px)' }}
        >
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '11px',
            color: 'var(--color-muted)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '20px',
          }}>
            The math is uncomfortable
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(32px, 5vw, 56px)',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: 'var(--color-text)',
            margin: 0,
            maxWidth: '720px',
            marginInline: 'auto',
          }}>
            Same coverage.{' '}
            <span style={{ color: 'var(--color-accent)' }}>90% less.</span>
          </h2>
        </motion.div>

        {/* Two columns */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(20px, 3vw, 32px)',
            alignItems: 'stretch',
          }}
        >
          {/* LEFT: traditional */}
          <Column
            label="What you spend now"
            total={TRAD_TOTAL}
            rows={TRADITIONAL}
            tone="muted"
          />

          {/* RIGHT: Frank Media */}
          <Column
            label="With Frank Media"
            total={FRANK_TOTAL}
            rows={FRANK}
            tone="accent"
          />
        </motion.div>

        {/* Savings */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            textAlign: 'center',
            marginTop: 'clamp(40px, 6vw, 64px)',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(20px, 2.4vw, 28px)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--color-text)',
            margin: 0,
          }}>
            Save{' '}
            <span style={{ color: 'var(--color-accent)' }}>
              ${SAVINGS.toLocaleString()}
            </span>{' '}
            every month.
          </p>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '13px',
            color: 'var(--color-muted)',
            marginTop: '10px',
            letterSpacing: '0.02em',
          }}>
            No retainer. No headcount. No contracts.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function Column({
  label,
  total,
  rows,
  tone,
}: {
  label: string
  total: number
  rows: Row[]
  tone: 'muted' | 'accent'
}) {
  const isAccent = tone === 'accent'
  return (
    <div
      style={{
        backgroundColor: isAccent
          ? 'rgba(36,138,61,0.06)'
          : 'rgba(255,255,255,0.02)',
        border: `1px solid ${isAccent ? 'rgba(36,138,61,0.3)' : '#222222'}`,
        borderRadius: '20px',
        padding: 'clamp(24px, 3.5vw, 40px)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '11px',
        color: isAccent ? 'var(--color-accent)' : 'var(--color-muted)',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        margin: '0 0 16px',
        fontWeight: 600,
      }}>
        {label}
      </p>

      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(48px, 6vw, 72px)',
        lineHeight: 1,
        letterSpacing: '-0.03em',
        fontWeight: 700,
        color: isAccent ? 'var(--color-accent)' : 'var(--color-text)',
        marginBottom: '4px',
      }}>
        ${total.toLocaleString()}
      </div>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '12px',
        color: 'var(--color-muted)',
        letterSpacing: '0.04em',
        margin: '0 0 24px',
      }}>
        / month
      </p>

      <div style={{
        borderTop: `1px solid ${isAccent ? 'rgba(36,138,61,0.2)' : '#222222'}`,
      }}>
        {rows.map((row) => (
          <div
            key={row.label}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              padding: '12px 0',
              borderBottom: `1px solid ${isAccent ? 'rgba(36,138,61,0.15)' : '#1c1c1c'}`,
            }}
          >
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '13px',
              color: 'var(--color-text)',
              letterSpacing: '-0.005em',
            }}>
              {row.label}
            </span>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '13px',
              color: 'var(--color-muted)',
              flexShrink: 0,
              fontVariantNumeric: 'tabular-nums',
            }}>
              ${row.cost.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
