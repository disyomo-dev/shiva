'use client'

import { useState } from 'react'
import { Download, Eye, RefreshCw, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/status-badge'
import { DemoNotice } from '@/components/demo-notice'
import { formatDate } from '@/lib/format'
import type { Manuscript } from '@/lib/types'

export function ManuscriptList({ initial }: { initial: Manuscript[] }) {
  const [items, setItems] = useState(initial)
  const [message, setMessage] = useState<string | null>(null)
  const [viewing, setViewing] = useState<string | null>(null)

  const demoAction = (text: string) => setMessage(text)

  return (
    <div className="flex flex-col gap-4">
      <p role="status" aria-live="polite" className="sr-only">{message}</p>
      {message && <DemoNotice>{message}</DemoNotice>}
      <ul className="flex flex-col gap-3">
        {items.map((m) => (
          <li key={m.id} className="flex flex-col gap-4 rounded-md border border-border bg-card p-5">
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-xs text-muted-foreground">{m.id} · {m.discipline} · uploaded {formatDate(m.uploadedAt)}</p>
                <h2 className="font-serif text-lg font-semibold text-pretty">{m.title}</h2>
                <p className="text-sm text-muted-foreground">{m.fileName} · {m.fileSize}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-sm text-muted-foreground">Readiness <span className="font-semibold tabular-nums text-foreground">{m.readinessScore ?? '—'}</span></span>
                <StatusBadge status={m.status} />
              </div>
            </div>
            {viewing === m.id && (
              <div className="flex flex-col gap-2 rounded-md bg-secondary p-4 text-sm leading-relaxed">
                <p><span className="font-semibold">Abstract: </span>{m.abstract}</p>
                <p><span className="font-semibold">Methodology: </span>{m.methodology}</p>
                <p><span className="font-semibold">Keywords: </span>{m.keywords.join(', ')}</p>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => setViewing(viewing === m.id ? null : m.id)} aria-expanded={viewing === m.id}>
                <Eye aria-hidden="true" /> {viewing === m.id ? 'Hide details' : 'View'}
              </Button>
              <Button variant="outline" size="sm" onClick={() => demoAction(`Download of ${m.fileName} will use a short-lived signed link once private storage is connected.`)}>
                <Download aria-hidden="true" /> Download
              </Button>
              <Button variant="outline" size="sm" onClick={() => demoAction(`Replacing ${m.fileName} will keep the previous version in history once storage is connected.`)}>
                <RefreshCw aria-hidden="true" /> Replace
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive"
                onClick={() => {
                  if (window.confirm(`Remove ${m.id} from this demo list?`)) {
                    setItems((current) => current.filter((item) => item.id !== m.id))
                    demoAction(`${m.id} removed from the demo list. Nothing was deleted from storage.`)
                  }
                }}
              >
                <Trash2 aria-hidden="true" /> Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
