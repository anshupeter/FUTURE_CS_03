import test from 'node:test'
import assert from 'node:assert/strict'
import { template, rating, validate } from '../src/model.ts'

// Synthetic input only. No declarations here refer to actual files.
function sample() {
  const r = structuredClone(template)
  r.mode = 'review'
  r.evidence = ['E01']
  Object.assign(r.controls[0], { state: 'observed', evidenceIds: ['E01'], observation: 'Synthetic text' })
  Object.assign(r.controls[4], { state: 'unknown', limitation: 'Synthetic gap' })
  return r
}

test('empty template, valid review and all nine matrix cells', () => {
  assert.equal(validate(template).evidence.length, 0)
  assert.equal(rating(template.controls[0]), 'Unrated')
  const r = sample()
  r.controls[0].observation = 'Synthetic GET /posts/1'
  assert.equal(validate(r).controls.filter(c => c.state !== 'pending').length, 2)
  assert.deepEqual([1,2,3].flatMap(likelihood => [1,2,3].map(impact => rating({ likelihood, impact }))),
    ['Low','Low','Medium','Low','Medium','High','Medium','High','High'])
})

test('invalid references, fields, states, text and ratings', () => {
  for (const change of [
    r => { r.api = 'Other' }, r => { r.version = '1' }, r => { r.mode = 'template' },
    r => { r.extra = true }, r => { r.controls.pop() }, r => { r.controls[5] = r.controls[0] },
    r => { r.evidence = [] }, r => { r.evidence.push('E01') }, r => { r.evidence.push('E05') },
    r => { r.controls[1].evidenceIds = ['E01'] }, r => { r.controls[4].limitation = ' ' },
    r => { r.controls[3].state = 'expected' }, r => { r.controls[3].state = 'na' },
  ]) {
    const r = sample()
    change(r)
    assert.throws(() => validate(r))
  }
  for (const patch of [
    { label: 'Other' }, { extra: true }, { state: 'constructor' }, { observation: ' ' },
    { evidenceIds: [] }, { evidenceIds: ['E01','E01'] }, { action: 123 },
    { observation: 'a'.repeat(501) }, { scenario: '<b>markup</b>' }, { limitation: 'https://invalid.example' },
    { action: 'private/notes.txt' }, { observation: 'sessionid=example' }, { limitation: 'fake@example.invalid' },
    { likelihood: 1 }, { likelihood: 1, impact: 2 }, { likelihood: 1.5, impact: 2, scenario: 'x', action: 'y' },
  ]) {
    const r = sample()
    Object.assign(r.controls[0], patch)
    assert.throws(() => validate(r))
  }
})
