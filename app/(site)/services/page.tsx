import type { Metadata } from 'next'
import Link from 'next/link'
import {
  BookOpen,
  FileCheck2,
  FileText,
  Languages,
  MailCheck,
  MessageSquareReply,
  Route,
  Send,
  Sparkles,
} from 'lucide-react'
import { Container, PageIntro } from '@/components/page-intro'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Journal matching, AI manuscript analysis, preparation support and submission tracking.',
}

const services = [
  { icon: BookOpen, title: 'Journal discovery & matching', body: 'Search a transparent directory and receive AI match estimates based on your title, abstract and keywords.', plan: 'Basic+' },
  { icon: Sparkles, title: 'SHIVA AI manuscript analysis', body: 'A twelve-criterion readiness assessment with strengths, weaknesses, missing elements and corrections.', plan: 'Professional+' },
  { icon: Languages, title: 'Language & abstract improvement', body: 'Grammar, clarity and abstract suggestions you review and approve before anything changes.', plan: 'Professional+' },
  { icon: FileText, title: 'Journal-specific formatting', body: 'Restructure headings, references and word counts to a target journal’s author guidelines.', plan: 'Professional+' },
  { icon: MailCheck, title: 'Cover letters & declarations', body: 'Drafts of cover letters, ethics, funding, conflict of interest and data availability statements.', plan: 'Professional+' },
  { icon: MessageSquareReply, title: 'Response to reviewers', body: 'Structured, point-by-point responses that you finalise in your own words.', plan: 'Professional+' },
  { icon: Send, title: 'Assisted submission', body: 'SHIVA staff complete the publisher portal submission — only after your written approval.', plan: 'Premium' },
  { icon: Route, title: 'Publication tracking', body: 'A ten-stage timeline that marks publisher-verified updates separately from manual entries.', plan: 'All plans' },
  { icon: FileCheck2, title: 'Institutional reporting', body: 'Central manuscript management and reporting for universities and research institutes.', plan: 'Institutional' },
]

export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Services" title="Support for every stage of the publication process.">
        <p>
          Use the tools yourself, or work with SHIVA staff. Either way, your
          approval is required before any change or submission.
        </p>
      </PageIntro>
      <Container>
        <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, body, plan }) => (
            <li key={title} className="flex flex-col gap-3 bg-card p-6">
              <div className="flex items-center justify-between gap-4">
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <span className="rounded-sm bg-secondary px-2 py-0.5 text-xs font-medium">{plan}</span>
              </div>
              <h2 className="font-serif text-xl font-semibold">{title}</h2>
              <p className="leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/pricing" className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
            Compare plans
          </Link>
          <Link href="/publication-assistance" className="rounded-md border border-border px-5 py-3 text-sm font-medium hover:bg-secondary">
            See the assistance process
          </Link>
        </div>
      </Container>
    </>
  )
}
