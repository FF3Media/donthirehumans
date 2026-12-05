'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

// E-commerce store types only (Frank, Dec 5, 2026). Three agents per store type
// and one plain line on why; no numbers we cannot back.
const industries = [
  {
    id: 'fashion',
    label: 'Fashion & apparel',
    heading: 'Your AI team for',
    headingAccent: 'fashion & apparel.',
    subtext: 'Fashion moves on new drops, so you need content and ads that keep pace, and a store that turns browsers into buyers.',
    agents: [
      { name: 'Barry', role: 'Social Media', description: 'Turns every new drop into daily posts for Instagram and TikTok.', avatar: '/Barry.png' },
      { name: 'Musa', role: 'Paid Search', description: 'Runs your Google and Meta ads, pausing what loses money and backing your best sellers.', avatar: '/Musa.png' },
      { name: 'Eve', role: 'Conversion rate optimization', description: 'Tests product pages and checkout so more browsers become buyers.', avatar: '/Evie.png' },
    ],
  },
  {
    id: 'beauty',
    label: 'Beauty & skincare',
    heading: 'Your AI team for',
    headingAccent: 'beauty & skincare.',
    subtext: 'Beauty buyers trust reviews and come back to reorder, so reviews and repeat-purchase emails matter most.',
    agents: [
      { name: 'Emmy', role: 'Email Marketing', description: 'Sends reorder reminders and routine tips so customers come back.', avatar: '/Emmy.png' },
      { name: 'Vera', role: 'Reputation management & reviews', description: 'Asks every buyer for a review and replies to each one.', avatar: '/Vera.png' },
      { name: 'Barry', role: 'Social Media', description: 'Posts tutorials and product videos on Instagram and TikTok.', avatar: '/Barry.png' },
    ],
  },
  {
    id: 'health',
    label: 'Health & supplements',
    heading: 'Your AI team for',
    headingAccent: 'health & supplements.',
    subtext: 'Supplement buyers research before they buy and reorder on a schedule, so search, fast answers and reorder emails carry the business.',
    agents: [
      { name: 'Clark', role: 'SEO & GEO', description: 'Gets your products found when people research ingredients and benefits.', avatar: '/Clark.png' },
      { name: 'Emmy', role: 'Email Marketing', description: 'Runs subscription and reorder emails so customers never run out.', avatar: '/Emmy.png' },
      { name: 'Michael', role: 'Customer Service', description: 'Answers questions about ingredients, shipping and orders, day and night.', avatar: '/Chris.png' },
    ],
  },
  {
    id: 'home',
    label: 'Home & furniture',
    heading: 'Your AI team for',
    headingAccent: 'home & furniture.',
    subtext: 'Big purchases take weeks of research, so you need to show up in search and answer every question before buyers commit.',
    agents: [
      { name: 'Clark', role: 'SEO & GEO', description: 'Gets your products found in Google and AI search while buyers research.', avatar: '/Clark.png' },
      { name: 'Musa', role: 'Paid Search', description: 'Runs Google Shopping and Meta ads and moves budget to what sells.', avatar: '/Musa.png' },
      { name: 'Michael', role: 'Customer Service', description: 'Answers questions on sizes, materials and delivery before buyers commit.', avatar: '/Chris.png' },
    ],
  },
  {
    id: 'food',
    label: 'Food & beverage',
    heading: 'Your AI team for',
    headingAccent: 'food & beverage.',
    subtext: 'Food and drink are repeat buys, so the texts, emails and reviews that bring people back are where the money is.',
    agents: [
      { name: 'Bruce', role: 'SMS & Push', description: 'Texts restock alerts and offers to people who already buy from you.', avatar: '/Bruce.png' },
      { name: 'Emmy', role: 'Email Marketing', description: 'Sends welcome, reorder and win-back emails automatically.', avatar: '/Emmy.png' },
      { name: 'Vera', role: 'Reputation management & reviews', description: 'Collects a review after every order and replies to each one.', avatar: '/Vera.png' },
    ],
  },
]

