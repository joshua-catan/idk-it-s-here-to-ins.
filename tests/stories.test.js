import { test } from 'node:test'
import assert from 'node:assert/strict'
import { suggestTheme, personalLine, needsSupport } from '../src/thoughts.js'
import { pickJourney } from '../src/maps.js'
import { concerns } from '../src/messages.js'

test('selects a story from common check-ins', () => {
  for (const [words, expected] of [
    ['I am tired after work', 'Worn out'],
    ['I can’t tell anyone, even my parents', 'Hard to say'],
    ['I feel pressured to keep up', 'Under pressure'],
    ['My dad passed away and I miss him', 'Grieving a loss'],
    ['I lost my job', 'Work or school'],
    ['I miss my friend', 'Missing someone'],
    ['Pagod na ako', 'Worn out'],
    ['', 'Something else'],
  ]) assert.equal(suggestTheme(words), expected)
})

test('only identifies a loved one when the connection is explicit', () => {
  assert.match(personalLine('Grieving a loss', 'My dad died'), /dad/)
  assert.equal(personalLine('Grieving a loss', 'I was with my mom at the funeral'), undefined)
  assert.equal(needsSupport("I can't stay safe"), true)
})

test('each topic has two different scenes with two valid stops and a closing note', () => {
  const check = message => assert.ok([3,4,5].includes(message.match(/[.?!]”?(?= |$)/g)?.length), message)
  for (const topic of concerns) {
    const first = pickJourney(topic)
    const second = pickJourney(topic)
    assert.notEqual(first.scene.id, second.scene.id)
    for (const trip of [first, second]) {
      assert.equal(trip.objects.length, 2)
      for (const focus of trip.objects) {
        assert.ok(focus.radius > 0, trip.scene.name)
        check(focus.script)
      }
    }
    for (let i = 0; i < 5; i++) check(topic.draw().message)
  }
})

