import Image from 'next/image'
import Link from 'next/link'
import { onDark, onTint } from '@/lib/contrast'
import CallPromise from '@/components/CallPromise'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { agents } from '@/lib/agents'

// Display order on the hub page, ranked by category search demand
// (rough Google monthly search volume for category-defining queries)
const SEARCH_DEMAND_ORDER: Record<string, number> = {
  'seo-agent': 1,             // "SEO" 200K+/mo
  'email-agent': 2,           // "email marketing" 90K/mo
  'content-agent': 3,         // "content marketing" 74K/mo
  'paid-search-agent': 4,     // "PPC" 49K + "Google ads agency" 27K
  'social-agent': 5,          // "social media management" 33K
  'reputation-agent': 6,      // "reputation management" 33K
  'customer-service-agent': 7,// "customer service software" 18K + AI cluster
  'cro-agent': 8,             // "conversion rate optimization" 18K
  'sms-agent': 9,             // "SMS marketing" 14K
}
const orderedAgents = [...agents].sort(
  (a, b) => (SEARCH_DEMAND_ORDER[a.slug] ?? 99) - (SEARCH_DEMAND_ORDER[b.slug] ?? 99)
)

export const metadata: Metadata = {
  title: 'Meet the Agents | Frank Media',
  description: 'Fully managed AI employees that run your business. Email, SEO, paid search, social, customer service, content, SMS, reputation, and conversion rate optimization. Each one is built to run autonomously.',
}

export default function AgentsPage() {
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
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '800px',
            height: '500px',
            background: 'radial-gradient(ellipse, rgba(43,140,255,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative' }}>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: '12px',
              color: 'var(--color-accent-on-dark)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}>
              Your AI team
            </p>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(40px, 7vw, 80px)',
              letterSpacing: '-0.04em',
              lineHeight: 1.0,
              color: '#fff',
              marginBottom: '24px',
            }}>
              Fully managed AI employees<br />
              <span style={{ color: 'var(--color-accent-on-dark)' }}>that run your business.</span>
            </h1>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(16px, 1.8vw, 20px)',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.6,
              maxWidth: '560px',
              margin: '0 auto 40px',
            }}>
              Each agent is fully managed, fully integrated, and built to run without oversight. Pick one or build your whole team.
            </p>
            <Link
              href="/contact"
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '15px',
                letterSpacing: '-0.01em',
                padding: '14px 32px',
                borderRadius: '980px',
                backgroundColor: 'var(--color-accent)',
                color: '#fff',
                textDecoration: 'none',
                transition: 'opacity 200ms ease',
              }}
            >
              Get my free AI plan
            </Link>
            <CallPromise dark />
          </div>
        </section>

        {/* Agent grid */}
        <section style={{
          padding: '0 clamp(24px, 5vw, 80px) clamp(80px, 10vw, 120px)',
          maxWidth: '1300px',
          margin: '0 auto',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(16px, 2vw, 28px)',
          }}>
            {orderedAgents.map((agent) => (
              <Link
                key={agent.slug}
                href={`/agents/${agent.slug}`}
                className="agent-hub-card"
                style={{
                  display: 'block',
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  borderRadius: '24px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  padding: 'clamp(24px, 3vw, 36px)',
                  textDecoration: 'none',
                  transition: 'border-color 300ms ease, background-color 300ms ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', marginBottom: '20px' }}>
                  <div style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    backgroundColor: 'var(--color-dim)',
                    flexShrink: 0,
                  }}>
                    <Image
                      src={agent.avatar}
                      alt={agent.name}
                      width={72}
                      height={72}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }}
                    />
                  </div>
                  <div>
                    <h2 style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: 'clamp(20px, 2vw, 24px)',
                      color: '#fff',
                      letterSpacing: '-0.02em',
                      margin: '0 0 4px',
                    }}>
                      {agent.name}
                    </h2>
                    <div style={{
                      display: 'inline-block',
                      padding: '3px 12px',
                      borderRadius: '980px',
                      backgroundColor: `${agent.color}18`,
                      border: `1px solid ${agent.color}30`,
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '11px',
                        color: onTint(agent.color, '18'),
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}>
                        {agent.role}
                      </span>
                    </div>
                  </div>
                </div>

                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.5)',
                  lineHeight: 1.65,
                  letterSpacing: '-0.01em',
                  marginBottom: '20px',
                }}>
                  {agent.description}
                </p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-display)',
                  fontSize: '13px',
                  color: onDark(agent.color),
                  letterSpacing: '-0.01em',
                }}>
                  <span>Chat with {agent.name}</span>
                  <span>→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section style={{
          padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
          textAlign: 'center',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 48px)',
            letterSpacing: '-0.04em',
            color: '#fff',
            marginBottom: '16px',
          }}>
            Not sure where to start?
          </h2>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(15px, 1.5vw, 17px)',
            color: 'rgba(255,255,255,0.45)',
            lineHeight: 1.6,
            maxWidth: '480px',
            margin: '0 auto 32px',
          }}>
            Get your free AI plan and we&apos;ll tell you exactly which agents will move the needle for your business.
          </p>
          <Link
            href="/contact"
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '15px',
              letterSpacing: '-0.01em',
              padding: '14px 32px',
              borderRadius: '980px',
              backgroundColor: 'var(--color-accent)',
              color: '#fff',
              textDecoration: 'none',
            }}
          >
            Get my free AI plan
          </Link>
          <CallPromise dark />
        </section>

      </main>
      <Footer />
    </>
  )
}
