import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/page-header'
import { RecommendationList } from '@/components/dashboard/recommendation-list'
import { DemoNotice } from '@/components/demo-notice'
import { assessment, getJournal, getManuscript, recommendations, savedJournalIds } from '@/lib/demo-data'
import type { Journal } from '@/lib/types'

export const metadata: Metadata = { title: 'Journal recommendations' }

export default function RecommendationsPage() {
  const manuscript = getManuscript(assessment.manuscriptId)
  const items = recommendations
    .map((r) => ({ ...r, journal: getJournal(r.journalId) }))
    .filter((r): r is typeof r & { journal: Journal } => Boolean(r.journal))

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Journal recommendations"
        description={`Matched for “${manuscript?.title ?? assessment.manuscriptId}”. Match scores estimate scope fit only — they are not acceptance probabilities.`}
      />
      <DemoNotice>
        Journal records are demonstration entries. APCs and indexing marked “unverified” must be confirmed on the official journal website.
      </DemoNotice>
      <RecommendationList items={items} initialSaved={savedJournalIds} />
    </div>
  )
}
