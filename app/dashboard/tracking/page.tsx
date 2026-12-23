import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/page-header'
import { SourceBadge, StatusBadge } from '@/components/status-badge'
import { getJournal, getManuscript, submissions } from '@/lib/demo-data'
import { formatDate } from '@/lib/format'
import { TRACKING_STATUSES } from '@/lib/types'

export const metadata: Metadata = { title: 'Publication tracking' }

export default function TrackingPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Publication tracking"
        description="Every update shows whether it was verified from the publisher or entered manually."
      />
      {submissions.map((s) => {
        const manuscript = getManuscript(s.manuscriptId)
        const journal = getJournal(s.journalId)
        const latest = s.events.at(-1)!
        const reachedIndex = TRACKING_STATUSES.indexOf(latest.status)
        return (
          <section key={s.id} aria-labelledby={`${s.id}-title`} className="flex flex-col gap-6 rounded-md border border-border bg-card p-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div className="flex flex-col gap-1">
                <p className="text-xs text-muted-foreground">{s.id} · {s.route} · Ref {s.reference ?? 'pending'}</p>
                <h2 id={`${s.id}-title`} className="font-serif text-xl font-semibold text-pretty">{manuscript?.title}</h2>
                <p className="text-sm text-muted-foreground">{journal?.name} · {journal?.publisher}</p>
              </div>
              <StatusBadge status={latest.status} />
            </div>
            <ol className="flex gap-1 overflow-x-auto" aria-label="Status progress">
              {TRACKING_STATUSES.filter((st) => st !== 'Rejected').map((st) => {
                const done = TRACKING_STATUSES.indexOf(st) <= reachedIndex
                return (
                  <li key={st} className="flex min-w-24 flex-1 flex-col gap-1.5">
                    <span className={`h-1.5 rounded-full ${done ? 'bg-primary' : 'bg-secondary'}`} aria-hidden="true" />
                    <span className={`text-[11px] leading-tight ${done ? 'font-medium' : 'text-muted-foreground'}`}>
                      {st}{done && <span className="sr-only"> (reached)</span>}
                    </span>
                  </li>
                )
              })}
            </ol>
            <ol className="flex flex-col">
              {[...s.events].reverse().map((e) => (
                <li key={`${e.date}-${e.status}`} className="flex flex-col gap-1 border-l border-border pb-5 pl-5 last:pb-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold">{e.status}</span>
                    <SourceBadge source={e.source} />
                    <span className="text-xs text-muted-foreground">{formatDate(e.date)} · {e.recordedBy}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{e.note}</p>
                </li>
              ))}
            </ol>
          </section>
        )
      })}
    </div>
  )
}
