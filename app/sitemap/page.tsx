import type { Metadata } from 'next'
import Link from 'next/link'
import { legalNav, mainNav } from '@/lib/site'
import { services } from '@/lib/services'
import { getPublished } from '@/lib/cms'
import { PageHero } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'Sitemap',
  description: 'All pages on the Digiventra website.',
  alternates: { canonical: '/sitemap' },
}

export default async function SitemapPage() {
  const [posts, work] = await Promise.all([getPublished('blog'), getPublished('portfolio')])
  const groups = [
    { title: 'Pages', links: mainNav.map((n) => ({ href: n.href, label: n.label })) },
    { title: 'Services', links: services.map((s) => ({ href: `/services/${s.slug}`, label: s.name })) },
    { title: 'Portfolio', links: work.map((w) => ({ href: `/portfolio/${w.slug}`, label: w.data.client })) },
    { title: 'Blog', links: posts.map((p) => ({ href: `/blog/${p.slug}`, label: p.title })) },
    { title: 'Legal', links: legalNav.filter((l) => l.href !== '/sitemap').map((l) => ({ href: l.href, label: l.label })) },
  ]
  return (
    <>
      <PageHero eyebrow="Sitemap" title="Every page" crumbs={[{ name: 'Sitemap', href: '/sitemap' }]} />
      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="font-display text-xl font-bold uppercase text-accent">{g.title}</h2>
              <ul className="mt-4 flex flex-col gap-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-muted-foreground hover:text-foreground">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
