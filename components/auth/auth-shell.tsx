import Link from 'next/link'
import { Logo } from '@/components/logo'

export function AuthShell({
  title,
  subtitle,
  footer,
  children,
}: {
  title: string
  subtitle: string
  footer: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="grid min-h-dvh md:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-sidebar p-10 text-sidebar-foreground md:flex">
        <Logo />
        <blockquote className="flex max-w-md flex-col gap-4">
          <p className="font-serif text-3xl leading-snug text-balance">
            Good research deserves a clear path to publication.
          </p>
          <footer className="text-sm uppercase tracking-[0.2em] text-sidebar-primary">
            The SHIVA platform
          </footer>
        </blockquote>
        <Link
          href="/"
          className="text-sm text-sidebar-foreground/70 hover:text-sidebar-primary"
        >
          Back to homepage
        </Link>
      </aside>
      <main className="flex flex-col items-center justify-center bg-background px-4 py-12">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <div className="flex flex-col gap-2">
            <div className="mb-4 md:hidden">
              <div className="inline-flex rounded-md bg-sidebar px-3 py-2 text-sidebar-foreground">
                <Logo />
              </div>
            </div>
            <h1 className="font-serif text-3xl font-semibold">{title}</h1>
            <p className="leading-relaxed text-muted-foreground">{subtitle}</p>
          </div>
          {children}
          <p className="text-center text-sm text-muted-foreground">{footer}</p>
        </div>
      </main>
    </div>
  )
}
