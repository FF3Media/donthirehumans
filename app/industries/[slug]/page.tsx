import Image from 'next/image'
import Link from 'next/link'
import CallPromise from '@/components/CallPromise'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getIndustryBySlug, getAllIndustrySlugs } from '@/lib/industries'
import { agents } from '@/lib/agents'

export async function generateStaticParams() {
  return getAllIndustrySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const industry = getIndustryBySlug(params.slug)
  if (!industry) return {}
  const url = `https://frankmedia.co/industries/${industry.slug}`
  const title = `${industry.h1} | Frank Media`
  return {
    title,
    description: industry.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: industry.description,
      url,
      siteName: 'Frank Media',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: industry.description,
    },
  }
}

export default function IndustryPage({ params }: { params: { slug: string } }) {
  const industry = getIndustryBySlug(params.slug)
  if (!industry) notFound()

  const url = `https://frankmedia.co/industries/${industry.slug}`
  const recommendedAgents = industry.recommendedAgents
    .map((slug) => agents.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: industry.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: industry.h1,
    serviceType: `Marketing services for ${industry.name}`,
    description: industry.description,
    url,
    provider: {
      '@type': 'Organization',
      name: 'Frank Media',
      url: 'https://frankmedia.co',
    },
    areaServed: 'Worldwide',
    audience: {
      '@type': 'BusinessAudience',
      name: industry.name,
    },
    offers: {
      '@type': 'Offer',
      price: '1200',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '1200',
        priceCurrency: 'USD',
        unitText: 'MONTH',
      },
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://frankmedia.co' },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://frankmedia.co/industries' },
      { '@type': 'ListItem', position: 3, name: industry.name, item: url },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Nav dark />
      <main style={{ backgroundColor: '#0A0A0A', minHeight: '100vh' }}>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{
          padding: 'clamp(90px, 12vw, 120px) clamp(24px, 5vw, 80px) 0',
          maxWidth: '1100px',
          margin: '0 auto',
        }}>
          <ol style={{
            listStyle: 'none', padding: 0, margin: 0,
            display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px',
            fontFamily: 'var(--font-display)', fontSize: '13px',
            color: 'rgba(255,255,255,0.4)', letterSpacing: '-0.01em',
          }}>
            <li><Link href="/" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Home</Link></li>
            <li aria-hidden="true" style={{ color: 'rgba(255,255,255,0.25)' }}>/</li>
            <li><Link href="/industries" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Industries</Link></li>
            <li aria-hidden="true" style={{ color: 'rgba(255,255,255,0.25)' }}>/</li>
            <li aria-current="page" style={{ color: 'rgba(255,255,255,0.7)' }}>{industry.name}</li>
          </ol>
        </nav>

        {/* Hero */}
        <section style={{
          padding: 'clamp(32px, 4vw, 56px) clamp(24px, 5vw, 80px) clamp(40px, 6vw, 60px)',
          maxWidth: '1100px',
          margin: '0 auto',
        }}>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500, fontSize: '12px',
            color: industry.color,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            marginBottom: '20px',
          }}>
            Industry — {industry.name}
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(40px, 6vw, 72px)',
            letterSpacing: '-0.04em',
            lineHeight: 1.0,
            color: '#fff',
            marginBottom: '20px',
            maxWidth: '900px',
          }}>
            {industry.h1}
          </h1>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(20px, 2.4vw, 28px)',
            color: industry.color,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            marginBottom: '24px',
            maxWidth: '800px',
          }}>
            {industry.tagline}
          </p>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: 'clamp(16px, 1.6vw, 18px)',
            color: 'rgba(255,255,255,0.65)',
            lineHeight: 1.6,
            letterSpacing: '-0.01em',
            marginBottom: '32px',
            maxWidth: '760px',
          }}>
            {industry.description}
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '15px',
              letterSpacing: '-0.01em', padding: '14px 28px', borderRadius: '980px',
              backgroundColor: 'var(--color-accent)', color: '#fff', textDecoration: 'none',
            }}>
              Get my free AI plan
            </Link>
            <Link href="/agents" style={{
              fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '15px',
              letterSpacing: '-0.01em', padding: '14px 28px', borderRadius: '980px',
              border: `1.5px solid ${industry.color}`, color: industry.color, textDecoration: 'none',
            }}>
              Meet the agents
            </Link>
          </div>
          <CallPromise dark align="left" />
        </section>

        <article style={{ maxWidth: '760px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 80px)' }}>

          {/* Byline */}
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: '13px',
            color: 'rgba(255,255,255,0.4)', letterSpacing: '-0.01em',
            marginBottom: '40px',
          }}>
            By the Frank Media team • Updated <time dateTime={industry.updated}>{new Date(industry.updated).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time> • Marketing for {industry.name}
          </p>

          {/* TL;DR */}
          <aside style={{
            backgroundColor: `${industry.color}10`,
            border: `1px solid ${industry.color}30`,
            borderRadius: '20px',
            padding: 'clamp(20px, 3vw, 28px)',
            marginBottom: '56px',
          }}>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: '13px',
              color: industry.color, letterSpacing: '0.08em',
              textTransform: 'uppercase', fontWeight: 700, margin: '0 0 12px',
            }}>
              {industry.shortName} marketing in 30 seconds
            </h2>
            <ul style={{
              listStyle: 'none', padding: 0, margin: 0,
              display: 'flex', flexDirection: 'column', gap: '10px',
            }}>
              {industry.tldr.map((bullet, i) => (
                <li key={i} style={{
                  fontFamily: 'var(--font-display)', fontSize: '15px',
                  color: 'rgba(255,255,255,0.85)', lineHeight: 1.55,
                  letterSpacing: '-0.01em', paddingLeft: '20px', position: 'relative',
                }}>
                  <span style={{ position: 'absolute', left: 0, color: industry.color }}>→</span>
                  {bullet}
                </li>
              ))}
            </ul>
          </aside>

          {/* Sections */}
          <section style={{ marginBottom: '56px' }}>
            {industry.sections.map((s, i) => (
              <div key={i} style={{ marginBottom: '40px' }}>
                <h2 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: 'clamp(22px, 2.4vw, 28px)',
                  color: '#fff', letterSpacing: '-0.02em',
                  lineHeight: 1.2, margin: '0 0 16px',
                }}>
                  {s.heading}
                </h2>
                <p style={{
                  fontFamily: 'var(--font-display)', fontSize: '17px',
                  color: 'rgba(255,255,255,0.7)', lineHeight: 1.7,
                  letterSpacing: '-0.01em', margin: 0,
                }}>
                  {s.body}
                </p>
              </div>
            ))}
          </section>

          {/* Channels */}
          <section style={{ marginBottom: '56px' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 'clamp(22px, 2.4vw, 28px)',
              color: '#fff', letterSpacing: '-0.02em',
              lineHeight: 1.2, margin: '0 0 20px',
            }}>
              Which channels move the needle in {industry.shortName.toLowerCase()}?
            </h2>
            <ul style={{
              listStyle: 'none', padding: 0, margin: 0,
              display: 'flex', flexDirection: 'column', gap: '12px',
            }}>
              {industry.channels.map((c, i) => (
                <li key={i} style={{
                  fontFamily: 'var(--font-display)', fontSize: '16px',
                  color: 'rgba(255,255,255,0.8)', lineHeight: 1.55,
                  letterSpacing: '-0.01em',
                  padding: '14px 18px',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '12px',
                }}>
                  {c}
                </li>
              ))}
            </ul>
          </section>

          {/* Pain points */}
          <section style={{ marginBottom: '56px' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 'clamp(22px, 2.4vw, 28px)',
              color: '#fff', letterSpacing: '-0.02em',
              lineHeight: 1.2, margin: '0 0 20px',
            }}>
              What problems do {industry.shortName.toLowerCase()} brands hire us to fix?
            </h2>
            <ul style={{
              listStyle: 'none', padding: 0, margin: 0,
              display: 'flex', flexDirection: 'column', gap: '10px',
            }}>
              {industry.painPoints.map((p, i) => (
                <li key={i} style={{
                  fontFamily: 'var(--font-display)', fontSize: '16px',
                  color: 'rgba(255,255,255,0.75)', lineHeight: 1.55,
                  letterSpacing: '-0.01em', paddingLeft: '24px', position: 'relative',
                }}>
                  <span style={{ position: 'absolute', left: 0, color: industry.color, fontWeight: 700 }}>×</span>
                  {p}
                </li>
              ))}
            </ul>
          </section>

          {/* Integrations */}
          <section style={{ marginBottom: '56px' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 'clamp(22px, 2.4vw, 28px)',
              color: '#fff', letterSpacing: '-0.02em',
              lineHeight: 1.2, margin: '0 0 20px',
            }}>
              What does Frank Media integrate with for {industry.shortName.toLowerCase()}?
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {industry.integrations.map((tool) => (
                <span key={tool} style={{
                  fontFamily: 'var(--font-display)', fontSize: '14px',
                  color: 'rgba(255,255,255,0.75)',
                  padding: '8px 14px',
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '980px',
                }}>
                  {tool}
                </span>
              ))}
            </div>
          </section>
        </article>

        {/* Recommended agent stack — full width */}
        <section style={{
          padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
          maxWidth: '1200px',
          margin: '0 auto',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 44px)',
            color: '#fff', letterSpacing: '-0.03em',
            lineHeight: 1.1, margin: '0 0 12px',
            textAlign: 'center',
          }}>
            The recommended agent stack for {industry.name}
          </h2>
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: '16px',
            color: 'rgba(255,255,255,0.5)', lineHeight: 1.6,
            textAlign: 'center', maxWidth: '600px', margin: '0 auto 48px',
          }}>
            Ranked by impact for {industry.shortName.toLowerCase()} brands. Start with the top three or run the full stack.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
            gap: '20px',
          }}>
            {recommendedAgents.map((a, i) => (
              <Link key={a.slug} href={`/agents/${a.slug}`} style={{
                display: 'block',
                backgroundColor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px',
                padding: '24px',
                textDecoration: 'none',
                position: 'relative',
              }}>
                <span style={{
                  position: 'absolute', top: '20px', right: '20px',
                  fontFamily: 'var(--font-display)', fontSize: '12px',
                  color: 'rgba(255,255,255,0.3)', fontWeight: 700,
                }}>
                  #{i + 1}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
                  <div style={{
                    width: '52px', height: '52px',
                    borderRadius: '12px', overflow: 'hidden',
                    backgroundColor: '#E8E8ED', flexShrink: 0,
                  }}>
                    <Image src={a.avatar} alt={a.name} width={52} height={52}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }} />
                  </div>
                  <div>
                    <h3 style={{
                      fontFamily: 'var(--font-display)', fontWeight: 700,
                      fontSize: '17px', color: '#fff',
                      letterSpacing: '-0.01em', margin: '0 0 2px',
                    }}>
                      {a.name}
                    </h3>
                    <p style={{
                      fontFamily: 'var(--font-display)', fontSize: '12px',
                      color: a.color, margin: 0, letterSpacing: '0.02em',
                    }}>
                      {a.role}
                    </p>
                  </div>
                </div>
                <p style={{
                  fontFamily: 'var(--font-display)', fontSize: '14px',
                  color: 'rgba(255,255,255,0.6)', lineHeight: 1.55,
                  letterSpacing: '-0.01em', margin: 0,
                }}>
                  {a.tagline}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section style={{
          maxWidth: '760px', margin: '0 auto',
          padding: 'clamp(40px, 6vw, 80px) clamp(24px, 5vw, 80px)',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 44px)',
            color: '#fff', letterSpacing: '-0.03em',
            lineHeight: 1.1, margin: '0 0 32px',
          }}>
            Frequently asked questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {industry.faqs.map((f, i) => (
              <details key={i} style={{
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '14px',
                padding: '18px 22px',
              }}>
                <summary style={{
                  fontFamily: 'var(--font-display)', fontWeight: 600,
                  fontSize: '17px', color: '#fff',
                  letterSpacing: '-0.01em', cursor: 'pointer',
                  listStyle: 'none', display: 'flex',
                  justifyContent: 'space-between', alignItems: 'center', gap: '16px',
                }}>
                  <span>{f.question}</span>
                  <span aria-hidden="true" className="faq-marker" style={{
                    fontSize: '20px', color: industry.color,
                    transition: 'transform 200ms ease', flexShrink: 0,
                  }}>+</span>
                </summary>
                <p style={{
                  fontFamily: 'var(--font-display)', fontSize: '16px',
                  color: 'rgba(255,255,255,0.7)', lineHeight: 1.65,
                  letterSpacing: '-0.01em', margin: '14px 0 0',
                }}>
                  {f.answer}
                </p>
              </details>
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
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 48px)',
            letterSpacing: '-0.04em', color: '#fff', marginBottom: '16px',
          }}>
            Ready to scale your {industry.shortName.toLowerCase()} marketing?
          </h2>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(15px, 1.5vw, 17px)',
            color: 'rgba(255,255,255,0.45)', lineHeight: 1.6,
            maxWidth: '480px', margin: '0 auto 32px',
          }}>
            Get your free AI plan and we&apos;ll tell you exactly which agents will move the needle for your business.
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
