import type { Metadata } from 'next'
import Link from 'next/link'
import { Container, PageIntro } from '@/components/page-intro'
import { ASSISTANCE_STEPS, AUTHOR_APPROVAL_STEP } from '@/lib/assistance-steps'

export const metadata: Metadata = {
  title: 'Publication Assistance',
  description: 'Ten-step professional publication assistance with author approval at every stage.',
}


export default function PublicationAssistancePage() {
  return (
    <>
      <PageIntro eyebrow="Publication assistance" title="Expert help, with your approval at the centre.">
        <p>
          Work with SHIVA editors and support staff through ten clear steps.
          Nothing is changed in your manuscript, and nothing is submitted,
          without your explicit approval.
        </p>
      </PageIntro>
      <Container className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <ol className="flex flex-col">
          {ASSISTANCE_STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-5 border-l border-border pb-8 pl-6 last:pb-0 relative">
              <span
                aria-hidden="true"
                className={`absolute -left-4 flex size-8 items-center justify-center rounded-full border text-sm font-semibold ${
                  index === AUTHOR_APPROVAL_STEP ? 'border-accent bg-accent text-accent-foreground' : 'border-border bg-card'
                }`}
              >
                {index + 1}
              </span>
              <div className="flex flex-col gap-1 pl-2">
                <h2 className="font-serif text-xl font-semibold">{step.title}</h2>
                <p className="leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <aside className="flex h-fit flex-col gap-4 rounded-md border border-border bg-secondary p-6">
          <h2 className="font-serif text-2xl font-semibold">Our ethical rules</h2>
          <ul className="flex flex-col gap-3 leading-relaxed">
            <li>We never guarantee acceptance or publication.</li>
            <li>We never submit without written author approval.</li>
            <li>We never submit one manuscript to several journals at once.</li>
            <li>We never misrepresent authorship, data or results.</li>
            <li>SHIVA service charges are separate from any journal APC.</li>
          </ul>
          <Link
            href="/dashboard/submissions"
            className="mt-2 inline-flex w-fit rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Start a submission
          </Link>
        </aside>
      </Container>
    </>
  )
}
