import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/page-header'
import { notifications } from '@/lib/demo-data'
import { formatDate } from '@/lib/format'

export const metadata: Metadata = { title: 'Notifications' }

export default function NotificationsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Notifications" description="Deadlines, status changes, payments and assessment updates." />
      <ul className="flex flex-col divide-y divide-border rounded-md border border-border bg-card">
        {notifications.map((n) => (
          <li key={n.id} className="flex gap-4 p-5">
            <span aria-hidden="true" className={`mt-2 size-2 shrink-0 rounded-full ${n.read ? 'bg-border' : 'bg-accent'}`} />
            <div className="flex flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium">{n.title}{!n.read && <span className="sr-only"> (unread)</span>}</p>
                <time dateTime={n.date} className="text-xs text-muted-foreground">{formatDate(n.date)}</time>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{n.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
