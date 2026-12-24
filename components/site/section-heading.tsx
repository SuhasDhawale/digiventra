import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

export function SectionHeading({
  eyebrow,
  title,
  text,
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  text?: string
  className?: string
}) {
  return (
    <Reveal className={cn('max-w-3xl', className)}>
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="mt-4 text-balance font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">{text}</p>}
    </Reveal>
  )
}
