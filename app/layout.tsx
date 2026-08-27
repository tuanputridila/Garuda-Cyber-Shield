import type { Metadata, Viewport } from 'next'
import { Inter, Fira_Code } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Modern fonts untuk tampilan premium
const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap'
})

const firaCode = Fira_Code({ 
  subsets: ["latin"],
  variable: '--font-fira-code',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Garuda Cyber Shield | Platform Edukasi Cyber Security',
  description: 'Platform edukasi keamanan siber interaktif untuk masyarakat Indonesia. Pelajari cara melindungi diri dari phishing, scam, dan ancaman digital lainnya dengan AI Chatbot dan simulasi interaktif.',
  keywords: ['cyber security', 'phishing', 'edukasi', 'keamanan digital', 'Indonesia', 'PKK', 'scam prevention'],
  authors: [{ name: 'Garuda Cyber Shield Team' }],
  openGraph: {
    title: 'Garuda Cyber Shield',
    description: 'Platform Edukasi Cyber Security untuk Masyarakat Indonesia',
    type: 'website',
    locale: 'id_ID',
  },
  robots: 'index, follow',
}

export const viewport: Viewport = {
  themeColor: '#07111F',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${firaCode.variable} bg-[#07111F]`}>
      <body className="font-sans antialiased min-h-screen bg-[#07111F] text-white overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
