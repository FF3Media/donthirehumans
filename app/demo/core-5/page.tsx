import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'
import SignalBeams from '@/components/demo/SignalBeams'
import { coreTheme } from '@/lib/coreTheme'

// Sample 5: signal beams: work streams in from every edge and lands in one place above the headline.
export const metadata: Metadata = { title: 'Look test: Core, animation 5 | Frank Media', robots: { index: false, follow: false } }

export default function Core5Demo() {
  return <ThemeDemo t={coreTheme} backdrop={<SignalBeams />} />
}
