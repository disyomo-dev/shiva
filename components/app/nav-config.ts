import {
  Banknote,
  Bell,
  BookMarked,
  BookOpen,
  BriefcaseBusiness,
  ClipboardList,
  FileStack,
  FileUp,
  Gauge,
  Library,
  LineChart,
  MessagesSquare,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Wand2,
  CreditCard,
  Route,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavItem = { href: string; label: string; icon: LucideIcon }
export type NavGroup = { label: string; items: NavItem[] }

export const researcherNav: NavGroup[] = [
  {
    label: 'Workspace',
    items: [
      { href: '/dashboard', label: 'Overview', icon: Gauge },
      { href: '/dashboard/manuscripts', label: 'My manuscripts', icon: FileStack },
      { href: '/dashboard/upload', label: 'Upload manuscript', icon: FileUp },
    ],
  },
  {
    label: 'SHIVA AI',
    items: [
      { href: '/dashboard/analysis', label: 'Manuscript analysis', icon: Sparkles },
      { href: '/dashboard/improve', label: 'Improvement tools', icon: Wand2 },
      { href: '/dashboard/recommendations', label: 'Journal recommendations', icon: BookOpen },
      { href: '/dashboard/saved', label: 'Saved journals', icon: BookMarked },
      { href: '/dashboard/assistant', label: 'Research assistant', icon: MessagesSquare },
    ],
  },
  {
    label: 'Publishing',
    items: [
      { href: '/dashboard/submissions', label: 'Submissions', icon: Send },
      { href: '/dashboard/tracking', label: 'Publication tracking', icon: Route },
    ],
  },
  {
    label: 'Account',
    items: [
      { href: '/dashboard/billing', label: 'Billing & subscription', icon: CreditCard },
      { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
      { href: '/dashboard/settings', label: 'Account settings', icon: Settings },
    ],
  },
]

export const adminNav: NavGroup[] = [
  {
    label: 'Operations',
    items: [
      { href: '/admin', label: 'Analytics', icon: LineChart },
      { href: '/admin/researchers', label: 'Researchers', icon: Users },
      { href: '/admin/manuscripts', label: 'Manuscripts', icon: FileStack },
      { href: '/admin/assessments', label: 'AI assessments', icon: Sparkles },
      { href: '/admin/assistance', label: 'Assistance requests', icon: BriefcaseBusiness },
      { href: '/admin/submissions', label: 'Submission records', icon: ClipboardList },
    ],
  },
  {
    label: 'Catalogue',
    items: [{ href: '/admin/journals', label: 'Journal database', icon: Library }],
  },
  {
    label: 'Finance & access',
    items: [
      { href: '/admin/payments', label: 'Payments & reports', icon: Banknote },
      { href: '/admin/notifications', label: 'Send notifications', icon: Bell },
      { href: '/admin/roles', label: 'Roles & permissions', icon: ShieldCheck },
    ],
  },
]
