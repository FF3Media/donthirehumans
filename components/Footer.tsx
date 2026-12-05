'use client'

// Footer: current pages only, body-size text (Frank, Dec 5, 2026 design review).
// No city or country: Frank doesn't want the brand to read as local (Dec 5, 2026).
// No "Get my free AI plan" link: the closing section right above already has the button (Frank, Dec 5, 2026).
const links = [
  { label: 'Agents', href: '/agents' },
  { label: 'Industries', href: '/industries' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
]

const text = {
  fontFamily: 'var(--font-display)',
  fontSize: '15px',
  letterSpacing: '-0.01em',
  color: 'var(--color-muted)',
  textDecoration: 'none',
} as const

export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      style={{
        backgroundColor: 'var(--color-bg)',
        padding: 'clamp(48px, 6vw, 64px) clamp(24px, 5vw, 80px) clamp(32px, 4vw, 40px)',
      }}
    >
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '32px',
      }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', letterSpacing: '-0.02em', color: 'var(--color-text)', marginBottom: '6px' }}>
            Frank Media
          </div>
          <div style={text}>AI teams for e-commerce brands.</div>
        </div>

        <nav aria-label="Footer">
          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 28px', listStyle: 'none', padding: 0, margin: 0 }}>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} style={text}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div style={{ ...text, fontSize: '14px', maxWidth: '1200px', margin: '32px auto 0', display: 'flex', flexWrap: 'wrap', gap: '8px 24px' }}>
        <span>© 2026 Frank Media.</span>
        <a href="/privacy" style={{ ...text, fontSize: '14px' }}>Privacy</a>
        <a href="/terms" style={{ ...text, fontSize: '14px' }}>Terms</a>
      </div>
    </footer>
  )
}
