import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Content, formatDate } from 'v0-cms/react'
import { cms, getPublished } from '@/lib/cms'
import { site } from '@/lib/site'
import { PageHero } from '@/components/site/page-hero'
import { JsonLd } from '@/components/site/json-ld'
import { PostCard } from '@/components/site/post-card'
import { ShareButtons } from '@/components/blog/share-buttons'
import { CtaBand } from '@/components/site/cta-band'

export async function generateStaticParams() {
  return (await getPublished('blog')).map((p) => ({ slug: p.slug }))
}

async function getPost(slug: string) {
  const post = await cms.getEntry('blog', slug)
  return post && post.data.status === 'published' ? post : null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.data.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      publishedTime: post.data.date,
      images: post.data.image ? [post.data.image] : undefined,
    },
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug)
  if (!post) notFound()

  const related = (await getPublished('blog')).filter((p) => p.slug !== post.slug).slice(0, 3)
  const url = `${site.url}/blog/${post.slug}`

  return (
    <>
      <PageHero
        eyebrow={post.data.category}
        title={post.title}
        intro={post.data.description}
        crumbs={[
          { name: 'Blog', href: '/blog' },
          { name: post.title, href: `/blog/${post.slug}` },
        ]}
      >
        <p className="mt-8 flex flex-wrap gap-x-4 text-sm text-muted-foreground">
          <span>{post.data.author}</span>
          {post.data.date && <time dateTime={post.data.date}>{formatDate(post.data.date)}</time>}
          <span>{post.data.readingMinutes} min read</span>
        </p>
      </PageHero>

      <article className="px-5 py-16 md:px-8">
        {post.data.image && (
          <div className="relative mx-auto aspect-[16/9] max-w-5xl overflow-hidden rounded-2xl border border-border">
            <Image src={post.data.image} alt="" fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </div>
        )}
        <Content markdown={post.body} className="prose-site mx-auto mt-14 max-w-3xl" />
        <div className="mx-auto mt-14 max-w-3xl border-t border-border pt-8">
          <ShareButtons url={url} title={post.title} />
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border px-5 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-3xl font-bold uppercase">Keep reading</h2>
            <ul className="mt-10 grid gap-10 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard
                    slug={p.slug}
                    title={p.title}
                    description={p.data.description}
                    category={p.data.category}
                    date={p.data.date}
                    image={p.data.image}
                    readingMinutes={p.data.readingMinutes}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.data.description,
          datePublished: post.data.date,
          image: post.data.image ? `${site.url}${post.data.image}` : undefined,
          author: { '@type': 'Organization', name: post.data.author },
          publisher: { '@id': `${site.url}/#organization` },
          mainEntityOfPage: url,
        }}
      />
    </>
  )
}
