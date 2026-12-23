'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { ANNUAL_MONTHS_CHARGED, plans } from '@/lib/plans'
import { formatMoney } from '@/lib/format'
import { cn } from '@/lib/utils'
import { DemoNotice } from '@/components/demo-notice'

type Currency = 'NGN' | 'USD'
type Cycle = 'monthly' | 'annual'

function Toggle<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-md border border-border bg-card p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            'rounded px-3 py-1.5 text-sm font-medium transition-colors',
            value === option.value ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export function PricingTable({ compact = false }: { compact?: boolean }) {
  const [currency, setCurrency] = useState<Currency>('NGN')
  const [cycle, setCycle] = useState<Cycle>('monthly')

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-3">
        <Toggle
          label="Billing cycle"
          value={cycle}
          onChange={setCycle}
          options={[
            { value: 'monthly', label: 'Monthly' },
            { value: 'annual', label: 'Annual (2 months free)' },
          ]}
        />
        <Toggle
          label="Currency"
          value={currency}
          onChange={setCurrency}
          options={[
            { value: 'NGN', label: '₦ NGN · Paystack' },
            { value: 'USD', label: '$ USD · Card' },
          ]}
        />
      </div>
      <div className={cn('grid gap-4 md:grid-cols-2', !compact && 'xl:grid-cols-4')}>
        {plans.map((plan) => {
          const price = plan.monthly
            ? plan.monthly[currency] * (cycle === 'annual' ? ANNUAL_MONTHS_CHARGED : 1)
            : null
          return (
            <div
              key={plan.id}
              className={cn(
                'flex flex-col gap-6 rounded-md border bg-card p-6',
                plan.highlighted ? 'border-accent ring-1 ring-accent' : 'border-border',
              )}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl font-semibold">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className="rounded-sm bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{plan.summary}</p>
              </div>
              <p className="flex items-baseline gap-1">
                <span className="font-serif text-4xl font-semibold tabular-nums">
                  {price === null ? 'Custom' : price === 0 ? 'Free' : formatMoney(price, currency)}
                </span>
                {price !== null && price > 0 && (
                  <span className="text-sm text-muted-foreground">/{cycle === 'annual' ? 'year' : 'month'}</span>
                )}
              </p>
              <ul className="flex flex-1 flex-col gap-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.id === 'institutional' ? '/contact' : `/dashboard/billing?plan=${plan.id}`}
                className={cn(
                  'rounded-md px-4 py-2.5 text-center text-sm font-semibold transition-opacity hover:opacity-90',
                  plan.highlighted ? 'bg-primary text-primary-foreground' : 'border border-border hover:bg-secondary',
                )}
              >
                {plan.id === 'institutional' ? 'Contact sales' : plan.id === 'basic' ? 'Start free' : `Choose ${plan.name}`}
              </Link>
            </div>
          )
        })}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ['SHIVA membership', 'Your plan subscription, billed by SHIVA.'],
          ['SHIVA service charges', 'One-off charges for staff services such as assisted submission, quoted before you pay.'],
          ['Journal APCs', 'Paid by the author directly to the publisher. SHIVA never adds APCs to its invoices.'],
        ].map(([title, body]) => (
          <div key={title} className="flex flex-col gap-1 rounded-md border border-border p-5">
            <p className="font-semibold">{title}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>
      <DemoNotice>
        Demo pricing for illustration. Checkout is not yet connected — Paystack
        and international card payments will be verified server-side by webhook
        before any plan is activated.
      </DemoNotice>
    </div>
  )
}
