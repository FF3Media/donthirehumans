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
      { name: 'Barry', role: 'Social Media Agent', description: 'Turns every new drop into daily posts for Instagram and TikTok.', avatar: '/Barry.png' },
      { name: 'Musa', role: 'Paid Search Agent', description: 'Runs your Google and Meta ads, pausing what loses money and backing your best sellers.', avatar: '/Musa.png' },
      { name: 'Eve', role: 'Conversion Agent', description: 'Tests product pages and checkout so more browsers become buyers.', avatar: '/Evie.png' },
    ],
  },
  {
    id: 'beauty',
    label: 'Beauty & skincare',
    heading: 'Your AI team for',
    headingAccent: 'beauty & skincare.',
    subtext: 'Beauty buyers trust reviews and come back to reorder, so reviews and repeat-purchase emails matter most.',
    agents: [
      { name: 'Emmy', role: 'Email Marketing Agent', description: 'Sends reorder reminders and routine tips so customers come back.', avatar: '/Emmy.png' },
      { name: 'Vera', role: 'Reviews Agent', description: 'Asks every buyer for a review and replies to each one.', avatar: '/Vera.png' },
      { name: 'Barry', role: 'Social Media Agent', description: 'Posts tutorials and product videos on Instagram and TikTok.', avatar: '/Barry.png' },
    ],
  },
  {
    id: 'health',
    label: 'Health & supplements',
    heading: 'Your AI team for',
    headingAccent: 'health & supplements.',
    subtext: 'Supplement buyers research before they buy and reorder on a schedule, so search, fast answers and reorder emails carry the business.',
    agents: [
      { name: 'Michael', role: 'SEO & GEO Agent', description: 'Gets your products found when people research ingredients and benefits.', avatar: '/Frank.png' },
      { name: 'Emmy', role: 'Email Marketing Agent', description: 'Runs subscription and reorder emails so customers never run out.', avatar: '/Emmy.png' },
      { name: 'Clark', role: 'Customer Service Agent', description: 'Answers questions about ingredients, shipping and orders, day and night.', avatar: '/Clark.png' },
    ],
  },
  {
    id: 'home',
    label: 'Home & furniture',
    heading: 'Your AI team for',
    headingAccent: 'home & furniture.',
    subtext: 'Big purchases take weeks of research, so you need to show up in search and answer every question before buyers commit.',
    agents: [
      { name: 'Michael', role: 'SEO & GEO Agent', description: 'Gets your products found in Google and AI search while buyers research.', avatar: '/Frank.png' },
      { name: 'Musa', role: 'Paid Search Agent', description: 'Runs Google Shopping and Meta ads and moves budget to what sells.', avatar: '/Musa.png' },
      { name: 'Clark', role: 'Customer Service Agent', description: 'Answers questions on sizes, materials and delivery before buyers commit.', avatar: '/Clark.png' },
    ],
  },
  {
    id: 'food',
    label: 'Food & beverage',
    heading: 'Your AI team for',
    headingAccent: 'food & beverage.',
    subtext: 'Food and drink are repeat buys, so the texts, emails and reviews that bring people back are where the money is.',
    agents: [
      { name: 'Bruce', role: 'SMS & Push Agent', description: 'Texts restock alerts and offers to people who already buy from you.', avatar: '/Bruce.png' },
      { name: 'Emmy', role: 'Email Marketing Agent', description: 'Sends welcome, reorder and win-back emails automatically.', avatar: '/Emmy.png' },
      { name: 'Vera', role: 'Reviews Agent', description: 'Collects a review after every order and replies to each one.', avatar: '/Vera.png' },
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
        backgroundColor: '#0A0A0A',
        padding: 'clamp(80px, 10vw, 120px) clamp(24px, 5vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle glow */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px',
        height: '500px',
        background: 'radial-gradient(ellipse, rgba(36,138,61,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '32px' }}
        >
          <p style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: '12px',
            color: 'var(--color-accent-on-dark)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}>
            Built for your business
          </p>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '14px',
            color: 'rgba(255,255,255,0.65)',
            letterSpacing: '-0.01em',
          }}>
            Pick your type of store
          </p>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0',
            marginBottom: 'clamp(48px, 6vw, 72px)',
            flexWrap: 'wrap',
            backgroundColor: 'rgba(255,255,255,0.06)',
            borderRadius: '14px',
            padding: '5px',
            width: 'fit-content',
            margin: '0 auto clamp(48px, 6vw, 72px)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {industries.map(ind => (
            <button
              key={ind.id}
              onClick={() => setActive(ind.id)}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: active === ind.id ? 600 : 500,
                fontSize: '15px',
                letterSpacing: '-0.01em',
                padding: '12px 28px',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: active === ind.id ? 'var(--color-accent)' : 'transparent',
                color: active === ind.id ? '#fff' : 'rgba(255,255,255,0.65)',
                cursor: 'pointer',
                transition: 'all 200ms ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                if (active !== ind.id) (e.currentTarget as HTMLElement).style.color = '#fff'
              }}
              onMouseLeave={(e) => {
                if (active !== ind.id) (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.65)'
              }}
            >
              {ind.label}
            </button>
          ))}
        </motion.div>

        {/* Content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {/* Heading */}
            <div style={{ textAlign: 'center', marginBottom: 'clamp(40px, 5vw, 64px)' }}>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(32px, 5vw, 64px)',
                letterSpacing: '-0.04em',
                lineHeight: 1.05,
                color: '#fff',
                marginBottom: '16px',
              }}>
                {current.heading}{' '}
                <span style={{ color: 'var(--color-accent-on-dark)' }}>{current.headingAccent}</span>
              </h2>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(15px, 1.5vw, 18px)',
                color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.6,
                letterSpacing: '-0.01em',
                maxWidth: '520px',
                margin: '0 auto',
              }}>
                {current.subtext}
              </p>
            </div>

            {/* Agent cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 'clamp(20px, 3vw, 36px)',
            }}>
              {current.agents.map((agent, i) => (
                <motion.div
                  key={agent.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    borderRadius: '24px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    padding: 'clamp(24px, 3vw, 36px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                  }}
                >
                  {/* Avatar */}
                  <div style={{
                    width: 'clamp(100px, 14vw, 140px)',
                    height: 'clamp(100px, 14vw, 140px)',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    backgroundColor: '#E8E8ED',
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

                  {/* Name */}
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 'clamp(22px, 2.5vw, 30px)',
                    color: '#fff',
                    letterSpacing: '-0.02em',
                    margin: '0 0 6px',
                  }}>
                    {agent.name}
                  </h3>

                  {/* Role pill */}
                  <div style={{
                    display: 'inline-block',
                    padding: '4px 14px',
                    borderRadius: '980px',
                    backgroundColor: 'rgba(36,138,61,0.1)',
                    marginBottom: '14px',
                  }}>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '11px',
                      color: 'var(--color-accent-on-dark)',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}>
                      {agent.role}
                    </span>
                  </div>

                  {/* Description */}
                  <p style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: 'clamp(13px, 1.2vw, 15px)',
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.65,
                    letterSpacing: '-0.01em',
                    flex: 1,
                  }}>
                    {agent.description}
                  </p>
                </motion.div>
              ))}
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}
