import { Hero } from '@/components/home/hero'
import { Platform } from '@/components/home/platform'
import { HowItWorks } from '@/components/home/how-it-works'
import { JournalPreview } from '@/components/home/journal-preview'
import { Commitments } from '@/components/home/commitments'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Platform />
      <HowItWorks />
      <JournalPreview />
      <Commitments />
    </>
  )
}
