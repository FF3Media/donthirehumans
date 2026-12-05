import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'
import StillHero from '@/components/demo/StillHero'
import { coreTheme } from '@/lib/coreTheme'

// Still hero 3 (org chart): no animated background (Frank, Dec 5, 2026).
export const metadata: Metadata = { title: 'Look test: still hero 3, org chart | Frank Media', robots: { index: false, follow: false } }

export default function Still3Demo() {
  return <ThemeDemo t={coreTheme} hero={<StillHero variant="org" />} />
}
