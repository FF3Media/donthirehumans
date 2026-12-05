'use client'

// MOCKUP ONLY (Frank, Dec 5, 2026): homepage with the hero swapped for the team photo option, for comparison.
// Everything below the hero matches app/page.tsx. Don't link this page from the site.
import Nav from '@/components/Nav'
import HeroTeam from '@/components/demo/HeroTeam'
import AgentsSection from '@/components/AgentsSection'
import IndustriesSection from '@/components/IndustriesSection'
import UrgencySection from '@/components/UrgencySection'
import IntegrationsSection from '@/components/IntegrationsSection'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Demo() {
  return (
    <main>
      <Nav />
      <HeroTeam />
      <UrgencySection />
      <IndustriesSection />
      <IntegrationsSection />
      <AgentsSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
