'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import CallPromise from '@/components/CallPromise'

const auditItems = [
  'We review your current email flows and identify revenue gaps',
  'We audit your SEO and AI search (GEO) visibility vs. competitors',
  'We show you exactly what an agent would do, with specifics, not slides',
  'You decide if you want to move forward. No pressure. No follow-up spam.',
]

export default function FinalCTA() {
  const [hovered, setHovered] = useState(false)

  return (
    <section
      aria-labelledby="final-cta-heading"
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(80px, 10vw, 120px) clamp(24px, 5vw, 80px)',
        textAlign: 'center',
        borderTop: '1px solid #222222',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'clamp(20px, 3vw, 32px)', maxWidth: '1100px', width: '100%' }}
      >
        <h2
          id="final-cta-heading"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(40px, 6vw, 84px)',
            letterSpacing: '-0.035em',
            color: 'var(--color-text)',
            lineHeight: 1.02,
            margin: 0,
            maxWidth: '960px',
            textWrap: 'balance',
          }}
        >
          {/* PLACEHOLDER headline (Frank, Dec 5); final wording after Paige's messaging pick */}
          See what an AI team would do in your business.
        </h2>

        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            color: 'var(--color-muted)',
            maxWidth: '520px',
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          Pick a time for a free 15-minute call. Here&apos;s exactly what happens on it:
        </p>

        {/* Audit breakdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', maxWidth: '520px', textAlign: 'left' }}>
          {auditItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
              style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}
            >
              <span style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)', fontSize: '16px', flexShrink: 0, marginTop: '1px' }}>✓</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)', lineHeight: 1.6 }}>{item}</span>
            </motion.div>
          ))}
        </div>

        <a
          href="/contact"
          aria-label="Book your free 15-minute audit"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: '16px',
            letterSpacing: '-0.01em',
            color: '#fff',
            border: 'none',
            background: 'var(--color-accent)',
            padding: '16px 40px',
            borderRadius: '980px',
            cursor: 'pointer',
            textDecoration: 'none',
            transition: 'opacity 200ms',
            display: 'inline-block',
            marginTop: '8px',
            opacity: hovered ? 0.85 : 1,
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          Book Free Audit
        </a>

        <div style={{ marginTop: '-8px' }}>
          <CallPromise />
        </div>
      </motion.div>
    </section>
  )
}
