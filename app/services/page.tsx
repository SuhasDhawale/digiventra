import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { ServicesGrid } from '@/components/home/services-grid'
import { Process } from '@/components/home/process'
import { CtaBand } from '@/components/site/cta-band'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Online marketing, advertising, SEO, social media, website development, influencer marketing, entertainment marketing and talent management from Digiventra.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Everything you need to <span className="text-accent">grow online</span>
          </>
        }
        intro="Pick one service or combine several. Every engagement starts with understanding your business and ends with measurable progress."
        crumbs={[{ name: 'Services', href: '/services' }]}
      />
      <ServicesGrid showHeading={false} />
      <Process />
      <CtaBand />
    </>
  )
}
