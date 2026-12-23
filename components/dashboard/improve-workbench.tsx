'use client'

import { useState } from 'react'
import { Check, Copy, Loader2, Wand2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { IMPROVE_TOOLS, type ImproveToolId } from '@/lib/improve-tools'
import { cn } from '@/lib/utils'

const textareaClass =
  'w-full rounded-md border border-input bg-background px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-3 focus-visible:ring-ring/50'

export function ImproveWorkbench() {
  const [tool, setTool] = useState<ImproveToolId>('grammar')
  const [text, setText] = useState('')
  const [context, setContext] = useState('')
  const [suggestion, setSuggestion] = useState<string | null>(null)
  const [approved, setApproved] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const active = IMPROVE_TOOLS.find((t) => t.id === tool)!

  const run = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setError(null)
    setSuggestion(null)
    setApproved(false)
    try {
      const response = await fetch('/api/improve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool, text, context }),
      })
      const body = await response.json()
      if (!response.ok) throw new Error(body.error ?? 'Request failed.')
      setSuggestion(body.suggestion)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <nav aria-label="Improvement tools" className="flex gap-1 overflow-x-auto lg:flex-col">
        {IMPROVE_TOOLS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tool === t.id}
            onClick={() => { setTool(t.id); setSuggestion(null); setApproved(false) }}
            className={cn(
              'shrink-0 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors',
              tool === t.id ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary',
            )}
          >
            {t.label}
          </button>
        ))}
      </nav>
      <div className="flex flex-col gap-6">
        <form onSubmit={run} className="flex flex-col gap-4 rounded-md border border-border bg-card p-6">
          <h2 className="font-serif text-xl font-semibold">{active.label}</h2>
          <label htmlFor="improve-text" className="sr-only">Your text</label>
          <textarea id="improve-text" value={text} onChange={(e) => setText(e.target.value)} required minLength={20} maxLength={12000} rows={8} placeholder={active.placeholder} className={textareaClass} />
          <label htmlFor="improve-context" className="text-sm font-medium">Optional context (target journal, reference style…)</label>
          <input id="improve-context" value={context} onChange={(e) => setContext(e.target.value)} maxLength={2000} className="h-9 rounded-md border border-input bg-background px-3 text-sm" />
          {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
          <Button type="submit" disabled={loading} className="w-fit">
            {loading ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Wand2 aria-hidden="true" />}
            {loading ? 'Generating…' : 'Generate suggestion'}
          </Button>
        </form>
        {suggestion && (
          <section aria-labelledby="suggestion-title" className="flex flex-col gap-4 rounded-md border border-accent bg-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="suggestion-title" className="font-serif text-xl font-semibold">Suggested revision</h2>
              <span className={cn('rounded-sm px-2 py-0.5 text-xs font-semibold', approved ? 'bg-primary text-primary-foreground' : 'bg-accent/20')}>
                {approved ? 'Approved by author' : 'Awaiting your approval'}
              </span>
            </div>
            <div className="whitespace-pre-wrap rounded-md bg-secondary p-4 text-sm leading-relaxed">{suggestion}</div>
            <div className="flex flex-wrap gap-2">
              {!approved ? (
                <>
                  <Button onClick={() => setApproved(true)}><Check aria-hidden="true" /> Approve suggestion</Button>
                  <Button variant="outline" onClick={() => setSuggestion(null)}><X aria-hidden="true" /> Reject</Button>
                </>
              ) : (
                <Button variant="outline" onClick={() => navigator.clipboard.writeText(suggestion)}>
                  <Copy aria-hidden="true" /> Copy approved text
                </Button>
              )}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Check every change before use. You remain responsible for the accuracy of your manuscript.
            </p>
          </section>
        )}
      </div>
    </div>
  )
}
