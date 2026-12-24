import type { MetadataRoute } from 'next'
import { legalNav, mainNav, site } from '@/lib/site'
import { services } from '@/lib/services'
import { getPublished } from '@/lib/cms'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, work] = await Promise.all([getPublished('blog'), getPublished('portfolio')])
  const now = new Date()
  return [
    ...mainNav.map((n) => ({ url: `${site.url}${n.href === '/' ? '' : n.href}`, lastModified: now, priority: n.href === '/' ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, priority: 0.8 })),
    ...work.map((w) => ({ url: `${site.url}/portfolio/${w.slug}`, lastModified: w.data.date ? new Date(w.data.date) : now, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.data.date ? new Date(p.data.date) : now, priority: 0.7 })),
    ...legalNav.map((l) => ({ url: `${site.url}${l.href}`, lastModified: now, priority: 0.3 })),
  ]
}
