import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/page-header'
import { ResearchAssistant } from '@/components/dashboard/research-assistant'

export const metadata: Metadata = { title: 'Research assistant' }

export default function AssistantPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="SHIVA research assistant"
        description="Ask about manuscript structure, methodology, choosing a journal responsibly or responding to reviewers."
      />
      <ResearchAssistant />
    </div>
  )
}
