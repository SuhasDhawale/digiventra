import { ArrowUpRight } from 'lucide-react'
import { whatsappLink } from '@/lib/site'
import { TrackedLink } from './tracked-link'
import { WhatsAppIcon } from './brand-icons'
import { Reveal } from './reveal'

export function CtaBand({
  title = 'Ready to take your business to the next level?',
  text = "Let's turn your ideas into a powerful digital experience.",
  whatsappMessage,
}: {
  title?: string
  text?: string
  whatsappMessage?: string
}) {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-border bg-card px-6 py-16 md:px-16 md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-primary/30 blur-[120px]"
        />
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-balance font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight md:text-6xl">
              {title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/contact"
              event="cta_click"
              eventLabel="cta_band_start"
              data-magnetic
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground transition-shadow hover:shadow-[0_0_40px_-6px_#075bff]"
            >
              Start Your Project <ArrowUpRight className="size-4" aria-hidden />
            </TrackedLink>
            <TrackedLink
              href={whatsappLink(whatsappMessage)}
              event="whatsapp_click"
              eventLabel="cta_band"
              data-magnetic
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-4 font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              <WhatsAppIcon className="size-5" /> WhatsApp Us
            </TrackedLink>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
