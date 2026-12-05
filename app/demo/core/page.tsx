// LOOK TEST ONLY (Frank, Dec 5, 2026): the live homepage in the Core look, kept in Inter. Hero animation sample 1:
// Core's original orb (Frank Media/website/design/core/index.html).
import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'
import CoreOrb from '@/components/demo/CoreOrb'
import { coreTheme } from '@/lib/coreTheme'

export const metadata: Metadata = { title: 'Look test: Core, animation 1 | Frank Media', robots: { index: false, follow: false } }

export default function CoreDemo() {
  return <ThemeDemo t={coreTheme} backdrop={<CoreOrb />} />
}
