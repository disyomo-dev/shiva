import type { Metadata } from 'next'
import { Container, PageIntro } from '@/components/page-intro'

export const metadata: Metadata = {
  title: 'About',
  description: 'Why SHIVA exists and the principles behind the platform.',
}

const principles = [
  {
    title: 'Transparency over promises',
    body: 'Every journal record states its source and when it was last verified. Estimates are labelled as estimates. We never promise acceptance.',
  },
  {
    title: 'The author stays in control',
    body: 'AI suggestions and staff edits are proposals. Nothing changes in your manuscript, and nothing is submitted, until you approve it.',
  },
  {
    title: 'Ethical publishing by default',
    body: 'One manuscript, one journal at a time. Clear separation of SHIVA fees and publisher APCs. No undisclosed AI-generated content.',
  },
  {
    title: 'Privacy as infrastructure',
    body: 'Manuscripts live in private storage, access is role-based, and every sensitive action is written to an audit log.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About SHIVA" title="Publishing support built for researchers, not around them.">
        <p>
          Researchers lose months to unclear journal requirements, opaque fees
          and avoidable desk rejections. SHIVA brings journal intelligence,
          manuscript preparation and submission tracking into one honest
          workspace.
        </p>
      </PageIntro>
      <Container>
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-3xl font-semibold text-balance">Who SHIVA serves</h2>
            <p className="leading-relaxed text-muted-foreground">
              Early-career and established researchers, postgraduate students,
              research groups and institutions — particularly authors who
              publish internationally and need to navigate unfamiliar
              requirements, currencies and fee models.
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
            {principles.map((item) => (
              <li key={item.title} className="flex flex-col gap-2 bg-card p-6">
                <h3 className="font-serif text-xl font-semibold">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </>
  )
}
