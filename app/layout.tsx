import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope, Playfair_Display } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Estuscia Capital | Smart Investments, Stronger Futures',
  description:
    'Estuscia Capital is a trusted investment management company building a transparent, scam-free financial ecosystem. Explore secure investment plans with consistent monthly returns.',
  generator: 'v0.app',
  keywords: [
    'Estuscia',
    'Estuscia Capital',
    'investment company',
    'wealth management',
    'monthly returns',
    'Calicut investment',
  ],
  openGraph: {
    title: 'Estuscia Capital | Smart Investments, Stronger Futures',
    description:
      'A trusted investment ecosystem built on transparency, professional management, and long-term value creation.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1020' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
