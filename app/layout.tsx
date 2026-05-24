import type { Metadata, Viewport } from 'next'
import { Oswald, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingButtons } from '@/components/floating-buttons'

const oswald = Oswald({ 
  subsets: ['latin'],
  variable: '--font-oswald',
  weight: ['400', '500', '600', '700']
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'INTER OLIDEI - Centru de Colectare Fier Vechi | Malu Spart',
  description: 'SC INTER OLIDEI - Firmă autorizată pentru colectare fier vechi și aliaje neferoase. Transport gratuit, plată cash pe loc. Colectăm cupru, alamă, aluminiu, inox și alte metale.',
  keywords: 'fier vechi, colectare fier vechi, reciclare metale, cupru, alamă, aluminiu, inox, Malu Spart, Giurgiu, transport gratuit',
  authors: [{ name: 'SC INTER OLIDEI' }],
  robots: 'index, follow',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E85D04',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ro" className={`${oswald.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingButtons />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
