'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DemoNotice } from '@/components/demo-notice'
import { ASSISTANCE_STEPS, AUTHOR_APPROVAL_STEP } from '@/lib/assistance-steps'
import { cn } from '@/lib/utils'

type Option = { id: string; title?: string; name?: string }

const CHECKLIST: Record<number, string[]> = {
  3: ['Scope matches the journal’s aims', 'Article type is accepted', 'Word limit confirmed on the official site', 'Current APC confirmed on the official site'],
  4: ['Formatted to journal template', 'References in required style', 'Figures and tables meet requirements', 'Anonymised for review if required'],
  5: ['Cover letter drafted', 'Cover letter edited by author'],
  6: ['Ethics approval statement', 'Funding statement', 'Conflict of interest declaration', 'Data availability statement', 'Author contributions (CRediT)'],
}

export function SubmissionWizard({ manuscripts, journals }: { manuscripts: Option[]; journals: Option[] }) {
  const [step, setStep] = useState(0)
  const [manuscript, setManuscript] = useState(manuscripts[0]?.id ?? '')
  const [journal, setJournal] = useState(journals[0]?.id ?? '')
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [route, setRoute] = useState<'self' | 'assisted'>('self')
  const [approval, setApproval] = useState({ reviewed: false, single: false, authorship: false })
  const [submitted, setSubmitted] = useState(false)

  const items = CHECKLIST[step] ?? []
  const approved = approval.reviewed && approval.single && approval.authorship
  const canContinue =
    (step === 0 && Boolean(manuscript)) ||
    (step === 2 && Boolean(journal)) ||
    (items.length > 0 && items.every((i) => checked[`${step}:${i}`])) ||
    (step === AUTHOR_APPROVAL_STEP && approved) ||
    [1, 8, 9].includes(step)

  const current = ASSISTANCE_STEPS[step]
  const journalName = journals.find((j) => j.id === journal)?.name
  const selectClass = 'h-9 w-full rounded-md border border-input bg-background px-3 text-sm'

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <ol className="flex flex-col gap-1" aria-label="Submission steps">
        {ASSISTANCE_STEPS.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              disabled={i > step}
              onClick={() => setStep(i)}
              aria-current={i === step ? 'step' : undefined}
              className={cn(
                'flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm',
                i === step ? 'bg-primary text-primary-foreground' : i < step ? 'hover:bg-secondary' : 'text-muted-foreground',
              )}
            >
              <span className={cn('flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold', i < step && 'border-primary bg-primary text-primary-foreground', i === step && 'border-primary-foreground')}>
                {i < step ? <Check className="size-3" aria-hidden="true" /> : i + 1}
              </span>
              {s.title}
            </button>
          </li>
        ))}
      </ol>

      <section className="flex flex-col gap-6 rounded-md border border-border bg-card p-6" aria-labelledby="step-title">
        <div className="flex flex-col gap-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Step {step + 1} of {ASSISTANCE_STEPS.length}</p>
          <h2 id="step-title" className="font-serif text-2xl font-semibold">{current.title}</h2>
          <p className="leading-relaxed text-muted-foreground">{current.body}</p>
        </div>

        {step === 0 && (
          <div className="flex flex-col gap-2">
            <label htmlFor="wiz-ms" className="text-sm font-medium">Manuscript</label>
            <select id="wiz-ms" value={manuscript} onChange={(e) => setManuscript(e.target.value)} className={selectClass}>
              {manuscripts.map((m) => <option key={m.id} value={m.id}>{m.id} — {m.title}</option>)}
            </select>
          </div>
        )}
        {step === 1 && <p className="rounded-md bg-secondary p-4 text-sm">Latest SHIVA AI readiness assessment attached. Review it under Manuscript analysis.</p>}
        {step === 2 && (
          <div className="flex flex-col gap-2">
            <label htmlFor="wiz-journal" className="text-sm font-medium">Target journal (one only)</label>
            <select id="wiz-journal" value={journal} onChange={(e) => setJournal(e.target.value)} className={selectClass}>
              {journals.map((j) => <option key={j.id} value={j.id}>{j.name}</option>)}
            </select>
          </div>
        )}
        {items.length > 0 && (
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-2 text-sm font-medium">Checklist</legend>
            {items.map((item) => {
              const key = `${step}:${item}`
              return (
                <label key={key} className="flex items-center gap-3 text-sm">
                  <input type="checkbox" checked={!!checked[key]} onChange={(e) => setChecked((c) => ({ ...c, [key]: e.target.checked }))} className="size-4 accent-primary" />
                  {item}
                </label>
              )
            })}
          </fieldset>
        )}
        {step === AUTHOR_APPROVAL_STEP && (
          <fieldset className="flex flex-col gap-3 rounded-md border border-accent p-4">
            <legend className="px-1 text-sm font-semibold">Author approval — required</legend>
            {([
              ['reviewed', `I have reviewed the final manuscript, cover letter and declarations for ${journalName}.`],
              ['single', 'This manuscript is not under consideration at any other journal.'],
              ['authorship', 'All listed authors have approved this submission and authorship is accurate.'],
            ] as const).map(([key, text]) => (
              <label key={key} className="flex items-start gap-3 text-sm leading-relaxed">
                <input type="checkbox" checked={approval[key]} onChange={(e) => setApproval((a) => ({ ...a, [key]: e.target.checked }))} className="mt-1 size-4 accent-primary" />
                {text}
              </label>
            ))}
          </fieldset>
        )}
        {step === 8 && (
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-2 text-sm font-medium">Submission route</legend>
            {([['self', 'I will submit through the publisher portal myself'], ['assisted', 'SHIVA staff submit on my behalf (service charge applies, separate from APC)']] as const).map(([value, text]) => (
              <label key={value} className="flex items-center gap-3 text-sm">
                <input type="radio" name="route" checked={route === value} onChange={() => setRoute(value)} className="size-4 accent-primary" />
                {text}
              </label>
            ))}
            {submitted ? (
              <DemoNotice>Demo: submission recorded locally only. Add the publisher’s reference number in tracking once received.</DemoNotice>
            ) : (
              <Button className="w-fit" onClick={() => setSubmitted(true)}>Confirm submission</Button>
            )}
          </fieldset>
        )}
        {step === 9 && <p className="rounded-md bg-secondary p-4 text-sm">Follow progress under Publication tracking. Updates are labelled as publisher-verified or manually entered.</p>}

        <div className="flex justify-between gap-2 border-t border-border pt-4">
          <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</Button>
          {step < ASSISTANCE_STEPS.length - 1 && (
            <Button disabled={!canContinue || (step === 8 && !submitted)} onClick={() => setStep((s) => s + 1)}>Continue</Button>
          )}
        </div>
      </section>
    </div>
  )
}
