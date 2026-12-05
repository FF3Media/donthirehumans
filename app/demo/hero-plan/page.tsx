'use client'

// MOCKUP ONLY (Frank, Dec 5, 2026): homepage with the hero swapped for the sample AI plan card option, for comparison.
// Everything below the hero matches app/page.tsx. Don't link this page from the site.
import Nav from '@/components/Nav'
import HeroPlan from '@/components/demo/HeroPlan'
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
      <HeroPlan />
      <UrgencySection />
      <IndustriesSection />
      <IntegrationsSection />
      <AgentsSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
