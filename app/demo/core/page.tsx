// LOOK TEST ONLY (Frank, Dec 5, 2026): the live homepage in the Core theme (Frank Media/website/design/core/index.html).
import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'

export const metadata: Metadata = { title: 'Look test: Core | Frank Media', robots: { index: false, follow: false } }

export default function CoreDemo() {
  return (
    <ThemeDemo
      orb
      t={{
        name: 'Core',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap',
        bodyFont: '"Geist", system-ui, sans-serif',
        headFont: '"Geist", system-ui, sans-serif',
        headWeight: 600,
        bg: '#05080F',
        band: '#0B1220',
        panel: '#0B1220',
        text: '#F2F5FA',
        muted: '#8A95A8',
        accent: '#2B8CFF',
        accentText: '#2B8CFF',
        line: 'rgba(138,149,168,.15)',
      }}
    />
  )
}
