import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CallPromise from '@/components/CallPromise'
import { agents } from '@/lib/agents'

const LAST_UPDATED = '2026-04-23'

export const metadata: Metadata = {
  title: 'About Frank Media | The AI Marketing Agency Built on Agents, Not Headcount',
  description:
    'Frank Media is an AI marketing agency founded by Frank Fitzgerald. We replace expensive, hard-to-hire marketing teams with a fully managed team of AI employees — same coverage, a fraction of the cost, no sick days, no turnover.',
  keywords: [
    'AI marketing agency', 'AI marketing agents', 'autonomous marketing',
    'managed marketing service', 'AI agency', 'replace marketing team',
    'agentic marketing', 'Frank Fitzgerald', 'Frank Media founder',
  ],
  alternates: { canonical: 'https://frankmedia.co/about' },
  openGraph: {
    title: 'About Frank Media | The AI Marketing Agency',
    description:
      'Frank Media replaces expensive marketing teams with fully managed AI employees. Same coverage, a fraction of the cost, no sick days, no turnover.',
    url: 'https://frankmedia.co/about',
    siteName: 'Frank Media',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Frank Media | The AI Marketing Agency',
    description:
      'Frank Media replaces expensive marketing teams with fully managed AI employees. Same coverage, a fraction of the cost, no sick days, no turnover.',
  },
}

