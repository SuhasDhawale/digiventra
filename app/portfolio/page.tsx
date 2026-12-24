import type { Metadata } from 'next'
import { getPublished } from '@/lib/cms'
import { PageHero } from '@/components/site/page-hero'
import { PortfolioGrid } from '@/components/portfolio/portfolio-grid'
import { CtaBand } from '@/components/site/cta-band'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Website, social media, branding, SEO and advertising work by Digiventra.',
  alternates: { canonical: '/portfolio' },
}

export default async function PortfolioPage() {
  const work = await getPublished('portfolio')
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Work that <span className="text-accent">moves</span> businesses
          </>
        }
        intro="Projects marked Demo are concept work that shows our approach. Real client case studies will be added as they launch."
        crumbs={[{ name: 'Portfolio', href: '/portfolio' }]}
      />
      <PortfolioGrid
        items={work.map((w) => ({
          slug: w.slug,
          title: w.title,
          client: w.data.client,
          category: w.data.category,
          image: w.data.image,
          isDemo: w.data.isDemo,
        }))}
      />
      <CtaBand />
    </>
  )
}
