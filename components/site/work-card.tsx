import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function WorkCard({
  slug,
  title,
  client,
  category,
  image,
  isDemo,
}: {
  slug: string
  title: string
  client: string
  category: string
  image?: string
  isDemo: boolean
}) {
  return (
    <Link href={`/portfolio/${slug}`} className="group flex flex-col gap-5">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-card">
        {image && (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        {isDemo && (
          <span className="glass absolute left-4 top-4 rounded-full border border-border px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            Demo project
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-accent">
            {category} &middot; {client}
          </p>
          <h3 className="mt-2 text-balance font-display text-2xl font-bold leading-tight">{title}</h3>
        </div>
        <ArrowUpRight
          className="mt-1 size-6 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
          aria-hidden
        />
      </div>
    </Link>
  )
}
