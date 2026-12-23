import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/page-header'
import { AssessmentReport } from '@/components/dashboard/assessment-report'
import { LiveAnalysis } from '@/components/dashboard/live-analysis'
import { assessment, getJournal, getManuscript } from '@/lib/demo-data'

export const metadata: Metadata = { title: 'Manuscript analysis' }

export default function AnalysisPage() {
  const manuscript = getManuscript(assessment.manuscriptId)
  const compatibility = assessment.compatibility.map((c) => ({
    ...c,
    journalName: getJournal(c.journalId)?.name ?? c.journalId,
  }))

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        title="Manuscript analysis"
        description="SHIVA AI scores twelve readiness criteria. Scores are estimates to guide revision — they never predict acceptance."
      />
      <LiveAnalysis />
      <AssessmentReport
        manuscriptTitle={manuscript?.title ?? assessment.manuscriptId}
        manuscriptId={assessment.manuscriptId}
        generatedAt={assessment.generatedAt}
        overall={assessment.overall}
        criteria={assessment.criteria}
        strengths={assessment.strengths}
        weaknesses={assessment.weaknesses}
        missing={assessment.missing}
        corrections={assessment.corrections}
        compatibility={compatibility}
        isDemo
      />
    </div>
  )
}
