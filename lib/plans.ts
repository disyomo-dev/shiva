export type Plan = {
  id: 'basic' | 'professional' | 'premium' | 'institutional'
  name: string
  summary: string
  /** Monthly price. null = custom quote. */
  monthly: { NGN: number; USD: number } | null
  features: string[]
  highlighted?: boolean
}

// Demo pricing — final SHIVA prices must be confirmed before launch.
export const plans: Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    summary: 'Explore journals and get started.',
    monthly: { NGN: 0, USD: 0 },
    features: [
      'Journal directory',
      'Limited AI journal recommendations (3 per month)',
      'Basic researcher dashboard',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    summary: 'Full AI analysis for active authors.',
    monthly: { NGN: 15000, USD: 19 },
    highlighted: true,
    features: [
      'Advanced AI journal matching',
      'Full SHIVA AI manuscript analysis',
      'Compare up to five journals',
      'Manuscript improvement assistance',
      'Submission preparation tools',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    summary: 'Hands-on support from SHIVA staff.',
    monthly: { NGN: 45000, USD: 49 },
    features: [
      'Everything in Professional',
      'Professional publication assistance',
      'Dedicated support contact',
      'Priority manuscript processing',
      'Advanced publication tracking',
    ],
  },
  {
    id: 'institutional',
    name: 'Institutional',
    summary: 'For universities and research institutes.',
    monthly: null,
    features: [
      'Multiple researcher accounts',
      'University and institute dashboard',
      'Central manuscript management',
      'Institutional reporting',
    ],
  },
]

export const ANNUAL_MONTHS_CHARGED = 10
