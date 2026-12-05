'use client'

// MOCKUP ONLY (Frank, Dec 5, 2026: two hero options to compare). Same words, button and promise as the
// homepage hero (components/Hero.tsx); only the layout and the visual change. Not used on the homepage.
import { motion } from 'framer-motion'
import CallPromise, { HERO_PROMISE } from '@/components/CallPromise'

export default function HeroCopy({ align = 'center', size = 'clamp(48px, 7vw, 100px)' }: { align?: 'center' | 'left'; size?: string }) {
  const items = align === 'left' ? 'flex-start' : 'center'
  return (
    <div className="hero-copy" style={{ display: 'flex', flexDirection: 'column', alignItems: items, textAlign: align, position: 'relative', zIndex: 2 }}>
      <h1 style={{ margin: 0, maxWidth: '1160px' }}>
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
              fontSize: size,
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

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.38 }}
        style={{
          marginTop: 'clamp(20px, 2.2vw, 28px)',
          marginBottom: 0,
          fontFamily: 'var(--font-display)',
          fontWeight: 500,
          fontSize: 'clamp(18px, 2.2vw, 24px)',
          lineHeight: 1.4,
          color: 'var(--color-muted)',
          letterSpacing: '-0.02em',
          maxWidth: '720px',
          textWrap: 'balance',
        }}
      >
        Proven inside an{' '}
        <strong style={{ color: 'var(--color-text)', fontWeight: 700 }}>8-figure e&#8209;commerce operation running 30+&nbsp;online stores</strong>.
        Now we build yours.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
        style={{ marginTop: 'clamp(32px, 4vw, 48px)', display: 'flex', flexDirection: 'column', alignItems: items }}
      >
        <a
          href="/contact"
          className="hero-cta"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: '16px',
            letterSpacing: '-0.01em',
            color: '#fff',
            backgroundColor: 'var(--color-accent)',
            padding: '16px 32px',
            borderRadius: '980px',
            textDecoration: 'none',
            display: 'inline-block',
          }}
        >
          Get my free AI plan
        </a>
        <CallPromise text={HERO_PROMISE} align={align} />
      </motion.div>
    </div>
  )
}
