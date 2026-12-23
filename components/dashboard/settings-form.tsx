'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DemoNotice } from '@/components/demo-notice'

type Profile = { name: string; email: string; institution: string; country: string }

export function SettingsForm({ profile }: { profile: Profile }) {
  const [saved, setSaved] = useState(false)
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSaved(true)
      }}
      className="grid gap-6 lg:grid-cols-2"
    >
      <fieldset className="flex flex-col gap-4 rounded-md border border-border bg-card p-6">
        <legend className="px-1 font-serif text-lg font-semibold">Profile</legend>
        {([
          ['name', 'Full name', profile.name],
          ['email', 'Email', profile.email],
          ['institution', 'Institution', profile.institution],
          ['country', 'Country', profile.country],
        ] as const).map(([id, label, value]) => (
          <div key={id} className="flex flex-col gap-2">
            <Label htmlFor={`set-${id}`}>{label}</Label>
            <Input id={`set-${id}`} defaultValue={value} type={id === 'email' ? 'email' : 'text'} />
          </div>
        ))}
      </fieldset>
      <div className="flex flex-col gap-6">
        <fieldset className="flex flex-col gap-3 rounded-md border border-border bg-card p-6">
          <legend className="px-1 font-serif text-lg font-semibold">Email notifications</legend>
          {['Submission status changes', 'Revision deadlines', 'Payment receipts', 'AI assessment ready', 'Product news'].map((item, i) => (
            <label key={item} className="flex items-center gap-3 text-sm">
              <input type="checkbox" defaultChecked={i < 4} className="size-4 accent-primary" /> {item}
            </label>
          ))}
        </fieldset>
        <fieldset className="flex flex-col gap-3 rounded-md border border-border bg-card p-6">
          <legend className="px-1 font-serif text-lg font-semibold">Privacy</legend>
          <label className="flex items-start gap-3 text-sm leading-relaxed">
            <input type="checkbox" defaultChecked className="mt-1 size-4 accent-primary" />
            Staff may open my manuscripts only for assistance requests I create.
          </label>
          <Button type="button" variant="outline" className="w-fit">Request data export</Button>
        </fieldset>
      </div>
      <div className="flex flex-col gap-3 lg:col-span-2">
        {saved && <DemoNotice>Demo: settings were not saved.</DemoNotice>}
        <Button type="submit" className="w-fit">Save changes</Button>
      </div>
    </form>
  )
}
