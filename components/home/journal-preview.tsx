const fields = [
  { label: 'Source', value: 'Where the record was obtained' },
  { label: 'Verified on', value: 'Date the details were last confirmed' },
  { label: 'Access model', value: 'Open access, hybrid or subscription' },
  { label: 'Fees', value: 'Publication charges, if any' },
]

export function JournalPreview() {
  return (
    <section id="journals" className="scroll-mt-16 bg-secondary py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-center md:px-6">
        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-3xl font-semibold text-balance md:text-4xl">
            Transparency built into every listing
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Choosing a journal shouldn&apos;t mean guessing. Each entry in the
            SHIVA catalogue will carry the same four facts, so you can compare
            options with confidence and spot outdated information immediately.
          </p>
        </div>
        <div className="rounded-md border border-border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <p className="font-serif text-lg font-semibold">Journal record</p>
            <span className="rounded-sm bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
              Template
            </span>
          </div>
          <dl className="divide-y divide-border">
            {fields.map((field) => (
              <div
                key={field.label}
                className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:justify-between sm:gap-6"
              >
                <dt className="text-sm font-semibold">{field.label}</dt>
                <dd className="text-sm text-muted-foreground sm:text-right">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
