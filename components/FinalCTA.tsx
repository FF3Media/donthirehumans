'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const callSteps = [
  'Our agents check your store: conversion, search, emails, ads and reviews',
  'Within the hour you get a one-page plan: 3 places AI would save you time and money',
  'Use the plan yourself, or let our agents do the work. No pressure, no follow-up spam.',
]

export default function FinalCTA() {
  const [hovered, setHovered] = useState(false)

  return (
    <section
      aria-labelledby="final-cta-heading"
      style={{
        backgroundColor: 'var(--color-band)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(72px, 8vw, 96px) clamp(24px, 5vw, 80px)',
        textAlign: 'center',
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
            fontWeight: 800,
            fontSize: 'clamp(36px, 5.5vw, 72px)',
            letterSpacing: '-0.04em',
            color: '#fff',
            lineHeight: 1.02,
            margin: 0,
            maxWidth: '1060px',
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
            color: 'rgba(255,255,255,0.6)',
            maxWidth: '520px',
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          Here&apos;s exactly what you get:
        </p>

        {/* What you get */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', maxWidth: '520px', textAlign: 'left' }}>
          {callSteps.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
              style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}
            >
              <span style={{ color: 'var(--color-accent-on-dark)', fontFamily: 'var(--font-display)', fontSize: '16px', flexShrink: 0, marginTop: '1px' }}>✓</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '16px', color: 'rgba(255,255,255,0.85)', lineHeight: 1.6 }}>{item}</span>
            </motion.div>
          ))}
        </div>

        <a
          href="/contact"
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
          Get my free AI plan
        </a>

      </motion.div>
    </section>
  )
}
