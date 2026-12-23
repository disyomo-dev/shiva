import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/page-header'
import { ImproveWorkbench } from '@/components/dashboard/improve-workbench'

export const metadata: Metadata = { title: 'Improvement tools' }

export default function ImprovePage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Manuscript improvement tools"
        description="SHIVA AI suggests; you decide. Nothing is applied to your manuscript until you approve the suggestion."
      />
      <ImproveWorkbench />
    </div>
  )
}
