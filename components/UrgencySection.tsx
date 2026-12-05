'use client'

import { motion } from 'framer-motion'

// Real, citable stats. Every number links to a primary source so a skeptical
// CMO can verify it. Bias toward 2024–2026 figures from outlets a buyer
// actually trusts (HubSpot, Meta, Leonis Capital, DTC industry survey).

type Stat = {
  value: string
  label: string
  sourceLabel: string
  sourceHref: string
}

const stats: Stat[] = [
  {
    value: '93%',
    label: 'of DTC brands are already using AI in their marketing stack',
    sourceLabel: 'DirectToConsumer.co, 2025',
    sourceHref:
      'https://www.directtoconsumer.co/partnerships/ai-in-dtc-marketing',
  },
  {
    value: '5.7×',
    label:
      'higher revenue per employee at top AI-native companies vs leading SaaS firms ($3.48M vs $610K)',
    sourceLabel: 'Leonis Capital AI 100, 2025',
    sourceHref: 'https://www.leoniscap.com/research/the-leonis-ai-100',
  },
  {
    value: '22%',
    label:
      'higher ROAS on AI-optimized Meta campaigns vs standard setup — and that gap is widening',
    sourceLabel: 'Meta Advantage+, 2025',
    sourceHref: 'https://coinis.com/blog/meta-advantage-plus-ai-ads-updates-2025',
  },
]

export default function UrgencySection() {
  return (
    <section
      aria-label="Urgency"
      style={{
        backgroundColor: '#0A0A0A',
        padding: 'clamp(80px, 10vw, 120px) clamp(24px, 5vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle green glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '700px',
        height: '400px',
        background: 'radial-gradient(ellipse, rgba(36,138,61,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '960px', margin: '0 auto', position: 'relative' }}>

        {/* Eyebrow + heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(40px, 5vw, 56px)' }}
        >
          <span style={{
            display: 'inline-block',
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: '12px',
            color: 'var(--color-accent)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}>
            The shift is already happening
          </span>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(36px, 6vw, 80px)',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: '#fff',
            marginBottom: '24px',
          }}>
            AI is making your competitors{' '}
            <span style={{ color: 'var(--color-accent)' }}>lethally lean.</span>
          </h2>

          <p style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(16px, 1.6vw, 20px)',
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.55,
            letterSpacing: '-0.01em',
            maxWidth: '640px',
            margin: '0 auto',
          }}>
            While you carry headcount, salaries, and turnover, the brand next to you ships more campaigns with fewer people. The numbers aren&apos;t close.
          </p>
        </motion.div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 'clamp(16px, 2vw, 24px)',
          marginBottom: 'clamp(32px, 4vw, 48px)',
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                backgroundColor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding: 'clamp(24px, 3vw, 32px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(40px, 4.5vw, 56px)',
                letterSpacing: '-0.04em',
                color: 'var(--color-accent)',
                lineHeight: 1,
              }}>
                {stat.value}
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(13px, 1.15vw, 15px)',
                color: 'rgba(255,255,255,0.7)',
                letterSpacing: '-0.01em',
                lineHeight: 1.45,
                flex: 1,
              }}>
                {stat.label}
              </div>
              <a
                href={stat.sourceHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.35)',
                  letterSpacing: '0.02em',
                  textDecoration: 'none',
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                  paddingTop: '12px',
                  marginTop: '4px',
                }}
              >
                Source: {stat.sourceLabel} ↗
              </a>
            </motion.div>
          ))}
        </div>

        {/* Lean-team callout — concrete, not abstract */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          style={{
            backgroundColor: 'rgba(36,138,61,0.06)',
            border: '1px solid rgba(36,138,61,0.25)',
            borderRadius: '16px',
            padding: 'clamp(20px, 2.5vw, 28px) clamp(24px, 3vw, 36px)',
            marginBottom: 'clamp(40px, 5vw, 56px)',
            textAlign: 'center',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(15px, 1.4vw, 17px)',
            fontWeight: 500,
            color: 'rgba(255,255,255,0.85)',
            letterSpacing: '-0.01em',
            lineHeight: 1.5,
            margin: 0,
          }}>
            Midjourney does <strong style={{ color: 'var(--color-accent)' }}>$500M+ ARR with ~40 people</strong>. Cursor crossed <strong style={{ color: 'var(--color-accent)' }}>$500M ARR with under 50</strong>. The lean-team era isn&apos;t coming. It&apos;s here.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          style={{ textAlign: 'center' }}
        >
          <a
            href="#final-cta-heading"
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '16px',
              letterSpacing: '-0.01em',
              color: '#fff',
              backgroundColor: 'var(--color-accent)',
              padding: '16px 36px',
              borderRadius: '980px',
              textDecoration: 'none',
            }}
          >
            Get your agents today
          </a>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '13px',
            color: 'rgba(255,255,255,0.3)',
            marginTop: '14px',
            letterSpacing: '-0.01em',
          }}>
            Starts at $1,200/mo. Live in 7 days.
          </p>
        </motion.div>

      </div>
    </section>
  )
}
