import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/app/page-header'
import { JournalCard } from '@/components/journals/journal-card'
import { CompareTable } from '@/components/journals/compare-table'
import { getJournal, savedJournalIds } from '@/lib/demo-data'
import type { Journal } from '@/lib/types'

export const metadata: Metadata = { title: 'Saved journals' }

export default function SavedPage() {
  const saved = savedJournalIds.map(getJournal).filter((j): j is Journal => Boolean(j))
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Saved journals"
        description="Your shortlist. Remember: submit each manuscript to one journal at a time."
        actions={<Link href="/journals" className="rounded-md border border-border px-4 py-2 text-sm font-semibold hover:bg-secondary">Browse directory</Link>}
      />
      <section className="flex flex-col gap-3" aria-labelledby="saved-compare">
        <h2 id="saved-compare" className="font-serif text-xl font-semibold">Side-by-side</h2>
        <CompareTable journals={saved} />
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        {saved.map((journal) => <JournalCard key={journal.id} journal={journal} />)}
      </div>
    </div>
  )
}
