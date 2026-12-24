import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/lib/services'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'

export function ServicesGrid({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section aria-labelledby={showHeading ? 'services-title' : undefined} className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {showHeading && (
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="What we do"
              title={<span id="services-title">Eight ways we grow your business</span>}
            />
            <Link href="/services" className="link-underline shrink-0 font-semibold">
              View all services
            </Link>
          </div>
        )}
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 4) * 80} className="bg-background">
              <Link
                href={`/services/${s.slug}`}
                className="group relative flex h-full min-h-72 flex-col justify-between gap-8 overflow-hidden p-7 transition-colors hover:bg-card"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-24 -right-24 size-56 rounded-full bg-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-primary/30"
                />
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <ArrowUpRight
                    className="size-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                    aria-hidden
                  />
                </div>
                <div className="relative">
                  <h3 className="font-display text-2xl font-bold leading-tight">{s.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
