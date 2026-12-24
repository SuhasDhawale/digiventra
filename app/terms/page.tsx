import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms that apply when you use the Digiventra website and services.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" href="/terms" updated="23 December 2026">
      <p>By using this website or engaging {site.legalName}, you agree to these terms.</p>
      <h2>Services</h2>
      <p>The scope, deliverables, timelines and fees for each project are set out in a written proposal or agreement. That document takes priority over this page if they differ.</p>
      <h2>Payments</h2>
      <p>Invoices are payable as stated in your proposal. Advertising budgets paid to platforms such as Google or Meta are separate from our service fees unless agreed otherwise.</p>
      <h2>Client responsibilities</h2>
      <p>You agree to provide accurate information, timely feedback and the rights to any materials you supply to us.</p>
      <h2>Intellectual property</h2>
      <p>Once paid in full, final deliverables created for you belong to you. We may show completed work in our portfolio unless you ask us not to.</p>
      <h2>Results</h2>
      <p>Marketing outcomes depend on many factors outside our control. We do not guarantee specific rankings, reach or sales figures.</p>
      <h2>Liability</h2>
      <p>Our total liability for any claim is limited to the fees paid for the service concerned.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, with courts in Maharashtra having jurisdiction.</p>
      <h2>Contact</h2>
      <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  )
}
