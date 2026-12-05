import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

// Shared layout for /privacy and /terms: one readable column, body-size text.
export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main style={{ backgroundColor: 'var(--color-bg)', padding: 'clamp(120px, 14vw, 160px) clamp(24px, 5vw, 80px) clamp(72px, 8vw, 96px)' }}>
        <article className="legal" style={{ maxWidth: '680px', margin: '0 auto' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(36px, 5.5vw, 56px)',
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            color: 'var(--color-text)',
            margin: '0 0 12px',
          }}>
            {title}
          </h1>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-muted)', margin: '0 0 40px' }}>
            Last updated {updated}
          </p>
          {children}
        </article>
      </main>
      <Footer />
      <style>{`
        .legal h2 { font-family: var(--font-display); font-weight: 700; font-size: 22px; letter-spacing: -0.02em; color: var(--color-text); margin: 40px 0 12px; }
        .legal p, .legal li { font-family: var(--font-display); font-size: 17px; line-height: 1.65; color: var(--color-text); letter-spacing: -0.01em; }
        .legal p { margin: 0 0 16px; }
        .legal ul { margin: 0 0 16px; padding-left: 22px; }
        .legal li { margin-bottom: 8px; }
        .legal a { color: var(--color-accent-on-dark); text-underline-offset: 3px; }
        .legal a:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; border-radius: 2px; }
      `}</style>
    </>
  )
}
