import Image from 'next/image'
import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { fullAddress, legalNav, mainNav, mapsUrl, site, whatsappLink } from '@/lib/site'
import { services } from '@/lib/services'
import { TrackedLink } from './tracked-link'
import { InstagramIcon, WhatsAppIcon } from './brand-icons'
import { CookieSettingsButton } from './cookie-settings-button'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Link href="/" className="flex items-center gap-3" aria-label="Digiventra home">
            <Image src={site.logo} alt="" width={72} height={72} className="size-18 object-contain" />
            <span className="font-display text-2xl font-bold text-chrome">DIGIVENTRA</span>
          </Link>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            A founder-led digital marketing and technology agency helping businesses build their
            presence, reach the right audience and grow.
          </p>
          <div className="flex gap-3">
            <TrackedLink
              href={whatsappLink()}
              event="whatsapp_click"
              eventLabel="footer_icon"
              aria-label="Digiventra on WhatsApp"
              className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-accent hover:text-accent"
            >
              <WhatsAppIcon className="size-5" />
            </TrackedLink>
            {site.instagramUrl && (
              <TrackedLink
                href={site.instagramUrl}
                event="social_click"
                eventLabel="instagram"
                aria-label="Digiventra on Instagram"
                className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-accent hover:text-accent"
              >
                <InstagramIcon className="size-5" />
              </TrackedLink>
            )}
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Explore
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Services
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="link-underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Contact
          </h2>
          <ul className="mt-4 flex flex-col gap-4 text-sm">
            <li>
              <TrackedLink
                href={`mailto:${site.email}`}
                event="email_click"
                eventLabel="footer"
                className="flex items-start gap-3 hover:text-accent"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                {site.email}
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                href={site.phoneHref}
                event="phone_click"
                eventLabel="footer"
                className="flex items-start gap-3 hover:text-accent"
              >
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                {site.phoneDisplay}
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                href={whatsappLink()}
                event="whatsapp_click"
                eventLabel="footer"
                className="flex items-start gap-3 hover:text-accent"
              >
                <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-accent" />
                WhatsApp {site.phoneDisplay}
              </TrackedLink>
            </li>
            <li>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 leading-relaxed hover:text-accent"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                <address className="not-italic">{fullAddress}</address>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            {'© '}
            {year} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
