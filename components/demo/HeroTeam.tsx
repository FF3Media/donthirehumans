'use client'

// MOCKUP ONLY (Frank, Dec 5, 2026): hero option B, a "team photo" made from the existing portraits.
// Frank (Founder) in the middle, biggest; the agents overlap around him. Names show on hover or keyboard focus only.
import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import HeroCopy from '@/components/demo/HeroCopy'

// size: portrait width in px at full desktop size; it scales down with the screen.
const team = [
  { name: 'Hannah', role: 'Content', avatar: '/Hannah.png', size: 92 },
  { name: 'Barry', role: 'Social Media', avatar: '/Barry.png', size: 108 },
  { name: 'Emmy', role: 'Email Marketing', avatar: '/Emmy.png', size: 124 },
  { name: 'Musa', role: 'Paid Search', avatar: '/Musa.png', size: 144 },
  { name: 'Frank', role: 'Founder', avatar: '/Frank.png', size: 184 },
  { name: 'Clark', role: 'SEO & GEO', avatar: '/Clark.png', size: 144 },
  { name: 'Michael', role: 'Customer Service', avatar: '/Chris.png', size: 124 },
  { name: 'Bruce', role: 'SMS & Push', avatar: '/Bruce.png', size: 108 },
  { name: 'Vera', role: 'Reputation management & reviews', avatar: '/Vera.png', size: 92 },
  { name: 'Eve', role: 'Conversion rate optimization', avatar: '/Evie.png', size: 80 },
]

// One unit = 0.85px on desktop. On small screens the group stays large and is cropped at the band's edges,
// like a wide photo, with Frank in the middle.
const u = (n: number) => `calc(${n} * min(0.85px, 0.13vw))`

export default function HeroTeam() {
  const reduce = useReducedMotion()
  const mid = 4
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
        padding: 'clamp(110px, 10vw, 140px) clamp(24px, 5vw, 80px) clamp(64px, 8vw, 96px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <HeroCopy />

      {/* Team photo */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.65 }}
        style={{ marginTop: 'clamp(32px, 4vw, 48px)', width: '100%', maxWidth: '1100px', position: 'relative', overflow: 'hidden', borderRadius: 'clamp(20px, 3vw, 32px)' }}
      >
        {/* Soft background band behind the lower part of the group */}
        <div aria-hidden style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, height: '62%',
          borderRadius: 'clamp(20px, 3vw, 32px)',
          background: 'linear-gradient(180deg, rgba(26,122,53,0.07) 0%, rgba(26,122,53,0.03) 100%)',
          border: '1px solid rgba(26,122,53,0.08)',
        }} />

        <ul aria-label="Your AI team" style={{
          listStyle: 'none', margin: 0, padding: `${u(24)} 0 ${u(52)}`,
          display: 'flex', justifyContent: 'center', alignItems: 'flex-end', position: 'relative',
        }}>
          {team.map((m, i) => (
            <li
              key={m.name}
              className="team-member"
              tabIndex={0}
              aria-label={`${m.name}, ${m.role}`}
              style={{
                width: u(m.size),
                flexShrink: 0,
                marginLeft: i === 0 ? 0 : u(-26),
                position: 'relative',
                zIndex: 20 - Math.abs(i - mid),
                outline: 'none',
              }}
            >
              <div className="team-photo" style={{
                width: '100%', aspectRatio: '1 / 1',
                borderRadius: '28%', overflow: 'hidden',
                border: `${u(4)} solid #fff`,
                backgroundColor: '#E8E8ED',
                boxShadow: '0 12px 24px -10px rgba(0,0,0,0.25)',
              }}>
                <Image src={m.avatar} alt="" width={184} height={184} priority
                  style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated', display: 'block' }} />
              </div>
              <span className="team-name" style={{
                position: 'absolute', left: '50%', top: '100%', marginTop: '8px',
                fontFamily: 'var(--font-display)', fontSize: '13px', lineHeight: 1.3, whiteSpace: 'nowrap',
                color: '#fff', backgroundColor: 'var(--color-text)', borderRadius: '8px', padding: '5px 9px',
                pointerEvents: 'none',
              }}>
                <strong style={{ fontWeight: 600 }}>{m.name}</strong> · {m.role}
              </span>
            </li>
          ))}
        </ul>
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `
        .team-member .team-photo { transition: transform 260ms cubic-bezier(.22,1,.36,1); }
        .team-member:hover, .team-member:focus-visible { z-index: 50 !important; }
        .team-member:hover .team-photo, .team-member:focus-visible .team-photo { transform: translateY(-6px) scale(1.06); }
        .team-member:focus-visible .team-photo { box-shadow: 0 0 0 3px var(--color-accent) !important; }
        .team-name { opacity: 0; transform: translate(-50%, -4px); transition: opacity 160ms, transform 160ms; }
        .team-member:hover .team-name, .team-member:focus-visible .team-name { opacity: 1; transform: translate(-50%, 0); }
        @media (prefers-reduced-motion: reduce) {
          .team-member .team-photo, .team-name { transition: none; }
        }
      ` }} />
    </section>
  )
}