export default function AboutPage() {
  const SEARCH_DEMAND_ORDER: Record<string, number> = {
    'seo-agent': 1, 'email-agent': 2, 'content-agent': 3,
    'paid-search-agent': 4, 'social-agent': 5, 'reputation-agent': 6,
    'customer-service-agent': 7, 'cro-agent': 8, 'sms-agent': 9,
  }
  const orderedAgents = [...agents].sort(
    (a, b) => (SEARCH_DEMAND_ORDER[a.slug] ?? 99) - (SEARCH_DEMAND_ORDER[b.slug] ?? 99)
  )

  const faqs = [
    {
      question: 'What is Frank Media?',
      answer:
        'Frank Media is an AI marketing agency. We are a fully managed team of AI employees covering every marketing channel — SEO, email, paid search, social, content, SMS, reputation, customer service, and conversion rate optimization. Each agent runs one channel, shares data with every other agent, and runs 24 hours a day with zero turnover, zero sick days, and zero recruiting overhead.',
    },
    {
      question: 'Who founded Frank Media?',
      answer:
        'Frank Media was founded by Frank Fitzgerald in 2025 after a decade running and hiring traditional marketing teams. After watching the same hiring cycle repeat — recruit, train, ramp, lose to a counter-offer, start over — Frank built the agency he wished existed: one where the team never quits, never burns out, and never bills for a "ramp-up" month.',
    },
    {
      question: 'How is an AI marketing agency different from a traditional agency?',
      answer:
        'A traditional agency staffs humans against your account, charges $5,000 to $25,000 per month per channel, and bills for hours. Frank Media runs your marketing on a coordinated team of AI employees that share data with each other and operate around the clock. Pricing is a flat $1,200 per employee per month with no setup fees, no contracts, and no headcount risk.',
    },
    {
      question: 'How much does Frank Media cost compared to hiring a marketing team?',
      answer:
        'A typical in-house marketing team — head of marketing, paid media manager, SEO lead, email manager, content writer, plus tools — runs $40,000 to $50,000 per month in fully loaded cost. A 4-employee Frank Media stack covering the same scope is $4,800 per month. That is roughly a 90% reduction with the same coverage and faster execution.',
    },
    {
      question: 'Do AI marketing agents really replace human employees?',
      answer:
        'For execution work — running ads, writing emails, optimizing landing pages, posting content, monitoring performance — yes. The agents do the work that fills 80% of a marketing employee\'s week. For high-level strategy and brand judgment, the Frank Media team supervises and steers the agents. You get the execution without the headcount.',
    },
    {
      question: 'What happens when an agent "calls in sick"?',
      answer:
        'They do not. AI employees do not take sick days, parental leave, or two-week vacations. They do not quit for a 15% raise at a competitor. They do not ghost you on Slack. If an agent goes down for a system reason, the Frank Media team is monitoring 24/7 and the agent is back in minutes, not days.',
    },
    {
      question: 'Which industries does Frank Media work with?',
      answer:
        'Ecommerce and DTC brands on Shopify, home services and skilled trades, healthcare and medical practices, real estate, law firms, and dental practices. The agents work across most industries that rely on digital marketing for growth.',
    },
    {
      question: 'How fast do brands see results?',
      answer:
        'Email and SMS automations typically generate measurable revenue within the first two to four weeks because they trigger off existing traffic. Paid channels show shifts within the first month. SEO and content compound over three to six months. CRO impacts conversion rate within the first 4 to 6 week testing cycle.',
    },
  ]

  // Schema.org: Organization + AboutPage + FAQPage + BreadcrumbList + Person (founder).
  // The Person/Organization graph helps both Google's knowledge panel and LLMs
  // (ChatGPT, Perplexity, Gemini) attribute claims correctly when they cite the page.
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://frankmedia.co/#organization',
    name: 'Frank Media',
    url: 'https://frankmedia.co',
    description:
      'Frank Media is an AI marketing agency. A fully managed team of AI employees covering every marketing channel, starting at $1,200 per employee per month.',
    foundingDate: '2025',
    founder: { '@id': 'https://frankmedia.co/about#frank' },
    slogan: 'Push a button. Run a business.',
    knowsAbout: [
      'SEO', 'Generative Engine Optimization', 'Email marketing', 'Paid search',
      'Social media marketing', 'Content marketing', 'SMS marketing',
      'Reputation management', 'Customer service automation',
      'Conversion rate optimization', 'AI marketing', 'Agentic marketing',
    ],
  }

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://frankmedia.co/about#frank',
    name: 'Frank Fitzgerald',
    jobTitle: 'Founder, Frank Media',
    worksFor: { '@id': 'https://frankmedia.co/#organization' },
    url: 'https://frankmedia.co/about',
    image: 'https://frankmedia.co/Frank.png',
    knowsAbout: ['AI marketing', 'Agentic marketing', 'Direct-to-consumer growth', 'Paid media'],
    description:
      'Founder of Frank Media. Spent a decade hiring and running marketing teams before building an agency where the team is fully agentic.',
  }

  const aboutPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: 'https://frankmedia.co/about',
    name: 'About Frank Media',
    description:
      'The vision, the founder, and the math behind Frank Media — an AI marketing agency replacing expensive human teams with fully managed AI employees.',
    mainEntity: { '@id': 'https://frankmedia.co/#organization' },
    about: { '@id': 'https://frankmedia.co/about#frank' },
    dateModified: LAST_UPDATED,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.tldr', 'h1', '.vision-statement'],
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://frankmedia.co' },
      { '@type': 'ListItem', position: 2, name: 'About', item: 'https://frankmedia.co/about' },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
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
            <li aria-current="page" style={{ color: 'rgba(255,255,255,0.7)' }}>About</li>
          </ol>
        </nav>

        {/* Hero — vision-first */}
        <section style={{
          padding: 'clamp(40px, 6vw, 80px) clamp(24px, 5vw, 80px) clamp(60px, 8vw, 100px)',
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'min(700px, 100vw)', height: '500px',
            background: 'radial-gradient(ellipse, rgba(36,138,61,0.12) 0%, transparent 70%)',
            pointerEvents: 'none', zIndex: 0,
          }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p style={{
              fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '12px',
              color: 'var(--color-accent-on-dark)', letterSpacing: '0.1em',
              textTransform: 'uppercase', marginBottom: '24px',
            }}>
              About Frank Media
            </p>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 'clamp(20px, 3vw, 32px)',
              flexWrap: 'wrap', margin: '0 0 32px',
            }}>
              <div style={{
                width: 'clamp(96px, 12vw, 140px)',
                height: 'clamp(96px, 12vw, 140px)',
                borderRadius: '24px', overflow: 'hidden',
                backgroundColor: '#E8E8ED',
                border: '2px solid rgba(36,138,61,0.3)',
                flexShrink: 0,
              }}>
                <Image src="/Frank.png" alt="Frank Fitzgerald, founder of Frank Media"
                  width={140} height={140}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }} />
              </div>
              <h1 style={{
                fontFamily: 'var(--font-display)', fontWeight: 800,
                fontSize: 'clamp(36px, 5.5vw, 64px)',
                letterSpacing: '-0.03em', lineHeight: 1.1,
                color: '#fff', margin: 0,
              }}>
                Hi, I&apos;m Frank.
              </h1>
            </div>

            {/* Lead — credentials first, then vision. Scannable for both humans and LLMs. */}
            <p className="tldr" style={{
              fontFamily: 'var(--font-display)', fontWeight: 500,
              fontSize: 'clamp(18px, 1.9vw, 22px)',
              color: 'rgba(255,255,255,0.85)', lineHeight: 1.6,
              letterSpacing: '-0.015em',
              margin: '0 0 24px',
              maxWidth: '760px',
            }}>
              I&apos;m an operator. I run marketing and sales teams at an <strong style={{ color: '#fff' }}>8-figure e-commerce business</strong>, where our AI teams already work across 30+ websites.
            </p>
            <p style={{
              fontFamily: 'var(--font-display)', fontWeight: 400,
              fontSize: 'clamp(16px, 1.6vw, 18px)',
              color: 'rgba(255,255,255,0.7)', lineHeight: 1.65,
              letterSpacing: '-0.01em',
              margin: '0 0 24px',
              maxWidth: '720px',
            }}>
              I&apos;ve been a marketer and entrepreneur for <strong style={{ color: '#fff' }}>15+ years</strong>. I&apos;ve built brands, hired teams, fired teams, run agencies, and signed enough payroll cheques to know exactly where the money goes — and where it gets wasted.
            </p>

            <p className="vision-statement" style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 'clamp(22px, 2.6vw, 32px)',
              color: '#fff', lineHeight: 1.35,
              letterSpacing: '-0.025em',
              margin: '0 0 20px',
              maxWidth: '760px',
            }}>
              What a time to be alive.{' '}
              <span style={{ color: 'var(--color-accent-on-dark)' }}>
                For the first time in history, you can run a real business with a full team of AI employees — at a fraction of what it used to cost.
              </span>
            </p>

            <p style={{
              fontFamily: 'var(--font-display)', fontWeight: 400,
              fontSize: 'clamp(16px, 1.6vw, 18px)',
              color: 'rgba(255,255,255,0.7)', lineHeight: 1.65,
              letterSpacing: '-0.01em',
              margin: '0 0 24px',
              maxWidth: '720px',
            }}>
              The business you used to need a year and a million dollars to build, you can now stand up overnight. Marketing, sales, support, content — every function that used to require a payroll, an HR system, and a recruiter — can now run as software, end-to-end, on a coordinated team of agents.
            </p>

            <p style={{
              fontFamily: 'var(--font-display)', fontWeight: 500,
              fontSize: 'clamp(16px, 1.6vw, 18px)',
              color: 'rgba(255,255,255,0.85)', lineHeight: 1.6,
              letterSpacing: '-0.01em',
              margin: '0 0 28px',
              maxWidth: '720px',
            }}>
              I believe every founder should be able to push a button and run a business. That&apos;s my mission. Frank Media is the agency that makes it real.
            </p>

            <p style={{
              fontFamily: 'var(--font-display)', fontSize: '13px',
              color: 'rgba(255,255,255,0.4)', letterSpacing: '-0.01em',
              margin: '0 0 32px',
            }}>
              By <strong style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>Frank Fitzgerald</strong>, Founder · Updated <time dateTime={LAST_UPDATED}>{new Date(LAST_UPDATED).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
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
                border: '1.5px solid rgba(255,255,255,0.2)', color: '#fff', textDecoration: 'none',
              }}>
                Meet the agents
              </Link>
            </div>
            <CallPromise dark align="left" />
          </div>
        </section>

        {/* Why I built this — the hiring pain */}
        <section style={{
          padding: 'clamp(40px, 6vw, 80px) clamp(24px, 5vw, 80px)',
          maxWidth: '860px',
          margin: '0 auto',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <p style={{
            fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '12px',
            color: 'var(--color-accent-on-dark)', letterSpacing: '0.1em',
            textTransform: 'uppercase', marginBottom: '12px',
          }}>
            Why I built Frank Media
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 44px)',
            letterSpacing: '-0.03em', lineHeight: 1.1,
            color: '#fff', margin: '0 0 28px',
          }}>
            Hiring a marketing team is the hardest part of running a business.
          </h2>

          <div style={{
            display: 'flex', flexDirection: 'column', gap: '20px',
            fontFamily: 'var(--font-display)', fontSize: 'clamp(16px, 1.5vw, 18px)',
            color: 'rgba(255,255,255,0.75)', lineHeight: 1.7,
            letterSpacing: '-0.01em',
          }}>
            <p style={{ margin: 0 }}>
              I spent a decade hiring marketing teams. Job descriptions. Recruiter fees. Hundreds of resumes. Three rounds of interviews for one role. You finally make a hire — and then you wait three months for them to ramp.
            </p>
            <p style={{ margin: 0 }}>
              Then comes the rest of it. Sick days. Parental leave. Two weeks off in August. The Slack going dark on a Friday at 4pm. The Monday morning where someone you trained for a year tells you they&apos;re leaving for a 15% raise. The awkward fire when a hire isn&apos;t working out. The recruiter call to start it all again.
            </p>
            <p style={{ margin: 0 }}>
              And the math gets worse every year. A senior paid media manager in 2026 costs $140K base, plus benefits, plus tools, plus a manager to manage them. By the time you&apos;ve covered head of marketing, paid media, SEO, email, and content, you&apos;re burning <strong style={{ color: '#fff' }}>$40,000 to $50,000 a month</strong> before a single ad has run.
            </p>
            <p style={{ margin: 0 }}>
              I kept asking the same question: what if the team didn&apos;t need to be human? What if the work — the actual execution — could be done by software that doesn&apos;t quit, doesn&apos;t need health insurance, doesn&apos;t take a vacation, and costs <strong style={{ color: 'var(--color-accent-on-dark)' }}>1/10th</strong> of a payroll?
            </p>
            <p style={{ margin: 0 }}>
              That question became Frank Media.
            </p>
          </div>
        </section>

        {/* What changed — the agentic shift */}
        <section style={{
          padding: 'clamp(40px, 6vw, 80px) clamp(24px, 5vw, 80px)',
          maxWidth: '1100px',
          margin: '0 auto',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <p style={{
            fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '12px',
            color: 'var(--color-accent-on-dark)', letterSpacing: '0.1em',
            textTransform: 'uppercase', marginBottom: '12px',
          }}>
            What changed
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 44px)',
            letterSpacing: '-0.03em', lineHeight: 1.1,
            color: '#fff', margin: '0 0 16px',
          }}>
            The team you wanted is finally available.
          </h2>
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(16px, 1.5vw, 18px)',
            color: 'rgba(255,255,255,0.65)', lineHeight: 1.6,
            letterSpacing: '-0.01em',
            margin: '0 0 40px', maxWidth: '720px',
          }}>
            AI employees — purpose-built, channel-specific, supervised by humans — can now run a marketing function end to end. The economics are not a small improvement. They are a category change.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(16px, 2vw, 24px)',
          }}>
            {[
              { k: 'Never quits', v: 'No counter-offers, no resignation letters, no knowledge walking out the door.' },
              { k: 'Never sleeps', v: 'Runs 24 hours a day, across every timezone, every weekend, every holiday.' },
              { k: 'Onboards in hours', v: 'No 90-day ramp. Connect your accounts and the agent is live the same day.' },
              { k: 'No payroll, no benefits', v: '$1,200 per employee per month. No taxes, no health insurance, no PTO accruing.' },
              { k: 'No turnover risk', v: 'Your senior hire isn\'t one LinkedIn message away from leaving.' },
              { k: 'Scales in a click', v: 'Add an agent for a new channel in a day, not a six-month hiring cycle.' },
            ].map((item) => (
              <div key={item.k} style={{
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '14px',
                padding: 'clamp(20px, 2.5vw, 28px)',
              }}>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '17px', color: 'var(--color-accent-on-dark)',
                  letterSpacing: '-0.01em', margin: '0 0 8px',
                }}>
                  {item.k}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-display)', fontSize: '14px',
                  color: 'rgba(255,255,255,0.65)', lineHeight: 1.55,
                  letterSpacing: '-0.005em', margin: 0,
                }}>
                  {item.v}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Meet the team */}
        <section style={{
          padding: 'clamp(40px, 6vw, 80px) clamp(24px, 5vw, 80px)',
          maxWidth: '1200px',
          margin: '0 auto',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{ marginBottom: '40px' }}>
            <p style={{
              fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '12px',
              color: 'var(--color-accent-on-dark)', letterSpacing: '0.1em',
              textTransform: 'uppercase', marginBottom: '12px',
            }}>
              The team
            </p>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 800,
              fontSize: 'clamp(28px, 4vw, 44px)',
              letterSpacing: '-0.03em', lineHeight: 1.1,
              color: '#fff', margin: 0,
            }}>
              Meet the agents.
            </h2>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))',
            gap: 'clamp(12px, 1.5vw, 20px)',
          }}>
            {orderedAgents.map((a) => (
              <Link key={a.slug} href={`/agents/${a.slug}`} style={{
                display: 'block',
                backgroundColor: 'rgba(255,255,255,0.04)',
                border: `1px solid ${a.color}25`,
                borderRadius: '16px',
                padding: '20px 16px',
                textDecoration: 'none',
                textAlign: 'center',
              }}>
                <div style={{
                  width: '72px', height: '72px',
                  borderRadius: '16px', overflow: 'hidden',
                  backgroundColor: '#E8E8ED',
                  margin: '0 auto 12px',
                  border: `2px solid ${a.color}30`,
                }}>
                  <Image src={a.avatar} alt={a.name} width={72} height={72}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }} />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '16px', color: '#fff',
                  letterSpacing: '-0.01em', margin: '0 0 4px',
                }}>
                  {a.name}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-display)', fontSize: '11px',
                  color: a.color, margin: 0,
                  letterSpacing: '0.02em',
                }}>
                  {a.role}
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
            fontSize: 'clamp(28px, 4vw, 40px)',
            color: '#fff', letterSpacing: '-0.03em',
            lineHeight: 1.1, margin: '0 0 24px',
          }}>
            Frequently asked questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((f, i) => (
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
                    fontSize: '20px', color: 'var(--color-accent-on-dark)',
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

          {/* Internal link block */}
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: '14px',
            color: 'rgba(255,255,255,0.5)', lineHeight: 1.7,
            letterSpacing: '-0.01em',
            marginTop: '32px', padding: '20px 0 0',
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}>
            Meet the full team on the{' '}
            <Link href="/agents" style={{ color: 'var(--color-accent-on-dark)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>agents page</Link>, see how we work for{' '}
            <Link href="/industries/ecommerce" style={{ color: 'var(--color-accent-on-dark)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>ecommerce brands</Link>, or browse all{' '}
            <Link href="/industries" style={{ color: 'var(--color-accent-on-dark)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>industries we serve</Link>.
          </p>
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
            lineHeight: 1.05,
          }}>
            Ready to push the button?
          </h2>
          <Link href="/contact" style={{
            display: 'inline-block', marginTop: '8px',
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
