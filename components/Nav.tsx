'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Ordered by category search demand
const agentLinks = [
  { label: 'SEO & GEO', href: '/agents/seo-agent' },
  { label: 'Email Marketing', href: '/agents/email-agent' },
  { label: 'Content Marketing', href: '/agents/content-agent' },
  { label: 'Paid Search', href: '/agents/paid-search-agent' },
  { label: 'Social Media', href: '/agents/social-agent' },
  { label: 'Reputation management & reviews', href: '/agents/reputation-agent' },
  { label: 'Customer Service', href: '/agents/customer-service-agent' },
  { label: 'Conversion rate optimization', href: '/agents/cro-agent' },
  { label: 'SMS & Push', href: '/agents/sms-agent' },
]

// Ordered by combined keyword cluster MSV (industry + marketing/agency)
const industryLinks = [
  { label: 'Ecommerce & DTC', href: '/industries/ecommerce' },
  { label: 'Home Services & Trades', href: '/industries/home-services' },
  { label: 'Healthcare & Medical', href: '/industries/healthcare' },
  { label: 'Real Estate', href: '/industries/real-estate' },
  { label: 'Law Firms & Legal', href: '/industries/legal' },
  { label: 'Dental & Orthodontics', href: '/industries/dental' },
]

export default function Nav({ dark = false }: { dark?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [agentsOpen, setAgentsOpen] = useState(false)
  const [industriesOpen, setIndustriesOpen] = useState(false)

  // On dark pages: unscrolled = white text, scrolled = dark text (white bg)
  // On light pages: always dark text
  const textColor = (dark && !scrolled && !menuOpen) ? '#fff' : 'var(--color-text)'
  const hamburgerColor = (dark && !scrolled && !menuOpen) ? '#fff' : 'var(--color-text)'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on route change / scroll
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const navLinks = [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
  ]

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled || menuOpen ? 'rgba(5,8,15,0.92)' : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'saturate(180%) blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled || menuOpen ? 'saturate(180%) blur(20px)' : 'none',
          borderBottom: scrolled || menuOpen ? '1px solid rgba(255,255,255,0.11)' : '1px solid transparent',
        }}
      >
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '18px clamp(20px, 4vw, 40px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          {/* Logo */}
          {/* Logo: Power F with "Frank Media" in Inter Bold (Frank's pick, Dec 5, 2026; Gia's final files) */}
          <a href="/" aria-label="Frank Media home" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-on-navy.svg" alt="Frank Media" width={148} height={36} style={{ display: 'block', height: '36px', width: 'auto' }} />
          </a>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="nav-desktop">
            {/* Agents dropdown */}
            <div
              style={{ position: 'relative' }}
              onMouseEnter={() => setAgentsOpen(true)}
              onMouseLeave={() => setAgentsOpen(false)}
            >
              <a
                href="/agents"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 500,
                  fontSize: '14px',
                  letterSpacing: '-0.01em',
                  color: textColor,
                  textDecoration: 'none',
                  transition: 'opacity 200ms, color 200ms ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.55' }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
              >
                Agents
                <span style={{ fontSize: '10px', opacity: 0.5, marginTop: '1px' }}>▾</span>
              </a>
              <AnimatePresence>
                {agentsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 12px)',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: 'var(--color-surface)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: '16px',
                      padding: '8px',
                      minWidth: '240px',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                      zIndex: 100,
                    }}
                  >
                    <a
                      href="/agents"
                      style={{
                        display: 'block',
                        padding: '8px 12px',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 600,
                        fontSize: '12px',
                        color: 'var(--color-accent-on-dark)',
                        textDecoration: 'none',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                        marginBottom: '4px',
                      }}
                    >
                      All Agents →
                    </a>
                    {agentLinks.map((al) => (
                      <a
                        key={al.href}
                        href={al.href}
                        style={{
                          display: 'block',
                          padding: '8px 12px',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 400,
                          fontSize: '13px',
                          color: 'var(--color-text)',
                          textDecoration: 'none',
                          borderRadius: '8px',
                          transition: 'background 150ms',
                          letterSpacing: '-0.01em',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)' }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
                      >
                        {al.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Industries dropdown */}
            <div
              style={{ position: 'relative' }}
              onMouseEnter={() => setIndustriesOpen(true)}
              onMouseLeave={() => setIndustriesOpen(false)}
            >
              <a
                href="/industries"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 500,
                  fontSize: '14px',
                  letterSpacing: '-0.01em',
                  color: textColor,
                  textDecoration: 'none',
                  transition: 'opacity 200ms, color 200ms ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.55' }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
              >
                Industries
                <span style={{ fontSize: '10px', opacity: 0.5, marginTop: '1px' }}>▾</span>
              </a>
              <AnimatePresence>
                {industriesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 12px)',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: 'var(--color-surface)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: '16px',
                      padding: '8px',
                      minWidth: '240px',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                      zIndex: 100,
                    }}
                  >
                    <a
                      href="/industries"
                      style={{
                        display: 'block',
                        padding: '8px 12px',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 600,
                        fontSize: '12px',
                        color: 'var(--color-accent-on-dark)',
                        textDecoration: 'none',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                        marginBottom: '4px',
                      }}
                    >
                      All Industries →
                    </a>
                    {industryLinks.map((il) => (
                      <a
                        key={il.href}
                        href={il.href}
                        style={{
                          display: 'block',
                          padding: '8px 12px',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 400,
                          fontSize: '13px',
                          color: 'var(--color-text)',
                          textDecoration: 'none',
                          borderRadius: '8px',
                          transition: 'background 150ms',
                          letterSpacing: '-0.01em',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)' }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
                      >
                        {il.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 500,
                  fontSize: '14px',
                  letterSpacing: '-0.01em',
                  color: textColor,
                  textDecoration: 'none',
                  transition: 'opacity 200ms, color 200ms ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.55' }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/contact"
                            style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: '14px',
                letterSpacing: '-0.01em',
                color: '#fff',
                backgroundColor: 'var(--color-accent)',
                border: 'none',
                padding: '10px 22px',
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
          </div>

          {/* Mobile right side — hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="nav-mobile">
            {/* Phone header button: the page is long, keep the one action in reach */}
            <a
              href="/contact"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: '13px',
                letterSpacing: '-0.01em',
                color: '#fff',
                backgroundColor: 'var(--color-accent)',
                padding: '8px 14px',
                borderRadius: '980px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Get my free AI plan
            </a>
            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
                width: '28px',
              }}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                style={{ display: 'block', height: '2px', backgroundColor: hamburgerColor, borderRadius: '2px', transformOrigin: 'center', transition: 'background-color 200ms ease' }}
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                style={{ display: 'block', height: '2px', backgroundColor: hamburgerColor, borderRadius: '2px', transition: 'background-color 200ms ease' }}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                style={{ display: 'block', height: '2px', backgroundColor: hamburgerColor, borderRadius: '2px', transformOrigin: 'center', transition: 'background-color 200ms ease' }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: '61px',
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'var(--color-surface)',
              zIndex: 49,
              padding: '32px clamp(20px, 4vw, 40px)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
            className="nav-mobile"
          >
            <motion.a
              href="/agents"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0 }}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '28px',
                letterSpacing: '-0.03em',
                color: 'var(--color-text)',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              Agents
            </motion.a>
            <motion.a
              href="/industries"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 }}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '28px',
                letterSpacing: '-0.03em',
                color: 'var(--color-text)',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              Industries
            </motion.a>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (i + 1) * 0.06 }}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '28px',
                  letterSpacing: '-0.03em',
                  color: 'var(--color-text)',
                  textDecoration: 'none',
                  padding: '12px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="/contact"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'inline-block',
                marginTop: '24px',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '16px',
                color: '#fff',
                backgroundColor: 'var(--color-accent)',
                padding: '16px 32px',
                borderRadius: '980px',
                textDecoration: 'none',
                textAlign: 'center',
              }}
            >
              Get my free AI plan
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-desktop { display: flex; }
        .nav-mobile { display: none !important; }
        @media (max-width: 680px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: flex !important; }
        }
      `}</style>
    </>
  )
}
