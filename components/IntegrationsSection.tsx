'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const integrations = [
  {
    id: 'shopify',
    name: 'Shopify',
    color: '#96BF48',
    description: 'Reads orders, revenue, product performance, and customer LTV. Triggers flows based on purchase behavior in real time.',
    actions: ['Read revenue & orders', 'Trigger post-purchase flows', 'Identify top/bottom SKUs', 'Segment by purchase history'],
  },
  {
    id: 'klaviyo',
    name: 'Klaviyo',
    color: '#F7C948',
    description: 'Reads campaign performance, flow revenue, and list health. Rewrites subject lines, adjusts send times, and deploys new flows.',
    actions: ['Read open & click rates', 'Rewrite underperforming copy', 'Deploy and edit flows', 'Manage list segments'],
  },
  {
    id: 'ga4',
    name: 'Google Analytics',
    color: '#F9AB00',
    description: 'Reads traffic sources, conversion paths, and drop-off points. Identifies exactly where revenue is being lost.',
    actions: ['Read traffic & conversions', 'Identify drop-off pages', 'Track channel attribution', 'Monitor goal completions'],
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    color: '#4285F4',
    description: 'Reads campaign ROAS, keyword performance, and wasted spend. Adjusts bids, pauses underperformers, scales winners.',
    actions: ['Read ROAS & spend data', 'Pause underperforming ads', 'Adjust keyword bids', 'Scale winning campaigns'],
  },
  {
    id: 'meta',
    name: 'Meta Ads',
    color: '#0866FF',
    description: 'Reads ad performance across Facebook and Instagram. Tests creatives, adjusts budgets, and kills losing ad sets automatically.',
    actions: ['Read CPM, CPC & ROAS', 'Kill losing ad sets', 'Reallocate budgets', 'Flag creative fatigue'],
  },
]

const vp = { once: true, margin: '-80px' as const }

// Official logos, shown in one color at one height (Frank, Dec 5, 2026).
// mark: icon-only logo, shown with the product name; wordmark: logo already spells the name.
type Logo = { name: string; file: string; kind: 'mark' | 'wordmark'; suffix?: string; alt?: string; h?: number }
const storePlatforms: Logo[] = [
  { name: 'Shopify', file: 'shopify', kind: 'mark' },
  { name: 'WooCommerce', file: 'woocommerce', kind: 'wordmark', h: 26 },
  { name: 'Adobe Commerce (Magento)', file: 'adobe', kind: 'wordmark', suffix: 'Commerce (Magento)', alt: 'Adobe', h: 21 },
  { name: 'BigCommerce', file: 'bigcommerce', kind: 'mark' },
]
const tools: Logo[] = [
  { name: 'Klaviyo', file: 'klaviyo', kind: 'wordmark', h: 22 },
  { name: 'Google Analytics', file: 'googleanalytics', kind: 'mark' },
  { name: 'Google Ads', file: 'googleads', kind: 'mark' },
  { name: 'Meta Ads', file: 'meta', kind: 'mark' },
  { name: 'Search Console', file: 'googlesearchconsole', kind: 'mark' },
  { name: 'TikTok Ads', file: 'tiktok', kind: 'mark' },
  { name: 'Gorgias', file: 'gorgias', kind: 'wordmark', h: 30 },
  { name: 'Yotpo', file: 'yotpo', kind: 'wordmark' },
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

function LogoRow({ label, logos }: { label: string; logos: Logo[] }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '13px',
        fontWeight: 500,
        color: 'rgba(255,255,255,0.6)',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        margin: '0 0 18px',
      }}>
        {label}
      </p>
      <ul style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 'clamp(20px, 3.2vw, 44px)',
        rowGap: '18px',
        padding: 0,
        margin: 0,
      }}>
        {logos.map((l) => <LogoItem key={l.file} logo={l} />)}
      </ul>
    </div>
  )
}

