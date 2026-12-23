import type { Metadata } from 'next'
import { Container, PageIntro } from '@/components/page-intro'
import { DemoNotice } from '@/components/demo-notice'
import { JournalDirectory } from '@/components/journals/journal-directory'

export const metadata: Metadata = {
  title: 'Journal Directory',
  description: 'Search and compare journals by discipline, publisher, indexing, publishing model and APC.',
}

export default function JournalsPage() {
  return (
    <>
      <PageIntro eyebrow="Journal directory" title="Find and compare journals with the facts in plain view.">
        <p>
          Filter by discipline, publisher, indexing database, publishing model,
          APC range and article type. Select up to five journals to compare
          side by side.
        </p>
      </PageIntro>
      <Container className="flex flex-col gap-6">
        <DemoNotice>
          Demo catalogue: these are real journals with links to their official
          sites, but indexing and fee details have not yet been verified by a
          SHIVA editor. Always confirm on the journal’s official website before
          submitting.
        </DemoNotice>
        <JournalDirectory />
      </Container>
    </>
  )
}
