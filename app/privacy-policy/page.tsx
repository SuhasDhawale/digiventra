import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { fullAddress, site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Digiventra collects, uses and protects your personal information.',
  alternates: { canonical: '/privacy-policy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" href="/privacy-policy" updated="23 December 2026">
      <p>
        {site.legalName} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains what information
        we collect through this website and how we use it, in line with India&apos;s Digital Personal Data
        Protection Act, 2023.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you submit through our contact form: name, business name, phone, email, service, budget and message.</li>
        <li>Messages you send us on WhatsApp, phone or email.</li>
        <li>With your consent, anonymous usage data through Google Analytics, such as pages viewed and device type.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and prepare proposals.</li>
        <li>To deliver and improve our services.</li>
        <li>To understand how visitors use the site so we can improve it.</li>
      </ul>
      <p>We do not sell your personal information. We share it only with service providers that help us operate, such as email and hosting providers, or when required by law.</p>
      <h2>Cookies</h2>
      <p>
        Analytics cookies load only after you accept them in the cookie banner. See our <a href="/cookie-policy">Cookie Policy</a> for details.
      </p>
      <h2>Retention and your rights</h2>
      <p>
        We keep enquiry data only as long as needed for the purposes above. You may ask us to access, correct
        or delete your information, or withdraw consent, by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>Contact</h2>
      <p>
        {site.legalName}, {fullAddress}. Email <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phoneDisplay}.
      </p>
    </LegalPage>
  )
}
