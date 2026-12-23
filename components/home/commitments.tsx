import Link from 'next/link'

const commitments = [
  'SHIVA never guarantees acceptance or publication.',
  'Nothing is submitted without the author’s explicit approval.',
  'One manuscript is never submitted to several journals at the same time.',
  'Journal details are labelled as verified or estimated, with a verification date.',
  'SHIVA service charges are always shown separately from journal APCs.',
  'Manuscripts are kept private and are never shared without permission.',
]

export function Commitments() {
  return (
    <section className="bg-sidebar py-20 text-sidebar-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:grid-cols-[1fr_1.4fr] md:px-6">
        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-3xl font-semibold text-balance md:text-4xl">
            Rules we hold ourselves to
          </h2>
          <p className="leading-relaxed text-sidebar-foreground/75 text-pretty">
            Publication support only works if it is honest. These commitments
            are built into how the platform behaves.
          </p>
          <Link
            href="/register"
            className="mt-2 inline-flex w-fit items-center rounded-md bg-sidebar-primary px-5 py-3 text-sm font-semibold text-sidebar-primary-foreground hover:opacity-90"
          >
            Create a researcher account
          </Link>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-md border border-sidebar-border bg-sidebar-border sm:grid-cols-2">
          {commitments.map((item) => (
            <li key={item} className="bg-sidebar p-6 leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
