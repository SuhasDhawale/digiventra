'use client'

import { useState } from 'react'
import { WorkCard } from '@/components/site/work-card'
import { cn } from '@/lib/utils'

type Item = {
  slug: string
  title: string
  client: string
  category: string
  image?: string
  isDemo: boolean
}

export function PortfolioGrid({ items }: { items: Item[] }) {
  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category)))]
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? items : items.filter((i) => i.category === active)

  return (
    <section className="px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                active === c ? 'border-accent bg-accent text-accent-foreground' : 'border-border hover:border-accent',
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <ul className="mt-12 grid gap-12 md:grid-cols-2" aria-live="polite">
          {shown.map((item) => (
            <li key={item.slug}>
              <WorkCard {...item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
