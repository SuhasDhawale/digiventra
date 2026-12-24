'use client'

import { usePathname } from 'next/navigation'
import { services } from '@/lib/services'
import { whatsappLink } from '@/lib/site'
import { TrackedLink } from './tracked-link'
import { WhatsAppIcon } from './brand-icons'

export function WhatsAppFloat() {
  const pathname = usePathname()
  const service = services.find((s) => pathname === `/services/${s.slug}`)
  return (
    <TrackedLink
      href={whatsappLink(service?.whatsapp)}
      event="whatsapp_click"
      eventLabel={service ? `float_${service.slug}` : 'float'}
      aria-label="Chat with Digiventra on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-[#05060d] shadow-[0_10px_40px_-8px_rgba(37,211,102,0.7)] transition-transform hover:scale-105 focus-visible:scale-105 md:bottom-8 md:right-8"
    >
      <WhatsAppIcon className="size-7" />
    </TrackedLink>
  )
}
