import { ExternalLink } from 'lucide-react'
import { VerificationBadge } from '@/components/status-badge'
import type { Journal } from '@/lib/types'
import { formatDate, formatMoney } from '@/lib/format'
import { cn } from '@/lib/utils'

export function apcLabel(journal: Journal) {
  if (journal.apcUsdEstimate === null) return 'Not yet verified — see official site'
  return `${formatMoney(journal.apcUsdEstimate, 'USD')} (${journal.apcStatus === 'verified' ? 'verified' : 'estimate'})`
}

export function JournalCard({
  journal,
  match,
  reason,
  actions,
}: {
  journal: Journal
  match?: number
  reason?: string
  actions?: React.ReactNode
}) {
  return (
    <article className="flex flex-col rounded-md border border-border bg-card">
      <div className="flex items-start justify-between gap-4 border-b border-border p-5">
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
            {journal.publisher}
          </p>
          <h3 className="font-serif text-lg font-semibold leading-snug text-balance">
            {journal.name}
          </h3>
        </div>
        {typeof match === 'number' && (
          <div className="flex shrink-0 flex-col items-end">
            <p
              className={cn(
                'font-serif text-2xl font-semibold tabular-nums',
                match >= 75 ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              {match}
              <span className="text-sm">%</span>
            </p>
            <p className="text-[11px] text-muted-foreground">AI match estimate</p>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {journal.description}
        </p>
        {reason && (
          <p className="rounded-sm bg-secondary px-3 py-2 text-sm leading-relaxed">
            <span className="font-medium">Why it may fit: </span>
            {reason}
          </p>
        )}
        <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          <div className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">Publishing model</dt>
            <dd className="font-medium">{journal.model}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">Subjects</dt>
            <dd>{journal.disciplines.join(', ')}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="flex items-center gap-2 text-xs text-muted-foreground">
              Indexing <VerificationBadge status={journal.indexingStatus} />
            </dt>
            <dd>{journal.indexing.join(', ')}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="flex items-center gap-2 text-xs text-muted-foreground">
              APC <VerificationBadge status={journal.apcStatus} />
            </dt>
            <dd>
              {journal.model === 'Subscription'
                ? 'No APC on subscription route'
                : apcLabel(journal)}
            </dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">Review timeline</dt>
            <dd>{journal.reviewTimeline ?? 'Not reliably sourced'}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">Last verified</dt>
            <dd>
              {journal.lastVerified
                ? formatDate(journal.lastVerified)
                : 'Pending SHIVA verification'}
            </dd>
          </div>
        </dl>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-border px-5 py-3">
        <a
          href={journal.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Official website
          <ExternalLink className="size-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in new tab)</span>
        </a>
        <span aria-hidden="true" className="text-border">
          |
        </span>
        <a
          href={journal.submissionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Submission guidelines
          <ExternalLink className="size-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in new tab)</span>
        </a>
        {actions && <div className="ml-auto flex gap-2">{actions}</div>}
      </div>
    </article>
  )
}
