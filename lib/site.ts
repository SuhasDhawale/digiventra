export const site = {
  name: 'Digiventra',
  legalName: 'DIGIVENTRA',
  tagline: 'Digital marketing, advertising, creative and web development agency',
  description:
    'Digiventra is a founder-led digital marketing and technology agency in Maharashtra, India. We build websites, run performance marketing, social media, SEO and influencer campaigns that turn attention into growth.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://digiventra.vercel.app',
  founded: 2025,
  founder: 'Jitu Pagarwar',
  email: 'digiventra07@gmail.com',
  phoneDisplay: '+91 75076 74288',
  phoneHref: 'tel:+917507674288',
  whatsappNumber: '917507674288',
  address: {
    street: 'Shivalik Complex, Near HP Petrol Pump',
    locality: 'Vasudev Nagar',
    region: 'Maharashtra',
    country: 'India',
    countryCode: 'IN',
  },
  /** Paste the official Instagram profile URL here. The icon stays hidden until it is set. */
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? '',
  /** Flip to true once the founder has approved the bio on the About page. */
  founderBioApproved: false,
  logo: '/images/digiventra-logo.png',
} as const

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region}, ${site.address.country}`

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `Shivalik Complex ${site.address.locality} ${site.address.region}`,
)}`

export const defaultWhatsappMessage =
  'Hello Digiventra! I visited your website and would like to discuss digital marketing services for my business.'

export function whatsappLink(message: string = defaultWhatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
] as const

export const legalNav = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
  { href: '/cookie-policy', label: 'Cookie Policy' },
  { href: '/disclaimer', label: 'Disclaimer' },
  { href: '/refund-policy', label: 'Refund & Cancellation' },
  { href: '/sitemap', label: 'Sitemap' },
] as const
