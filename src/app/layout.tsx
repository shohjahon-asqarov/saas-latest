import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Whitepace - Project Management Platform',
  description: 'Modern project management software that enables teams to collaborate, plan, analyze and manage everyday tasks',
  keywords: ['project management', 'collaboration', 'productivity', 'team work'],
  authors: [{ name: 'Whitepace Team' }],
  openGraph: {
    title: 'Whitepace - Project Management Platform',
    description: 'Modern project management software for teams',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}