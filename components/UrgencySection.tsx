'use client'

import { motion } from 'framer-motion'

// Leaders running lean with AI (Frank, Dec 5, 2026: "Yeah, go with the 3.").
// Quotes and links: Frank Media/website/_shared/lean-stats-candidates.md. Primary sources only.
// Framing: the leaders are pulling away; never claim every company does this.

type Source = { label: string; title: string; href: string }
type Stat = {
  value: string
  // Second fact shown beside the number (Shopify: two facts side by side, no cause implied).
  aside?: string[]
  label: string
  sources: Source[]
}

const stats: Stat[] = [
  {
    // 10-K: "As of December 31, 2025, Shopify had approximately 7,600 employees worldwide." (2024: ~8,100.) Revenue up 30%.
    // Memo: "Before asking for more Headcount and resources, teams must demonstrate why they cannot get what they want done using AI."
    // The 10-K does not say AI caused the drop: show the facts side by side, nothing more.
    value: '+30%',
    aside: ['revenue in 2025,', '500 fewer staff'],
    label: 'CEO memo: before asking for more headcount, show why AI can\u2019t do it.',
    sources: [
      { label: 'Shopify', title: 'Shopify 2025 annual report (10-K), filed Feb 11, 2026', href: 'https://www.sec.gov/Archives/edgar/data/1594805/000159480526000007/shop-20251231.htm' },
      { label: 'CEO memo', title: 'Tobi L\u00fctke, "Reflexive AI usage is now a baseline expectation at Shopify," Apr 7, 2025', href: 'https://x.com/tobi/status/1909251946235437514' },
    ],
  },
  {
    // "Klarna continues to transform its cost structure through AI-enabled productivity. Revenue per employee reached
    // $1.24 million, up 3.6 times since 2022 as headcount declined 49%..."
    value: '$1.24M',
    label: 'revenue per Klarna employee, up 3.6x since 2022 as headcount fell 49%',
    sources: [
      { label: 'Klarna', title: 'Klarna Group plc, Q4 2025 results, Feb 19, 2026', href: 'https://s205.q4cdn.com/644747736/files/doc_earnings/2025/q4/earnings-result/Q4-25-Klarna-Group-plc-Press-Release.pdf' },
    ],
  },
  {
    // "Forty percent of respondents from large organizations (those with annual revenues of more than $1 billion)
    // report scaling AI agents, up from 27 percent last year."
    value: '40%',
    label: 'of $1B+ companies are scaling AI agents, up from 27% a year earlier',
    sources: [
      { label: 'McKinsey', title: 'McKinsey, The state of AI in 2026, Aug 25, 2026', href: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai' },
    ],
  },
]

export default function UrgencySection() {
  return (
    <section
      aria-label="Urgency"
      style={{
        backgroundColor: 'var(--color-band)',
        padding: 'clamp(72px, 8vw, 96px) clamp(24px, 5vw, 80px)',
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
        width: 'min(700px, 100vw)',
        height: '400px',
        background: 'radial-gradient(ellipse, rgba(43,140,255,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1080px', margin: '0 auto', position: 'relative' }}>

        {/* Eyebrow + heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(40px, 5vw, 56px)' }}
        >
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(36px, 5.5vw, 72px)',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: '#fff',
            marginBottom: '24px',
          }}>
            AI is making your competitors{' '}
            <span style={{ color: 'var(--color-accent-on-dark)' }}>lethally lean.</span>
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
            The leaders already run leaner with AI. Most brands haven&apos;t started yet. That&apos;s your opening.
          </p>
        </motion.div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: 'clamp(40px, 4.2vw, 52px)' }}>
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 'clamp(40px, 4.2vw, 52px)',
                  letterSpacing: '-0.04em',
                  color: 'var(--color-accent-on-dark)',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}>
                  {stat.value}
                </span>
                {stat.aside && (
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: '14px',
                    lineHeight: 1.3,
                    color: 'rgba(255,255,255,0.85)',
                    letterSpacing: '-0.01em',
                  }}>
                    {stat.aside.map((line) => <span key={line} style={{ display: 'block', whiteSpace: 'nowrap' }}>{line}</span>)}
                  </span>
                )}
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(13px, 1.15vw, 15px)',
                color: 'rgba(255,255,255,0.7)',
                letterSpacing: '-0.01em',
                lineHeight: 1.45,
                minHeight: '2.9em',
              }}>
                {stat.label}
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.01em',
                whiteSpace: 'nowrap',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                paddingTop: '12px',
                marginTop: 'auto',
              }}>
                {stat.sources.map((src, j) => (
                  <span key={src.href}>
                    {j > 0 && ' \u00b7 '}
                    <a href={src.href} target="_blank" rel="noopener noreferrer" title={src.title}
                      style={{ color: 'inherit', textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,0.25)', textUnderlineOffset: '3px' }}>
                      {src.label}
                    </a>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>


        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          style={{ textAlign: 'center' }}
        >
          <a
            href="/contact"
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
            Get my free AI plan
          </a>
        </motion.div>

      </div>
    </section>
  )
}
