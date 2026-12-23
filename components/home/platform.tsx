import { BookOpenCheck, FileLock2, LineChart, Sparkles } from 'lucide-react'

const features = [
  {
    icon: BookOpenCheck,
    title: 'Verified journal catalogue',
    body: 'Search journals by field, scope and access model. Each listing records where its data came from and when it was last checked.',
  },
  {
    icon: FileLock2,
    title: 'Private manuscript storage',
    body: 'Upload drafts to encrypted, access-controlled storage. Only you — and the people you invite — can open them.',
  },
  {
    icon: Sparkles,
    title: 'Assisted preparation',
    body: 'Server-side AI tools help check formatting, structure abstracts and match your work to suitable journals.',
  },
  {
    icon: LineChart,
    title: 'Submission tracking',
    body: 'Follow every submission from first draft to decision, with a full audit trail and email updates.',
  },
]

export function Platform() {
  return (
    <section id="platform" className="scroll-mt-16 bg-background pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex max-w-2xl flex-col gap-4">
          <h2 className="font-serif text-3xl font-semibold text-balance md:text-4xl">
            One workspace for the whole publishing journey
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Four connected tools cover discovery, preparation, AI assessment
            and tracking — explore each one in the demo dashboard.
          </p>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
          {features.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-3 bg-card p-8">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
