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
      <UrgencySection />
      <IndustriesSection />
      <AgentsSection />
      <IntegrationsSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
