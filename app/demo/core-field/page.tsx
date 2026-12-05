// LOOK TEST ONLY (Frank, Dec 5, 2026): the Core site look in Inter, with the Field theme's hero animation, kept calm.
import type { Metadata } from 'next'
import ThemeDemo from '@/components/demo/ThemeDemo'
import FieldWaves from '@/components/demo/FieldWaves'
import { coreTheme } from '@/lib/coreTheme'

export const metadata: Metadata = { title: 'Look test: Core with the Field animation | Frank Media', robots: { index: false, follow: false } }

export default function CoreFieldDemo() {
  return <ThemeDemo t={coreTheme} backdrop={<FieldWaves />} />
}
