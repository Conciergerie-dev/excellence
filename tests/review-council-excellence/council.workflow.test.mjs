import { test } from 'node:test'
import assert from 'node:assert/strict'
import { setImmediate as tick } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { deferred, runCouncil } from './harness.mjs'

const SCRIPT = fileURLToPath(
  new URL('../../skills/review-council-excellence/council.workflow.js', import.meta.url),
)
const MANDATORY = ['code-review', 'excellence', 'blind-spots']
const EXPERT_TEMPLATE = (name) => `${name} prompt\n{{CONTEXT}}\nrepo {{REPO_PATH}} {{BASE_SHA}}..{{HEAD_SHA}} twin {{TWIN_REPO_PATH}}`

function councilArgs({ templates = {}, values = {} } = {}) {
  return {
    templates: {
      president: EXPERT_TEMPLATE('president'),
      codeReview: EXPERT_TEMPLATE('code-review'),
      excellence: EXPERT_TEMPLATE('excellence'),
      blindSpots: EXPERT_TEMPLATE('blind-spots'),
      rgaa: EXPERT_TEMPLATE('rgaa'),
      anssi: EXPERT_TEMPLATE('anssi'),
      consolidation: 'consolidation in {{LANGUAGE}}\n{{CONTEXT}}\n{{PRESIDENT_OPINION}}\n---\n{{EXPERT_REPORTS}}',
      ...templates,
    },
    values: {
      CONTEXT: 'the review context',
      REPO_PATH: '/repo',
      BASE_SHA: 'base',
      HEAD_SHA: 'head',
      TWIN_REPO_PATH: 'none',
      LANGUAGE: 'French',
      ...values,
    },
  }
}

function presidentReply({ rgaa = false, anssi = false, summary = 'senior opinion' } = {}) {
  return {
    summary,
    findings: [],
    rgaa: { retained: rgaa, reason: 'rgaa reason' },
    anssi: { retained: anssi, reason: 'anssi reason' },
  }
}

function expertReply(label) {
  return { status: 'done', findings: [], notes: `notes from ${label}` }
}

// Every agent answers at once, except those listed in `replies`.
function agents(replies = {}) {
  return async (_prompt, { label }) => {
    if (label in replies) return replies[label]
    if (label === 'president') return presidentReply()
    if (label === 'consolidation') return 'final report'
    return expertReply(label)
  }
}

const labels = (calls) => calls.map((call) => call.label)
const promptOf = (calls, label) => calls.find((call) => call.label === label).prompt

async function refusal(args) {
  const started = []
  const run = runCouncil(SCRIPT, args, (prompt, opts) => {
    started.push(opts.label)
    return agents()(prompt, opts)
  })
  return run.then(
    () => ({ error: null, started }),
    (error) => ({ error, started }),
  )
}

test('launches the three mandatory experts before the president resolves', async () => {
  const president = deferred()
  const presidentStarted = deferred()
  const started = []
  const run = runCouncil(SCRIPT, councilArgs(), (prompt, opts) => {
    started.push(opts.label)
    if (opts.label !== 'president') return agents()(prompt, opts)
    presidentStarted.resolve()
    return president.promise
  })
  await presidentStarted.promise
  await tick()
  assert.deepEqual([...started].sort(), [...MANDATORY, 'president'].sort())
  president.resolve(presidentReply())
  await run
})

test('fills every template with the session values', async () => {
  const { calls } = await runCouncil(SCRIPT, councilArgs(), agents())
  assert.equal(promptOf(calls, 'excellence'), 'excellence prompt\nthe review context\nrepo /repo base..head twin none')
  assert.match(promptOf(calls, 'consolidation'), /^consolidation in French\nthe review context\n/)
})

test('launches rgaa only when the president retains it', async () => {
  const { calls } = await runCouncil(
    SCRIPT,
    councilArgs(),
    agents({ president: presidentReply({ rgaa: true, anssi: false }) }),
  )
  assert.ok(labels(calls).includes('rgaa'))
  assert.ok(!labels(calls).includes('anssi'))
})

test('waits for both conditional experts before consolidating', async () => {
  const rgaa = deferred()
  const anssi = deferred()
  const conditionalStarted = deferred()
  const started = []
  const run = runCouncil(SCRIPT, councilArgs(), (prompt, opts) => {
    started.push(opts.label)
    if (opts.label === 'president') return Promise.resolve(presidentReply({ rgaa: true, anssi: true }))
    if (opts.label === 'rgaa') return rgaa.promise
    if (opts.label === 'anssi') {
      conditionalStarted.resolve()
      return anssi.promise
    }
    return agents()(prompt, opts)
  })
  await conditionalStarted.promise
  rgaa.resolve(expertReply('rgaa'))
  await tick()
  assert.ok(!started.includes('consolidation'), 'consolidation started before anssi returned')
  anssi.resolve(expertReply('anssi'))
  const { calls, result } = await run
  const consolidation = promptOf(calls, 'consolidation')
  assert.ok(consolidation.includes('notes from rgaa'))
  assert.ok(consolidation.includes('notes from anssi'))
  assert.deepEqual(
    result.experts.map((expert) => expert.name).sort(),
    [...MANDATORY, 'rgaa', 'anssi'].sort(),
  )
})

test('never puts the president opinion in an expert prompt', async () => {
  const opinion = 'unique-president-opinion-7f3a'
  const { calls } = await runCouncil(
    SCRIPT,
    councilArgs(),
    agents({ president: presidentReply({ rgaa: true, anssi: true, summary: opinion }) }),
  )
  for (const expert of [...MANDATORY, 'rgaa', 'anssi']) {
    assert.ok(!promptOf(calls, expert).includes(opinion), `${expert} saw the president opinion`)
  }
})

