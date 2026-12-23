export type PublishingModel = 'Open Access' | 'Hybrid' | 'Subscription'

export type Publisher =
  | 'Springer Nature'
  | 'Elsevier'
  | 'Wiley'
  | 'Taylor & Francis'
  | 'MDPI'
  | 'SAGE'
  | 'Frontiers'

export type VerificationStatus = 'verified' | 'unverified'

export type Journal = {
  id: string
  name: string
  publisher: Publisher
  description: string
  disciplines: string[]
  articleTypes: string[]
  model: PublishingModel
  indexing: string[]
  indexingStatus: VerificationStatus
  /** Approximate APC in USD for the open access route. null = not recorded. */
  apcUsdEstimate: number | null
  apcStatus: VerificationStatus
  reviewTimeline: string | null
  wordLimit: string | null
  website: string
  submissionUrl: string
  lastVerified: string | null
}

export const TRACKING_STATUSES = [
  'Manuscript Preparation',
  'Ready for Submission',
  'Submitted',
  'Initial Editorial Check',
  'Under Review',
  'Revision Required',
  'Resubmitted',
  'Accepted',
  'Rejected',
  'Published',
] as const

export type TrackingStatus = (typeof TRACKING_STATUSES)[number]

export type Manuscript = {
  id: string
  title: string
  abstract: string
  discipline: string
  keywords: string[]
  methodology: string
  preferredModel: PublishingModel | 'No preference'
  preferredPublisher: string | null
  fileName: string
  fileSize: string
  uploadedAt: string
  status: TrackingStatus
  readinessScore: number | null
  targetJournalId: string | null
}

export type UpdateSource = 'publisher-verified' | 'manual'

export type TrackingEvent = {
  date: string
  status: TrackingStatus
  note: string
  source: UpdateSource
  recordedBy: string
}

export type Submission = {
  id: string
  manuscriptId: string
  journalId: string
  reference: string | null
  route: 'Author self-submission' | 'SHIVA assisted submission'
  authorApprovedAt: string | null
  events: TrackingEvent[]
}

export type CriterionScore = {
  key: string
  label: string
  score: number
  summary: string
}

export type Assessment = {
  manuscriptId: string
  generatedAt: string
  overall: number
  criteria: CriterionScore[]
  strengths: string[]
  weaknesses: string[]
  missing: string[]
  corrections: string[]
  compatibility: { journalId: string; score: number; note: string }[]
}

export type PaymentCategory =
  | 'SHIVA membership'
  | 'SHIVA service charge'
  | 'Journal APC (paid to publisher)'

export type Payment = {
  id: string
  date: string
  description: string
  category: PaymentCategory
  amount: number
  currency: 'NGN' | 'USD'
  provider: 'Paystack' | 'International card' | 'Publisher portal'
  status: 'Paid' | 'Pending' | 'Refunded' | 'Failed'
}

export type Notification = {
  id: string
  date: string
  title: string
  body: string
  read: boolean
}

export type Role = 'Administrator' | 'Editor' | 'Support staff' | 'Researcher'

export type Researcher = {
  id: string
  name: string
  email: string
  institution: string
  country: string
  plan: 'Basic' | 'Professional' | 'Premium' | 'Institutional'
  manuscripts: number
  joined: string
  status: 'Active' | 'Suspended' | 'Pending verification'
}

export type AssistanceRequest = {
  id: string
  manuscriptId: string
  researcher: string
  service: string
  requestedAt: string
  assignee: string | null
  status: 'New' | 'In progress' | 'Awaiting author' | 'Completed'
  authorPermission: boolean
}
