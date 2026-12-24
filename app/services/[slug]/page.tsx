import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check } from 'lucide-react'
import { getService, processSteps, services } from '@/lib/services'
import { getPublished } from '@/lib/cms'
import { whatsappLink } from '@/lib/site'
import { faqSchema } from '@/lib/schema'
import { PageHero } from '@/components/site/page-hero'
import { JsonLd } from '@/components/site/json-ld'
import { Reveal } from '@/components/site/reveal'
import { TrackedLink } from '@/components/site/tracked-link'
import { WhatsAppIcon } from '@/components/site/brand-icons'
import { WorkCard } from '@/components/site/work-card'
import { CtaBand } from '@/components/site/cta-band'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const service = getService((await params).slug)
  if (!service) return {}
  return {
    title: service.name,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug)
  if (!service) notFound()

  const work = (await getPublished('portfolio'))
    .filter((w) => w.data.category === service.portfolioCategory || w.data.services?.includes(service.name))
    .slice(0, 2)
  const related = service.related.map(getService).filter((s) => s !== undefined)

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.name}
        intro={service.intro}
        crumbs={[
          { name: 'Services', href: '/services' },
          { name: service.name, href: `/services/${service.slug}` },
        ]}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <TrackedLink
            href="/contact"
            event="cta_click"
            eventLabel={`service_${service.slug}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground"
          >
            Get a proposal <ArrowUpRight className="size-4" aria-hidden />
          </TrackedLink>
          <TrackedLink
            href={whatsappLink(service.whatsapp)}
            event="whatsapp_click"
            eventLabel={`service_${service.slug}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-4 font-semibold hover:border-accent"
          >
            <WhatsAppIcon className="size-5 text-[#25D366]" /> Ask on WhatsApp
          </TrackedLink>
        </div>
      </PageHero>

      <section className="px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-2xl font-bold uppercase">Sound familiar?</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {service.problems.map((p) => (
                <li key={p} className="border-l border-border pl-4 leading-relaxed text-muted-foreground">
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-2xl font-bold uppercase">What you get</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {service.benefits.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed">
                  <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-card px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <h2 className="font-display text-3xl font-bold uppercase leading-none lg:col-span-4 md:text-4xl">
            What&apos;s included
          </h2>
          <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:col-span-8">
            {service.included.map((item) => (
              <li key={item} className="flex items-center gap-3 bg-card p-5">
                <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-bold uppercase md:text-4xl">Our process</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <li key={step.name} className="rounded-xl border border-border p-5">
                <span className="font-mono text-sm text-accent">Step {i + 1}</span>
                <h3 className="mt-2 font-display text-xl font-bold">{step.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {work.length > 0 && (
        <section className="border-t border-border px-5 py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-3xl font-bold uppercase md:text-4xl">Related work</h2>
            <ul className="mt-10 grid gap-10 md:grid-cols-2">
              {work.map((w) => (
                <li key={w.slug}>
                  <WorkCard
                    slug={w.slug}
                    title={w.title}
                    client={w.data.client}
                    category={w.data.category}
                    image={w.data.image}
                    isDemo={w.data.isDemo}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="border-t border-border px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <h2 className="font-display text-3xl font-bold uppercase leading-none lg:col-span-4 md:text-4xl">
            Questions
          </h2>
          <div className="flex flex-col lg:col-span-8">
            {service.faqs.map((f) => (
              <details key={f.q} className="group border-b border-border py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
                  {f.q}
                  <span aria-hidden className="text-2xl text-accent transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={faqSchema(service.faqs)} />
      </section>

      <section className="px-5 pb-8 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Related services
          </h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/services/${r.slug}`}
                  className="inline-flex rounded-full border border-border px-5 py-2.5 font-medium hover:border-accent hover:text-accent"
                >
                  {r.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand whatsappMessage={service.whatsapp} />
    </>
  )
}
