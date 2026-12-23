export const IMPROVE_TOOLS = [
  { id: 'grammar', label: 'Grammar correction', placeholder: 'Paste a paragraph to correct…', instruction: 'Correct grammar, spelling and punctuation only. Do not change meaning or style.' },
  { id: 'clarity', label: 'Academic language & clarity', placeholder: 'Paste text to make clearer…', instruction: 'Improve academic tone and clarity. Shorten long sentences. Keep technical terms.' },
  { id: 'abstract', label: 'Abstract improvement', placeholder: 'Paste your abstract…', instruction: 'Restructure the abstract into background, aim, methods, key results and conclusion, within 250 words. Do not invent results.' },
  { id: 'title', label: 'Title suggestions', placeholder: 'Paste your current title and abstract…', instruction: 'Suggest five accurate, specific titles under 20 words. Do not overstate findings.' },
  { id: 'keywords', label: 'Keyword suggestions', placeholder: 'Paste your abstract…', instruction: 'Suggest 5–8 keywords not already in the title, suitable for indexing.' },
  { id: 'references', label: 'Reference formatting', placeholder: 'Paste references and name the style…', instruction: 'Reformat the references to the requested style (default APA 7). Flag any entries missing required fields. Never invent missing details.' },
  { id: 'citations', label: 'Citation consistency check', placeholder: 'Paste text with in-text citations and the reference list…', instruction: 'List in-text citations without a reference entry, reference entries never cited, and inconsistent citation formats.' },
  { id: 'structure', label: 'Manuscript structure review', placeholder: 'Paste your section headings or outline…', instruction: 'Review the structure against IMRaD conventions and list missing or misplaced sections.' },
  { id: 'cover-letter', label: 'Cover letter preparation', placeholder: 'Paste your title, abstract and target journal…', instruction: 'Draft a concise, honest cover letter to the editor. Leave placeholders like [Editor name] for facts you do not know. Never claim guaranteed fit or acceptance.' },
  { id: 'reviewers', label: 'Response to reviewers', placeholder: 'Paste reviewer comments (and your notes)…', instruction: 'Draft a point-by-point response to reviewers in a respectful tone. Where the author must make a change or decide, write [Author to confirm].' },
] as const

export type ImproveToolId = (typeof IMPROVE_TOOLS)[number]['id']
