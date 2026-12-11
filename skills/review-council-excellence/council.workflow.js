export const meta = {
  name: 'review-council-excellence',
  description: 'Review council: independent president, mandatory and conditional experts, fresh consolidation',
  phases: [
    { title: 'President and experts', detail: 'president, code-review, excellence, blind-spots start together' },
    { title: 'Conditional experts', detail: 'rgaa and anssi, when the president retains them' },
    { title: 'Consolidation', detail: 'a fresh agent merges and verifies every finding' },
  ],
}

const FINDING = {
  type: 'object',
  properties: {
    file: { type: 'string' },
    line: { type: ['integer', 'null'] },
    severity: { type: 'string', enum: ['blocking', 'important', 'minor'] },
    problem: { type: 'string' },
    scenario: { type: 'string' },
    evidence: { type: 'string' },
    verifiedLive: { type: 'boolean' },
  },
  required: ['file', 'line', 'severity', 'problem', 'scenario', 'evidence', 'verifiedLive'],
}
const DECISION = {
  type: 'object',
  properties: { retained: { type: 'boolean' }, reason: { type: 'string' } },
  required: ['retained', 'reason'],
}
const PRESIDENT_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    findings: { type: 'array', items: FINDING },
    rgaa: DECISION,
    anssi: DECISION,
  },
  required: ['summary', 'findings', 'rgaa', 'anssi'],
}
const EXPERT_SCHEMA = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['done', 'absent'] },
    findings: { type: 'array', items: FINDING },
    notes: { type: 'string' },
  },
  required: ['status', 'findings', 'notes'],
}

const TEMPLATE_NAMES = ['president', 'codeReview', 'excellence', 'blindSpots', 'rgaa', 'anssi', 'consolidation']
const VALUE_NAMES = ['CONTEXT', 'REPO_PATH', 'BASE_SHA', 'HEAD_SHA', 'TWIN_REPO_PATH', 'LANGUAGE']
const SLOT_NAMES = ['PRESIDENT_OPINION', 'EXPERT_REPORTS']
const PLACEHOLDER = /\{\{([A-Z_]+)\}\}/g

const { templates = {}, values = {} } = args
for (const name of TEMPLATE_NAMES) {
  if (typeof templates[name] !== 'string' || !templates[name].trim()) throw new Error(`template "${name}" is missing or empty`)
  const allowed = name === 'consolidation' ? [...VALUE_NAMES, ...SLOT_NAMES] : VALUE_NAMES
  for (const [placeholder, key] of templates[name].matchAll(PLACEHOLDER)) {
    if (!allowed.includes(key)) throw new Error(`template "${name}" contains unknown placeholder ${placeholder}`)
  }
}
for (const slot of SLOT_NAMES) {
  const count = templates.consolidation.split(`{{${slot}}}`).length - 1
  if (count !== 1) throw new Error(`template "consolidation" must hold {{${slot}}} exactly once, found ${count}`)
}
for (const key of VALUE_NAMES) {
  if (typeof values[key] !== 'string' || !values[key].trim()) throw new Error(`value ${key} is missing or empty`)
}
if (values.CONTEXT.includes('<<FILL')) throw new Error('value CONTEXT still holds a <<FILL: …>> marker of the context template')

// One pass over the template only: text inserted for a placeholder is never read for placeholders.
const fill = (template, extra = {}) =>
  template.replace(PLACEHOLDER, (placeholder, key) => ({ ...values, ...extra })[key] ?? placeholder)

const runAgent = (label, prompt, schema, phaseTitle) =>
  agent(prompt, { label, phase: phaseTitle, schema, agentType: 'general-purpose' }).catch(() => null)
const runExpert = (name, template, phaseTitle) =>
  runAgent(name, fill(template), EXPERT_SCHEMA, phaseTitle).then((report) => ({ name, report }))

phase('President and experts')
const presidentRun = runAgent('president', fill(templates.president), PRESIDENT_SCHEMA, 'President and experts')
const expertRuns = [
  runExpert('code-review', templates.codeReview, 'President and experts'),
  runExpert('excellence', templates.excellence, 'President and experts'),
  runExpert('blind-spots', templates.blindSpots, 'President and experts'),
]

const president = await presidentRun
if (president) {
  phase('Conditional experts')
  if (president.rgaa.retained) expertRuns.push(runExpert('rgaa', templates.rgaa, 'Conditional experts'))
  if (president.anssi.retained) expertRuns.push(runExpert('anssi', templates.anssi, 'Conditional experts'))
} else {
  log('The president failed: rgaa and anssi were not decided')
}
const experts = await Promise.all(expertRuns)

phase('Consolidation')
const presidentOpinion = president
  ? JSON.stringify(president, null, 2)
  : 'The president failed: no senior opinion, and the conditional experts (rgaa, anssi) were not decided.'
const expertReports = JSON.stringify(
  experts.map(({ name, report }) => ({ name, report: report ?? 'FAILED: this expert returned nothing' })),
  null,
  2,
)
const report = await agent(fill(templates.consolidation, { PRESIDENT_OPINION: presidentOpinion, EXPERT_REPORTS: expertReports }), {
  label: 'consolidation',
  phase: 'Consolidation',
  agentType: 'general-purpose',
}).catch(() => null)
if (!report) log('The consolidation failed: the expert reports are in this run journal; resume the run, never consolidate by hand')

return {
  report,
  consolidation: report ? 'done' : 'failed',
  president: president
    ? { status: 'done', rgaa: president.rgaa, anssi: president.anssi }
    : { status: 'failed', rgaa: null, anssi: null },
  experts: experts.map(({ name, report: expertReport }) => ({
    name,
    status: expertReport ? expertReport.status : 'failed',
  })),
}
