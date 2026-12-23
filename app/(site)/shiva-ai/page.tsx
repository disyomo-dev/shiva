import type { Metadata } from 'next'
import Link from 'next/link'
import { Container, PageIntro } from '@/components/page-intro'
import { assessment } from '@/lib/demo-data'

export const metadata: Metadata = {
  title: 'SHIVA AI',
  description: 'How SHIVA AI assesses manuscript readiness across twelve criteria.',
}

const safeguards = [
  'AI scores are estimates to guide revision, not predictions of acceptance.',
  'Claims about originality and contribution are flagged for human verification.',
  'Suggested edits are never applied until you approve them.',
  'AI runs on SHIVA’s servers; no AI keys are ever exposed in your browser.',
  'Your manuscript text is not used to train public AI models.',
]

export default function ShivaAiPage() {
  return (
    <>
      <PageIntro eyebrow="SHIVA AI" title="A readiness assessment that tells you exactly what to fix.">
        <p>
          SHIVA AI reads your manuscript the way a careful editor would — then
          returns scored criteria, strengths, weaknesses, missing elements and
          specific corrections, plus journal compatibility estimates.
        </p>
      </PageIntro>
      <Container className="flex flex-col gap-16">
        <section className="flex flex-col gap-6">
          <h2 className="font-serif text-3xl font-semibold">The twelve criteria</h2>
          <ol className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {assessment.criteria.map((criterion) => (
              <li key={criterion.key} className="flex items-baseline gap-3 bg-card p-5">
                <span className="font-serif text-lg font-semibold text-accent-foreground/70">
                  {criterion.key}
                </span>
                <span className="font-medium">{criterion.label}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-3xl font-semibold text-balance">What you receive</h2>
            <ul className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
              <li>Publication-readiness score out of 100</li>
              <li>Strengths and weaknesses, in plain language</li>
              <li>Missing manuscript elements and declarations</li>
              <li>Recommended corrections, ordered by impact</li>
              <li>Compatibility estimates for suitable journals</li>
              <li>A downloadable assessment report</li>
            </ul>
            <Link
              href="/dashboard/analysis"
              className="mt-2 inline-flex w-fit rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              See a sample report
            </Link>
          </div>
          <div className="flex flex-col gap-4 rounded-md border border-border bg-secondary p-6">
            <h2 className="font-serif text-2xl font-semibold">Safeguards</h2>
            <ul className="flex flex-col gap-3">
              {safeguards.map((item) => (
                <li key={item} className="border-b border-border pb-3 leading-relaxed last:border-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Container>
    </>
  )
}
