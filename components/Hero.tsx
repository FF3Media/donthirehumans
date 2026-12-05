'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import CallPromise, { HERO_PROMISE } from '@/components/CallPromise'

// What each agent does, in plain words. No numbers (Frank, Dec 5, 2026).
// The name shows above the line, so the line starts with the verb.
const agents = [
  { label: 'Frank',  avatar: '/Frank.png',  role: 'Founder',          task: 'Oversees your AI team' },
  { label: 'Emmy',   avatar: '/Emmy.png',   role: 'Email agent',      task: 'Sends your abandoned-cart emails' },
  { label: 'Musa',   avatar: '/Musa.png',   role: 'Paid search agent', task: 'Moves ad budget to the ads that sell' },
  { label: 'Barry',  avatar: '/Barry.png',  role: 'Social agent',     task: 'Posts your product videos every day' },
  { label: 'Michael',  avatar: '/Chris.png',  role: 'Customer service', task: 'Answers order questions overnight' },
  { label: 'Hannah', avatar: '/Hannah.png', role: 'Content agent',    task: 'Writes product pages in your voice' },
  { label: 'Bruce',  avatar: '/Bruce.png',  role: 'SMS agent',        task: 'Texts your offers to your best customers' },
  { label: 'Vera',   avatar: '/Vera.png',   role: 'Reputation management & reviews', task: 'Replies to every new review' },
  { label: 'Eve',    avatar: '/Evie.png',   role: 'Conversion rate optimization', task: 'Finds where shoppers drop off before checkout' },
]

const STEP_MS = 2600

export default function Hero() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(1)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduce || paused) return
    const id = setInterval(() => {
      if (document.hidden) return
      setActive((a) => (a + 1) % agents.length)
    }, STEP_MS)
    return () => clearInterval(id)
  }, [reduce, paused])

  const current = agents[active]

  return (
    <section
      aria-label="Hero"
      style={{
        minHeight: '100vh',
        backgroundColor: 'transparent', // the page color shows through, with the orb behind the words
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: 'clamp(120px, 12vw, 160px) clamp(24px, 5vw, 80px) clamp(80px, 10vw, 120px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle glow */}
      <div style={{
        position: 'absolute',
        top: '40%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 'min(700px, 100vw)',
        height: '700px',
        background: 'radial-gradient(circle, rgba(43,140,255,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Headline */}
      <h1 style={{ margin: 0, maxWidth: '1160px', position: 'relative', zIndex: 2 }}>
        {['We build AI teams', 'that grow your business.'].map((line, i) => (
          <motion.div
            key={line}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.05 }}
            style={{
              display: 'block',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(48px, 7vw, 100px)',
              lineHeight: 1.0,
              letterSpacing: '-0.04em',
              textWrap: 'balance',
              color: i === 1 ? 'var(--color-accent)' : 'var(--color-text)',
            }}
          >
            {line}
          </motion.div>
        ))}
      </h1>

      {/* Zero salaries */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
        style={{ marginTop: 'clamp(20px, 2.2vw, 28px)', position: 'relative', zIndex: 2 }}
      >
        <p style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 500,
          fontSize: 'clamp(18px, 2.2vw, 24px)',
          lineHeight: 1.4,
          color: 'var(--color-muted)',
          letterSpacing: '-0.02em',
          margin: 0,
          maxWidth: '720px',
          textWrap: 'balance',
        }}>
          Proven inside an{' '}
          <strong style={{ color: 'var(--color-text)', fontWeight: 700 }}>8-figure e&#8209;commerce operation running 30+&nbsp;online stores</strong>.
          Now we build yours.
        </p>
      </motion.div>

      {/* CTA row */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.15 }}
        style={{
          marginTop: 'clamp(36px, 4.5vw, 56px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <a
          href="/contact"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: '16px',
            letterSpacing: '-0.01em',
            color: 'var(--color-on-accent)',
            backgroundColor: 'var(--color-accent)',
            border: 'none',
            padding: '16px 32px',
            borderRadius: '980px',
            cursor: 'pointer',
            textDecoration: 'none',
            transition: 'opacity 200ms',
            display: 'inline-block',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85' }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
        >
          Get my free AI plan
        </a>
        <CallPromise text={HERO_PROMISE} />
      </motion.div>

      {/* Overlapping avatar row */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        style={{
          marginTop: 'clamp(44px, 5.5vw, 68px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Avatars */}
        <div
          style={{ display: 'flex', alignItems: 'center', height: '60px' }}
          onMouseLeave={() => setPaused(false)}
        >
          {agents.map((agent, i) => {
            const on = i === active
            return (
              <button
                key={agent.label}
                type="button"
                aria-label={`${agent.label}, ${agent.role}`}
                aria-pressed={on}
                onMouseEnter={() => { setPaused(true); setActive(i) }}
                onFocus={() => { setPaused(true); setActive(i) }}
                onBlur={() => setPaused(false)}
                style={{
                  width: '44px',
                  height: '44px',
                  padding: 0,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2.5px solid var(--color-bg)',
                  boxShadow: on ? '0 0 0 2.5px var(--color-accent)' : 'none',
                  backgroundColor: 'var(--color-dim)',
                  marginLeft: i === 0 ? 0 : '-12px',
                  position: 'relative',
                  zIndex: on ? 99 : agents.length - i,
                  transform: on ? 'translateY(-6px) scale(1.18)' : 'translateY(0) scale(1)',
                  filter: on ? 'none' : 'saturate(0.85)',
                  transition: 'transform 420ms cubic-bezier(.22,1,.36,1), box-shadow 220ms, filter 220ms',
                  cursor: 'pointer',
                }}
              >
                <Image
                  src={agent.avatar}
                  alt=""
                  width={44}
                  height={44}
                  priority
                  style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }}
                />
              </button>
            )
          })}
        </div>

        {/* What the selected agent just did (example) */}
        <div
          aria-live="polite"
          style={{
            minHeight: '58px',
            width: 'min(440px, 90vw)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.label}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 16px',
                borderRadius: '14px',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid rgba(255,255,255,0.11)',
                boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
                textAlign: 'left',
              }}
            >
              <span
                aria-hidden
                style={{
                  flexShrink: 0,
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-on-accent)',
                  fontSize: '13px',
                  lineHeight: '22px',
                  textAlign: 'center',
                  fontWeight: 700,
                }}
              >
                ✓
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '14px', lineHeight: 1.35, color: 'var(--color-text)' }}>
                <strong style={{ fontWeight: 600 }}>{current.label}</strong>
                <span style={{ color: 'var(--color-muted)' }}> · {current.role}</span>
                <br />
                {current.task}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

      </motion.div>
    </section>
  )
}
