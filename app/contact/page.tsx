import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { fullAddress, mapsUrl, site, whatsappLink } from '@/lib/site'
import { getService } from '@/lib/services'
import { PageHero } from '@/components/site/page-hero'
import { ContactForm } from '@/components/contact/contact-form'
import { TrackedLink } from '@/components/site/tracked-link'
import { WhatsAppIcon } from '@/components/site/brand-icons'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Contact Digiventra for websites, digital marketing, SEO and social media. Call or WhatsApp ${site.phoneDisplay}.`,
  alternates: { canonical: '/contact' },
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>
}) {
  const { service } = await searchParams
  const defaultService = service ? getService(service)?.name : undefined

  const channels = [
    { icon: Phone, label: 'Call', value: site.phoneDisplay, href: site.phoneHref, event: 'phone_click' },
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}`, event: 'email_click' },
    { icon: MapPin, label: 'Visit', value: fullAddress, href: mapsUrl, event: 'map_click' },
  ]

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build your <span className="text-accent">next chapter</span>
          </>
        }
        intro="Tell us about your business and goals. We usually reply within one working day, and faster on WhatsApp."
        crumbs={[{ name: 'Contact', href: '/contact' }]}
      />
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm defaultService={defaultService} />
          </div>
          <aside className="flex flex-col gap-6 lg:col-span-5">
            <TrackedLink
              href={whatsappLink()}
              event="whatsapp_click"
              eventLabel="contact_page"
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-[#25D366]"
            >
              <WhatsAppIcon className="size-10 shrink-0 text-[#25D366]" />
              <span>
                <span className="block font-display text-xl font-bold">Chat on WhatsApp</span>
                <span className="text-sm text-muted-foreground">Fastest way to reach us</span>
              </span>
            </TrackedLink>
            <ul className="flex flex-col divide-y divide-border rounded-2xl border border-border">
              {channels.map((c) => (
                <li key={c.label}>
                  <TrackedLink href={c.href} event={c.event} eventLabel="contact_page" className="flex gap-4 p-6 hover:bg-card">
                    <c.icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                    <span>
                      <span className="block text-sm text-muted-foreground">{c.label}</span>
                      <span className="font-medium">{c.value}</span>
                    </span>
                  </TrackedLink>
                </li>
              ))}
            </ul>
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Digiventra location on Google Maps"
                src={`https://www.google.com/maps?q=${encodeURIComponent(`Shivalik Complex ${site.address.locality} ${site.address.region}`)}&output=embed`}
                className="aspect-[4/3] w-full grayscale invert-[0.92] hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
