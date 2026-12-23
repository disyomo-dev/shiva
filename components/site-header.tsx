'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/journals', label: 'Journals' },
  { href: '/shiva-ai', label: 'SHIVA AI' },
  { href: '/publication-assistance', label: 'Publication Assistance' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className={cn(
                'text-sm transition-colors hover:text-sidebar-primary',
                pathname === link.href
                  ? 'text-sidebar-primary'
                  : 'text-sidebar-foreground/80',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-sidebar-accent sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className="rounded-md bg-sidebar-primary px-3 py-2 text-sm font-semibold text-sidebar-primary-foreground transition-opacity hover:opacity-90"
          >
            Demo dashboard
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-site-nav"
            className="rounded-md p-2 hover:bg-sidebar-accent xl:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-site-nav"
          aria-label="Main mobile"
          className="flex flex-col border-t border-sidebar-border px-4 py-3 xl:hidden"
        >
          {[...navLinks, { href: '/login', label: 'Sign in' }, { href: '/register', label: 'Create account' }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2.5 text-sm hover:bg-sidebar-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
