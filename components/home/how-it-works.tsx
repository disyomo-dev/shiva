const steps = [
  { title: 'Upload', body: 'Add your manuscript privately with its title, abstract, discipline and keywords.' },
  { title: 'Assess', body: 'SHIVA AI scores readiness across twelve criteria and lists specific corrections.' },
  { title: 'Match', body: 'Compare suitable journals by scope, indexing, model and verified fees.' },
  { title: 'Prepare', body: 'Format, write the cover letter and declarations — you approve every change.' },
  { title: 'Submit', body: 'Submit yourself, or let SHIVA staff assist after your written approval.' },
  { title: 'Track', body: 'Follow each stage from editorial check to decision, with verified updates marked.' },
]

export function HowItWorks() {
  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 md:px-6">
        <div className="flex max-w-2xl flex-col gap-4">
          <h2 className="font-serif text-3xl font-semibold text-balance md:text-4xl">
            How SHIVA moves a manuscript forward
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Six stages, one record. Each step builds on the last, and nothing
            leaves your workspace without your approval.
          </p>
        </div>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-accent font-serif text-lg font-semibold"
              >
                {index + 1}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-xl font-semibold">{step.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
