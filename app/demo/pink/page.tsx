// COLOR TEST ONLY (Frank, Dec 5, 2026: "let me see the homepage in hot pink"). Same homepage sections as app/page.tsx,
// with the green accent swapped for hot pink. Same white and black; body text stays dark. The live homepage is untouched.
// Pink is Gia's Frank Media hot pink, #E6007E (Dec 5, 2026).
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import AgentsSection from '@/components/AgentsSection'
import IndustriesSection from '@/components/IndustriesSection'
import UrgencySection from '@/components/UrgencySection'
import IntegrationsSection from '@/components/IntegrationsSection'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Color test: hot pink | Frank Media',
  robots: { index: false, follow: false },
}

const PINK = '#E6007E'

export default function PinkDemo() {
  return (
    <main className="pink-demo" style={{ ['--color-accent' as string]: PINK, ['--color-accent-on-dark' as string]: PINK }}>
      <Nav />
      <Hero />
      <UrgencySection />
      <IndustriesSection />
      <IntegrationsSection />
      <AgentsSection />
      <FinalCTA />
      <Footer />
      {/* A few tints are written as fixed green values inside the components; repaint them pink here only. */}
      <style dangerouslySetInnerHTML={{ __html: `
        .pink-demo [style*="rgba(26,122,53,0.08)"] { background-color: rgba(230,0,126,0.08) !important; }
        .pink-demo [style*="rgba(26,122,53,0.2)"] { border-color: rgba(230,0,126,0.25) !important; }
        .pink-demo [style*="rgba(36,138,61,0.12)"] { background: radial-gradient(ellipse, rgba(230,0,126,0.12) 0%, transparent 70%) !important; }
        .pink-demo [style*="rgba(36,138,61,0.06)"] { background: radial-gradient(circle, rgba(230,0,126,0.06) 0%, transparent 70%) !important; }
        .pink-demo ::selection { background: rgba(230,0,126,0.25); }
      ` }} />
    </main>
  )
}
