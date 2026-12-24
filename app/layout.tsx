import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope, Syne } from 'next/font/google'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { WhatsAppFloat } from '@/components/site/whatsapp-float'
import { ConsentProvider } from '@/components/site/consent'
import { CustomCursor } from '@/components/site/custom-cursor'
import { JsonLd } from '@/components/site/json-ld'
import { organizationSchema } from '@/lib/schema'
import { site } from '@/lib/site'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const syne = Syne({ subsets: ['latin'], variable: '--font-syne', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Digiventra — Digital Marketing & Web Development Agency in Maharashtra',
    template: '%s | Digiventra',
  },
  description: site.description,
  applicationName: 'Digiventra',
  keywords: [
    'digital marketing agency',
    'digital marketing services',
    'social media marketing',
    'SEO services',
    'website development',
    'online advertising',
    'influencer marketing',
    'Maharashtra',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Digiventra',
    locale: 'en_IN',
    url: '/',
    title: 'Digiventra — We build digital dominance',
    description: site.description,
    images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Digiventra' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digiventra — We build digital dominance',
    description: site.description,
    images: ['/images/og.png'],
  },
  icons: { icon: site.logo, apple: site.logo },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#05060d',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${syne.variable} bg-background`}>
      <body className="antialiased">
        <ConsentProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
          <CustomCursor />
        </ConsentProvider>
        <JsonLd data={organizationSchema()} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
