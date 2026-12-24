'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { site, whatsappLink } from '@/lib/site'
import { TrackedLink } from '@/components/site/tracked-link'
import { WhatsAppIcon } from '@/components/site/brand-icons'

const HeroScene = dynamic(() => import('./hero-scene'), { ssr: false })

const lines = ['We build', 'digital', 'dominance.']

export function Hero() {
  const [use3d, setUse3d] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = document.createElement('canvas')
    const webgl = !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
    setUse3d(webgl && !reduced)
  }, [])

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-7">
          <p className="rise-line text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Digital marketing &middot; Advertising &middot; Web development
          </p>
          <h1 className="mt-6 font-display text-[clamp(3rem,10vw,8.5rem)] font-extrabold uppercase leading-[0.86] tracking-tight">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span
                  className={`rise-line block ${i === 1 ? 'text-chrome' : ''}`}
                  style={{ animationDelay: `${150 + i * 120}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p
            className="rise-line mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: '600ms' }}
          >
            Digiventra helps businesses grow through strategic marketing, creative content, websites
            and performance-driven digital solutions.
          </p>
          <div
            className="rise-line mt-10 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: '720ms' }}
          >
            <TrackedLink
              href="/contact"
              event="cta_click"
              eventLabel="hero_start"
              data-magnetic
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground transition-shadow hover:shadow-[0_0_40px_-6px_#075bff]"
            >
              Start Your Project <ArrowUpRight className="size-4" aria-hidden />
            </TrackedLink>
            <TrackedLink
              href="/services"
              event="cta_click"
              eventLabel="hero_services"
              data-magnetic
              className="inline-flex items-center justify-center rounded-full border border-border px-7 py-4 font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Explore Services
            </TrackedLink>
            <TrackedLink
              href={whatsappLink()}
              event="whatsapp_click"
              eventLabel="hero"
              className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-4 font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <WhatsAppIcon className="size-5 text-[#25D366]" /> WhatsApp Us
            </TrackedLink>
          </div>
        </div>

        <div className="relative aspect-square w-full lg:col-span-5">
          <div
            aria-hidden
            className="absolute inset-[12%] -z-10 rounded-full bg-primary/25 blur-[90px]"
          />
          {use3d ? (
            <HeroScene />
          ) : (
            <Image
              src={site.logo}
              alt="Digiventra emblem"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-contain p-8"
            />
          )}
        </div>
      </div>
    </section>
  )
}
