'use client'

import { useState } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AssessmentReport } from '@/components/dashboard/assessment-report'

type Result = {
  overall: number
  criteria: { key: string; score: number; summary: string }[]
  strengths: string[]
  weaknesses: string[]
  missing: string[]
  corrections: string[]
  journalFit: string
}

const MIN = 200
const MAX = 12000

export function LiveAnalysis() {
  const [title, setTitle] = useState('')
  const [discipline, setDiscipline] = useState('')
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ data: Result; at: string; title: string } | null>(null)

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/analyse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, discipline, text }),
      })
      const body = await response.json()
      if (!response.ok) throw new Error(body.error ?? 'Analysis failed.')
      setResult({ data: body, at: new Date().toISOString(), title })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={submit} className="flex flex-col gap-5 rounded-md border border-border bg-secondary p-6">
        <div className="flex flex-col gap-1">
          <h2 className="flex items-center gap-2 font-serif text-xl font-semibold">
            <Sparkles className="size-5" aria-hidden="true" /> Run a live SHIVA AI analysis
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Paste your abstract and key sections. Text is processed on SHIVA’s
            server for this analysis only and is not stored in this demo.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-[2fr_1fr]">
          <div className="flex flex-col gap-2">
            <Label htmlFor="la-title">Manuscript title</Label>
            <Input id="la-title" value={title} onChange={(e) => setTitle(e.target.value)} required minLength={5} maxLength={300} className="bg-background" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="la-discipline">Discipline</Label>
            <Input id="la-discipline" value={discipline} onChange={(e) => setDiscipline(e.target.value)} maxLength={120} className="bg-background" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="la-text">Manuscript text</Label>
          <textarea
            id="la-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
            minLength={MIN}
            maxLength={MAX}
            rows={8}
            placeholder="Abstract, introduction, methods, results…"
            className="rounded-md border border-input bg-background px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          />
          <p className="text-xs text-muted-foreground tabular-nums">
            {text.length.toLocaleString()} / {MAX.toLocaleString()} characters (minimum {MIN})
          </p>
        </div>
        {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
        <Button type="submit" disabled={loading} className="w-fit">
          {loading ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
          {loading ? 'Analysing…' : 'Analyse manuscript'}
        </Button>
      </form>
      {result && (
        <AssessmentReport
          manuscriptTitle={result.title}
          generatedAt={result.at}
          overall={result.data.overall}
          criteria={result.data.criteria}
          strengths={result.data.strengths}
          weaknesses={result.data.weaknesses}
          missing={result.data.missing}
          corrections={result.data.corrections}
          journalFit={result.data.journalFit}
        />
      )}
      {!result && (
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Sample report
        </p>
      )}
    </div>
  )
}
