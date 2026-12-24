import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Disclaimer for content and projects shown on the Digiventra website.',
  alternates: { canonical: '/disclaimer' },
}

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer" href="/disclaimer" updated="23 December 2026">
      <p>The information on this website is provided for general guidance only and does not constitute professional, legal or financial advice.</p>
      <h2>Demo projects</h2>
      <p>Portfolio items marked &quot;Demo&quot; are concept work created to illustrate our approach. Brand names used in demo projects are fictional or used for illustration only.</p>
      <h2>Results</h2>
      <p>Any figures or examples shown are illustrative. Results vary by business, market, budget and many other factors.</p>
      <h2>External links</h2>
      <p>We are not responsible for the content of external websites linked from this site.</p>
    </LegalPage>
  )
}
