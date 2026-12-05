'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import CallPromise from '@/components/CallPromise'

// Example activity only: shows what each agent does, not a client result.
const agents = [
  { label: 'Frank',  avatar: '/Frank.png',  role: 'Founder',          task: 'Reviewed this week\u2019s numbers with your team' },
  { label: 'Emmy',   avatar: '/Emmy.png',   role: 'Email agent',      task: 'Sent the abandoned-cart flow to 1,240 shoppers' },
  { label: 'Musa',   avatar: '/Musa.png',   role: 'Paid search agent', task: 'Paused 3 ads losing money, moved budget to the winner' },
  { label: 'Barry',  avatar: '/Barry.png',  role: 'Social agent',     task: 'Posted today\u2019s product video to Instagram and TikTok' },
  { label: 'Clark',  avatar: '/Clark.png',  role: 'Customer service', task: 'Answered 38 order questions overnight' },
  { label: 'Hannah', avatar: '/Hannah.png', role: 'Content agent',    task: 'Wrote 4 product descriptions in your brand voice' },
  { label: 'Bruce',  avatar: '/Bruce.png',  role: 'SMS agent',        task: 'Sent the weekend offer to your VIP customers' },
  { label: 'Vera',   avatar: '/Vera.png',   role: 'Reviews agent',    task: 'Replied to 12 new reviews, flagged 1 for you' },
  { label: 'Eve',    avatar: '/Evie.png',   role: 'Conversion agent', task: 'Started an A/B test on the checkout button' },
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
        backgroundColor: 'var(--color-bg)',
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
        background: 'radial-gradient(circle, rgba(36,138,61,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Headline */}
      <h1 style={{ margin: 0, maxWidth: '1160px', position: 'relative', zIndex: 2 }}>
        {['We build AI teams', 'that grow your business.'].map((line, i) => (
          <motion.div
            key={line}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 + i * 0.1 }}
            style={{
              display: 'block',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(52px, 8.5vw, 120px)',
              lineHeight: 1.0,
              letterSpacing: '-0.04em',
              color: i === 1 ? 'var(--color-accent)' : 'var(--color-text)',
            }}
          >
            {line}
          </motion.div>
        ))}
      </h1>

      {/* Zero salaries */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.38 }}
        style={{ marginTop: '16px', position: 'relative', zIndex: 2 }}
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
          Our AI teams already help run an{' '}
          <strong style={{ color: 'var(--color-text)', fontWeight: 700 }}>8-figure business across 30+&nbsp;websites</strong>.
          Now we build yours.
        </p>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '15px',
          lineHeight: 1.5,
          color: 'var(--color-muted)',
          letterSpacing: '-0.01em',
          margin: '14px auto 0',
          maxWidth: '560px',
          textWrap: 'balance',
        }}>
          Built by Frank Fitzgerald, an operator who runs marketing and sales teams.{' '}
          <Link href="/about" style={{ color: 'var(--color-accent)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
            Meet Frank
          </Link>
        </p>
      </motion.div>

      {/* CTA row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
        style={{
          marginTop: 'clamp(28px, 4vw, 44px)',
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
            color: '#fff',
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
        <CallPromise />
      </motion.div>

      {/* Overlapping avatar row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.65 }}
        style={{
          marginTop: 'clamp(32px, 5vw, 52px)',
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
                  backgroundColor: '#E8E8ED',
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
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(0,0,0,0.08)',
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
                  color: '#fff',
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

        {/* Label */}
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '13px',
          color: 'var(--color-muted)',
          letterSpacing: '-0.01em',
          margin: 0,
        }}>
          Fully managed agents. Example activity.
        </p>
      </motion.div>
    </section>
  )
}
