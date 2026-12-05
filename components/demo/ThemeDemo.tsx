// LOOK TEST ONLY (Frank, Dec 5, 2026: "make a demo of the current website... one demo with the field theme, and another
// ... with the core theme"). Renders the live homepage sections unchanged and repaints them from the outside:
// the site's color tokens are overridden on a wrapper, and the few colors written straight into the components are
// matched by their inline style and remapped. The live homepage and its components are not touched.
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import AgentsSection from '@/components/AgentsSection'
import IndustriesSection from '@/components/IndustriesSection'
import UrgencySection from '@/components/UrgencySection'
import IntegrationsSection from '@/components/IntegrationsSection'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import type { ReactNode } from 'react'

export type Theme = {
  name: string
  // Leave the font fields out to keep the site's own font (Inter).
  fontsHref?: string
  bodyFont?: string
  headFont?: string
  headWeight?: number
  bg: string // page and former white sections
  band: string // former black sections
  panel: string // cards and former grey sections
  text: string
  muted: string
  accent: string // buttons and highlights
  accentText: string // accent used as text
  line: string
}

// Inline styles arrive either as written by the server ("background-color:#fff") or as the browser rewrites them
// ("background-color: rgb(255, 255, 255)"); match both.
const both = (a: string, b: string) => `.td [style*="${a}"], .td [style*="${b}"]`

export default function ThemeDemo({ t, backdrop, hero }: { t: Theme; backdrop?: ReactNode; hero?: ReactNode }) {
  const orb = !!backdrop
  const css = `
    .td { --color-bg: ${t.bg}; --color-text: ${t.text}; --color-surface: ${t.panel}; --color-muted: ${t.muted};
          --color-accent: ${t.accent}; --color-accent-on-dark: ${t.accentText};
          background: ${t.bg}; color: ${t.text}; }
    ${t.bodyFont ? `.td { --font-display: ${t.bodyFont}; font-family: ${t.bodyFont}; }
    .td h1, .td h2, .td h3, .td h1 *, .td h2 *, .td h3 * { font-family: ${t.headFont} !important; font-weight: ${t.headWeight} !important; }` : ''}
    ${both('background-color:#fff', 'background-color: rgb(255, 255, 255)')},
    ${both('background-color:#FFFFFF', 'background-color: rgb(255, 255, 255)')} { background-color: ${t.bg} !important; }
    ${both('background-color:#0A0A0A', 'background-color: rgb(10, 10, 10)')} { background-color: ${t.band} !important; }
    ${both('background-color:#E8E8ED', 'background-color: rgb(232, 232, 237)')} { background-color: ${t.panel} !important; }
    ${both('background-color:rgba(0,0,0,0.04)', 'background-color: rgba(0, 0, 0, 0.04)')} { background-color: ${t.panel} !important; }
    ${both('rgba(0,0,0,0.06)', 'rgba(0, 0, 0, 0.06)')},
    ${both('rgba(0,0,0,0.08)', 'rgba(0, 0, 0, 0.08)')},
    ${both('rgba(0,0,0,0.1)', 'rgba(0, 0, 0, 0.1)')} { border-color: ${t.line} !important; }
    ${both('rgba(26,122,53,0.08)', 'rgba(26, 122, 53, 0.08)')} { background-color: color-mix(in srgb, ${t.accent} 14%, transparent) !important; }
    ${both('rgba(26,122,53,0.2)', 'rgba(26, 122, 53, 0.2)')} { border-color: color-mix(in srgb, ${t.accent} 35%, transparent) !important; }
    ${both('rgba(36,138,61,0.12)', 'rgba(36, 138, 61, 0.12)')},
    ${both('rgba(36,138,61,0.06)', 'rgba(36, 138, 61, 0.06)')} { background: radial-gradient(ellipse, color-mix(in srgb, ${t.accent} 16%, transparent) 0%, transparent 70%) !important; }
    .td [style*="color:var(--color-accent)"]:not([style*="background-color:var(--color-accent)"]) { color: ${t.accentText} !important; }
    .td nav, .td header { background-color: color-mix(in srgb, ${t.bg} 88%, transparent) !important; }
    .td-orb section[aria-label="Hero"] { background-color: transparent !important; }
    @media (prefers-reduced-motion: reduce) { .core-orb { transition: none !important; } }
    .td ::selection { background: color-mix(in srgb, ${t.accent} 35%, transparent); }
  `
  return (
    <main className={orb ? 'td td-orb' : 'td'} style={orb ? { position: 'relative', isolation: 'isolate' } : undefined}>
      {t.fontsHref && <link rel="stylesheet" href={t.fontsHref} />}
      {backdrop}
      <Nav />
      {hero ?? <Hero />}
      <UrgencySection />
      <IndustriesSection />
      <IntegrationsSection />
      <AgentsSection />
      <FinalCTA />
      <Footer />
      <style dangerouslySetInnerHTML={{ __html: css }} />
    </main>
  )
}
