'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { TrackedLink } from '@/components/site/tracked-link'
import { Reveal } from '@/components/site/reveal'
import { cn } from '@/lib/utils'

const goals = [
  { id: 'leads', label: 'More enquiries', focus: ['Online Advertising', 'SEO Marketing', 'Website Development'] },
  { id: 'brand', label: 'Brand awareness', focus: ['Social Media Marketing', 'Influencer Marketing', 'Online Marketing'] },
  { id: 'online', label: 'Get online', focus: ['Website Development', 'SEO Marketing', 'Social Media Marketing'] },
  { id: 'launch', label: 'Launch something', focus: ['Influencer Marketing', 'Online Advertising', 'Social Media Marketing'] },
] as const

const stages = ['Today', 'Month 1', 'Month 3', 'Month 6']

export function GrowthSimulator() {
  const [goal, setGoal] = useState<(typeof goals)[number]['id']>('leads')
  const [presence, setPresence] = useState(2)
  const selected = goals.find((g) => g.id === goal)!

  const bars = useMemo(() => {
    const base = 12 + presence * 8
    const lift = goal === 'leads' ? 1.25 : goal === 'launch' ? 1.35 : 1.15
    return stages.map((_, i) => Math.min(100, Math.round(base + i * 18 * lift)))
  }, [goal, presence])

  return (
    <section aria-labelledby="sim-title" className="px-5 py-20 md:px-8 md:py-28">
      <Reveal className="mx-auto grid max-w-7xl gap-12 overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Growth journey
          </p>
          <h2 id="sim-title" className="mt-4 text-balance font-display text-3xl font-bold uppercase leading-[0.95] md:text-5xl">
            See where a focused plan could take you
          </h2>
          <fieldset className="mt-8">
            <legend className="text-sm font-semibold">What is your main goal?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {goals.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={goal === g.id}
                  onClick={() => setGoal(g.id)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                    goal === g.id
                      ? 'border-accent bg-accent text-accent-foreground'
                      : 'border-border hover:border-accent',
                  )}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mt-8">
            <label htmlFor="presence" className="text-sm font-semibold">
              How strong is your online presence today?
            </label>
            <input
              id="presence"
              type="range"
              min={0}
              max={4}
              value={presence}
              onChange={(e) => setPresence(Number(e.target.value))}
              className="mt-4 w-full accent-[#00d9ff]"
              aria-valuetext={['None', 'Very little', 'Some', 'Good', 'Strong'][presence]}
            />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>None</span>
              <span>Strong</span>
            </div>
          </div>
          <div className="mt-8">
            <p className="text-sm font-semibold">We would likely start with</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {selected.focus.map((f) => (
                <li key={f} className="rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <TrackedLink
            href="/contact"
            event="cta_click"
            eventLabel={`simulator_${goal}`}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground"
          >
            Get a real plan <ArrowUpRight className="size-4" aria-hidden />
          </TrackedLink>
        </div>

        <figure className="flex flex-col">
          <div className="flex h-72 items-end gap-4 border-b border-l border-border p-4 md:h-96">
            {bars.map((h, i) => (
              <div key={stages[i]} className="flex h-full flex-1 flex-col justify-end">
                <div
                  className="rounded-t-md bg-gradient-to-t from-primary to-accent transition-[height] duration-700 ease-out"
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex gap-4 px-4 pt-3">
            {stages.map((s) => (
              <span key={s} className="flex-1 text-center text-xs text-muted-foreground">
                {s}
              </span>
            ))}
          </div>
          <figcaption className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Illustrative visibility index only, not a guarantee of results. Real outcomes depend on
            your market, offer and budget.
          </figcaption>
        </figure>
      </Reveal>
    </section>
  )
}
