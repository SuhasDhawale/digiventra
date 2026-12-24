import { processSteps } from '@/lib/services'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'

export function Process() {
  return (
    <section aria-labelledby="process-title" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How we work"
          title={<span id="process-title">From first call to compounding growth</span>}
        />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
          <svg
            aria-hidden
            className="absolute left-0 top-5 hidden h-2 w-full md:block"
            preserveAspectRatio="none"
            viewBox="0 0 100 2"
          >
            <line x1="0" y1="1" x2="100" y2="1" className="flow-line" stroke="currentColor" strokeWidth="0.3" />
          </svg>
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.name} delay={i * 110} className="relative flex gap-5 md:flex-col">
              <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-accent bg-background font-mono text-sm text-accent shadow-[0_0_24px_-4px_#00d9ff]">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold">{step.name}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
