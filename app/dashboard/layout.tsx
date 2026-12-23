import type { Metadata } from 'next'
import { AppShell } from '@/components/app/app-shell'
import { DEMO_RESEARCHER } from '@/lib/demo-data'

export const metadata: Metadata = {
  title: { default: 'Researcher dashboard', template: '%s · SHIVA dashboard' },
  robots: { index: false },
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      variant="researcher"
      user={{ name: DEMO_RESEARCHER.name, detail: `${DEMO_RESEARCHER.plan} plan` }}
    >
      {children}
    </AppShell>
  )
}
