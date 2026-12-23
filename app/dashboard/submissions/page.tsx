import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/page-header'
import { SubmissionWizard } from '@/components/dashboard/submission-wizard'
import { getJournal, manuscripts, recommendations } from '@/lib/demo-data'

export const metadata: Metadata = { title: 'Submissions' }

export default function SubmissionsPage() {
  const eligible = manuscripts
    .filter((m) => ['Manuscript Preparation', 'Ready for Submission'].includes(m.status))
    .map((m) => ({ id: m.id, title: m.title }))
  const journals = recommendations.map((r) => ({ id: r.journalId, name: getJournal(r.journalId)?.name ?? r.journalId }))

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Submission assistance"
        description="Prepare a submission step by step. SHIVA never submits without your written approval, and each manuscript goes to one journal at a time."
      />
      <SubmissionWizard manuscripts={eligible} journals={journals} />
    </div>
  )
}
