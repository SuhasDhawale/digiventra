import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy',
  description: 'Refund and cancellation terms for Digiventra services.',
  alternates: { canonical: '/refund-policy' },
}

export default function RefundPage() {
  return (
    <LegalPage title="Refund & Cancellation Policy" href="/refund-policy" updated="23 December 2026">
      <h2>Project-based work</h2>
      <p>Advance payments secure your project slot and cover initial strategy and design work. If you cancel before work begins, we refund the advance minus any costs already incurred. Once work has started, fees for completed milestones are non-refundable.</p>
      <h2>Monthly retainers</h2>
      <p>Retainers can be cancelled with 30 days&apos; written notice. Fees for the current month are not refunded.</p>
      <h2>Advertising spend</h2>
      <p>Money paid directly to advertising platforms is governed by those platforms&apos; own policies and cannot be refunded by us once spent.</p>
      <h2>How to request</h2>
      <p>Email <a href={`mailto:${site.email}`}>{site.email}</a> with your project details. Approved refunds are processed within 7–10 working days to the original payment method.</p>
    </LegalPage>
  )
}
