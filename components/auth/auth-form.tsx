'use client'

import { useState } from 'react'
import { Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type Mode = 'login' | 'register'

export function AuthForm({ mode }: { mode: Mode }) {
  const [submitted, setSubmitted] = useState(false)
  const isRegister = mode === 'register'

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Placeholder: no data leaves the browser. Wire up Supabase Auth here
    // once the project, tables and RLS policies are configured.
    event.currentTarget.reset()
    setSubmitted(true)
  }

  return (
    <div className="flex flex-col gap-6">
      <div
        role="note"
        className="flex gap-3 rounded-md border border-accent bg-accent/10 p-4 text-sm leading-relaxed"
      >
        <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <p>
          Accounts aren&apos;t active yet. This form is a preview and does not
          send or store anything you enter.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate={false}>
        {isRegister && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" autoComplete="name" required />
          </div>
        )}
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            {!isRegister && (
              <span className="text-xs text-muted-foreground">
                Password reset coming soon
              </span>
            )}
          </div>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            minLength={isRegister ? 8 : undefined}
            required
            aria-describedby={isRegister ? 'password-hint' : undefined}
          />
          {isRegister && (
            <p id="password-hint" className="text-xs text-muted-foreground">
              At least 8 characters.
            </p>
          )}
        </div>
        {isRegister && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="role">I am a</Label>
            <select
              id="role"
              name="role"
              defaultValue="researcher"
              className="h-9 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="researcher">Researcher</option>
              <option value="editor">Editor</option>
              <option value="institution">Institution representative</option>
            </select>
          </div>
        )}
        <Button type="submit" size="lg" className="w-full">
          {isRegister ? 'Create account' : 'Sign in'}
        </Button>
        <p aria-live="polite" className="min-h-5 text-center text-sm text-muted-foreground">
          {submitted &&
            'Thanks — sign-in will be available once secure accounts launch.'}
        </p>
      </form>
    </div>
  )
}
