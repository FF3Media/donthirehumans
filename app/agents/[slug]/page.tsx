import Image from 'next/image'
import Link from 'next/link'
import CallPromise from '@/components/CallPromise'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import AgentChat from '@/components/AgentChat'
import { getAgentBySlug, getAllAgentSlugs, agents } from '@/lib/agents'

export async function generateStaticParams() {
  return getAllAgentSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const agent = getAgentBySlug(params.slug)
  if (!agent) return {}
  const url = `https://frankmedia.co/agents/${agent.slug}`
  const title = `${agent.role} | ${agent.tagline} | Frank Media`
  // Strip the "Meet [Name]." opener if present so the meta description leads with the value prop
  const desc = agent.description.replace(/^Meet [^.]+\.\s*/, '')
  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: desc,
      url,
      siteName: 'Frank Media',
      type: 'website',
      images: [{ url: `https://frankmedia.co${agent.avatar}`, width: 800, height: 800, alt: `${agent.name} — ${agent.role}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: desc,
      images: [`https://frankmedia.co${agent.avatar}`],
    },
  }
}

export default function AgentPage({ params }: { params: { slug: string } }) {
  const agent = getAgentBySlug(params.slug)
  if (!agent) notFound()

  // Order suggestions by category search demand so the highest-value pairings surface first
  const SEARCH_DEMAND_ORDER: Record<string, number> = {
    'seo-agent': 1,
    'email-agent': 2,
    'content-agent': 3,
    'paid-search-agent': 4,
    'social-agent': 5,
    'reputation-agent': 6,
    'customer-service-agent': 7,
    'cro-agent': 8,
    'sms-agent': 9,
  }
  const otherAgents = agents
    .filter((a) => a.slug !== agent.slug)
    .sort((a, b) => (SEARCH_DEMAND_ORDER[a.slug] ?? 99) - (SEARCH_DEMAND_ORDER[b.slug] ?? 99))
    .slice(0, 3)
  const url = `https://frankmedia.co/agents/${agent.slug}`

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: agent.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: agent.role,
    serviceType: agent.role,
    description: agent.description.replace(/^Meet [^.]+\.\s*/, ''),
    url,
    provider: {
      '@type': 'Organization',
      name: 'Frank Media',
      url: 'https://frankmedia.co',
    },
    areaServed: 'Worldwide',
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
      { '@type': 'ListItem', position: 2, name: 'Agents', item: 'https://frankmedia.co/agents' },
      { '@type': 'ListItem', position: 3, name: agent.role, item: url },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Nav dark />
      <main style={{ backgroundColor: '#0A0A0A', minHeight: '100vh' }}>

        {/* Visible breadcrumb (matches BreadcrumbList schema) */}
        <nav aria-label="Breadcrumb" style={{
          padding: 'clamp(90px, 12vw, 120px) clamp(24px, 5vw, 80px) 0',
          maxWidth: '1100px',
          margin: '0 auto',
        }}>
          <ol style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-display)',
            fontSize: '13px',
            color: 'rgba(255,255,255,0.4)',
            letterSpacing: '-0.01em',
          }}>
            <li>
              <Link href="/" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Home</Link>
            </li>
            <li aria-hidden="true" style={{ color: 'rgba(255,255,255,0.25)' }}>/</li>
            <li>
              <Link href="/agents" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Agents</Link>
            </li>
            <li aria-hidden="true" style={{ color: 'rgba(255,255,255,0.25)' }}>/</li>
            <li aria-current="page" style={{ color: 'rgba(255,255,255,0.7)' }}>{agent.role}</li>
          </ol>
        </nav>

        {/* Hero */}
        <section style={{
          padding: 'clamp(32px, 4vw, 56px) clamp(24px, 5vw, 80px) clamp(60px, 8vw, 80px)',
          maxWidth: '1100px',
          margin: '0 auto',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
            gap: 'clamp(40px, 5vw, 80px)',
            alignItems: 'center',
          }}>
            {/* Left */}
            <div>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(40px, 6vw, 68px)',
                letterSpacing: '-0.04em',
                lineHeight: 1.0,
                color: '#fff',
                marginBottom: '16px',
              }}>
                {agent.role}
              </h1>

              <p style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(20px, 2.4vw, 28px)',
                color: agent.color,
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                marginBottom: '20px',
              }}>
                {agent.tagline}
              </p>

              <p style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: 'clamp(16px, 1.6vw, 18px)',
                color: 'rgba(255,255,255,0.65)',
                lineHeight: 1.5,
                letterSpacing: '-0.01em',
                marginBottom: '32px',
              }}>
                {agent.description}
              </p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link
                  href="/contact"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: '15px',
                    letterSpacing: '-0.01em',
                    padding: '14px 28px',
                    borderRadius: '980px',
                    backgroundColor: 'var(--color-accent)',
                    color: '#fff',
                    textDecoration: 'none',
                  }}
                >
                  Hire {agent.name} →
                </Link>
                <Link
                  href="/contact"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    fontSize: '15px',
                    letterSpacing: '-0.01em',
                    padding: '14px 28px',
                    borderRadius: '980px',
                    border: `1.5px solid ${agent.color}`,
                    color: agent.color,
                    textDecoration: 'none',
                  }}
                >
                  Get my free AI plan
                </Link>
              </div>
              <CallPromise dark align="left" />
            </div>

            {/* Right — avatar + metrics */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
              <div style={{
                width: 'clamp(160px, 20vw, 220px)',
                height: 'clamp(160px, 20vw, 220px)',
                borderRadius: '32px',
                overflow: 'hidden',
                backgroundColor: '#E8E8ED',
                border: `2px solid ${agent.color}30`,
              }}>
                <Image
                  src={agent.avatar}
                  alt={`${agent.name} — Frank Media's ${agent.role}`}
                  width={220}
                  height={220}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }}
                />
              </div>

              {/* Metrics */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '12px',
                width: '100%',
              }}>
                {agent.metrics.map((m) => (
                  <div
                    key={m.label}
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      borderRadius: '16px',
                      border: '1px solid rgba(255,255,255,0.08)',
                      padding: '16px 12px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: 'clamp(18px, 2vw, 24px)',
                      color: agent.color,
                      letterSpacing: '-0.02em',
                      lineHeight: 1.1,
                      marginBottom: '6px',
                    }}>
                      {m.value}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '10px',
                      color: 'rgba(255,255,255,0.4)',
                      letterSpacing: '0.03em',
                      lineHeight: 1.4,
                    }}>
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />

        <article>

          {/* Byline + last updated (E-E-A-T signal) */}
          <div style={{
            padding: 'clamp(40px, 6vw, 60px) clamp(24px, 5vw, 80px) 0',
            maxWidth: '880px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '12px',
            fontFamily: 'var(--font-display)',
            fontSize: '13px',
            color: 'rgba(255,255,255,0.4)',
            letterSpacing: '-0.01em',
          }}>
            <span>By the <Link href="/" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.2)' }}>Frank Media</Link> team</span>
            <span aria-hidden="true" style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
            {agent.updated && (
              <>
                <span>Updated <time dateTime={agent.updated}>{new Date(agent.updated).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time></span>
                <span aria-hidden="true" style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
              </>
            )}
            <span>{agent.role}</span>
          </div>

          {/* TL;DR / Key Facts (LLM citation block) */}
          {agent.tldr && agent.tldr.length > 0 && (
            <section aria-labelledby="tldr-heading" style={{
              padding: 'clamp(24px, 3vw, 32px) clamp(24px, 5vw, 80px) 0',
              maxWidth: '880px',
              margin: '0 auto',
            }}>
              <div style={{
                backgroundColor: `${agent.color}10`,
                border: `1px solid ${agent.color}30`,
                borderRadius: '20px',
                padding: 'clamp(24px, 3vw, 32px)',
              }}>
                <h2 id="tldr-heading" style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '14px',
                  color: agent.color,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  margin: '0 0 16px',
                }}>
                  {agent.name} in 30 seconds
                </h2>
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}>
                  {agent.tldr.map((item) => (
                    <li key={item} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '15px',
                      color: 'rgba(255,255,255,0.85)',
                      lineHeight: 1.6,
                      letterSpacing: '-0.01em',
                    }}>
                      <span aria-hidden="true" style={{ color: agent.color, marginTop: '2px', flexShrink: 0 }}>→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* How it works (full-width, H3 question subheadings) */}
          <section style={{
            padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
            maxWidth: '880px',
            margin: '0 auto',
          }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(26px, 3vw, 36px)',
              letterSpacing: '-0.03em',
              color: '#fff',
              marginBottom: '32px',
            }}>
              How does an AI {agent.role} work?
            </h2>

            {agent.sections && agent.sections.length > 0 ? (
              agent.sections.map((s) => (
                <div key={s.heading} style={{ marginBottom: '36px' }}>
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: 'clamp(18px, 2vw, 22px)',
                    letterSpacing: '-0.02em',
                    color: '#fff',
                    marginBottom: '12px',
                  }}>
                    {s.heading}
                  </h3>
                  <p style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '16px',
                    color: 'rgba(255,255,255,0.65)',
                    lineHeight: 1.75,
                    letterSpacing: '-0.01em',
                    margin: 0,
                  }}>
                    {s.body}
                  </p>
                </div>
              ))
            ) : (
              agent.longDescription.trim().split('\n\n').map((para, i) => (
                <p key={i} style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '16px',
                  color: 'rgba(255,255,255,0.65)',
                  lineHeight: 1.75,
                  letterSpacing: '-0.01em',
                  marginBottom: '16px',
                }}>
                  {para.trim()}
                </p>
              ))
            )}

            {agent.slug === 'seo-agent' && (
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '15px',
                color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.7,
                letterSpacing: '-0.01em',
                marginTop: '32px',
                paddingTop: '24px',
                borderTop: '1px solid rgba(255,255,255,0.06)',
              }}>
                Pair Michael with our <Link href="/agents/content-agent" style={{ color: agent.color, textDecoration: 'none', borderBottom: `1px solid ${agent.color}40` }}>content marketing agent</Link> to compound rankings, or with our <Link href="/agents/paid-search-agent" style={{ color: agent.color, textDecoration: 'none', borderBottom: `1px solid ${agent.color}40` }}>paid search agent</Link> to capture demand while organic builds. <Link href="/agents" style={{ color: agent.color, textDecoration: 'none', borderBottom: `1px solid ${agent.color}40` }}>See all agents</Link>.
              </p>
            )}
          </section>

          {/* Divider */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />

          {/* What it delivers (full-width, semantic UL) */}
          <section style={{
            padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
            maxWidth: '880px',
            margin: '0 auto',
          }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(26px, 3vw, 36px)',
              letterSpacing: '-0.03em',
              color: '#fff',
              marginBottom: '24px',
            }}>
              What does {agent.name} deliver?
            </h2>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
              gap: '10px',
            }}>
              {agent.whatItDoes.map((item) => (
                <li key={item} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '14px 18px',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.06)',
                  fontFamily: 'var(--font-display)',
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.75)',
                  letterSpacing: '-0.01em',
                  lineHeight: 1.55,
                }}>
                  <span aria-hidden="true" style={{ color: agent.color, fontSize: '14px', flexShrink: 0, marginTop: '1px' }}>✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />

        {/* Integrations + Best for (semantic <ul>) */}
        <section style={{
          padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
          maxWidth: '880px',
          margin: '0 auto',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(40px, 5vw, 60px)',
          }}>
            <div>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(20px, 2.2vw, 24px)',
                letterSpacing: '-0.02em',
                color: '#fff',
                marginBottom: '16px',
              }}>
                What does {agent.name} integrate with?
              </h2>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
              }}>
                {agent.integrations.map((int) => (
                  <li key={int} style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.65)',
                    padding: '6px 14px',
                    borderRadius: '980px',
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    letterSpacing: '-0.01em',
                  }}>
                    {int}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(20px, 2.2vw, 24px)',
                letterSpacing: '-0.02em',
                color: '#fff',
                marginBottom: '16px',
              }}>
                Who is {agent.name} best for?
              </h2>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}>
                {agent.idealFor.map((item) => (
                  <li key={item} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    fontFamily: 'var(--font-display)',
                    fontSize: '14px',
                    color: 'rgba(255,255,255,0.6)',
                    letterSpacing: '-0.01em',
                    lineHeight: 1.55,
                  }}>
                    <span aria-hidden="true" style={{ color: agent.color, fontSize: '13px', flexShrink: 0, marginTop: '2px' }}>→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SEO-specific: What is GEO? + Comparison */}
        {agent.slug === 'seo-agent' && (
          <>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />
            <section style={{
              padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
              maxWidth: '880px',
              margin: '0 auto',
            }}>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(24px, 3vw, 36px)',
                letterSpacing: '-0.03em',
                color: '#fff',
                marginBottom: '24px',
              }}>
                What is Generative Engine Optimization (GEO)?
              </h2>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                color: 'rgba(255,255,255,0.7)',
                lineHeight: 1.75,
                letterSpacing: '-0.01em',
                marginBottom: '16px',
              }}>
                Generative Engine Optimization, or GEO, is the practice of structuring your website and content so that large language models cite you in their answers. When a buyer asks ChatGPT for a vendor recommendation, asks Gemini to compare two products, or reads a Google AI Overview, the brands that appear in those answers win the customer before a competitor gets a single click.
              </p>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                color: 'rgba(255,255,255,0.7)',
                lineHeight: 1.75,
                letterSpacing: '-0.01em',
                marginBottom: '16px',
              }}>
                GEO overlaps with traditional SEO on the technical foundations. Sites that load fast, have clean schema markup, and earn authoritative backlinks tend to win on both. Where GEO diverges is in content structure. LLMs reward clear answer-format paragraphs, factual claims with sources, comprehensive topical depth, and content built around the actual prompts buyers use.
              </p>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                color: 'rgba(255,255,255,0.7)',
                lineHeight: 1.75,
                letterSpacing: '-0.01em',
                marginBottom: '0',
              }}>
                Michael handles GEO across ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews in parallel with traditional SEO on Google. Most businesses have zero presence in AI search today. The brands that build it now will compound an unfair advantage as LLM-driven discovery continues to grow.
              </p>
            </section>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />
            <section style={{
              padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
              maxWidth: '1000px',
              margin: '0 auto',
            }}>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(24px, 3vw, 36px)',
                letterSpacing: '-0.03em',
                color: '#fff',
                marginBottom: '32px',
              }}>
                Michael vs. Traditional SEO Agency vs. In-House SEO
              </h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontFamily: 'var(--font-display)',
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.75)',
                  minWidth: '640px',
                }}>
                  <caption style={{ captionSide: 'bottom', textAlign: 'left', padding: '12px 0 0', fontFamily: 'var(--font-display)', fontSize: '12px', color: 'rgba(255,255,255,0.4)', letterSpacing: '-0.01em' }}>
                    Comparison of Frank Media&apos;s AI SEO &amp; GEO agent vs. traditional SEO agency vs. in-house SEO hire.
                  </caption>
                  <thead>
                    <tr style={{ borderBottom: `2px solid ${agent.color}40` }}>
                      <th scope="col" style={{ textAlign: 'left', padding: '14px 16px', fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.04em', fontSize: '12px', textTransform: 'uppercase' }}>What you get</th>
                      <th scope="col" style={{ textAlign: 'left', padding: '14px 16px', fontWeight: 700, color: agent.color, letterSpacing: '-0.01em' }}>Michael</th>
                      <th scope="col" style={{ textAlign: 'left', padding: '14px 16px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', letterSpacing: '-0.01em' }}>SEO Agency</th>
                      <th scope="col" style={{ textAlign: 'left', padding: '14px 16px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', letterSpacing: '-0.01em' }}>In-House SEO</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Starting cost per month', '$1,200', '$3,000–$10,000', '$6,000–$12,000+'],
                      ['Hours of attention per week', '24/7, every week', '4–8 hours', '40 hours, one person'],
                      ['Clients per strategist', 'You only', '15–25', 'You only'],
                      ['GEO included (ChatGPT, Gemini, AI Overviews)', 'Yes, by default', 'Rarely', 'Depends on hire'],
                      ['Connects to your GSC and GA4 data', 'Yes', 'Sometimes', 'Yes'],
                      ['Technical, on-page, and off-page audit', 'Continuous', 'Quarterly at best', 'Time-permitting'],
                      ['Setup fees and contracts', 'None', 'Common', 'Salary + benefits'],
                      ['Time to first output', 'Same week', '4–8 weeks', 'Months to hire'],
                    ].map((row, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                        <th scope="row" style={{ textAlign: 'left', padding: '14px 16px', color: '#fff', fontWeight: 500 }}>{row[0]}</th>
                        <td style={{ padding: '14px 16px', color: agent.color, fontWeight: 600 }}>{row[1]}</td>
                        <td style={{ padding: '14px 16px' }}>{row[2]}</td>
                        <td style={{ padding: '14px 16px' }}>{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />

        {/* FAQ — semantic <details>/<summary> */}
        <section style={{
          padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
          maxWidth: '760px',
          margin: '0 auto',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(26px, 3vw, 36px)',
            letterSpacing: '-0.03em',
            color: '#fff',
            marginBottom: '32px',
            textAlign: 'center',
          }}>
            {agent.role} — Frequently Asked Questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {agent.faqs.map((faq, i) => (
              <details
                key={i}
                style={{
                  padding: 'clamp(20px, 3vw, 24px) 0',
                  borderBottom: i < agent.faqs.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                }}
              >
                <summary style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: 'clamp(15px, 1.5vw, 17px)',
                  color: '#fff',
                  letterSpacing: '-0.02em',
                  cursor: 'pointer',
                  listStyle: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '16px',
                }}>
                  <span>{faq.question}</span>
                  <span aria-hidden="true" style={{ color: agent.color, fontSize: '18px', flexShrink: 0, lineHeight: 1 }}>+</span>
                </summary>
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '15px',
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.7,
                  letterSpacing: '-0.01em',
                  margin: '14px 0 0',
                }}>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        </article>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />

        {/* CTA */}
        <section style={{
          padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '300px',
            background: `radial-gradient(ellipse, ${agent.color}15 0%, transparent 70%)`,
            pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(32px, 5vw, 56px)',
              letterSpacing: '-0.04em',
              color: '#fff',
              lineHeight: 1.05,
              marginBottom: '16px',
            }}>
              Ready to hire {agent.name}?
            </h2>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(15px, 1.5vw, 17px)',
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.6,
              maxWidth: '440px',
              margin: '0 auto 32px',
            }}>
              Get your free AI plan and we&apos;ll show you exactly what {agent.name} can do for your business before you commit to anything.
            </p>
            <Link
              href="/contact"
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '16px',
                letterSpacing: '-0.01em',
                padding: '16px 36px',
                borderRadius: '980px',
                backgroundColor: 'var(--color-accent)',
                color: '#fff',
                textDecoration: 'none',
              }}
            >
              Get my free AI plan
            </Link>
            <CallPromise dark />
          </div>
        </section>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />

        {/* Pair with — contextual recommendations */}
        <section aria-labelledby="pair-heading" style={{
          padding: 'clamp(60px, 8vw, 80px) clamp(24px, 5vw, 80px)',
          maxWidth: '880px',
          margin: '0 auto',
        }}>
          <h2 id="pair-heading" style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(20px, 2.5vw, 28px)',
            letterSpacing: '-0.03em',
            color: '#fff',
            marginBottom: '20px',
          }}>
            Pair {agent.name} with
          </h2>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}>
            {otherAgents.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/agents/${a.slug}`}
                  className="agent-back"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '18px 22px',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    borderRadius: '14px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    textDecoration: 'none',
                    transition: 'border-color 200ms ease, background-color 200ms ease',
                  }}
                >
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    backgroundColor: '#E8E8ED',
                    flexShrink: 0,
                  }}>
                    <Image
                      src={a.avatar}
                      alt={`${a.name} — Frank Media's ${a.role}`}
                      width={44}
                      height={44}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 600,
                      fontSize: '15px',
                      color: '#fff',
                      letterSpacing: '-0.02em',
                      marginBottom: '2px',
                    }}>
                      {a.name}, your {a.role}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '13px',
                      color: 'rgba(255,255,255,0.5)',
                      letterSpacing: '-0.01em',
                      lineHeight: 1.5,
                    }}>
                      {a.tagline}
                    </div>
                  </div>
                  <span aria-hidden="true" style={{ color: a.color, fontSize: '18px', flexShrink: 0 }}>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: '20px' }}>
            <Link
              href="/agents"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                color: 'rgba(255,255,255,0.4)',
                textDecoration: 'none',
                letterSpacing: '-0.01em',
              }}
            >
              See all nine Frank Media agents →
            </Link>
          </div>
        </section>

      </main>
      <Footer />
      <AgentChat
        slug={agent.slug}
        name={agent.name}
        role={agent.role}
        avatar={agent.avatar}
        color={agent.color}
      />
    </>
  )
}
