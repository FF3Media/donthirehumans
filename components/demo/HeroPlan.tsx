'use client'

// MOCKUP ONLY (Frank, Dec 5, 2026): hero option A, a sample AI plan card as the visual.
// Sample content, no numbers or dollar figures, clearly tagged "Sample plan".
import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import HeroCopy from '@/components/demo/HeroCopy'

const findings = [
  { title: 'Abandoned-cart emails missing', agent: 'Emmy', avatar: '/Emmy.png', action: 'Emmy builds reminder emails that bring shoppers back to their cart.' },
  { title: 'Ads paying for searches that don’t sell', agent: 'Musa', avatar: '/Musa.png', action: 'Musa cuts those searches and moves the budget to ads that sell.' },
  { title: 'Customer questions answered too slowly', agent: 'Michael', avatar: '/Chris.png', action: 'Michael answers order and return questions day and night.' },
]

function PlanCard() {
  return (
    <div style={{
      backgroundColor: '#fff',
      border: '1px solid rgba(0,0,0,0.08)',
      borderRadius: '20px',
      boxShadow: '0 30px 60px -20px rgba(0,0,0,0.18), 0 8px 20px -8px rgba(0,0,0,0.08)',
      padding: 'clamp(22px, 2.4vw, 32px)',
      textAlign: 'left',
      fontFamily: 'var(--font-display)',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', paddingBottom: '18px', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <div>
          <div style={{ fontSize: '13px', color: 'var(--color-muted)', letterSpacing: '-0.01em', marginBottom: '4px' }}>Frank Media</div>
          <div style={{ fontSize: 'clamp(18px, 1.6vw, 22px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--color-text)' }}>
            AI plan for yourstore.com
          </div>
        </div>
        <span style={{
          flexShrink: 0,
          fontSize: '12px',
          fontWeight: 600,
          color: 'var(--color-accent)',
          backgroundColor: 'rgba(26,122,53,0.08)',
          border: '1px solid rgba(26,122,53,0.2)',
          borderRadius: '999px',
          padding: '4px 10px',
        }}>
          Sample plan
        </span>
      </div>

      {/* Findings */}
      <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {findings.map((f, i) => (
          <li key={f.title} style={{ display: 'flex', gap: '14px', padding: '18px 0', borderBottom: i < findings.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}>
            <span aria-hidden style={{
              flexShrink: 0, width: '24px', height: '24px', borderRadius: '50%',
              backgroundColor: 'var(--color-accent)', color: '#fff', fontSize: '13px', fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '1px',
            }}>✓</span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '16px', fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--color-text)', lineHeight: 1.35 }}>{f.title}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-muted)', margin: '8px 0 4px' }}>What your AI team would do</div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <Image src={f.avatar} alt="" width={22} height={22} priority
                  style={{ borderRadius: '50%', flexShrink: 0, marginTop: '1px', imageRendering: 'pixelated', backgroundColor: '#E8E8ED' }} />
                <span style={{ fontSize: '14px', lineHeight: 1.5, color: 'var(--color-text)' }}>{f.action}</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function HeroPlan() {
  const reduce = useReducedMotion()
  return (
    <section
      aria-label="Hero"
      className="hero-plan"
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(120px, 12vw, 160px) clamp(24px, 5vw, 80px) clamp(80px, 10vw, 120px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="hero-plan-grid">
        <HeroCopy align="left" size="clamp(44px, 4.8vw, 72px)" />
        <motion.div
          className="hero-plan-card"
          initial={reduce ? false : { opacity: 0, y: 24, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: 2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
        >
          <PlanCard />
        </motion.div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .hero-plan-grid { width: 100%; max-width: 1280px; display: grid; grid-template-columns: 1.4fr 1fr; gap: clamp(40px, 5vw, 80px); align-items: center; }
        .hero-plan-card { max-width: 460px; width: 100%; justify-self: end; }
        @media (max-width: 900px) {
          .hero-plan-grid { grid-template-columns: 1fr; justify-items: center; }
          .hero-plan .hero-copy { align-items: center !important; text-align: center !important; }
          .hero-plan .hero-copy > div { align-items: center !important; }
          .hero-plan .hero-copy p { margin-left: auto !important; margin-right: auto !important; text-align: center !important; }
          .hero-plan-card { justify-self: center; transform: rotate(1deg) !important; }
        }
      ` }} />
    </section>
  )
}
