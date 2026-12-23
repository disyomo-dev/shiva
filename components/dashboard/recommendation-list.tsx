'use client'

import { useState } from 'react'
import { Bookmark, BookmarkCheck, Columns3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { JournalCard } from '@/components/journals/journal-card'
import { CompareTable } from '@/components/journals/compare-table'
import type { Journal } from '@/lib/types'

const MAX_COMPARE = 5

export function RecommendationList({
  items,
  initialSaved,
}: {
  items: { journal: Journal; score: number; reason: string }[]
  initialSaved: string[]
}) {
  const [saved, setSaved] = useState(initialSaved)
  const [compare, setCompare] = useState<string[]>([])

  const toggle = (list: string[], id: string, limit = Infinity) =>
    list.includes(id) ? list.filter((x) => x !== id) : list.length >= limit ? list : [...list, id]

  const compared = items.filter((i) => compare.includes(i.journal.id)).map((i) => i.journal)

  return (
    <div className="flex flex-col gap-8">
      {compared.length >= 2 && (
        <section aria-labelledby="compare-title" className="flex flex-col gap-3">
          <h2 id="compare-title" className="font-serif text-xl font-semibold">Comparing {compared.length} journals</h2>
          <CompareTable journals={compared} />
        </section>
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        {items.map(({ journal, score, reason }) => {
          const isSaved = saved.includes(journal.id)
          const isCompared = compare.includes(journal.id)
          return (
            <JournalCard
              key={journal.id}
              journal={journal}
              match={score}
              reason={reason}
              actions={
                <>
                  <Button variant="outline" size="sm" aria-pressed={isSaved} onClick={() => setSaved((s) => toggle(s, journal.id))}>
                    {isSaved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
                    {isSaved ? 'Saved' : 'Save'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    aria-pressed={isCompared}
                    disabled={!isCompared && compare.length >= MAX_COMPARE}
                    onClick={() => setCompare((c) => toggle(c, journal.id, MAX_COMPARE))}
                  >
                    <Columns3 aria-hidden="true" /> {isCompared ? 'Comparing' : 'Compare'}
                  </Button>
                </>
              }
            />
          )
        })}
      </div>
    </div>
  )
}
