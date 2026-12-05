// LOOK TEST ONLY (Frank, Dec 5, 2026: "give me some samples"). Core look, hero animation sample 2: the work grid.
import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'
import WorkGrid from '@/components/demo/WorkGrid'
import { coreTheme } from '@/lib/coreTheme'

export const metadata: Metadata = { title: 'Look test: Core, animation 2 | Frank Media', robots: { index: false, follow: false } }

export default function CoreDemo2() {
  return <ThemeDemo t={coreTheme} backdrop={<WorkGrid />} />
}
