'use client'

import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import AgentsSection from '@/components/AgentsSection'
import IndustriesSection from '@/components/IndustriesSection'
import UrgencySection from '@/components/UrgencySection'
import IntegrationsSection from '@/components/IntegrationsSection'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      {/* Backgrounds alternate: white, dark, white, dark, grey, dark, white footer (Frank, Dec 5, 2026) */}
      <UrgencySection />
      <IndustriesSection />
      <IntegrationsSection />
      <AgentsSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
