import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { CookieSettingsButton } from '@/components/site/cookie-settings-button'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'How Digiventra uses cookies and how you can control them.',
  alternates: { canonical: '/cookie-policy' },
}

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" href="/cookie-policy" updated="23 December 2026">
      <p>Cookies are small files stored on your device. We keep their use to a minimum.</p>
      <h2>Essential</h2>
      <p>We store your cookie choice in your browser so we do not ask on every visit. This cannot be switched off.</p>
      <h2>Analytics (optional)</h2>
      <p>If you accept, we load Google Analytics 4 to understand which pages are useful and how visitors find us. These cookies are not set unless you choose to allow them.</p>
      <h2>Changing your choice</h2>
      <p>You can change your preference at any time.</p>
      <CookieSettingsButton />
    </LegalPage>
  )
}
