import { instructions, promptFor, replySchema, parseReply } from './replyFormat.js'
import { responseFor, scoreThought } from './respond.js'
import { needsSupport } from './thoughts.js'

async function browserReply(text, choice, signal) {
  const api = globalThis.LanguageModel
  if (!api || await api.availability() !== 'available') return null
  const session = await api.create({
    signal, initialPrompts: [{ role: 'system', content: instructions }],
  })
  try {
    const json = await session.prompt(promptFor(text, choice), { responseConstraint: replySchema, signal })
    return JSON.parse(json)
  } finally {
    session.destroy()
  }
}

// If the model drops the central detail, keep the selected story's opening
// and quote as anchors. Only supplement the generated text for that topic.
const anchors = {
  stay: /\b(stay\w*|leav\w*|beg\w*|plead\w*|abandon\w*|manatili|iwan)\b/i,
  illness: /\b(ill\w*|sick\w*|health|hospital\w*|unwell|sakit)\b/i,
  unreturned: /\b(reject\w*|unrequited|same way|feelings|love|like you back)\b/i,
}

export function personalize(base, result) {
  if (!result) return base
  const anchor = anchors[base.story]
  const captions = [result.first, result.second]
  let quote = result.quote
  if (anchor && !anchor.test(result.first)) captions[0] = base.opening
  if (anchor && !anchor.test(quote)) quote = base.draw().message
  const note = { title: 'A note from Pax64', generated: quote === result.quote, message: quote }
  return { label: base.label, story: base.story, captions, draw: () => note }
}

export async function composeReply(text, choice, signal) {
  if (!text.trim() || needsSupport(text)) return responseFor(text, choice)
  // Pick illustration locations independently of drafting the response.
  const scoring = scoreThought(text, signal)
  const timeout = AbortSignal.any([signal, AbortSignal.timeout(60000)])
  const result = parseReply(await browserReply(text, choice, timeout).catch(() => null))
  const base = responseFor(text, choice, await scoring)
  signal.throwIfAborted()
  return personalize(base, result)
}
