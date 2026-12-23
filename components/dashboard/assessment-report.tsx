'use client'

import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DemoBadge } from '@/components/demo-notice'
import { CRITERIA } from '@/lib/criteria'
import { formatDate } from '@/lib/format'

type Criterion = { key: string; label?: string; score: number; summary: string }

export type ReportProps = {
  manuscriptTitle: string
  manuscriptId?: string
  generatedAt: string
  overall: number
  criteria: Criterion[]
  strengths: string[]
  weaknesses: string[]
  missing: string[]
  corrections: string[]
  compatibility?: { journalName: string; score: number; note: string }[]
  journalFit?: string
  isDemo?: boolean
}

function labelFor(c: Criterion) {
  return c.label ?? CRITERIA.find((item) => item.key === c.key)?.label ?? c.key
}

function scoreTone(score: number) {
  if (score >= 80) return 'bg-primary'
  if (score >= 65) return 'bg-accent'
  return 'bg-destructive'
}

function buildReportText(p: ReportProps) {
  const list = (title: string, items: string[]) =>
    items.length ? `\n${title}\n${items.map((i) => `- ${i}`).join('\n')}\n` : ''
  return [
    'SHIVA AI — Manuscript readiness assessment',
    p.isDemo ? 'DEMO DATA — for illustration only' : '',
    `Manuscript: ${p.manuscriptTitle}${p.manuscriptId ? ` (${p.manuscriptId})` : ''}`,
    `Generated: ${formatDate(p.generatedAt)}`,
    `Overall readiness: ${p.overall}/100 (estimate; not a prediction of acceptance)`,
    '\nCriteria',
    ...p.criteria.map((c) => `${c.key}. ${labelFor(c)} — ${c.score}/100: ${c.summary}`),
    list('Strengths', p.strengths),
    list('Weaknesses', p.weaknesses),
    list('Missing elements', p.missing),
    list('Recommended corrections', p.corrections),
    p.compatibility ? list('Journal compatibility (estimates)', p.compatibility.map((c) => `${c.journalName}: ${c.score}% — ${c.note}`)) : '',
    p.journalFit ? `\nSuitable journal scope\n${p.journalFit}\n` : '',
    '\nVerify all journal requirements on the official journal website before submission.',
  ].join('\n')
}

export function AssessmentReport(props: ReportProps) {
  const download = () => {
    const blob = new Blob([buildReportText(props)], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `shiva-assessment-${props.manuscriptId ?? 'report'}.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section aria-labelledby="report-title" className="flex flex-col gap-6 rounded-md border border-border bg-card p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Assessment report</p>
            {props.isDemo && <DemoBadge />}
          </div>
          <h2 id="report-title" className="font-serif text-xl font-semibold text-pretty">{props.manuscriptTitle}</h2>
          <p className="text-sm text-muted-foreground">Generated {formatDate(props.generatedAt)}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="font-serif text-5xl font-semibold tabular-nums">{props.overall}</span>
            <span className="text-xs text-muted-foreground">Readiness / 100</span>
          </div>
          <Button variant="outline" onClick={download}>
            <Download aria-hidden="true" /> Download report
          </Button>
        </div>
      </div>

      <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
        {props.criteria.map((c) => (
          <li key={c.key} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium"><span className="text-muted-foreground">{c.key}.</span> {labelFor(c)}</span>
              <span className="font-semibold tabular-nums">{c.score}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
              <div className={`h-full ${scoreTone(c.score)}`} style={{ width: `${c.score}%` }} />
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{c.summary}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-6 border-t border-border pt-6 md:grid-cols-2">
        {([
          ['Strengths', props.strengths],
          ['Weaknesses', props.weaknesses],
          ['Missing elements', props.missing],
          ['Recommended corrections', props.corrections],
        ] as const).map(([title, items]) => (
          <div key={title} className="flex flex-col gap-2">
            <h3 className="font-semibold">{title}</h3>
            <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>

      {props.compatibility && (
        <div className="flex flex-col gap-3 border-t border-border pt-6">
          <h3 className="font-semibold">Journal compatibility (estimates)</h3>
          <ul className="flex flex-col divide-y divide-border">
            {props.compatibility.map((c) => (
              <li key={c.journalName} className="flex items-start justify-between gap-4 py-2 text-sm">
                <span><span className="font-medium">{c.journalName}</span> <span className="text-muted-foreground">— {c.note}</span></span>
                <span className="shrink-0 font-semibold tabular-nums">{c.score}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {props.journalFit && (
        <div className="flex flex-col gap-2 border-t border-border pt-6">
          <h3 className="font-semibold">Suitable journal scope</h3>
          <p className="text-sm leading-relaxed">{props.journalFit}</p>
        </div>
      )}
    </section>
  )
}
