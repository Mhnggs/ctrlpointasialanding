import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CTRLPOINT ASIA 2026 — Coming Soon',
  description:
    'CTRLPOINT ASIA 2026. Online competitive esports. Standby for deployment — July 2026.',
  openGraph: {
    title: 'CTRLPOINT ASIA 2026 — Coming Soon',
    description: 'Online competitive esports. Standby for deployment — July 2026.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CTRLPOINT ASIA 2026',
    description: 'Online competitive esports. Standby for deployment — July 2026.',
  },
}

export const viewport: Viewport = {
  themeColor: '#07050b',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlow.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  )
}
