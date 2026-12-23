import type { Metadata } from 'next'
import { PageHeader, Panel } from '@/components/app/page-header'
import { PaymentsTable } from '@/components/payments-table'
import { PricingTable } from '@/components/pricing/pricing-table'
import { DEMO_RESEARCHER, payments } from '@/lib/demo-data'
import { formatDate } from '@/lib/format'

export const metadata: Metadata = { title: 'Billing & subscription' }

export default function BillingPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Billing & subscription" description="SHIVA membership, SHIVA service charges and journal APCs are always shown separately." />
      <Panel title="Current plan">
        <div className="flex flex-col gap-1">
          <p className="font-serif text-2xl font-semibold">{DEMO_RESEARCHER.plan}</p>
          <p className="text-sm text-muted-foreground">Renews {formatDate(DEMO_RESEARCHER.renewsOn)} · Paystack (NGN)</p>
        </div>
      </Panel>
      <Panel title="Payment history">
        <PaymentsTable payments={payments} />
      </Panel>
      <section className="flex flex-col gap-4" aria-labelledby="change-plan">
        <h2 id="change-plan" className="font-serif text-xl font-semibold">Change plan</h2>
        <PricingTable compact />
      </section>
    </div>
  )
}
