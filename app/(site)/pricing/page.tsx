import type { Metadata } from 'next'
import { Container, PageIntro } from '@/components/page-intro'
import { PricingTable } from '@/components/pricing/pricing-table'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'SHIVA membership plans in Naira and US dollars. Journal APCs are always shown separately.',
}

export default function PricingPage() {
  return (
    <>
      <PageIntro eyebrow="Pricing" title="Clear plans. Journal fees kept separate.">
        <p>
          Pay monthly or annually in Naira via Paystack, or in US dollars by
          international card. SHIVA charges never include a journal’s article
          processing charge.
        </p>
      </PageIntro>
      <Container>
        <PricingTable />
      </Container>
    </>
  )
}
