import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('flex items-center gap-2', className)}
      aria-label="SHIVA home"
    >
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-sm border border-sidebar-primary font-serif text-lg font-semibold text-sidebar-primary"
      >
        S
      </span>
      <span className="font-serif text-xl font-semibold tracking-[0.2em]">
        SHIVA
      </span>
    </Link>
  )
}
