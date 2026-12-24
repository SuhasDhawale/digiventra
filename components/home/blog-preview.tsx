import Link from 'next/link'
import { getPublished } from '@/lib/cms'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { PostCard } from '@/components/site/post-card'

export async function BlogPreview() {
  const posts = (await getPublished('blog')).slice(0, 3)
  if (!posts.length) return null
  return (
    <section aria-labelledby="blog-title" className="border-t border-border px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Insights" title={<span id="blog-title">Ideas to grow online</span>} />
          <Link href="/blog" className="link-underline shrink-0 font-semibold">
            Read the blog
          </Link>
        </div>
        <ul className="mt-14 grid gap-10 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 100}>
              <PostCard
                slug={p.slug}
                title={p.title}
                description={p.data.description}
                category={p.data.category}
                date={p.data.date}
                image={p.data.image}
                readingMinutes={p.data.readingMinutes}
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
