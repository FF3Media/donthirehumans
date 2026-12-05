'use client'

import { motion } from 'framer-motion'

const vp = { once: true, margin: '-80px' as const }

// Official logos, shown in one color at one height (Frank, Dec 5, 2026).
// mark: icon-only logo, shown with the product name; wordmark: logo already spells the name.
type Logo = { name: string; file: string; kind: 'mark' | 'wordmark'; suffix?: string; alt?: string; h?: number }
const storePlatforms: Logo[] = [
  { name: 'Shopify', file: 'shopify', kind: 'mark' },
  { name: 'WooCommerce', file: 'woocommerce', kind: 'wordmark', h: 26 },
  { name: 'WordPress', file: 'wordpress', kind: 'mark' },
]
const tools: Logo[] = [
  { name: 'Klaviyo', file: 'klaviyo', kind: 'wordmark', h: 22 },
  { name: 'Google Analytics', file: 'googleanalytics', kind: 'mark' },
  { name: 'Google Ads', file: 'googleads', kind: 'mark' },
  { name: 'Meta Ads', file: 'meta', kind: 'mark' },
]

function LogoItem({ logo }: { logo: Logo }) {
  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: '10px', height: '36px', listStyle: 'none' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/logos/${logo.file}.svg`}
        alt={logo.kind === 'mark' ? '' : logo.alt ?? logo.name}
        style={{
          height: `${logo.h ?? (logo.kind === 'mark' ? 26 : 24)}px`,
          width: 'auto',
          filter: 'brightness(0) invert(1)',
          opacity: 0.85,
        }}
      />
      {(logo.kind === 'mark' || logo.suffix) && (
        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: '18px',
          letterSpacing: '-0.02em',
          color: 'rgba(255,255,255,0.85)',
          whiteSpace: 'nowrap',
        }}>
          {logo.kind === 'mark' ? logo.name : logo.suffix}
        </span>
      )}
    </li>
  )
}

export default function IntegrationsSection() {
  return (
    <section
      aria-label="Integrations"
      style={{
        backgroundColor: 'var(--color-band)',
        padding: 'clamp(72px, 8vw, 96px) clamp(24px, 5vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(40px, 5vw, 56px)' }}
        >
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(36px, 5.5vw, 72px)',
            letterSpacing: '-0.04em',
            lineHeight: 1.0,
            color: '#fff',
            marginBottom: '20px',
          }}>
            Works with the tools
            <br />
            <span style={{ color: 'var(--color-accent-on-dark)' }}>you already run on.</span>
          </h2>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(16px, 1.5vw, 18px)',
            color: 'rgba(255,255,255,0.6)',
            lineHeight: 1.6,
            maxWidth: '560px',
            margin: '0 auto',
          }}>
            Connect once. Your agents read live data from your store and tools, spot what&apos;s working and what isn&apos;t, and make the changes.
          </p>
        </motion.div>

        {/* One logo block: store platforms first, then marketing tools */}
        <ul aria-label="Platforms and tools we work with" style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 'clamp(20px, 3.2vw, 44px)',
          rowGap: '22px',
          maxWidth: '660px',
          padding: 0,
          margin: '0 auto',
        }}>
          {[...storePlatforms, ...tools].map((l) => <LogoItem key={l.file} logo={l} />)}
        </ul>

      </div>
    </section>
  )
}
