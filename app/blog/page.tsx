import type { Metadata } from 'next'
import { getPublished } from '@/lib/cms'
import { PageHero } from '@/components/site/page-hero'
import { BlogList } from '@/components/blog/blog-list'
import { CtaBand } from '@/components/site/cta-band'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Practical digital marketing, SEO, social media and website advice from Digiventra.',
  alternates: { canonical: '/blog' },
}

export default async function BlogPage() {
  const posts = await getPublished('blog')
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={
          <>
            Ideas to <span className="text-accent">grow</span> online
          </>
        }
        intro="Straightforward advice on marketing, search, social media and websites for growing businesses."
        crumbs={[{ name: 'Blog', href: '/blog' }]}
      />
      <BlogList
        posts={posts.map((p) => ({
          slug: p.slug,
          title: p.title,
          description: p.data.description,
          category: p.data.category,
          date: p.data.date,
          image: p.data.image,
          readingMinutes: p.data.readingMinutes,
          featured: p.data.featured,
        }))}
      />
      <CtaBand />
    </>
  )
}
