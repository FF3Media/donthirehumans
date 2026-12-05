// About page, rebuilt Dec 5, 2026 from the approved plan (Frank: "Approved, go ahead with the About page"):
// Frank Media/website/_shared/about-page-review/about-plan.md. About Frank and his belief, about 450 words,
// the homepage look. Kept: the illustrated avatar (no real photo yet). Dropped: the founding year. No dashes in copy.
import Image from 'next/image'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CallPromise, { HERO_PROMISE } from '@/components/CallPromise'

const TITLE = 'Frank Media: AI Teams for E-commerce, Run by an Operator'
const DESCRIPTION = 'Frank Media builds AI teams for e-commerce brands. Founded by an operator who has driven $100M+ in online sales.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://frankmedia.co/about' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://frankmedia.co/about', siteName: 'Frank Media', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

const faqs = [
  {
    question: 'What is Frank Media?',
    answer: 'Frank Media builds and runs AI teams for e-commerce brands. Each agent handles one job, such as email, paid search, SEO or customer service. Our team oversees the agents and reports to you.',
  },
  {
    question: 'Who founded it?',
    answer: 'Frank Fitzgerald, an e-commerce operator who has driven more than $100M in online sales and has spent 15+ years running marketing and sales teams.',
  },
  {
    question: 'Do the agents replace my team?',
    answer: 'No. They take the daily work off your team’s plate, so your people can focus on the decisions that grow the business.',
  },
  {
    question: 'What does the free AI plan include?',
    answer: 'One page, emailed within the hour: the 3 places AI would save your store the most time and money, and where to start.',
  },
  {
    question: 'How fast will I see results?',
    answer: 'It depends on the channel. Email and text automations run off traffic you already have, so they usually show first. Search and content take months to build.',
  },
]

const steps = [
  'Send us your store.',
  'Within the hour, you get a one-page plan: 3 places AI would save you time and money.',
  'Use it yourself, or let our agents do the work.',
]

const css = `
  .ab-sec { padding: clamp(72px, 9vw, 120px) clamp(24px, 5vw, 80px); }
  .ab-wrap { max-width: 1100px; margin: 0 auto; }
  .ab-col { max-width: 720px; }
  .ab-h { font-family: var(--font-display); font-weight: 800; font-size: clamp(36px, 5.5vw, 72px); line-height: 1.02;
    letter-spacing: -0.04em; color: var(--color-text); margin: 0; text-wrap: balance; overflow-wrap: break-word; min-width: 0; }
  .ab-p { font-family: var(--font-display); font-size: clamp(17px, 1.6vw, 20px); line-height: 1.6; letter-spacing: -0.01em;
    color: var(--color-muted); margin: 24px 0 0; }
  .ab-p strong { color: var(--color-text); font-weight: 600; }
  .ab-btn { display: inline-block; font-family: var(--font-display); font-weight: 500; font-size: 16px; letter-spacing: -0.01em;
    color: var(--color-on-accent); background: var(--color-accent); padding: 16px 32px; border-radius: 980px; text-decoration: none;
    transition: opacity 200ms, transform 200ms; }
  .ab-btn:hover { opacity: .88; } .ab-btn:active { transform: scale(.98); }
  .ab-btn:focus-visible { outline: 2px solid var(--color-accent-on-dark); outline-offset: 3px; }
  .ab-intro { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 360px); gap: clamp(40px, 6vw, 88px); align-items: center; }
  .ab-photo { width: 100%; aspect-ratio: 1; border-radius: 28px; overflow: hidden; background: var(--color-dim);
    border: 1px solid var(--color-line); }
  .ab-photo img { width: 100%; height: 100%; object-fit: cover; image-rendering: pixelated; display: block; }
  .ab-steps { list-style: none; padding: 0; margin: 40px 0 0; display: grid; gap: 16px; counter-reset: ab; }
  .ab-steps li { counter-increment: ab; display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 16px; align-items: baseline;
    font-family: var(--font-display); font-size: clamp(17px, 1.6vw, 20px); line-height: 1.5; color: var(--color-text); }
  .ab-steps li::before { content: counter(ab); font-weight: 800; font-size: 28px; letter-spacing: -0.03em; color: var(--color-accent-on-dark); }
  .ab-faq { margin: 40px 0 0; border-top: 1px solid var(--color-line); }
  .ab-faq details { border-bottom: 1px solid var(--color-line); }
  .ab-faq summary { cursor: pointer; list-style: none; padding: 22px 0; font-family: var(--font-display); font-weight: 600;
    font-size: clamp(17px, 1.6vw, 20px); letter-spacing: -0.015em; color: var(--color-text); display: flex; justify-content: space-between; gap: 16px; }
  .ab-faq summary::-webkit-details-marker { display: none; }
  .ab-faq summary::after { content: "+"; color: var(--color-accent-on-dark); font-weight: 400; transition: transform 200ms; }
  .ab-faq details[open] summary::after { transform: rotate(45deg); }
  .ab-faq summary:focus-visible { outline: 2px solid var(--color-accent-on-dark); outline-offset: 4px; border-radius: 4px; }
  .ab-faq p { margin: 0 0 22px; font-family: var(--font-display); font-size: 17px; line-height: 1.6; color: var(--color-muted); max-width: 640px; }
  .ab-close { text-align: center; }
  .ab-close .ab-h { margin: 0 auto; max-width: 820px; }
  @media (max-width: 820px) {
    .ab-intro { grid-template-columns: minmax(0, 1fr); }
    .ab-photo { max-width: 220px; order: -1; }
  }
  @media (prefers-reduced-motion: reduce) { .ab-btn, .ab-faq summary::after { transition: none; } }
`

