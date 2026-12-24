import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { JsonLd } from './json-ld'
import { breadcrumbSchema } from '@/lib/schema'

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow: string
  title: React.ReactNode
  intro?: string
  crumbs: { name: string; href: string }[]
  children?: React.ReactNode
}) {
  const all = [{ name: 'Home', href: '/' }, ...crumbs]
  return (
    <section className="relative overflow-hidden border-b border-border pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                {i === all.length - 1 ? (
                  <span aria-current="page" className="text-foreground">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.href} className="hover:text-foreground">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="mt-10 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-5xl text-balance font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {intro}
          </p>
        )}
        {children}
      </div>
      <JsonLd data={breadcrumbSchema(all)} />
    </section>
  )
}
