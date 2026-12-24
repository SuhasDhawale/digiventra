'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { mainNav, site, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { TrackedLink } from './tracked-link'
import { WhatsAppIcon } from './brand-icons'

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
        scrolled || open
          ? 'glass border-b border-border'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Digiventra home">
          <Image
            src={site.logo}
            alt=""
            width={44}
            height={44}
            priority
            className="size-11 object-contain"
          />
          <span className="font-display text-lg font-bold tracking-wide text-chrome">
            DIGIVENTRA
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground',
                    isActive(item.href) ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" aria-hidden />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <TrackedLink
            href={whatsappLink()}
            event="whatsapp_click"
            eventLabel="header"
            aria-label="Chat on WhatsApp"
            className="hidden size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:text-accent sm:flex"
          >
            <WhatsAppIcon className="size-5" />
          </TrackedLink>
          <TrackedLink
            href="/contact"
            event="cta_click"
            eventLabel="header_lets_talk"
            data-magnetic
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[0_0_30px_-4px_#075bff] sm:inline-flex"
          >
            {"Let's Talk"}
          </TrackedLink>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full border border-border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border px-5 pb-10 pt-6 lg:hidden"
        >
          <ul className="flex flex-col">
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-border">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'block py-4 font-display text-3xl font-semibold',
                    isActive(item.href) ? 'text-accent' : 'text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-primary px-5 py-3.5 text-center font-semibold text-primary-foreground"
            >
              Start Your Project
            </Link>
            <TrackedLink
              href={whatsappLink()}
              event="whatsapp_click"
              eventLabel="mobile_menu"
              className="flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3.5 font-semibold"
            >
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </TrackedLink>
          </div>
        </nav>
      )}
    </header>
  )
}
