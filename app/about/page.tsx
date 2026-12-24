import type { Metadata } from 'next'
import Image from 'next/image'
import { site } from '@/lib/site'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { WhyUs } from '@/components/home/why-us'
import { CtaBand } from '@/components/site/cta-band'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Digiventra is a founder-led digital marketing and technology agency founded in 2025 by Jitu Pagarwar in Maharashtra, India.',
  alternates: { canonical: '/about' },
}

const values = [
  { title: 'Honesty', text: 'Realistic promises, transparent reporting and advice you can trust.' },
  { title: 'Craft', text: 'Work we are proud to put our name on, down to the last pixel and word.' },
  { title: 'Momentum', text: 'Fast action, continuous testing and steady improvement every month.' },
  { title: 'Partnership', text: 'Your growth is our portfolio, so we treat your business like our own.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Digiventra"
        title={
          <>
            Marketing, creativity and <span className="text-accent">technology</span> under one roof
          </>
        }
        intro="Digiventra was founded in 2025 to give growing businesses the kind of strategic, creative and technical support usually reserved for big brands."
        crumbs={[{ name: 'About', href: '/about' }]}
      />

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">Mission</h2>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug md:text-3xl">
              Help businesses build a strong online presence and reach the right audience through
              strategy, creativity and technology.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">Vision</h2>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug md:text-3xl">
              To become the most trusted growth partner for ambitious businesses across India.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="founder-title" className="border-y border-border bg-card px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <Reveal className="relative mx-auto aspect-square w-full max-w-sm lg:col-span-5">
            <div aria-hidden className="absolute inset-[15%] rounded-full bg-primary/30 blur-3xl" />
            <Image src={site.logo} alt="Digiventra emblem" fill sizes="384px" className="object-contain" />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={100}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Founder</p>
            <h2 id="founder-title" className="mt-4 font-display text-4xl font-bold uppercase md:text-5xl">
              {site.founder}
            </h2>
            {!site.founderBioApproved && (
              <p className="mt-4 inline-flex rounded-full border border-border px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Draft bio, awaiting approval
              </p>
            )}
            <div className="mt-6 flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Jitu Pagarwar started Digiventra with a simple belief: every business deserves
                marketing that is planned properly, looks great and can be measured.
              </p>
              <p>
                Having watched talented local businesses lose customers to competitors who were
                simply more visible online, Jitu built Digiventra to close that gap by combining
                marketing strategy, creative content and in-house web development.
              </p>
              <p>
                Today Jitu leads every client engagement personally, from the first discovery call
                to monthly performance reviews.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-bold uppercase md:text-5xl">What we stand for</h2>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 90} className="border-t border-accent/40 pt-6">
                <h3 className="font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <WhyUs />
      <CtaBand />
    </>
  )
}
