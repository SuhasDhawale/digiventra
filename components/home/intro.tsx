import { services } from '@/lib/services'
import { Reveal } from '@/components/site/reveal'

export function Intro() {
  const words = services.map((s) => s.name)
  return (
    <section aria-labelledby="intro-title" className="border-y border-border">
      <div className="marquee overflow-hidden border-b border-border py-5" aria-hidden>
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-2xl font-bold uppercase text-muted-foreground/60">
          {[...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-10">
              {w}
              <span className="size-2 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Who we are
          </p>
        </Reveal>
        <Reveal className="lg:col-span-8" delay={100}>
          <h2 id="intro-title" className="text-balance font-display text-3xl font-semibold leading-tight md:text-5xl">
            A modern agency combining{' '}
            <span className="text-accent">marketing, creativity and technology</span> to help
            businesses build a strong online presence and reach the right audience.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Founded in 2025 by Jitu Pagarwar, Digiventra is founder-led, which means you work
            directly with the people planning and running your growth, not a chain of account
            managers.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
