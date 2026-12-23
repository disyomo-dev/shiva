import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/page-header'
import { SettingsForm } from '@/components/dashboard/settings-form'
import { DEMO_RESEARCHER } from '@/lib/demo-data'

export const metadata: Metadata = { title: 'Account settings' }

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Account settings" description="Profile, notifications and privacy." />
      <SettingsForm profile={DEMO_RESEARCHER} />
    </div>
  )
}
