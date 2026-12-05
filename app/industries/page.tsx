import Link from 'next/link'
import CallPromise from '@/components/CallPromise'
import { onDark } from '@/lib/contrast'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { industries, PLANNED_INDUSTRIES } from '@/lib/industries'

export const metadata: Metadata = {
  title: 'Industries We Serve | Frank Media',
  description: 'Frank Media runs marketing for ecommerce, home services, healthcare, real estate, legal, and dental brands. Nine AI employees, every channel covered, fully managed.',
  alternates: { canonical: 'https://frankmedia.co/industries' },
}

export default function IndustriesPage() {
  return (
    <>
      <Nav dark />
      <main style={{ backgroundColor: 'var(--color-band)', minHeight: '100vh' }}>

        {/* Hero */}
        <section style={{
          padding: 'clamp(100px, 14vw, 160px) clamp(24px, 5vw, 80px) clamp(60px, 8vw, 100px)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '800px', height: '500px',
            background: 'radial-gradient(ellipse, rgba(43,140,255,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative' }}>
            <p style={{
              fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '12px',
              color: 'var(--color-accent-on-dark)', letterSpacing: '0.1em',
              textTransform: 'uppercase', marginBottom: '20px',
            }}>
              Industries we serve
            </p>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontWeight: 800,
              fontSize: 'clamp(40px, 7vw, 80px)',
              letterSpacing: '-0.04em', lineHeight: 1.0,
              color: '#fff', marginBottom: '24px',
            }}>
              Built for the<br />
              <span style={{ color: 'var(--color-accent-on-dark)' }}>industries we know.</span>
            </h1>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(16px, 1.8vw, 20px)',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.6, maxWidth: '600px',
              margin: '0 auto 40px',
            }}>
              Each industry has its own playbook. Pick yours to see the channels that move the needle and the agent stack we recommend.
            </p>
          </div>
        </section>

        {/* Industry grid */}
        <section style={{
          padding: '0 clamp(24px, 5vw, 80px) clamp(80px, 10vw, 120px)',
          maxWidth: '1200px',
          margin: '0 auto',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(16px, 2vw, 24px)',
          }}>
            {PLANNED_INDUSTRIES.map((p) => {
              const built = industries.find((i) => i.slug === p.slug)
              if (built) {
                return (
                  <Link
                    key={p.slug}
                    href={`/industries/${p.slug}`}
                    style={{
                      display: 'block',
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      borderRadius: '24px',
                      border: `1px solid ${built.color}30`,
                      padding: 'clamp(24px, 3vw, 36px)',
                      textDecoration: 'none',
                      transition: 'border-color 300ms ease, background-color 300ms ease',
                    }}
                  >
                    <h2 style={{
                      fontFamily: 'var(--font-display)', fontWeight: 700,
                      fontSize: 'clamp(22px, 2vw, 26px)',
                      color: '#fff', letterSpacing: '-0.02em',
                      margin: '0 0 12px',
                    }}>
                      {built.name}
                    </h2>
                    <p style={{
                      fontFamily: 'var(--font-display)', fontSize: '15px',
                      color: 'rgba(255,255,255,0.55)', lineHeight: 1.6,
                      letterSpacing: '-0.01em', marginBottom: '20px',
                    }}>
                      {built.tagline}
                    </p>
                    <span style={{
                      fontFamily: 'var(--font-display)', fontSize: '13px',
                      color: onDark(built.color), letterSpacing: '-0.01em',
                    }}>
                      View industry →
                    </span>
                  </Link>
                )
              }
              // Coming soon card
              return (
                <div key={p.slug} style={{
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  borderRadius: '24px',
                  border: '1px solid rgba(255,255,255,0.06)',
                  padding: 'clamp(24px, 3vw, 36px)',
                }}>
                  <h2 style={{
                    fontFamily: 'var(--font-display)', fontWeight: 700,
                    fontSize: 'clamp(22px, 2vw, 26px)',
                    color: 'rgba(255,255,255,0.6)', letterSpacing: '-0.02em',
                    margin: '0 0 12px',
                  }}>
                    {p.label}
                  </h2>
                  <p style={{
                    fontFamily: 'var(--font-display)', fontSize: '13px',
                    color: 'rgba(255,255,255,0.6)', letterSpacing: '0.06em',
                    textTransform: 'uppercase', margin: 0,
                  }}>
                    Coming soon
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section style={{
          padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
          textAlign: 'center',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 48px)',
            letterSpacing: '-0.04em', color: '#fff', marginBottom: '16px',
          }}>
            Don&apos;t see your industry?
          </h2>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(15px, 1.5vw, 17px)',
            color: 'rgba(255,255,255,0.45)', lineHeight: 1.6,
            maxWidth: '480px', margin: '0 auto 32px',
          }}>
            Our agents work across most industries. Get your free AI plan and we&apos;ll map the right stack for your business.
          </p>
          <Link href="/contact" style={{
            display: 'inline-block',
            fontFamily: 'var(--font-display)', fontWeight: 600,
            fontSize: '15px', letterSpacing: '-0.01em',
            padding: '14px 32px', borderRadius: '980px',
            backgroundColor: 'var(--color-accent)', color: '#fff', textDecoration: 'none',
          }}>
            Get my free AI plan
          </Link>
          <CallPromise dark />
        </section>

      </main>
      <Footer />
    </>
  )
}
