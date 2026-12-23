'use client'

import { useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { Loader2, SendHorizonal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const STARTERS = [
  'How should I structure a mixed-methods paper?',
  'What makes a strong cover letter to an editor?',
  'How do I respond to a reviewer I disagree with?',
  'How can I tell if a journal is legitimate?',
]

export function ResearchAssistant() {
  const [input, setInput] = useState('')
  const { messages, sendMessage, status, error } = useChat()
  const busy = status === 'submitted' || status === 'streaming'

  const send = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || busy) return
    sendMessage({ text: trimmed })
    setInput('')
  }

  return (
    <div className="flex min-h-[60vh] flex-col rounded-md border border-border bg-card">
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5" aria-live="polite">
        {messages.length === 0 && (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">Try one of these:</p>
            <div className="flex flex-wrap gap-2">
              {STARTERS.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="rounded-md border border-border px-3 py-2 text-left text-sm hover:bg-secondary">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((message) => (
          <div key={message.id} className={cn('flex', message.role === 'user' ? 'justify-end' : 'justify-start')}>
            <div
              className={cn(
                'max-w-[85%] whitespace-pre-wrap rounded-md px-4 py-3 text-sm leading-relaxed',
                message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary',
              )}
            >
              <span className="sr-only">{message.role === 'user' ? 'You: ' : 'SHIVA AI: '}</span>
              {message.parts.map((part, i) => (part.type === 'text' ? <span key={i}>{part.text}</span> : null))}
            </div>
          </div>
        ))}
        {status === 'submitted' && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> SHIVA AI is thinking…
          </p>
        )}
        {error && <p role="alert" className="text-sm text-destructive">Something went wrong. Please try again.</p>}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="flex gap-2 border-t border-border p-4"
      >
        <label htmlFor="assistant-input" className="sr-only">Message SHIVA AI</label>
        <textarea
          id="assistant-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return
              e.preventDefault()
              send(input)
            }
          }}
          rows={1}
          maxLength={4000}
          placeholder="Ask SHIVA AI…"
          className="min-h-10 flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        />
        <Button type="submit" disabled={busy || !input.trim()} aria-label="Send">
          <SendHorizonal aria-hidden="true" />
        </Button>
      </form>
      <p className="px-4 pb-3 text-xs text-muted-foreground">
        SHIVA AI can make mistakes. Verify journal facts on official websites.
      </p>
    </div>
  )
}
