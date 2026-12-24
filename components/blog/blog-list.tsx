'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PostCard } from '@/components/site/post-card'
import { cn } from '@/lib/utils'

type Post = {
  slug: string
  title: string
  description?: string
  category: string
  date?: string
  image?: string
  readingMinutes: number
  featured: boolean
}

export function BlogList({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || p.title.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)),
    )
  }, [posts, query, category])

  return (
    <section className="px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  category === c ? 'border-accent bg-accent text-accent-foreground' : 'border-border hover:border-accent',
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="relative block md:w-72">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-sm outline-none focus:border-accent"
            />
          </label>
        </div>
        {filtered.length ? (
          <ul className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            {filtered.map((p) => (
              <li key={p.slug}>
                <PostCard {...p} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-12 text-muted-foreground" aria-live="polite">
            No articles match your search.
          </p>
        )}
      </div>
    </section>
  )
}
