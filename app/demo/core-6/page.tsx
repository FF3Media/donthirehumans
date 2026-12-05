import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'
import HandoffNetwork from '@/components/demo/HandoffNetwork'
import { coreTheme } from '@/lib/coreTheme'

// Sample 6: handoff network: agents around the headline pass work to each other.
export const metadata: Metadata = { title: 'Look test: Core, animation 6 | Frank Media', robots: { index: false, follow: false } }

export default function Core6Demo() {
  return <ThemeDemo t={coreTheme} backdrop={<HandoffNetwork />} />
}
