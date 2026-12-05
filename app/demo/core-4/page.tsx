import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'
import CoreOrb from '@/components/demo/CoreOrb'
import { coreTheme } from '@/lib/coreTheme'

// Sample 4: the orb Frank liked, pushed further: the real team orbits the core as portraits.
export const metadata: Metadata = { title: 'Look test: Core, animation 4 | Frank Media', robots: { index: false, follow: false } }

export default function Core4Demo() {
  return <ThemeDemo t={coreTheme} backdrop={<CoreOrb faces />} />
}
