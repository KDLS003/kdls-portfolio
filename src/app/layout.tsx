import type { Metadata } from 'next'
import { Familjen_Grotesk } from 'next/font/google'
import { site } from '../lib/content'
import './globals.css'

const familjen = Familjen_Grotesk({ subsets: ['latin'], variable: '--font-familjen' })

const title = 'Kenneth Santos, cybersecurity graduate'
const description =
  'Kenneth Santos is a cybersecurity graduate looking for a first full-time role in security operations or IT security.'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', type: 'website', siteName: 'Kenneth Santos' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={familjen.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  )
}
