import Link from 'next/link'
import { getPublished } from '@/lib/cms'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { WorkCard } from '@/components/site/work-card'

export async function FeaturedWork() {
  const work = (await getPublished('portfolio')).filter((w) => w.data.featured).slice(0, 3)
  if (!work.length) return null
  return (
    <section aria-labelledby="work-title" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={<span id="work-title">The kind of work we do</span>}
            text="Demo concepts that show our approach while our first client case studies are being prepared."
          />
          <Link href="/portfolio" className="link-underline shrink-0 font-semibold">
            View portfolio
          </Link>
        </div>
        <ul className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {work.map((w, i) => (
            <Reveal as="li" key={w.slug} delay={i * 100}>
              <WorkCard
                slug={w.slug}
                title={w.title}
                client={w.data.client}
                category={w.data.category}
                image={w.data.image}
                isDemo={w.data.isDemo}
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