export default function IndustriesSection() {
  const [active, setActive] = useState('fashion')
  const current = industries.find(i => i.id === active)!

  return (
    <section
      aria-label="Industries"
      style={{
        backgroundColor: 'var(--color-bg)',
        padding: 'clamp(72px, 8vw, 96px) clamp(24px, 5vw, 80px)',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>

        {/* Heading changes with the tab */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(28px, 3vw, 36px)' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(36px, 5.5vw, 72px)',
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            color: 'var(--color-text)',
          }}>
            {current.heading}{' '}
            <span style={{ color: 'var(--color-accent-on-dark)' }}>{current.headingAccent}</span>
          </h2>
        </div>

        {/* Tab switcher: one row; scrolls sideways on phones */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'clamp(28px, 3vw, 36px)' }}>
          <div
            role="tablist"
            className="store-tabs"
            aria-label="Pick your type of store"
            style={{
              display: 'flex',
              flexWrap: 'nowrap',
              overflowX: 'auto',
              maxWidth: '100%',
              backgroundColor: 'rgba(255,255,255,0.06)',
              borderRadius: '14px',
              padding: '5px',
              border: '1px solid rgba(255,255,255,0.11)',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
            }}
          >
            {industries.map(ind => (
              <button
                key={ind.id}
                role="tab"
                aria-selected={active === ind.id}
                onClick={() => setActive(ind.id)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: active === ind.id ? 600 : 500,
                  fontSize: '15px',
                  letterSpacing: '-0.01em',
                  padding: 'clamp(10px, 1vw, 12px) clamp(16px, 2vw, 28px)',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: active === ind.id ? 'var(--color-accent)' : 'transparent',
                  color: active === ind.id ? '#fff' : 'var(--color-muted)',
                  cursor: 'pointer',
                  transition: 'background-color 200ms ease, color 200ms ease',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {ind.label}
              </button>
            ))}
          </div>
        </div>

        {/* Phones: fade the right edge so the hidden tabs read as scrollable */}
        <style>{`
          .store-tabs::-webkit-scrollbar { display: none; }
          @media (max-width: 680px) {
            .store-tabs { -webkit-mask-image: linear-gradient(to right, #000 80%, transparent); mask-image: linear-gradient(to right, #000 80%, transparent); }
          }
        `}</style>

        {/* Content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <p style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(16px, 1.5vw, 18px)',
              color: 'var(--color-muted)',
              lineHeight: 1.6,
              letterSpacing: '-0.01em',
              maxWidth: '560px',
              margin: '0 auto clamp(36px, 4vw, 48px)',
              textAlign: 'center',
            }}>
              {current.subtext}
            </p>

            {/* Agent cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 'clamp(16px, 2vw, 24px)',
            }}>
              {current.agents.map((agent) => (
                <div
                  key={agent.name}
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderRadius: '24px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    padding: 'clamp(24px, 3vw, 36px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                  }}
                >
                  <div style={{
                    width: 'clamp(100px, 12vw, 128px)',
                    height: 'clamp(100px, 12vw, 128px)',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    backgroundColor: 'var(--color-dim)',
                    marginBottom: '20px',
                    flexShrink: 0,
                  }}>
                    <Image
                      src={agent.avatar}
                      alt={agent.name}
                      width={140}
                      height={140}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }}
                    />
                  </div>

                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 'clamp(22px, 2.2vw, 28px)',
                    color: 'var(--color-text)',
                    letterSpacing: '-0.02em',
                    margin: '0 0 8px',
                  }}>
                    {agent.name}
                  </h3>

                  <span style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '980px',
                    backgroundColor: 'rgba(43,140,255,0.08)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: 'var(--color-accent-on-dark)',
                    marginBottom: '14px',
                  }}>
                    {agent.role}
                  </span>

                  <p style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: '15px',
                    color: 'var(--color-muted)',
                    lineHeight: 1.55,
                    letterSpacing: '-0.01em',
                    maxWidth: '280px',
                  }}>
                    {agent.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}
