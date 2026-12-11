import { readFile } from 'node:fs/promises'

const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor

// Runs a Workflow script outside Claude Code, with the runtime hooks replaced by
// `agentImpl(prompt, opts)`; `calls` records each agent() call in launch order.
export async function runCouncil(scriptPath, args, agentImpl) {
  const source = await readFile(scriptPath, 'utf8')
  const body = source.replace(/^export const meta/m, 'const meta')
  const calls = []
  const agent = (prompt, opts = {}) => {
    calls.push({ label: opts.label, prompt, opts })
    return agentImpl(prompt, opts)
  }
  const parallel = async (thunks) =>
    Promise.all(thunks.map((thunk) => thunk().catch(() => null)))
  const pipeline = async () => {
    throw new Error('pipeline is not used by the council')
  }
  const noop = () => {}
  const budget = { total: null, spent: () => 0, remaining: () => Infinity }
  const run = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', 'budget', body)
  const result = await run(agent, parallel, pipeline, noop, noop, args, budget)
  return { result, calls }
}

// A promise the test resolves when it chooses, to observe what runs meanwhile.
export function deferred() {
  let resolve
  const promise = new Promise((r) => {
    resolve = r
  })
  return { promise, resolve }
}