export default function IntegrationsSection() {
  const [active, setActive] = useState('shopify')
  const current = integrations.find(i => i.id === active)!

  return (
    <section
      aria-label="Integrations"
      style={{
        backgroundColor: '#0A0A0A',
        padding: 'clamp(80px, 10vw, 120px) clamp(24px, 5vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Glow */}
      <div style={{
        position: 'absolute',
        top: '40%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '900px',
        height: '500px',
        background: 'radial-gradient(ellipse, rgba(36,138,61,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(48px, 7vw, 80px)' }}
        >
          <p style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: '12px',
            color: 'var(--color-accent-on-dark)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '20px',
          }}>
            Integrations
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(36px, 6vw, 72px)',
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
            fontSize: 'clamp(15px, 1.5vw, 17px)',
            color: 'rgba(255,255,255,0.45)',
            lineHeight: 1.6,
            maxWidth: '560px',
            margin: '0 auto',
          }}>
            Connect once. Your agents read live data from your store and tools, spot what&apos;s working and what isn&apos;t, and make the changes.
          </p>
        </motion.div>

        {/* Logos: store platforms, then tools */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.5 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(32px, 4vw, 44px)',
            marginBottom: 'clamp(56px, 7vw, 88px)',
          }}
        >
          <LogoRow label="Store platforms" logos={storePlatforms} />
          <LogoRow label="Marketing and service tools" logos={tools} />
        </motion.div>

        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '15px',
          color: 'rgba(255,255,255,0.65)',
          textAlign: 'center',
          margin: '0 0 20px',
        }}>
          See what an agent does with each one:
        </p>

        {/* Platform selector */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: 'clamp(40px, 5vw, 64px)',
            flexWrap: 'wrap',
          }}
        >
          {integrations.map(integration => (
            <button
              key={integration.id}
              onClick={() => setActive(integration.id)}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: '13px',
                letterSpacing: '-0.01em',
                padding: '9px 18px',
                borderRadius: '980px',
                border: active === integration.id
                  ? `1.5px solid ${integration.color}`
                  : '1.5px solid rgba(255,255,255,0.12)',
                backgroundColor: active === integration.id
                  ? `${integration.color}18`
                  : 'transparent',
                color: active === integration.id
                  ? integration.color
                  : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => {
                if (active !== integration.id) {
                  (e.currentTarget as HTMLElement).style.color = '#fff'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.3)'
                }
              }}
              onMouseLeave={(e) => {
                if (active !== integration.id) {
                  (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.12)'
                }
              }}
            >
              {integration.name}
            </button>
          ))}
        </motion.div>

        {/* Detail card */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: 'clamp(24px, 3vw, 40px)',
            backgroundColor: 'rgba(255,255,255,0.04)',
            border: `1px solid ${current.color}30`,
            borderRadius: '20px',
            padding: 'clamp(28px, 4vw, 48px)',
          }}
        >
          {/* Left — what it reads */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '20px',
              padding: '6px 14px',
              borderRadius: '980px',
              backgroundColor: `${current.color}15`,
              border: `1px solid ${current.color}30`,
            }}>
              <div style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: current.color,
              }} />
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '12px',
                fontWeight: 600,
                color: current.color,
                letterSpacing: '0.04em',
              }}>
                {current.name} connected
              </span>
            </div>

            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(20px, 2.5vw, 28px)',
              letterSpacing: '-0.03em',
              color: '#fff',
              lineHeight: 1.2,
              marginBottom: '16px',
            }}>
              What your agent sees
            </h3>

            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '15px',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.7,
              letterSpacing: '-0.01em',
            }}>
              {current.description}
            </p>
          </div>

          {/* Right — actions */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(20px, 2.5vw, 28px)',
              letterSpacing: '-0.03em',
              color: '#fff',
              lineHeight: 1.2,
              marginBottom: '20px',
            }}>
              What your agent does
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {current.actions.map((action, i) => (
                <motion.div
                  key={action}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.07 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <span style={{
                    color: current.color,
                    fontSize: '14px',
                    flexShrink: 0,
                  }}>✓</span>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '14px',
                    color: 'rgba(255,255,255,0.8)',
                    letterSpacing: '-0.01em',
                  }}>
                    {action}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(24px, 4vw, 48px)',
            marginTop: 'clamp(40px, 5vw, 64px)',
            flexWrap: 'wrap',
          }}
        >
          {['No manual reporting', 'No data exports', 'Changes made automatically', 'You stay in the loop'].map((item) => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: 'var(--color-accent-on-dark)', fontSize: '13px' }}>→</span>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                color: 'rgba(255,255,255,0.45)',
                letterSpacing: '-0.01em',
              }}>
                {item}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
