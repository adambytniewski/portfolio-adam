import type { Metadata, Viewport } from 'next'
import { Fraunces, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Nav from '../components/site/Nav'
import Footer from '../components/site/Footer'
import RevealManager from '../components/site/RevealManager'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-display',
  axes: ['SOFT', 'WONK', 'opsz'],
})

const mono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-mono',
})

const grotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-grotesk',
})

export const metadata: Metadata = {
  title: 'redmind — Tworzymy światy, nie strony',
  description:
    'Strony internetowe dla polskich firm: 900 zł na własność + 150 zł/mies opieki. Darmowy mockup w 48–72 h. Do tego kinowe wideo i foto AI oraz automatyzacje n8n + Claude.',
  authors: [{ name: 'Adam Bytniewski', url: 'https://redmind.pl' }],
  metadataBase: new URL('https://redmind.pl'),
  keywords: [
    'strony internetowe',
    'strona internetowa dla firmy',
    'strona 900 zł',
    'wideo AI',
    'automatyzacje n8n',
    'redmind',
  ],
  openGraph: {
    title: 'redmind — Tworzymy światy, nie strony',
    description:
      'Strona 900 zł na własność + opieka 150 zł/mc. Najpierw darmowy mockup — potem decydujesz.',
    type: 'website',
    locale: 'pl_PL',
    images: ['/brand/hero-shards.webp'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0908',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="pl"
      className={`${fraunces.variable} ${mono.variable} ${grotesk.variable}`}
    >
      <body className="font-grotesk antialiased">
        <RevealManager />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
