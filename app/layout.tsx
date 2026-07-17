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
  title: 'Redmind — strony internetowe, które sprzedają | od 1490 zł',
  description:
    'Projektuję i koduję strony internetowe dla polskich firm — własny kod Next.js, bez szablonów. Darmowy projekt w 48 h, realizacja w 7–14 dni. Do tego wideo i foto AI oraz automatyzacje n8n + Claude.',
  authors: [{ name: 'Adam Bytniewski', url: 'https://redmind.pl' }],
  metadataBase: new URL('https://redmind.pl'),
  keywords: [
    'strony internetowe',
    'strona internetowa dla firmy',
    'Next.js',
    'wideo AI',
    'automatyzacje n8n',
    'Redmind',
  ],
  openGraph: {
    title: 'Redmind — strony internetowe, które sprzedają',
    description:
      'Własny kod, zero szablonów. Darmowy projekt Twojej strony w 48 h — najpierw zobaczysz, potem decydujesz.',
    type: 'website',
    locale: 'pl_PL',
    images: ['/portfolio/muse.jpg'],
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
