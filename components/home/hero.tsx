import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BookOpen, FileUp, LifeBuoy, Sparkles } from 'lucide-react'

const actions = [
  { href: '/dashboard/upload', label: 'Upload Your Manuscript', icon: FileUp, primary: true },
  { href: '/journals', label: 'Find a Suitable Journal', icon: BookOpen },
  { href: '/shiva-ai', label: 'Analyse My Research', icon: Sparkles },
  { href: '/publication-assistance', label: 'Get Publication Assistance', icon: LifeBuoy },
]

export function Hero() {
  return (
    <section className="bg-sidebar text-sidebar-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-16 md:grid-cols-2 md:items-center md:px-6 md:pb-28 md:pt-24">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-sidebar-primary">
            Research publication intelligence
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-balance md:text-6xl">
            From manuscript to the right journal, with nothing left to chance.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-sidebar-foreground/80 text-pretty">
            SHIVA helps researchers identify suitable journals, prepare
            manuscripts, assess publication readiness and manage the full
            publication process — with transparent journal data and your
            approval at every step.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {actions.map(({ href, label, icon: Icon, primary }) => (
              <Link
                key={href}
                href={href}
                className={
                  primary
                    ? 'group inline-flex items-center justify-between gap-2 rounded-md bg-sidebar-primary px-4 py-3 text-sm font-semibold text-sidebar-primary-foreground transition-opacity hover:opacity-90'
                    : 'group inline-flex items-center justify-between gap-2 rounded-md border border-sidebar-foreground/30 px-4 py-3 text-sm font-medium transition-colors hover:bg-sidebar-accent'
                }
              >
                <span className="flex items-center gap-2">
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="overflow-hidden rounded-md border border-sidebar-primary/40">
            <Image
              src="/images/hero-research.png"
              alt="A researcher's desk with bound journals and an annotated manuscript under a brass lamp"
              width={1024}
              height={1024}
              priority
              className="aspect-[4/3] w-full object-cover md:aspect-square"
            />
          </div>
          <div className="absolute -bottom-6 left-4 right-4 rounded-md border border-sidebar-primary/40 bg-sidebar px-5 py-4 shadow-lg md:left-auto md:right-6 md:max-w-xs">
            <p className="text-xs uppercase tracking-[0.2em] text-sidebar-primary">
              Every journal record
            </p>
            <p className="mt-1 text-sm leading-relaxed text-sidebar-foreground/90">
              shows its source, last verification date, and whether fees are
              verified or still estimates.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
