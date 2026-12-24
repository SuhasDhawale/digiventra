'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'
import { track } from '@/lib/analytics'

type Props = ComponentProps<'a'> & {
  href: string
  event: string
  eventLabel?: string
}

/** Link that reports a consent-aware analytics event on click. External links open in a new tab. */
export function TrackedLink({ href, event, eventLabel, onClick, children, ...rest }: Props) {
  const handle = (e: React.MouseEvent<HTMLAnchorElement>) => {
    track(event, { label: eventLabel })
    onClick?.(e)
  }
  const external = /^https?:\/\//.test(href)
  if (external || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        onClick={handle}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    )
  }
  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  )
}
