import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'

const reasons = [
  {
    title: 'Strategy before spend',
    text: 'Every rupee is tied to a goal. We research your market before recommending a single post or ad.',
  },
  {
    title: 'Creative that gets noticed',
    text: 'Scroll-stopping content and design that makes a growing business look as good as it really is.',
  },
  {
    title: 'Technology built in-house',
    text: 'Websites, landing pages and tracking are built by us, so marketing and tech never fall out of step.',
  },
  {
    title: 'Founder-led attention',
    text: 'You speak directly with the people doing the work, with honest advice and clear monthly reporting.',
  },
]

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="bg-card px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
        <SectionHeading
          className="lg:col-span-5"
          eyebrow="Why Digiventra"
          title={<span id="why-title">Built for businesses that want to grow, not just post</span>}
          text="We are a new agency by design: small enough to care about every client, sharp enough to compete with anyone."
        />
        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 90} className="border-t border-accent/40 pt-6">
              <h3 className="font-display text-xl font-bold">{r.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{r.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
