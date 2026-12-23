import Link from 'next/link'
import { FileUp, Sparkles } from 'lucide-react'
import { PageHeader, Panel, StatCard } from '@/components/app/page-header'
import { StatusBadge } from '@/components/status-badge'
import {
  DEMO_RESEARCHER,
  manuscripts,
  notifications,
  payments,
  submissions,
} from '@/lib/demo-data'
import { formatDate, formatMoney } from '@/lib/format'

export default function DashboardPage() {
  const active = submissions.filter((s) => {
    const latest = s.events.at(-1)?.status
    return latest && !['Accepted', 'Rejected', 'Published'].includes(latest)
  })
  const scored = manuscripts.filter((m) => m.readinessScore !== null)
  const average = Math.round(
    scored.reduce((sum, m) => sum + (m.readinessScore ?? 0), 0) / scored.length,
  )
  const spent = payments
    .filter((p) => p.status === 'Paid' && p.currency === 'NGN')
    .reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={`Welcome back, ${DEMO_RESEARCHER.firstName}`}
        description="Here is where your manuscripts stand today."
        actions={
          <>
            <Link href="/dashboard/upload" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
              <FileUp className="size-4" aria-hidden="true" /> Upload manuscript
            </Link>
            <Link href="/dashboard/analysis" className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-semibold hover:bg-secondary">
              <Sparkles className="size-4" aria-hidden="true" /> Run analysis
            </Link>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Manuscripts" value={manuscripts.length} hint="Stored privately" />
        <StatCard label="Average readiness" value={`${average}/100`} hint="SHIVA AI estimate" />
        <StatCard label="Active submissions" value={active.length} hint="One journal per manuscript" />
        <StatCard label="Paid to SHIVA (NGN)" value={formatMoney(spent, 'NGN')} hint="Excludes journal APCs" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="Recent manuscripts" action={<Link href="/dashboard/manuscripts" className="text-sm font-medium underline-offset-4 hover:underline">View all</Link>}>
          <ul className="flex flex-col divide-y divide-border">
            {manuscripts.map((m) => (
              <li key={m.id} className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">{m.title}</span>
                  <span className="text-xs text-muted-foreground">{m.id} · {m.discipline} · {formatDate(m.uploadedAt)}</span>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-sm tabular-nums text-muted-foreground">{m.readinessScore ?? '—'}</span>
                  <StatusBadge status={m.status} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Notifications" action={<Link href="/dashboard/notifications" className="text-sm font-medium underline-offset-4 hover:underline">All</Link>}>
          <ul className="flex flex-col gap-4">
            {notifications.slice(0, 3).map((n) => (
              <li key={n.id} className="flex gap-3">
                <span aria-hidden="true" className={`mt-2 size-2 shrink-0 rounded-full ${n.read ? 'bg-border' : 'bg-accent'}`} />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">{n.title}{!n.read && <span className="sr-only"> (unread)</span>}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{n.body}</span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  )
}
