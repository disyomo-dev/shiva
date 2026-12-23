import Link from 'next/link'
import { Logo } from '@/components/logo'

const columns = [
  {
    title: 'Platform',
    links: [
      { href: '/journals', label: 'Journal directory' },
      { href: '/shiva-ai', label: 'SHIVA AI' },
      { href: '/publication-assistance', label: 'Publication assistance' },
      { href: '/pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/services', label: 'Services' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Demo',
    links: [
      { href: '/dashboard', label: 'Researcher dashboard' },
      { href: '/admin', label: 'Administrator portal' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.5fr_repeat(3,1fr)] md:px-6">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-sidebar-foreground/70">
            A research publication intelligence platform. SHIVA supports
            authors — it never guarantees acceptance or submits without your
            approval.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title} className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sidebar-primary">
              {column.title}
            </p>
            <ul className="flex flex-col gap-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-sidebar-foreground/80 hover:text-sidebar-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-sidebar-border">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-sidebar-foreground/60 md:px-6">
          {'© 2026 SHIVA. Demonstration build — accounts, uploads and payments are not yet active.'}
        </p>
      </div>
    </footer>
  )
}
