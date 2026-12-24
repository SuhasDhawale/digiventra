import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { cms, getPublished } from '@/lib/cms'
import { PageHero } from '@/components/site/page-hero'
import { CtaBand } from '@/components/site/cta-band'

export async function generateStaticParams() {
  return (await getPublished('portfolio')).map((w) => ({ slug: w.slug }))
}

async function getWork(slug: string) {
  const work = await cms.getEntry('portfolio', slug)
  return work && work.data.status === 'published' ? work : null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const work = await getWork((await params).slug)
  if (!work) return {}
  return {
    title: work.title,
    description: work.data.description,
    alternates: { canonical: `/portfolio/${work.slug}` },
    openGraph: work.data.image ? { images: [work.data.image] } : undefined,
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const work = await getWork((await params).slug)
  if (!work) notFound()

  const blocks = [
    { label: 'Challenge', text: work.data.challenge },
    { label: 'Solution', text: work.data.solution },
    { label: 'Outcome', text: work.data.result },
  ]

  return (
    <>
      <PageHero
        eyebrow={`${work.data.category}${work.data.isDemo ? ' · Demo project' : ''}`}
        title={work.title}
        intro={work.data.description}
        crumbs={[
          { name: 'Portfolio', href: '/portfolio' },
          { name: work.data.client, href: `/portfolio/${work.slug}` },
        ]}
      />
      {work.data.image && (
        <div className="px-5 pt-16 md:px-8">
          <div className="relative mx-auto aspect-[16/9] max-w-7xl overflow-hidden rounded-2xl border border-border">
            <Image src={work.data.image} alt={`${work.data.client} project visual`} fill priority sizes="(min-width: 1280px) 1280px, 100vw" className="object-cover" />
          </div>
        </div>
      )}
      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          {blocks.map((b) => (
            <div key={b.label} className="border-t border-accent/40 pt-6">
              <h2 className="font-display text-xl font-bold uppercase">{b.label}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
        {work.data.services && work.data.services.length > 0 && (
          <ul className="mx-auto mt-12 flex max-w-7xl flex-wrap gap-2" aria-label="Services used">
            {work.data.services.map((s) => (
              <li key={s} className="rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground">
                {s}
              </li>
            ))}
          </ul>
        )}
        <Content markdown={work.body} className="prose-site mx-auto mt-16 max-w-3xl" />
      </section>
      <CtaBand />
    </>
  )
}