export default function AboutPage() {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://frankmedia.co/#organization',
    name: 'Frank Media',
    url: 'https://frankmedia.co',
    description: 'Frank Media builds and runs AI teams for e-commerce brands.',
    founder: { '@id': 'https://frankmedia.co/about#frank' },
    knowsAbout: ['E-commerce', 'AI agents', 'Email marketing', 'Paid search', 'SEO', 'Customer service automation', 'Conversion rate optimization'],
  }
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://frankmedia.co/about#frank',
    name: 'Frank Fitzgerald',
    jobTitle: 'Founder, Frank Media',
    worksFor: { '@id': 'https://frankmedia.co/#organization' },
    url: 'https://frankmedia.co/about',
    sameAs: ['https://frankfitzgerald.me'],
    image: 'https://frankmedia.co/Frank.png',
    description: 'E-commerce operator who has driven more than $100M in online sales and has spent 15+ years building brands and running marketing and sales teams.',
  }
  const aboutPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: 'https://frankmedia.co/about',
    name: TITLE,
    description: DESCRIPTION,
    mainEntity: { '@id': 'https://frankmedia.co/#organization' },
    about: { '@id': 'https://frankmedia.co/about#frank' },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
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
      {[orgSchema, personSchema, aboutPageSchema, faqSchema, breadcrumbSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Nav />
      <main>
        {/* 1. Intro */}
        <section className="ab-sec" style={{ backgroundColor: 'var(--color-bg)', paddingTop: 'clamp(130px, 14vw, 180px)' }}>
          <div className="ab-wrap ab-intro">
            <div>
              <h1 className="ab-h">I&apos;m Frank Fitzgerald. I build AI teams that grow online stores.</h1>
              <p className="ab-p">
                I&apos;m an operator. I&apos;ve driven <strong>more than $100M in online sales</strong>, and our AI teams are proven inside an{' '}
                <strong>8&#8209;figure e&#8209;commerce operation running 30+&nbsp;online stores</strong>.
              </p>
              <p className="ab-p">
                I&apos;ve spent 15+ years building brands and running marketing and sales teams. I know where the money goes, and where it gets wasted.
              </p>
              <div style={{ marginTop: '36px' }}>
                <a className="ab-btn" href="/contact">Get my free AI plan</a>
                <CallPromise text={HERO_PROMISE} align="left" />
              </div>
            </div>
            <div className="ab-photo">
              <Image src="/Frank.png" alt="Frank Fitzgerald, founder of Frank Media" width={360} height={360} priority />
            </div>
          </div>
        </section>

        {/* 2. What I believe */}
        <section className="ab-sec" style={{ backgroundColor: 'var(--color-band)' }}>
          <div className="ab-wrap"><div className="ab-col">
            <h2 className="ab-h">The future belongs to people who manage AI.</h2>
            <p className="ab-p">
              One day, you&apos;ll push a button and your business will run. Today, you push a button and manage it. Your AI team does the daily work: the emails, the ads, the product pages, the reviews. You make the calls.
            </p>
            <p className="ab-p">I work this way every day. Frank Media builds the same team for your store.</p>
          </div></div>
        </section>

        {/* 3. Why I built Frank Media */}
        <section className="ab-sec" style={{ backgroundColor: 'var(--color-bg)' }}>
          <div className="ab-wrap"><div className="ab-col">
            <h2 className="ab-h">Why I built Frank Media</h2>
            <p className="ab-p">
              I spent years building marketing and sales teams. The hard part was never ideas. It was getting the daily work done well, every day, without anything slipping. That&apos;s the work AI now does well. Your people focus on the decisions, and the agents do the work.
            </p>
          </div></div>
        </section>

        {/* 4. How it works */}
        <section className="ab-sec" style={{ backgroundColor: 'var(--color-band)' }}>
          <div className="ab-wrap"><div className="ab-col">
            <h2 className="ab-h">How it works</h2>
            <ol className="ab-steps">
              {steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div></div>
        </section>

        {/* 5. Questions */}
        <section className="ab-sec" style={{ backgroundColor: 'var(--color-bg)' }}>
          <div className="ab-wrap"><div className="ab-col">
            <h2 className="ab-h">Questions</h2>
            <div className="ab-faq">
              {faqs.map((f) => (
                <details key={f.question}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div></div>
        </section>

        {/* 6. Closing */}
        <section className="ab-sec ab-close" style={{ backgroundColor: 'var(--color-band)' }}>
          <div className="ab-wrap">
            <h2 className="ab-h">See what an AI team would do for your store.</h2>
            <div style={{ marginTop: '36px' }}>
              <a className="ab-btn" href="/contact">Get my free AI plan</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
