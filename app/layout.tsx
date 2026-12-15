import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Instrument_Serif } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
  adjustFontFallback: false,
})

export const metadata: Metadata = {
  title: 'Sagnik Saha — disavowed913 · Offensive security & agentic intelligence',
  description:
    'Sagnik Saha (disavowed913): cybersecurity researcher, bug bounty hunter and OSINT specialist. Founder of SoTaNik_AI, building agentic systems for threat intelligence and dark web reconnaissance.',
  metadataBase: new URL('https://disavowed913.me'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    title: 'Sagnik Saha — disavowed913',
    description: 'Offensive security research, amplified by agents. Founder of SoTaNik_AI.',
    url: 'https://disavowed913.me/',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b0a09',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`dark ${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-obsidian text-bone antialiased">{children}</body>
    </html>
  )
}
