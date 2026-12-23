import type { Metadata } from 'next'
import { Container, PageIntro } from '@/components/page-intro'
import { ContactForm } from '@/components/contact-form'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact the SHIVA team about plans, institutional access or publication assistance.',
}

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Talk to the SHIVA team.">
        <p>
          Questions about plans, institutional accounts or a specific
          manuscript? Send us a message.
        </p>
      </PageIntro>
      <Container className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Institutions</p>
            <p className="leading-relaxed">University and research-institute accounts with central reporting.</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Researchers</p>
            <p className="leading-relaxed">Help with your account, plan or an assistance request.</p>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Please do not attach manuscripts to this form. Upload them in your
            private workspace once accounts are live.
          </p>
        </div>
        <ContactForm />
      </Container>
    </>
  )
}
