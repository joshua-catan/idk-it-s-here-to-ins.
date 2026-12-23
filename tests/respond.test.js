import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as ort from 'onnxruntime-web'
import { createEncoder } from '../src/encoder.js'
import { responseFor } from '../src/respond.js'
import { responses } from '../src/responses.js'
import { concerns } from '../src/messages.js'

const read = file => readFileSync('public/minilm/' + file)
const examples = JSON.parse(read('examples.json'))

test('every response has indexed examples, a valid topic and a 3-5 sentence note', () => {
  for (const response of responses) {
    assert.ok(concerns.some(c => c.label === response.theme))
    for (const text of response.examples) assert.equal(examples[text].length, 384)
    assert.ok([3,4,5].includes(response.note.message.match(/[.?!]”?(?= |$)/g)?.length), response.note.title)
  }
})

test('MiniLM relates new wording to notes and respects explicit topic choices', async () => {
  const encode = await createEncoder(ort, read('model_quantized.onnx'),
    JSON.parse(read('tokenizer.json')), JSON.parse(read('tokenizer_config.json')))
  for (const [text, title] of [
    ['I sent out dozens of job applications and nobody ever calls me for an interview', 'The waiting wears on you.'],
    ['My dad passed away yesterday', "The things you'd tell them."],
    ['I am pressured by life', 'A little breathing room.'],
    ['I feel exhausted because I always have to be the strong one', 'Who looks after you?'],
    ['I miss my dog', 'What you miss matters.'],
  ]) {
    const vector = await encode(text)
    const scores = {}
    for (const [example, reference] of Object.entries(examples)) {
      scores[example] = vector.reduce((sum, value, i) => sum + value * reference[i], 0) / 10000
    }
    const result = responseFor(text, '', scores)
    assert.equal(result.draw().title, title, text)
    assert.equal(responseFor(text, 'Hard to say', scores).label, 'Hard to say')
    assert.ok(!JSON.stringify(result).includes(text))
  }
})

test('unavailable model keeps the local fallback working', () => {
  assert.equal(responseFor('I lost my job', '', null).label, 'Work or school')
  assert.equal(responseFor('', 'Worn out', null).label, 'Worn out')
})


test('asking someone to stay gets the same subject in both scenes and the note', async () => {
  const { pickJourney } = await import('../src/maps.js')
  for (const words of ['why I need to beg people to stay', 'I keep begging them not to leave me']) {
    for (const scores of [null, { 'I have a big exam tomorrow and I am nervous': .99 }]) {
      const result = responseFor(words, '', scores)
      assert.equal(result.story, 'stay')
      assert.match(result.draw().message, /want them to stay/)
      const { objects } = pickJourney(result)
      assert.equal(objects.length, 2)
      for (const object of objects) assert.ok(object.radius && object.script)
      assert.match(objects[0].script, /stay|leaving/)
      assert.match(objects[1].script, /reach back|beside you/)
    }
  }
})

test('unmatched thoughts go straight to a complete story and quote', async () => {
  const { pickJourney } = await import('../src/maps.js')
  for (const scores of [null, {}, { 'I have anxiety': .2 }]) {
    const reply = responseFor('something I cannot describe', '', scores)
    assert.equal(reply.draw().title, 'A little room.')
    assert.ok(pickJourney(reply).objects.every(item => item.script && item.radius))
  }
})

test('clear details survive offline', () => {
  assert.equal(responseFor("I'm tired", '', null).draw().title, 'A place to rest.')
  assert.equal(responseFor('My mother is sick', '', null).story, 'illness')
  assert.equal(responseFor('I am anxious', '', null).draw().title, 'Here for a minute.')
})
