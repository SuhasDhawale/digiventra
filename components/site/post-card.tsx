import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from 'v0-cms/react'

export function PostCard({
  slug,
  title,
  description,
  category,
  date,
  image,
  readingMinutes,
}: {
  slug: string
  title: string
  description?: string
  category: string
  date?: string
  image?: string
  readingMinutes: number
}) {
  return (
    <Link href={`/blog/${slug}`} className="group flex h-full flex-col gap-5">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-card">
        {image && (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-col gap-3">
        <p className="flex flex-wrap gap-x-3 text-sm text-muted-foreground">
          <span className="text-accent">{category}</span>
          {date && <time dateTime={date}>{formatDate(date)}</time>}
          <span>{readingMinutes} min read</span>
        </p>
        <h3 className="text-balance font-display text-xl font-bold leading-snug group-hover:text-accent">
          {title}
        </h3>
        {description && (
          <p className="line-clamp-2 leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
    </Link>
  )
}
