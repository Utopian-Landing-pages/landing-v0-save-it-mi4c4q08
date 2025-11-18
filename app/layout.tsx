import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Save-it - AI-Powered Knowledge Management for SMBs',
  description: 'An AI-powered platform that automatically collects, organizes, and transforms all company knowledge into clear SOPs, training documents, FAQs, and short video tutorials, offering instant answers via search or chat for SMBs.',
  openGraph: {
    title: 'Save-it - AI-Powered Knowledge Management for SMBs',
    description: 'An AI-powered platform that automatically collects, organizes, and transforms all company knowledge into clear SOPs, training documents, FAQs, and short video tutorials, offering instant answers via search or chat for SMBs.',
    url: 'https://utopia-ai-prod-1.web.app/projects/SUZHPQeA1JrchSdGQmGT',
    images: [{
      url: '/placeholder.svg?height=630&width=1200',
      width: 1200,
      height: 630
    }]
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
