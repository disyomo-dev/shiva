import { apcLabel } from '@/components/journals/journal-card'
import type { Journal } from '@/lib/types'

const rows: { label: string; render: (journal: Journal) => string }[] = [
  { label: 'Publisher', render: (j) => j.publisher },
  { label: 'Publishing model', render: (j) => j.model },
  { label: 'Subjects', render: (j) => j.disciplines.join(', ') },
  { label: 'Article types', render: (j) => j.articleTypes.join(', ') },
  { label: 'Indexing', render: (j) => `${j.indexing.join(', ')} (${j.indexingStatus})` },
  { label: 'APC', render: (j) => (j.model === 'Subscription' ? 'None on subscription route' : apcLabel(j)) },
  { label: 'Word limit', render: (j) => j.wordLimit ?? 'Check author guidelines' },
  { label: 'Review timeline', render: (j) => j.reviewTimeline ?? 'Not reliably sourced' },
  { label: 'Last verified', render: (j) => j.lastVerified ?? 'Pending verification' },
]

export function CompareTable({ journals }: { journals: Journal[] }) {
  return (
    <div className="overflow-x-auto rounded-md border border-border bg-card">
      <table className="w-full min-w-[640px] text-left text-sm">
        <caption className="sr-only">Journal comparison</caption>
        <thead>
          <tr className="border-b border-border bg-secondary">
            <th scope="col" className="w-40 px-4 py-3 font-medium text-muted-foreground">
              Attribute
            </th>
            {journals.map((journal) => (
              <th key={journal.id} scope="col" className="px-4 py-3 font-serif font-semibold">
                {journal.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="px-4 py-3 font-medium text-muted-foreground">
                {row.label}
              </th>
              {journals.map((journal) => (
                <td key={journal.id} className="px-4 py-3 align-top leading-relaxed">
                  {row.render(journal)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
