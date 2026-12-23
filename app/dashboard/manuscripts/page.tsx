import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/app/page-header'
import { ManuscriptList } from '@/components/dashboard/manuscript-list'
import { manuscripts } from '@/lib/demo-data'

export const metadata: Metadata = { title: 'My manuscripts' }

export default function ManuscriptsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="My manuscripts"
        description="Files are stored privately. Only you, and staff you grant access to, can open them."
        actions={
          <Link href="/dashboard/upload" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
            Upload manuscript
          </Link>
        }
      />
      <ManuscriptList initial={manuscripts} />
    </div>
  )
}
