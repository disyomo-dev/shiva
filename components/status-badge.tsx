import { BadgeCheck, PencilLine } from 'lucide-react'
import type { TrackingStatus, UpdateSource, VerificationStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

const tone: Record<TrackingStatus, string> = {
  'Manuscript Preparation': 'bg-muted text-muted-foreground',
  'Ready for Submission': 'bg-accent/20 text-foreground',
  Submitted: 'bg-primary/10 text-primary',
  'Initial Editorial Check': 'bg-primary/10 text-primary',
  'Under Review': 'bg-primary text-primary-foreground',
  'Revision Required': 'bg-accent text-accent-foreground',
  Resubmitted: 'bg-primary/10 text-primary',
  Accepted: 'bg-primary text-primary-foreground',
  Rejected: 'bg-destructive/10 text-destructive',
  Published: 'bg-accent text-accent-foreground',
}

export function StatusBadge({ status }: { status: TrackingStatus }) {
  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap rounded-sm px-2 py-0.5 text-xs font-medium',
        tone[status],
      )}
    >
      {status}
    </span>
  )
}

export function SourceBadge({ source }: { source: UpdateSource }) {
  const verified = source === 'publisher-verified'
  const Icon = verified ? BadgeCheck : PencilLine
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 whitespace-nowrap rounded-sm border px-1.5 py-0.5 text-[11px] font-medium',
        verified
          ? 'border-primary/30 bg-primary/5 text-primary'
          : 'border-border bg-muted text-muted-foreground',
      )}
    >
      <Icon className="size-3" aria-hidden="true" />
      {verified ? 'Publisher-verified' : 'Manually entered'}
    </span>
  )
}

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const verified = status === 'verified'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 whitespace-nowrap rounded-sm border px-1.5 py-0.5 text-[11px] font-medium',
        verified
          ? 'border-primary/30 bg-primary/5 text-primary'
          : 'border-accent bg-accent/10 text-foreground',
      )}
    >
      {verified ? 'Verified' : 'Unverified'}
    </span>
  )
}
