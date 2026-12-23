import { FlaskConical } from 'lucide-react'
import { cn } from '@/lib/utils'

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-sm border border-accent bg-accent/15 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-foreground',
        className,
      )}
    >
      Demo data
    </span>
  )
}

export function DemoNotice({
  children,
  className,
}: {
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-3 rounded-md border border-accent bg-accent/10 px-4 py-3 text-sm leading-relaxed',
        className,
      )}
    >
      <FlaskConical className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p>
        {children ??
          'You are viewing demonstration data. Nothing you enter here is stored, and no real accounts, files or payments are involved.'}
      </p>
    </div>
  )
}
