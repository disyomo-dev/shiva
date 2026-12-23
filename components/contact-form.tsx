'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DemoNotice } from '@/components/demo-notice'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-md border border-border bg-card p-6">
        <h2 className="font-serif text-2xl font-semibold">Message received (demo)</h2>
        <p className="leading-relaxed text-muted-foreground">
          In this demonstration build your message was not stored or sent.
          Email delivery will be connected with the notification service.
        </p>
        <Button variant="outline" className="w-fit" onClick={() => setSent(false)}>
          Send another
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
      className="flex flex-col gap-5 rounded-md border border-border bg-card p-6"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Full name</Label>
          <Input id="contact-name" name="name" required autoComplete="name" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input id="contact-email" name="email" type="email" required autoComplete="email" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-topic">Topic</Label>
        <select
          id="contact-topic"
          name="topic"
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option>General enquiry</option>
          <option>Institutional plan</option>
          <option>Publication assistance</option>
          <option>Billing</option>
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={2000}
          className="rounded-md border border-input bg-background px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </div>
      <DemoNotice>Demo form — messages are not stored or sent yet.</DemoNotice>
      <Button type="submit" className="w-fit">
        Send message
      </Button>
    </form>
  )
}
