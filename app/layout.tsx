import type { Metadata } from 'next'
import { Inter, DM_Mono } from 'next/font/google'
import '../styles/globals.css'

const inter = Inter({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmMono = DM_Mono({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "AI Employees that power your business. | Frank Media",
  description:
    'AI marketing agents that replace your entire marketing department. Email and SEO agents for DTC brands. Fully managed.',
  openGraph: {
    title: "AI Employees that power your business. | Frank Media",
    description:
      'AI marketing agents that replace your entire marketing department. Email and SEO agents for DTC brands. Fully managed.',
    url: 'https://frankmedia.co',
    siteName: 'Frank Media',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "AI Employees that power your business. | Frank Media",
    description:
      'AI marketing agents that replace your entire marketing department. Email and SEO agents for DTC brands.',
  },
  metadataBase: new URL('https://frankmedia.co'),
  // Frank Media logo set (Gia, Dec 5, 2026). The share image is app/opengraph-image.png.
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }], // favicon.ico comes from app/favicon.ico
    apple: '/apple-touch-icon-180.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
