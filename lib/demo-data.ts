import type {
  Assessment,
  AssistanceRequest,
  Journal,
  Manuscript,
  Notification,
  Payment,
  Researcher,
  Submission,
} from '@/lib/types'

/*
 * DEMO DATA — every record in this file is illustrative sample content for the
 * initial demonstration. Journal names and official links refer to real
 * journals, but indexing, APC and review details are deliberately marked
 * "unverified" until a SHIVA editor confirms them against the official source.
 */

export const DEMO_RESEARCHER = {
  name: 'Dr. Adaeze Okafor',
  firstName: 'Adaeze',
  email: 'a.okafor@example.edu',
  institution: 'Example University (demo)',
  country: 'Nigeria',
  plan: 'Professional' as const,
  renewsOn: '2027-03-14',
}

export const journals: Journal[] = [
  {
    id: 'srep',
    name: 'Scientific Reports',
    publisher: 'Springer Nature',
    description:
      'Multidisciplinary open access journal publishing original research across the natural sciences, psychology, medicine and engineering.',
    disciplines: ['Multidisciplinary', 'Environmental Science', 'Public Health'],
    articleTypes: ['Original research'],
    model: 'Open Access',
    indexing: ['Scopus', 'Web of Science'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://www.nature.com/srep/',
    submissionUrl: 'https://www.nature.com/srep/submit',
    lastVerified: null,
  },
  {
    id: 'bmc-ph',
    name: 'BMC Public Health',
    publisher: 'Springer Nature',
    description:
      'Open access journal covering the epidemiology of disease and the understanding of all aspects of public health.',
    disciplines: ['Public Health', 'Medicine'],
    articleTypes: ['Original research', 'Study protocol', 'Systematic review'],
    model: 'Open Access',
    indexing: ['Scopus', 'Web of Science', 'PubMed'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://bmcpublichealth.biomedcentral.com/',
    submissionUrl: 'https://bmcpublichealth.biomedcentral.com/submission-guidelines',
    lastVerified: null,
  },
  {
    id: 'heliyon',
    name: 'Heliyon',
    publisher: 'Elsevier',
    description:
      'Broad-scope open access journal from Cell Press publishing research across the physical, life, social and health sciences.',
    disciplines: ['Multidisciplinary', 'Education', 'Economics'],
    articleTypes: ['Original research', 'Review'],
    model: 'Open Access',
    indexing: ['Scopus', 'Web of Science'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://www.cell.com/heliyon/home',
    submissionUrl: 'https://www.cell.com/heliyon/authors',
    lastVerified: null,
  },
  {
    id: 'world-dev',
    name: 'World Development',
    publisher: 'Elsevier',
    description:
      'Multidisciplinary journal of development studies examining poverty, inequality, institutions and the drivers of development.',
    disciplines: ['Economics', 'Development Studies'],
    articleTypes: ['Original research', 'Review'],
    model: 'Hybrid',
    indexing: ['Scopus', 'Web of Science'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://www.sciencedirect.com/journal/world-development',
    submissionUrl: 'https://www.sciencedirect.com/journal/world-development/publish/guide-for-authors',
    lastVerified: null,
  },
  {
    id: 'jcp',
    name: 'Journal of Cleaner Production',
    publisher: 'Elsevier',
    description:
      'Transdisciplinary journal focused on cleaner production, environmental and sustainability research and practice.',
    disciplines: ['Environmental Science', 'Engineering', 'Energy'],
    articleTypes: ['Original research', 'Review'],
    model: 'Hybrid',
    indexing: ['Scopus', 'Web of Science'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://www.sciencedirect.com/journal/journal-of-cleaner-production',
    submissionUrl: 'https://www.sciencedirect.com/journal/journal-of-cleaner-production/publish/guide-for-authors',
    lastVerified: null,
  },
  {
    id: 'sustainability',
    name: 'Sustainability',
    publisher: 'MDPI',
    description:
      'Open access journal on the environmental, cultural, economic and social sustainability of human beings.',
    disciplines: ['Environmental Science', 'Energy', 'Economics', 'Education'],
    articleTypes: ['Original research', 'Review', 'Communication'],
    model: 'Open Access',
    indexing: ['Scopus', 'Web of Science'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://www.mdpi.com/journal/sustainability',
    submissionUrl: 'https://www.mdpi.com/journal/sustainability/instructions',
    lastVerified: null,
  },
  {
    id: 'educsci',
    name: 'Education Sciences',
    publisher: 'MDPI',
    description:
      'Open access journal on education research, including teacher education, educational technology and policy.',
    disciplines: ['Education'],
    articleTypes: ['Original research', 'Review'],
    model: 'Open Access',
    indexing: ['Scopus'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://www.mdpi.com/journal/education',
    submissionUrl: 'https://www.mdpi.com/journal/education/instructions',
    lastVerified: null,
  },
  {
    id: 'sage-open',
    name: 'SAGE Open',
    publisher: 'SAGE',
    description:
      'Open access journal publishing peer-reviewed research across the social and behavioural sciences and humanities.',
    disciplines: ['Social Sciences', 'Education', 'Economics'],
    articleTypes: ['Original research', 'Review'],
    model: 'Open Access',
    indexing: ['Scopus', 'Web of Science'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://journals.sagepub.com/home/sgo',
    submissionUrl: 'https://journals.sagepub.com/author-instructions/SGO',
    lastVerified: null,
  },
  {
    id: 'fpsyg',
    name: 'Frontiers in Psychology',
    publisher: 'Frontiers',
    description:
      'Open access journal across psychological science, from clinical and health psychology to cognition and education.',
    disciplines: ['Psychology', 'Education'],
    articleTypes: ['Original research', 'Review', 'Brief research report'],
    model: 'Open Access',
    indexing: ['Scopus', 'Web of Science', 'PubMed'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://www.frontiersin.org/journals/psychology',
    submissionUrl: 'https://www.frontiersin.org/journals/psychology/for-authors',
    lastVerified: null,
  },
  {
    id: 'fpubh',
    name: 'Frontiers in Public Health',
    publisher: 'Frontiers',
    description:
      'Open access journal on public health policy, epidemiology, digital health and health services research.',
    disciplines: ['Public Health', 'Medicine'],
    articleTypes: ['Original research', 'Review', 'Study protocol'],
    model: 'Open Access',
    indexing: ['Scopus', 'Web of Science', 'PubMed'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://www.frontiersin.org/journals/public-health',
    submissionUrl: 'https://www.frontiersin.org/journals/public-health/for-authors',
    lastVerified: null,
  },
  {
    id: 'cogent-ss',
    name: 'Cogent Social Sciences',
    publisher: 'Taylor & Francis',
    description:
      'Open access multidisciplinary journal covering sociology, politics, development and related social sciences.',
    disciplines: ['Social Sciences', 'Development Studies'],
    articleTypes: ['Original research', 'Review'],
    model: 'Open Access',
    indexing: ['Scopus'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://www.tandfonline.com/journals/oass20',
    submissionUrl: 'https://www.tandfonline.com/action/authorSubmission?journalCode=oass20',
    lastVerified: null,
  },
  {
    id: 'jds',
    name: 'The Journal of Development Studies',
    publisher: 'Taylor & Francis',
    description:
      'Journal on development economics, politics and social policy, with strong emphasis on empirical evidence.',
    disciplines: ['Development Studies', 'Economics'],
    articleTypes: ['Original research'],
    model: 'Hybrid',
    indexing: ['Scopus', 'Web of Science'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://www.tandfonline.com/journals/fjds20',
    submissionUrl: 'https://www.tandfonline.com/action/authorSubmission?journalCode=fjds20',
    lastVerified: null,
  },
  {
    id: 'jan',
    name: 'Journal of Advanced Nursing',
    publisher: 'Wiley',
    description:
      'International journal on nursing research, practice, education and health policy.',
    disciplines: ['Medicine', 'Public Health'],
    articleTypes: ['Original research', 'Review', 'Discussion paper'],
    model: 'Hybrid',
    indexing: ['Scopus', 'Web of Science', 'PubMed'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://onlinelibrary.wiley.com/journal/13652648',
    submissionUrl: 'https://onlinelibrary.wiley.com/page/journal/13652648/homepage/forauthors.html',
    lastVerified: null,
  },
  {
    id: 'aje',
    name: 'African Journal of Ecology',
    publisher: 'Wiley',
    description:
      'Journal on the ecology and conservation of animals and plants in Africa, including wetland and coastal systems.',
    disciplines: ['Environmental Science', 'Ecology'],
    articleTypes: ['Original research', 'Review', 'Short communication'],
    model: 'Hybrid',
    indexing: ['Scopus', 'Web of Science'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://onlinelibrary.wiley.com/journal/13652028',
    submissionUrl: 'https://onlinelibrary.wiley.com/page/journal/13652028/homepage/forauthors.html',
    lastVerified: null,
  },
  {
    id: 'sage-ijqm',
    name: 'International Journal of Qualitative Methods',
    publisher: 'SAGE',
    description:
      'Open access journal on methodological advances, innovations and insights in qualitative and mixed-methods research.',
    disciplines: ['Social Sciences', 'Education', 'Research Methods'],
    articleTypes: ['Original research', 'Methodological paper'],
    model: 'Open Access',
    indexing: ['Scopus', 'Web of Science'],
    indexingStatus: 'unverified',
    apcUsdEstimate: null,
    apcStatus: 'unverified',
    reviewTimeline: null,
    wordLimit: null,
    website: 'https://journals.sagepub.com/home/ijq',
    submissionUrl: 'https://journals.sagepub.com/author-instructions/IJQ',
    lastVerified: null,
  },
]

export const DISCIPLINES = Array.from(
  new Set(journals.flatMap((journal) => journal.disciplines)),
).sort()

export const PUBLISHERS = Array.from(
  new Set(journals.map((journal) => journal.publisher)),
).sort()

export const INDEXES = Array.from(
  new Set(journals.flatMap((journal) => journal.indexing)),
).sort()

export const ARTICLE_TYPES = Array.from(
  new Set(journals.flatMap((journal) => journal.articleTypes)),
).sort()

export function getJournal(id: string | null) {
  return journals.find((journal) => journal.id === id) ?? null
}

export const manuscripts: Manuscript[] = [
  {
    id: 'MS-1024',
    title:
      'Solar mini-grid adoption and household welfare in rural Northern Nigeria',
    abstract:
      'Using a three-wave household panel from Kano and Kaduna states, we estimate the welfare effects of solar mini-grid connection on household income, children’s study hours and small-enterprise activity.',
    discipline: 'Economics',
    keywords: ['energy access', 'mini-grids', 'household welfare', 'Nigeria'],
    methodology: 'Quantitative — panel difference-in-differences',
    preferredModel: 'Hybrid',
    preferredPublisher: 'Elsevier',
    fileName: 'okafor_minigrid_v4.docx',
    fileSize: '1.8 MB',
    uploadedAt: '2026-09-02',
    status: 'Under Review',
    readinessScore: 84,
    targetJournalId: 'world-dev',
  },
  {
    id: 'MS-1031',
    title:
      'Mobile-health reminders and antenatal visit adherence: a cluster-randomised trial in Enugu State',
    abstract:
      'A cluster-randomised trial across 24 primary health centres tested whether SMS reminders improve completion of four or more antenatal visits among first-time mothers.',
    discipline: 'Public Health',
    keywords: ['mHealth', 'antenatal care', 'randomised trial'],
    methodology: 'Quantitative — cluster-randomised controlled trial',
    preferredModel: 'Open Access',
    preferredPublisher: null,
    fileName: 'enugu_mhealth_trial.pdf',
    fileSize: '2.4 MB',
    uploadedAt: '2026-07-19',
    status: 'Revision Required',
    readinessScore: 78,
    targetJournalId: 'bmc-ph',
  },
  {
    id: 'MS-1040',
    title:
      'Teacher digital competence in Nigerian secondary schools: a mixed-methods study',
    abstract:
      'Survey data from 612 teachers and 18 follow-up interviews describe digital competence levels, training gaps and the institutional factors that shape classroom technology use.',
    discipline: 'Education',
    keywords: ['digital competence', 'teacher education', 'mixed methods'],
    methodology: 'Mixed methods — survey and semi-structured interviews',
    preferredModel: 'Open Access',
    preferredPublisher: null,
    fileName: 'teacher_digital_competence.docx',
    fileSize: '1.1 MB',
    uploadedAt: '2026-11-28',
    status: 'Ready for Submission',
    readinessScore: 71,
    targetJournalId: null,
  },
  {
    id: 'MS-1047',
    title: 'Mangrove carbon stocks in the Niger Delta under oil-spill disturbance',
    abstract:
      'Field plots across 36 mangrove sites compare above- and below-ground carbon stocks between spill-affected and reference stands.',
    discipline: 'Environmental Science',
    keywords: ['blue carbon', 'mangroves', 'Niger Delta'],
    methodology: 'Quantitative — field survey and remote sensing',
    preferredModel: 'No preference',
    preferredPublisher: null,
    fileName: 'mangrove_carbon_draft.pdf',
    fileSize: '3.2 MB',
    uploadedAt: '2026-12-15',
    status: 'Manuscript Preparation',
    readinessScore: null,
    targetJournalId: null,
  },
]

export function getManuscript(id: string) {
  return manuscripts.find((manuscript) => manuscript.id === id) ?? null
}

export const assessment: Assessment = {
  manuscriptId: 'MS-1040',
  generatedAt: '2026-12-01',
  overall: 71,
  criteria: [
    { key: 'A', label: 'Research relevance', score: 82, summary: 'Addresses a current policy priority with a clearly defined population.' },
    { key: 'B', label: 'Originality and contribution', score: 68, summary: 'Contribution is plausible but should be stated against recent West African studies. Requires human verification.' },
    { key: 'C', label: 'Research methodology', score: 74, summary: 'Sampling frame is described; integration of the qualitative strand is under-explained.' },
    { key: 'D', label: 'Literature review', score: 63, summary: 'Few sources after 2022; the DigCompEdu framework is cited but not critically discussed.' },
    { key: 'E', label: 'Abstract quality', score: 70, summary: 'States aims and sample; does not report the main quantitative result.' },
    { key: 'F', label: 'Introduction and objectives', score: 77, summary: 'Objectives are listed; research questions could be numbered and mirrored in the results.' },
    { key: 'G', label: 'Results and discussion', score: 72, summary: 'Tables are clear; discussion repeats results rather than interpreting them.' },
    { key: 'H', label: 'Conclusion', score: 69, summary: 'Practical recommendations are present; limitations are brief.' },
    { key: 'I', label: 'References and citations', score: 60, summary: 'Mixed APA 6 and APA 7 formats; three in-text citations have no reference entry.' },
    { key: 'J', label: 'Academic writing quality', score: 76, summary: 'Generally clear; some long sentences and inconsistent tense in the methods.' },
    { key: 'K', label: 'Manuscript structure', score: 80, summary: 'Follows IMRaD; the ethics statement sits in the wrong section.' },
    { key: 'L', label: 'Journal-specific formatting', score: 58, summary: 'Not yet formatted for a target journal; word count exceeds typical limits.' },
  ],
  strengths: [
    'Large, clearly described teacher sample across three geopolitical zones.',
    'Mixed-methods design suits the research questions.',
    'Findings have direct implications for teacher training policy.',
  ],
  weaknesses: [
    'Literature review relies on older sources and lacks regional comparison.',
    'Qualitative coding procedure and inter-coder agreement are not reported.',
    'Discussion does not engage with competing explanations.',
  ],
  missing: [
    'Data availability statement',
    'Conflict of interest declaration',
    'Effect sizes for group comparisons',
  ],
  corrections: [
    'Report the main survey finding in the abstract (one sentence).',
    'Add 6–10 recent (2023–2026) sources, including West African studies.',
    'Describe coding procedure and report inter-coder agreement.',
    'Standardise references to APA 7 and resolve three missing entries.',
    'Move the ethics statement to the Methods section.',
  ],
  compatibility: [
    { journalId: 'educsci', score: 86, note: 'Scope covers teacher education and educational technology.' },
    { journalId: 'sage-open', score: 79, note: 'Accepts social science research with policy relevance.' },
    { journalId: 'sage-ijqm', score: 61, note: 'Suitable only if the paper is reframed as a methods contribution.' },
    { journalId: 'heliyon', score: 74, note: 'Broad scope; check the education section requirements.' },
  ],
}

export const recommendations = [
  { journalId: 'educsci', score: 86, reason: 'Strong scope overlap with teacher education and digital learning.' },
  { journalId: 'sage-open', score: 79, reason: 'Accepts mixed-methods social science with policy implications.' },
  { journalId: 'heliyon', score: 74, reason: 'Broad scope with an education section.' },
  { journalId: 'fpsyg', score: 66, reason: 'Educational psychology section may fit if framed around teacher self-efficacy.' },
  { journalId: 'sage-ijqm', score: 61, reason: 'Fit only if reframed as a methodological contribution.' },
  { journalId: 'sustainability', score: 55, reason: 'Education section exists but sustainability framing would be required.' },
]

export const savedJournalIds = ['educsci', 'sage-open', 'world-dev', 'bmc-ph']

export const submissions: Submission[] = [
  {
    id: 'SUB-301',
    manuscriptId: 'MS-1024',
    journalId: 'world-dev',
    reference: 'WD-D-26-01482',
    route: 'Author self-submission',
    authorApprovedAt: '2026-09-10',
    events: [
      { date: '2026-09-02', status: 'Manuscript Preparation', note: 'Manuscript uploaded to SHIVA.', source: 'manual', recordedBy: 'Author' },
      { date: '2026-09-08', status: 'Ready for Submission', note: 'Readiness check passed (84).', source: 'manual', recordedBy: 'SHIVA AI' },
      { date: '2026-09-11', status: 'Submitted', note: 'Submitted via the publisher portal. Reference recorded.', source: 'manual', recordedBy: 'Author' },
      { date: '2026-09-19', status: 'Initial Editorial Check', note: 'Status shown in publisher portal.', source: 'publisher-verified', recordedBy: 'Publisher portal email' },
      { date: '2026-10-07', status: 'Under Review', note: 'Sent to reviewers.', source: 'publisher-verified', recordedBy: 'Publisher portal email' },
    ],
  },
  {
    id: 'SUB-288',
    manuscriptId: 'MS-1031',
    journalId: 'bmc-ph',
    reference: 'PUBH-D-26-03317',
    route: 'SHIVA assisted submission',
    authorApprovedAt: '2026-07-25',
    events: [
      { date: '2026-07-19', status: 'Manuscript Preparation', note: 'Manuscript uploaded.', source: 'manual', recordedBy: 'Author' },
      { date: '2026-07-24', status: 'Ready for Submission', note: 'Cover letter and declarations prepared by SHIVA staff.', source: 'manual', recordedBy: 'Tunde B. (Support)' },
      { date: '2026-07-26', status: 'Submitted', note: 'Assisted submission after author approval.', source: 'manual', recordedBy: 'Tunde B. (Support)' },
      { date: '2026-08-02', status: 'Initial Editorial Check', note: 'Editorial check complete.', source: 'publisher-verified', recordedBy: 'Publisher portal email' },
      { date: '2026-08-20', status: 'Under Review', note: 'Two reviewers assigned.', source: 'publisher-verified', recordedBy: 'Publisher portal email' },
      { date: '2026-11-04', status: 'Revision Required', note: 'Major revision requested. Response due 2027-01-03.', source: 'publisher-verified', recordedBy: 'Publisher decision letter' },
    ],
  },
]

export const payments: Payment[] = [
  { id: 'PAY-7781', date: '2026-12-14', description: 'Professional plan — monthly renewal', category: 'SHIVA membership', amount: 15000, currency: 'NGN', provider: 'Paystack', status: 'Paid' },
  { id: 'PAY-7712', date: '2026-11-21', description: 'Cover letter and declarations preparation', category: 'SHIVA service charge', amount: 12500, currency: 'NGN', provider: 'Paystack', status: 'Paid' },
  { id: 'PAY-7650', date: '2026-11-14', description: 'Professional plan — monthly renewal', category: 'SHIVA membership', amount: 15000, currency: 'NGN', provider: 'Paystack', status: 'Paid' },
  { id: 'PAY-7522', date: '2026-07-24', description: 'Assisted submission service', category: 'SHIVA service charge', amount: 45, currency: 'USD', provider: 'International card', status: 'Paid' },
  { id: 'REF-0091', date: '2026-06-30', description: 'APC record — paid by author directly to publisher', category: 'Journal APC (paid to publisher)', amount: 0, currency: 'USD', provider: 'Publisher portal', status: 'Pending' },
]

export const notifications: Notification[] = [
  { id: 'N1', date: '2026-12-20', title: 'Revision deadline approaching', body: 'Your response to reviewers for MS-1031 is due on 3 January 2027.', read: false },
  { id: 'N2', date: '2026-12-15', title: 'New manuscript uploaded', body: 'MS-1047 is stored privately. Run SHIVA AI analysis when it is ready.', read: false },
  { id: 'N3', date: '2026-12-14', title: 'Payment received', body: 'Professional plan renewal of ₦15,000 via Paystack was successful.', read: true },
  { id: 'N4', date: '2026-12-01', title: 'AI assessment ready', body: 'The SHIVA AI report for MS-1040 is ready to download.', read: true },
]

export const researchers: Researcher[] = [
  { id: 'U-001', name: 'Dr. Adaeze Okafor', email: 'a.okafor@example.edu', institution: 'Example University', country: 'Nigeria', plan: 'Professional', manuscripts: 4, joined: '2026-06-02', status: 'Active' },
  { id: 'U-002', name: 'Prof. Kwame Mensah', email: 'k.mensah@example.edu', institution: 'Example Institute of Technology', country: 'Ghana', plan: 'Premium', manuscripts: 7, joined: '2026-05-18', status: 'Active' },
  { id: 'U-003', name: 'Dr. Sara Lindqvist', email: 's.lindqvist@example.org', institution: 'Example Research Centre', country: 'Sweden', plan: 'Basic', manuscripts: 1, joined: '2026-10-11', status: 'Active' },
  { id: 'U-004', name: 'Ibrahim Musa', email: 'i.musa@example.edu', institution: 'Example Polytechnic', country: 'Nigeria', plan: 'Basic', manuscripts: 2, joined: '2026-11-30', status: 'Pending verification' },
  { id: 'U-005', name: 'Dr. Priya Raman', email: 'p.raman@example.ac', institution: 'Example Medical College', country: 'India', plan: 'Institutional', manuscripts: 5, joined: '2026-08-07', status: 'Active' },
  { id: 'U-006', name: 'Chinedu Eze', email: 'c.eze@example.com', institution: 'Independent researcher', country: 'Nigeria', plan: 'Professional', manuscripts: 3, joined: '2026-09-23', status: 'Suspended' },
]

export const staff = [
  { name: 'Ngozi A.', role: 'Editor' as const },
  { name: 'Tunde B.', role: 'Support staff' as const },
  { name: 'Hannah K.', role: 'Editor' as const },
  { name: 'Femi O.', role: 'Administrator' as const },
]

export const assistanceRequests: AssistanceRequest[] = [
  { id: 'AR-118', manuscriptId: 'MS-1040', researcher: 'Dr. Adaeze Okafor', service: 'Assisted submission', requestedAt: '2026-12-02', assignee: null, status: 'New', authorPermission: true },
  { id: 'AR-116', manuscriptId: 'MS-2210', researcher: 'Prof. Kwame Mensah', service: 'Response to reviewers', requestedAt: '2026-11-29', assignee: 'Ngozi A.', status: 'In progress', authorPermission: true },
  { id: 'AR-112', manuscriptId: 'MS-1980', researcher: 'Dr. Priya Raman', service: 'Journal formatting', requestedAt: '2026-11-20', assignee: 'Hannah K.', status: 'Awaiting author', authorPermission: true },
  { id: 'AR-104', manuscriptId: 'MS-1031', researcher: 'Dr. Adaeze Okafor', service: 'Cover letter preparation', requestedAt: '2026-07-22', assignee: 'Tunde B.', status: 'Completed', authorPermission: true },
  { id: 'AR-101', manuscriptId: 'MS-1702', researcher: 'Chinedu Eze', service: 'Manuscript review', requestedAt: '2026-07-10', assignee: null, status: 'New', authorPermission: false },
]

export const platformStats = {
  researchers: 1284,
  manuscripts: 2967,
  assessments: 2311,
  activeSubmissions: 418,
  revenueNgn: 18_450_000,
  revenueUsd: 21_380,
  monthlySignups: [
    { month: 'Jul', value: 92 },
    { month: 'Aug', value: 118 },
    { month: 'Sep', value: 141 },
    { month: 'Oct', value: 167 },
    { month: 'Nov', value: 189 },
    { month: 'Dec', value: 203 },
  ],
}
