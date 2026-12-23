import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/page-header'
import { UploadForm } from '@/components/dashboard/upload-form'

export const metadata: Metadata = { title: 'Upload manuscript' }

export default function UploadPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Upload manuscript"
        description="Accepted formats: PDF, DOC, DOCX. Maximum 20 MB. Files are stored in private storage and are never public."
      />
      <UploadForm />
    </div>
  )
}
