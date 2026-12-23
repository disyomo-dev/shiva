'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, FileUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DemoNotice } from '@/components/demo-notice'
import { DISCIPLINES, PUBLISHERS } from '@/lib/demo-data'

const ACCEPTED = ['.pdf', '.doc', '.docx']
const MAX_BYTES = 20 * 1024 * 1024
const selectClass = 'h-9 w-full rounded-md border border-input bg-background px-3 text-sm'
const textareaClass = 'w-full rounded-md border border-input bg-background px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-3 focus-visible:ring-ring/50'

export function UploadForm() {
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState<number | null>(null)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const chooseFile = (selected: File | null) => {
    setError(null)
    if (!selected) return setFile(null)
    const extension = selected.name.slice(selected.name.lastIndexOf('.')).toLowerCase()
    if (!ACCEPTED.includes(extension)) return setError('Please choose a PDF, DOC or DOCX file.')
    if (selected.size > MAX_BYTES) return setError('The file is larger than 20 MB.')
    setFile(selected)
  }

  const simulateUpload = () => {
    setProgress(0)
    timer.current = setInterval(() => {
      setProgress((value) => {
        const next = Math.min(100, (value ?? 0) + 12)
        if (next === 100 && timer.current) clearInterval(timer.current)
        return next
      })
    }, 180)
  }

  if (progress === 100) {
    return (
      <div role="status" className="flex flex-col gap-4 rounded-md border border-border bg-card p-6">
        <CheckCircle2 className="size-8 text-primary" aria-hidden="true" />
        <h2 className="font-serif text-2xl font-semibold">Upload simulated</h2>
        <p className="leading-relaxed text-muted-foreground">
          {file?.name} was checked in your browser but not stored — private storage
          is not connected in this demo.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link href="/dashboard/analysis" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Run SHIVA AI analysis</Link>
          <Button variant="outline" onClick={() => { setProgress(null); setFile(null) }}>Upload another</Button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (!file) return setError('Choose a manuscript file to continue.')
        simulateUpload()
      }}
      className="grid gap-6 xl:grid-cols-[1fr_1.2fr]"
    >
      <div className="flex flex-col gap-4">
        <label
          htmlFor="manuscript-file"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault()
            chooseFile(event.dataTransfer.files[0] ?? null)
          }}
          className="flex min-h-56 cursor-pointer flex-col items-center justify-center gap-3 rounded-md border-2 border-dashed border-border bg-card p-8 text-center hover:border-primary focus-within:border-primary"
        >
          <FileUp className="size-8 text-muted-foreground" aria-hidden="true" />
          <span className="font-semibold">{file ? file.name : 'Drag your manuscript here or click to browse'}</span>
          <span className="text-sm text-muted-foreground">
            {file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : 'PDF, DOC or DOCX up to 20 MB'}
          </span>
          <input
            id="manuscript-file"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="sr-only"
            onChange={(event) => chooseFile(event.target.files?.[0] ?? null)}
          />
        </label>
        {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
        {progress !== null && (
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-sm"><span>Uploading…</span><span className="tabular-nums">{progress}%</span></div>
            <div role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Upload progress" className="h-2 overflow-hidden rounded-full bg-secondary">
              <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}
        <DemoNotice>Demo upload — files are validated in your browser only and are not stored.</DemoNotice>
      </div>
      <div className="flex flex-col gap-5 rounded-md border border-border bg-card p-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="ms-title">Manuscript title</Label>
          <Input id="ms-title" required maxLength={300} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="ms-abstract">Abstract</Label>
          <textarea id="ms-abstract" required rows={5} maxLength={3000} className={textareaClass} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="ms-discipline">Discipline</Label>
            <select id="ms-discipline" required className={selectClass} defaultValue="">
              <option value="" disabled>Select…</option>
              {DISCIPLINES.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ms-keywords">Keywords</Label>
            <Input id="ms-keywords" placeholder="Comma separated" maxLength={300} />
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <Label htmlFor="ms-method">Research methodology</Label>
            <Input id="ms-method" placeholder="e.g. Mixed methods — survey and interviews" maxLength={200} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ms-model">Preferred publishing model</Label>
            <select id="ms-model" className={selectClass} defaultValue="No preference">
              <option>No preference</option>
              <option>Open Access</option>
              <option>Hybrid</option>
              <option>Subscription</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ms-publisher">Preferred publisher</Label>
            <select id="ms-publisher" className={selectClass} defaultValue="">
              <option value="">No preference</option>
              {PUBLISHERS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <Button type="submit" disabled={progress !== null} className="w-fit">Upload manuscript</Button>
      </div>
    </form>
  )
}
