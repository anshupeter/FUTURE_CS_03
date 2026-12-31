import example from './data/review.example.json' with { type: 'json' }

export const states = {
  pending: 'Pending', expected: 'Expected', observed: 'Observed', unknown: 'Unknown', na: 'N/A',
}
export type State = keyof typeof states
export type Control = Omit<typeof example.controls[number], 'state' | 'likelihood' | 'impact' | 'evidenceIds'> & {
  state: State
  evidenceIds: string[]
  likelihood: number | null
  impact: number | null
}
export type Review = { mode: 'template' | 'review', api: string, version: number, evidence: string[], controls: Control[] }

export const views: Record<string, string> = {
  E01: 'Authorization & body', E02: 'Request & response headers',
  E03: 'Comment fields', E04: 'Filter & body',
}
export const plan: Record<string, { question: string, request: string, ids: string[] }> = {
  C01: { question: 'Who can read the endpoint?', request: 'T01 · GET /posts/1', ids: ['E01', 'E02'] },
  C02: { question: 'Which fields does a public comment need?', request: 'T02 · GET /posts/1/comments', ids: ['E03'] },
  C03: { question: 'What can we tell about token handling?', request: 'T01 · GET /posts/1', ids: ['E01', 'E02'] },
  C04: { question: 'Who may read each record?', request: 'T03 · GET /posts?userId=1', ids: ['E04'] },
  C05: { question: 'Which quota hints are visible?', request: 'T01 · GET /posts/1', ids: ['E02'] },
  C06: { question: 'What does the valid filter demonstrate?', request: 'T03 · GET /posts?userId=1', ids: ['E04'] },
}

function check(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}

function fields(value: unknown, sample: object): asserts value is Record<string, unknown> {
  check(value && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === Object.keys(sample).length &&
    Object.keys(sample).every(key => Object.hasOwn(value, key)), 'Missing or unexpected fields. Use the example structure.')
}

function ids(value: unknown, allowed: string[], where: string): asserts value is string[] {
  check(Array.isArray(value) && new Set(value).size === value.length &&
    value.every(id => allowed.includes(id)), where + ' has a duplicate, missing or unrelated evidence ID.')
}

// Check common pasted data. Only the operator can verify a summary is safe.
const markup = /[<>\\\p{Cc}\u202a-\u202e\u2066-\u2069]|\b(?:https?|file|data|javascript):|www\.|["'][^"']+["']\s*:/iu
const privateValue = /\b(?:bearer\s+|(?:authorization|(?:set-)?cookie|token|api[-_ ]?key|password|session(?:id)?)\s*[:=])|[^\s=;]+=[^\s;]+;\s*\w+=|\S+@\S+\.\S+|\beyJ[\w-]+\.[\w-]+\.[\w-]+/i
const filePath = /(?:^|\s)(?:\.\.?\/|\/(?!posts(?:\/1(?:\/comments)?|\?userId=1)(?:\s|[.,]|$))\S+|[\w.-]+\/\S+\.\w+)/

export function validate(input: unknown): Review {
  fields(input, example)
  check(input.api === example.api && input.version === 1 &&
    (input.mode === 'template' || input.mode === 'review'), 'Use JSONPlaceholder version 1 in template or review mode.')
  ids(input.evidence, Object.keys(views), 'Evidence list')
  const evidence = input.evidence
  check(Array.isArray(input.controls) && input.controls.length === 6, 'Include all six controls.')
  const seen = new Set()
  for (const row of input.controls) {
    fields(row, example.controls[0])
    const original = example.controls.find(c => c.id === row.id)
    check(original && original.label === row.label && !seen.has(row.id), 'Use each original control ID and label once.')
    const id = original.id
    seen.add(id)
    ids(row.evidenceIds, plan[id].ids.filter(e => evidence.includes(e)), id)
    check(typeof row.state === 'string' && Object.hasOwn(states, row.state), id + ' has an invalid review state.')
    for (const key of ['observation', 'limitation', 'scenario', 'action'] as const) {
      const text = row[key]
      check(typeof text === 'string' && text.length <= 500 &&
        !markup.test(text) && !privateValue.test(text) && !filePath.test(text),
        id + ' needs a plain, sanitized ' + key + ' of at most 500 characters.')
    }
    const c = row as Control
    if (input.mode === 'template') {
      check(!evidence.length && c.state === 'pending' && !c.observation && !c.limitation &&
        !c.scenario && !c.action && c.likelihood === null && c.impact === null, 'Use review mode for completed entries.')
    }
    if (c.state === 'observed') check(c.evidenceIds.length && c.observation.trim(), id + ' needs a cited observation.')
    if (c.state === 'unknown') check(c.limitation.trim(), id + ' needs a limitation explaining the uncertainty.')
    if (c.state === 'expected' || c.state === 'na') check(c.observation.trim() || c.limitation.trim(), id + ' needs a basis.')
    if (c.likelihood !== null || c.impact !== null) {
      check([c.likelihood, c.impact].every(n => n !== null && [1, 2, 3].includes(n)) &&
        c.scenario.trim() && c.action.trim(), id + ' needs two scores from 1 to 3, a scenario and an action.')
    }
  }
  return input as Review
}

export const template = validate(example)

export function rating({ likelihood, impact }: Pick<Control, 'likelihood' | 'impact'>) {
  if (likelihood === null || impact === null) return 'Unrated'
  const score = likelihood * impact
  return score <= 2 ? 'Low' : score <= 4 ? 'Medium' : 'High'
}
