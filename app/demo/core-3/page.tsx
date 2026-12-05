// LOOK TEST ONLY (Frank, Dec 5, 2026: "give me some samples"). Core look, hero animation sample 3: the AI team at work.
import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'
import WorkFeed from '@/components/demo/WorkFeed'
import { coreTheme } from '@/lib/coreTheme'

export const metadata: Metadata = { title: 'Look test: Core, animation 3 | Frank Media', robots: { index: false, follow: false } }

export default function CoreDemo3() {
  return <ThemeDemo t={coreTheme} backdrop={<WorkFeed />} />
}
