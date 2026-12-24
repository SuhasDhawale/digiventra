'use client'

import { useState } from 'react'
import { Link2 } from 'lucide-react'
import { WhatsAppIcon } from '@/components/site/brand-icons'
import { track } from '@/lib/analytics'

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const shareText = encodeURIComponent(`${title} ${url}`)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold">Share</span>
      <a
        href={`https://wa.me/?text=${shareText}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('share', { method: 'whatsapp' })}
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-accent"
      >
        <WhatsAppIcon className="size-4 text-[#25D366]" /> WhatsApp
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('share', { method: 'linkedin' })}
        className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm hover:border-accent"
      >
        LinkedIn
      </a>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(url)
          setCopied(true)
          track('share', { method: 'copy' })
          setTimeout(() => setCopied(false), 2000)
        }}
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-accent"
      >
        <Link2 className="size-4" aria-hidden />
        <span aria-live="polite">{copied ? 'Copied' : 'Copy link'}</span>
      </button>
    </div>
  )
}
