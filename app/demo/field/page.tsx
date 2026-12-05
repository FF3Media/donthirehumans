// LOOK TEST ONLY (Frank, Dec 5, 2026): the live homepage in the Field theme (Frank Media/website/design/field/index.html).
import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'

export const metadata: Metadata = { title: 'Look test: Field | Frank Media', robots: { index: false, follow: false } }

export default function FieldDemo() {
  return (
    <ThemeDemo
      t={{
        name: 'Field',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap',
        bodyFont: '"DM Sans", system-ui, sans-serif',
        headFont: '"Syne", system-ui, sans-serif',
        headWeight: 700,
        bg: '#04070D',
        band: '#0A1120',
        panel: '#0A1120',
        text: '#F2F5FA',
        muted: '#8A95A8',
        accent: '#2B8CFF',
        accentText: '#9FD3FF',
        line: 'rgba(138,149,168,.15)',
      }}
    />
  )
}
