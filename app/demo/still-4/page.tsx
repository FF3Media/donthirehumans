import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'
import StillHero from '@/components/demo/StillHero'
import { coreTheme } from '@/lib/coreTheme'

// Still hero 4 (video-call grid): no animated background (Frank, Dec 5, 2026).
export const metadata: Metadata = { title: 'Look test: still hero 4, video-call grid | Frank Media', robots: { index: false, follow: false } }

export default function Still4Demo() {
  return <ThemeDemo t={coreTheme} hero={<StillHero variant="call" />} />
}
