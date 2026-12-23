'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { DemoNotice } from '@/components/demo-notice'
import { adminNav, researcherNav } from '@/components/app/nav-config'
import { cn } from '@/lib/utils'

export function AppShell({
  variant,
  user,
  children,
}: {
  variant: 'researcher' | 'admin'
  user: { name: string; detail: string }
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const groups = variant === 'admin' ? adminNav : researcherNav
  const area = variant === 'admin' ? 'Administrator portal' : 'Researcher workspace'

  const nav = (
    <nav aria-label={`${area} navigation`} className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-sidebar-foreground/50">
            {group.label}
          </p>
          {group.items.map((item) => {
            const Icon = item.icon
            const rootHref = groups[0].items[0].href
            const active =
              item.href === rootHref
                ? pathname === item.href
                : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                  active
                    ? 'bg-sidebar-accent font-medium text-sidebar-primary'
                    : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground',
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {item.label}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )

  return (
    <div className="min-h-dvh bg-secondary lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="hidden flex-col gap-8 bg-sidebar px-3 py-5 text-sidebar-foreground lg:sticky lg:top-0 lg:flex lg:h-dvh lg:overflow-y-auto">
        <div className="flex flex-col gap-1 px-3">
          <Logo />
          <p className="text-xs text-sidebar-foreground/60">{area}</p>
        </div>
        {nav}
        <div className="mt-auto flex flex-col gap-0.5 border-t border-sidebar-border px-3 pt-4">
          <p className="text-sm font-medium">{user.name}</p>
          <p className="text-xs text-sidebar-foreground/60">{user.detail}</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 bg-sidebar px-4 text-sidebar-foreground lg:hidden">
          <Logo />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-app-nav"
            className="rounded-md p-2 hover:bg-sidebar-accent"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </header>
        {open && (
          <div
            id="mobile-app-nav"
            className="bg-sidebar px-3 pb-6 text-sidebar-foreground lg:hidden"
          >
            {nav}
          </div>
        )}
        <main className="flex flex-1 flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
          <DemoNotice />
          {children}
        </main>
      </div>
    </div>
  )
}
