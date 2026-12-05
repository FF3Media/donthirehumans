'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const vp = { once: true, margin: '-80px' as const }

const agents = [
  {
    id: 'frank',
    name: 'Clark',
    role: 'SEO & GEO',
    description: "Fixes your site's SEO and publishes content for Google and AI search.",
    avatar: '/Clark.png',
    slug: 'seo-agent',
  },
  {
    id: 'emmy',
    name: 'Emmy',
    role: 'Email Marketing',
    description: 'Builds the email flows and campaigns your list is missing.',
    avatar: '/Emmy.png',
    slug: 'email-agent',
  },
  {
    id: 'musa',
    name: 'Musa',
    role: 'Paid Search',
    description: 'Cuts wasted Google and Meta ad spend and backs what works.',
    avatar: '/Musa.png',
    slug: 'paid-search-agent',
  },
  {
    id: 'barry',
    name: 'Barry',
    role: 'Social Media',
    description: 'Posts on-brand content to your social channels every day.',
    avatar: '/Barry.png',
    slug: 'social-agent',
  },
  {
    id: 'clark',
    name: 'Michael',
    role: 'Customer Service',
    description: 'Answers order, return and complaint questions, day and night.',
    avatar: '/Chris.png',
    slug: 'customer-service-agent',
  },
  {
    id: 'hannah',
    name: 'Hannah',
    role: 'Content',
    description: 'Writes blog posts, product pages and ad briefs in your voice.',
    avatar: '/Hannah.png',
    slug: 'content-agent',
  },
  {
    id: 'bruce',
    name: 'Bruce',
    role: 'SMS & Push',
    description: 'Runs your texts: opt-ins, abandoned carts and win-backs.',
    avatar: '/Bruce.png',
    slug: 'sms-agent',
  },
  {
    id: 'vera',
    name: 'Vera',
    role: 'Reputation management & reviews',
    description: 'Asks every buyer for a review and replies to each one.',
    avatar: '/Vera.png',
    slug: 'reputation-agent',
  },
  {
    id: 'eve',
    name: 'Eve',
    role: 'Conversion rate optimization',
    description: 'Finds where shoppers drop off, so every ad dollar buys more customers.',
    avatar: '/Evie.png',
    slug: 'cro-agent',
  },
]

export default function AgentsSection() {
  return (
    <section
      id="agents"
      aria-labelledby="agents-heading"
      style={{
        backgroundColor: 'var(--color-surface)',
        padding: 'clamp(72px, 8vw, 96px) clamp(24px, 5vw, 80px)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(48px, 7vw, 80px)' }}
        >
          <h2
            id="agents-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(36px, 5.5vw, 72px)',
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              color: 'var(--color-text)',
              marginBottom: '16px',
            }}
          >
            Meet the{' '}
            <span style={{ color: 'var(--color-accent-on-dark)' }}>team.</span>
          </h2>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(15px, 1.5vw, 18px)',
            color: 'var(--color-muted)',
            lineHeight: 1.6,
            maxWidth: '480px',
            margin: '0 auto',
            letterSpacing: '-0.01em',
          }}>
            We build them, run them and report to you.
          </p>
        </motion.div>

        {/* Agent grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(42%, 300px), 1fr))',
          gap: 'clamp(28px, 3vw, 40px) clamp(16px, 3vw, 40px)',
        }}>
          {agents.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={vp}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              // Subgrid: avatar, name, role badge and description share rows across each grid row,
              // so a long badge that wraps on phones doesn't push its neighbor's text out of line.
              style={{
                display: 'grid',
                gridTemplateRows: 'subgrid',
                gridRow: 'span 4',
                rowGap: 0,
                justifyItems: 'center',
                alignContent: 'start',
                textAlign: 'center',
              }}
            >
              {/* Large avatar */}
              <div style={{
                width: '100%',
                maxWidth: '220px',
                aspectRatio: '1 / 1',
                borderRadius: 'clamp(18px, 2vw, 28px)',
                overflow: 'hidden',
                backgroundColor: 'var(--color-dim)',
                marginBottom: 'clamp(14px, 2vw, 24px)',
                flexShrink: 0,
              }}>
                <Image
                  src={agent.avatar}
                  alt={agent.name}
                  width={220}
                  height={220}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }}
                />
              </div>

              {/* Name */}
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(22px, 3vw, 36px)',
                color: 'var(--color-text)',
                lineHeight: 1,
                letterSpacing: '-0.02em',
                margin: '0 0 8px',
              }}>
                {agent.name}
              </h3>

              {/* Role pill */}
              <span style={{
                display: 'inline-block',
                padding: '4px 12px',
                borderRadius: '12px',
                backgroundColor: 'rgba(43,140,255,0.08)',
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                fontWeight: 500,
                lineHeight: 1.35,
                color: 'var(--color-accent-on-dark)',
                marginBottom: '12px',
                alignSelf: 'start',
                maxWidth: '100%',
                textWrap: 'balance',
              }}>
                {agent.role}
              </span>

              {/* Description */}
              <p style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(14px, 1.2vw, 16px)',
                color: 'var(--color-muted)',
                lineHeight: 1.5,
                letterSpacing: '-0.01em',
                maxWidth: '280px',
                margin: '0 auto',
                alignSelf: 'start',
              }}>
                {agent.description}
              </p>

            </motion.div>
          ))}
        </div>

        {/* Section CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ textAlign: 'center', marginTop: 'clamp(48px, 6vw, 80px)' }}
        >
          <a
            href="/contact"
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: '16px',
              letterSpacing: '-0.01em',
              color: '#fff',
              backgroundColor: 'var(--color-accent)',
              padding: '16px 36px',
              borderRadius: '980px',
              textDecoration: 'none',
              transition: 'opacity 200ms',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85' }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
          >
            Get my free AI plan
          </a>
        </motion.div>
      </div>
    </section>
  )
}
