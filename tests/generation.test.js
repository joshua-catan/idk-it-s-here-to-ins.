import assert from 'node:assert/strict'
import test from 'node:test'
import { pickJourney } from '../src/maps.js'
import { composeReply } from '../src/composeReply.js'
import { parseReply } from '../src/replyFormat.js'

const output = {
  first: "You miss the way your brother would save you a seat. It was a small gesture. It meant someone expected you.",
  second: "That space at the table feels different now. Let someone you trust know which part you miss. You can keep it simple.",
  line1: "A chair can hold a whole memory.", line2: "A gesture can carry years of care.", line3: "Love lives in the details we notice.",
}

test('only complete, distinct and plain replies can be displayed', () => {
  assert.ok(parseReply(output))
  assert.equal(parseReply({ ...output, line1: output.first }), null)
  assert.equal(parseReply({ ...output, second: 'https://example.com' }), null)
  assert.equal(parseReply({ ...output, first: null }), null)
})

test('a hosted page passes the entire message to the browser model, without a server request', async t => {
  const text = 'I miss my brother saving me a seat at dinner, even though we still talk every day.'
  const saved = globalThis.location
  globalThis.location = { hostname: 'example.org' }
  let destroyed = false
  let sent
  let requests = 0
  t.mock.method(globalThis, 'fetch', async () => { requests++ })
  globalThis.LanguageModel = {
    availability: async () => 'available',
    create: async () => ({
      prompt: async prompt => { sent = JSON.parse(prompt); return JSON.stringify(output) },
      destroy: () => { destroyed = true },
    }),
  }
  t.after(() => {
    delete globalThis.LanguageModel
    if (saved) globalThis.location = saved
    else delete globalThis.location
  })
  const reply = await composeReply(text, '', new AbortController().signal)
  assert.equal(sent.message, text)
  assert.equal(requests, 0)
  assert.ok(destroyed)
  assert.equal(reply.draw().message, parseReply(output).quote)
  const trip = pickJourney(reply)
  assert.deepEqual(trip.objects.map(item => item.script), [output.first, output.second])
  assert.ok(!JSON.stringify(reply).includes(text))
})

test('immediate safety concerns bypass generation', async () => {
  const reply = await composeReply('I am in danger', '', new AbortController().signal)
  assert.equal(reply.captions, undefined)
  assert.ok(reply.draw().message)
})

test('an unavailable browser model uses a local reply without contacting localhost', async t => {
  let requests = 0
  t.mock.method(globalThis, 'fetch', async () => { requests++ })
  const saved = globalThis.location
  globalThis.location = { hostname: 'localhost' }
  t.after(() => {
    if (saved) globalThis.location = saved
    else delete globalThis.location
  })
  const reply = await composeReply('I keep begging them not to leave me', '', new AbortController().signal)
  assert.equal(requests, 0)
  assert.match(reply.draw().message, /stay/)
})

test('wanting someone to stay and wanting to leave lead to different replies', async () => {
  const { responseFor } = await import('../src/respond.js')
  const { personalize } = await import('../src/composeReply.js')
  const stay = responseFor('why I need to beg people to stay', '', null)
  const leaving = responseFor("I don't want him to stay. I feel guilty about leaving.", '', null)
  assert.equal(stay.story, 'stay')
  assert.notEqual(leaving.story, 'stay')
  const generic = parseReply(output)
  const corrected = personalize(stay, generic)
  assert.match(corrected.draw().message, /stay/)
  assert.equal(corrected.draw().generated, false)
  assert.equal(corrected.captions[0], stay.opening)
  const related = { ...generic, quote: 'You can want someone to stay. Your feelings matter. Your needs do too.' }
  assert.equal(personalize(stay, related).draw().message, related.quote)
})