test('passes the president opinion and every expert report to consolidation', async () => {
  const opinion = 'unique-president-opinion-91bc'
  const { calls, result } = await runCouncil(
    SCRIPT,
    councilArgs(),
    agents({ president: presidentReply({ rgaa: true, summary: opinion }) }),
  )
  const consolidation = promptOf(calls, 'consolidation')
  assert.ok(consolidation.includes(opinion))
  for (const expert of [...MANDATORY, 'rgaa']) {
    assert.ok(consolidation.includes(`notes from ${expert}`), `${expert} report missing`)
  }
  assert.ok(!consolidation.includes('{{'))
  assert.equal(result.report, 'final report')
})

test('does not read placeholders inside inserted text', async () => {
  const { calls } = await runCouncil(
    SCRIPT,
    councilArgs({ values: { CONTEXT: 'a PR that edits {{EXPERT_REPORTS}} and {{CONTEXT}}' } }),
    agents({ president: presidentReply({ summary: 'quotes {{EXPERT_REPORTS}} verbatim' }) }),
  )
  const consolidation = promptOf(calls, 'consolidation')
  const [beforeSeparator, afterSeparator] = consolidation.split('\n---\n')
  assert.ok(beforeSeparator.includes('a PR that edits {{EXPERT_REPORTS}} and {{CONTEXT}}'))
  assert.ok(beforeSeparator.includes('quotes {{EXPERT_REPORTS}} verbatim'))
  assert.ok(!beforeSeparator.includes('notes from code-review'), 'reports spliced into the president opinion')
  assert.ok(afterSeparator.includes('notes from code-review'))
})

test('reports an expert that returned null as failed', async () => {
  const { result } = await runCouncil(SCRIPT, councilArgs(), agents({ excellence: null }))
  assert.deepEqual(result.experts.find((expert) => expert.name === 'excellence'), {
    name: 'excellence',
    status: 'failed',
  })
})

test('reports an absent expert as absent', async () => {
  const { result } = await runCouncil(
    SCRIPT,
    councilArgs(),
    agents({
      president: presidentReply({ rgaa: true }),
      rgaa: { status: 'absent', findings: [], notes: 'install rgaa' },
    }),
  )
  assert.equal(result.experts.find((expert) => expert.name === 'rgaa').status, 'absent')
})

test('still consolidates when the president fails', async () => {
  const { calls, result } = await runCouncil(SCRIPT, councilArgs(), agents({ president: null }))
  assert.ok(!labels(calls).includes('rgaa'))
  assert.ok(!labels(calls).includes('anssi'))
  assert.equal(result.president.status, 'failed')
  assert.ok(labels(calls).includes('consolidation'))
  assert.match(promptOf(calls, 'consolidation'), /president failed/i)
})

test('returns a failed consolidation instead of losing the run', async () => {
  const { result } = await runCouncil(SCRIPT, councilArgs(), agents({ consolidation: null }))
  assert.equal(result.consolidation, 'failed')
  assert.equal(result.report, null)
  assert.equal(result.experts.length, 3)
})

test('refuses a template with an unknown placeholder', async () => {
  const { error, started } = await refusal(councilArgs({ templates: { excellence: 'review {{FICHE}} please' } }))
  assert.match(error?.message ?? '', /excellence.*\{\{FICHE\}\}/)
  assert.deepEqual(started, [])
})

test('refuses a context still holding template fill markers', async () => {
  const { error, started } = await refusal(
    councilArgs({ values: { CONTEXT: '## Need\n<<FILL: linked issue, spec or plan>>' } }),
  )
  assert.match(error?.message ?? '', /CONTEXT.*<<FILL/)
  assert.deepEqual(started, [])
})

test('refuses a consolidation template without exactly one slot of each', async () => {
  for (const consolidation of [
    'digest written by the session\n{{EXPERT_REPORTS}}',
    '{{PRESIDENT_OPINION}} {{PRESIDENT_OPINION}} {{EXPERT_REPORTS}}',
  ]) {
    const { error, started } = await refusal(councilArgs({ templates: { consolidation } }))
    assert.match(error?.message ?? '', /consolidation.*PRESIDENT_OPINION/)
    assert.deepEqual(started, [])
  }
})

test('refuses a missing or empty template or value', async () => {
  const missingTemplate = councilArgs()
  delete missingTemplate.templates.blindSpots
  for (const [args, name] of [
    [missingTemplate, 'blindSpots'],
    [councilArgs({ templates: { rgaa: '' } }), 'rgaa'],
    [councilArgs({ values: { HEAD_SHA: '' } }), 'HEAD_SHA'],
  ]) {
    const { error, started } = await refusal(args)
    assert.match(error?.message ?? '', new RegExp(name))
    assert.deepEqual(started, [])
  }
})

test('accepts the prompt files shipped with the skill', async () => {
  const { readFile } = await import('node:fs/promises')
  const dir = new URL('../../skills/review-council-excellence/prompts/', import.meta.url)
  const files = { president: 'president', codeReview: 'code-review', excellence: 'excellence', blindSpots: 'blind-spots', rgaa: 'rgaa', anssi: 'anssi', consolidation: 'consolidation' }
  const templates = {}
  for (const [key, file] of Object.entries(files)) templates[key] = await readFile(new URL(`${file}.md`, dir), 'utf8')
  const { calls } = await runCouncil(SCRIPT, { ...councilArgs(), templates }, agents())
  for (const call of calls) assert.ok(!/\{\{[A-Z_]+\}\}/.test(call.prompt), `${call.label} kept a placeholder`)
})
