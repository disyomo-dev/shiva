'use client'

import { useMemo, useState } from 'react'
import { Check, Plus, Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { JournalCard } from '@/components/journals/journal-card'
import { CompareTable } from '@/components/journals/compare-table'
import {
  ARTICLE_TYPES,
  DISCIPLINES,
  INDEXES,
  PUBLISHERS,
  journals as allJournals,
} from '@/lib/demo-data'
import type { Journal } from '@/lib/types'

const MAX_COMPARE = 5

const selectClass =
  'h-9 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50'

type Filters = {
  query: string
  discipline: string
  publisher: string
  index: string
  model: string
  apc: string
  articleType: string
}

const emptyFilters: Filters = {
  query: '',
  discipline: '',
  publisher: '',
  index: '',
  model: '',
  apc: '',
  articleType: '',
}

function matchesApc(journal: Journal, apc: string) {
  if (!apc) return true
  if (apc === 'none') return journal.model === 'Subscription'
  if (apc === 'unrecorded') return journal.apcUsdEstimate === null
  const value = journal.apcUsdEstimate
  if (value === null) return false
  if (apc === 'lt1500') return value < 1500
  if (apc === '1500-3000') return value >= 1500 && value <= 3000
  return value > 3000
}

export function JournalDirectory({
  journals = allJournals,
}: {
  journals?: Journal[]
}) {
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [compare, setCompare] = useState<string[]>([])

  const results = useMemo(() => {
    const q = filters.query.trim().toLowerCase()
    return journals.filter(
      (journal) =>
        (!q ||
          journal.name.toLowerCase().includes(q) ||
          journal.description.toLowerCase().includes(q)) &&
        (!filters.discipline || journal.disciplines.includes(filters.discipline)) &&
        (!filters.publisher || journal.publisher === filters.publisher) &&
        (!filters.index || journal.indexing.includes(filters.index)) &&
        (!filters.model || journal.model === filters.model) &&
        (!filters.articleType || journal.articleTypes.includes(filters.articleType)) &&
        matchesApc(journal, filters.apc),
    )
  }, [filters, journals])

  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  function toggleCompare(id: string) {
    setCompare((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : current.length >= MAX_COMPARE
          ? current
          : [...current, id],
    )
  }

  const compared = compare
    .map((id) => journals.find((journal) => journal.id === id))
    .filter((journal): journal is Journal => Boolean(journal))

  return (
    <div className="flex flex-col gap-8">
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col gap-4 rounded-md border border-border bg-card p-5"
      >
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="journal-query" className="sr-only">
            Search by journal name or scope
          </label>
          <input
            id="journal-query"
            type="search"
            value={filters.query}
            onChange={(event) => update('query', event.target.value)}
            placeholder="Search by journal name or scope"
            className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <FilterSelect id="f-discipline" label="Discipline" value={filters.discipline} onChange={(v) => update('discipline', v)} options={DISCIPLINES} />
          <FilterSelect id="f-publisher" label="Publisher" value={filters.publisher} onChange={(v) => update('publisher', v)} options={PUBLISHERS} />
          <FilterSelect id="f-index" label="Indexing database" value={filters.index} onChange={(v) => update('index', v)} options={INDEXES} />
          <FilterSelect id="f-model" label="Publishing model" value={filters.model} onChange={(v) => update('model', v)} options={['Open Access', 'Hybrid', 'Subscription']} />
          <div className="flex flex-col gap-1">
            <label htmlFor="f-apc" className="text-xs font-medium text-muted-foreground">
              APC range
            </label>
            <select id="f-apc" value={filters.apc} onChange={(event) => update('apc', event.target.value)} className={selectClass}>
              <option value="">Any</option>
              <option value="none">No APC (subscription)</option>
              <option value="lt1500">Under $1,500</option>
              <option value="1500-3000">$1,500 – $3,000</option>
              <option value="gt3000">Over $3,000</option>
              <option value="unrecorded">Not yet verified</option>
            </select>
          </div>
          <FilterSelect id="f-type" label="Article type" value={filters.articleType} onChange={(v) => update('articleType', v)} options={ARTICLE_TYPES} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p aria-live="polite" className="text-muted-foreground">
            {results.length} {results.length === 1 ? 'journal' : 'journals'} found
          </p>
          <button
            type="button"
            onClick={() => setFilters(emptyFilters)}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Clear filters
          </button>
        </div>
      </form>

      {compared.length > 0 && (
        <section aria-labelledby="compare-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <h2 id="compare-heading" className="font-serif text-xl font-semibold">
              Comparing {compared.length} of {MAX_COMPARE}
            </h2>
            <Button variant="ghost" size="sm" onClick={() => setCompare([])}>
              <X aria-hidden="true" />
              Clear
            </Button>
          </div>
          <CompareTable journals={compared} />
        </section>
      )}

      {results.length === 0 ? (
        <p className="rounded-md border border-dashed border-border p-10 text-center text-muted-foreground">
          No journals match these filters.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((journal) => {
            const selected = compare.includes(journal.id)
            const disabled = !selected && compare.length >= MAX_COMPARE
            return (
              <JournalCard
                key={journal.id}
                journal={journal}
                actions={
                  <Button
                    variant={selected ? 'default' : 'outline'}
                    size="sm"
                    disabled={disabled}
                    aria-pressed={selected}
                    onClick={() => toggleCompare(journal.id)}
                  >
                    {selected ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
                    {selected ? 'Comparing' : 'Compare'}
                  </Button>
                }
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={selectClass}>
        <option value="">Any</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}
