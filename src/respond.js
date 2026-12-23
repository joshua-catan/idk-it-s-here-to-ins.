import { responses } from './responses.js'
import { concerns } from './messages.js'
import { needsSupport, personalLine, suggestTheme } from './thoughts.js'

// End the worker after each check-in so its memory, including the visitor's
// input, is released. The browser can cache the static model assets.
export function scoreThought(text, signal) {
  return new Promise(resolve => {
    let worker
    const finish = result => {
      worker?.terminate()
      clearTimeout(timer)
      signal.removeEventListener('abort', cancel)
      resolve(result)
    }
    const cancel = () => finish(null)
    const timer = setTimeout(cancel, 12000)
    signal.addEventListener('abort', cancel, { once: true })
    try {
      worker = globalThis.paxMedia?.worker
        ? new Worker(globalThis.paxMedia.worker)
        : new Worker(new URL('./match.worker.js', import.meta.url), { type: 'module' })
      worker.onmessage = event => finish(event.data)
      worker.onerror = cancel
      worker.postMessage(text)
    } catch {
      cancel()
    }
  })
}

// A clear phrase can identify a situation even when the model hasn't loaded.
// Keep specific situations ahead of single feelings like "tired".
const cues = [
  ['Someone who chooses you.', /\b(beg\w*|plead\w*|ask\w*|convinc\w*|chasing|fight\w*|wish|want|takot|makaawa|nakikiusap)\b.{0,90}\b(stay|not to leave|keep .{1,22}in my life|manatili|iwan)\b|\bstay\b.{0,50}\b(beg\w*|plead\w*|ask\w*)\b/],
  ['Beside them.', /\b(mom|mum|mother|dad|father|parents?|family|grand\w+|friend|brother|sister|wife|husband|loved one|someone i love|nanay|tatay)\b.{0,35}\b(sick|ill|hospital\w*|unwell|cancer|may sakit)\b/],
  ['Wanting to be chosen.', /\b(crush.{0,24}reject\w*|unrequited|one sided love|doesn'?t (love|like) me (back|anymore)|does not (love|like) me back)\b/],
  ['The hours you shared.', /\b(broke up|break ?up|dumped me|naghiwalay)\b/],
  ['Take your time deciding.', /\b(cheated on|betrayed me|lied to me)\b/],
  ['You still have your skills.', /\b(lost my job|got fired|was fired|laid off)\b/],
  ['The work stays with you.', /\b(failed|flunked|didn'?t pass|low score|bad grades?)\b.{0,40}\b(exam\w*|tests?|finals?|quiz|class|school)\b/],
  ['For the quiet hours.', /\b(can'?t sleep|cannot sleep|lie awake|insomnia|di makatulog)\b/],
  ['Who looks after you?', /\b(the strong one|taking care of (everyone|everybody)|always there for everyone)\b/],
  ['A more honest answer.', /\b(pretend\w*|fake a smile|hide my sadness)\b/],
  ['A place to begin.', /\b(can'?t|cannot|afraid to|scared to|hard to) (open up|tell|confide|talk to|share)|di ko masabi/],
  ['While you wait.', /\b(left me on read|leaving me on read|no one replies|waiting for a reply)\b/],
  ['Here for a minute.', /\b(anxiety|anxious|panic attacks?|overthinking)\b/],
  ['Give yourself a fair hearing.', /\b(worthless|not good enough|not enough for|self doubt)\b/],
  ['A place to rest.', /\b(tired|exhausted|worn out|drained|pagod|no energy)\b/],
]

const broadQuotes = {
  'Worn out': 'A place to rest.',
  'Grieving a loss': "The things you'd tell them.",
  'Too much at once': 'Make the next hour smaller.',
  'Under pressure': 'A little breathing room.',
  'Feeling lonely': 'A familiar face.',
  'Hard to say': 'A place to begin.',
  'Missing someone': 'What you miss matters.',
}

function match(item, opening) {
  return {
    label: item.theme, story: item.story,
    opening: item.theme === 'Grieving a loss' && opening ? opening : item.opening,
    draw: () => item.note,
  }
}

export function responseFor(text, choice, scores) {
  const words = text.trim().toLowerCase().replaceAll('’', "'").replace(/[-\s]+/g, ' ')
  const suggested = suggestTheme(words)
  const theme = choice || suggested
  const topic = concerns.find(item => item.label === theme)
  if (!words) return topic
  if (needsSupport(words)) return concerns.find(item => item.label === 'Something else')
  const opening = theme === suggested ? personalLine(theme, words) : undefined

  // A confirmed loss and a visitor's own selection take precedence.
  const wantsToLeave = /\b(don't|dont|do not|never|no longer) want .{0,30}stay\b|\b(i want|i need|i have) to leave\b/.test(words)
  const candidates = responses.filter(item =>
    (!choice || item.theme === choice) &&
    !(item.story === 'stay' && wantsToLeave) &&
    (item.theme === 'Grieving a loss') === (theme === 'Grieving a loss') &&
    (!item.requires || item.requires.test(words)))
  const byTitle = title => candidates.find(item => item.note.title === title)
  const cue = cues.find(([title, pattern]) => pattern.test(words) && byTitle(title))
  const direct = cue && byTitle(cue[0])
  if (direct?.story) return match(direct, opening)

  const ranked = candidates.map(item => ({
    item,
    score: Math.max(...item.examples.map(example => scores?.[example] ?? 0))
      + (item.theme === suggested ? .04 : 0)
      + (item === direct ? .09 : 0),
  })).sort((a, b) => b.score - a.score)
  const best = ranked[0]
  if (best?.score >= .55 && best.score - (ranked[1]?.score ?? 0) >= .025) {
    return match(best.item, opening)
  }
  const fallback = direct || byTitle(broadQuotes[theme])
  if (fallback) return match(fallback, opening)
  // A broad match still gets a complete story, even if the model timed out.
  if (theme === 'Something else') {
    return {
      label: theme,
      opening: "Whatever today took out of you, this next minute is yours.",
      draw: () => ({
        title: 'A little room.',
        message: "You can leave a hard day unfinished. The questions will keep until morning. Tonight, give yourself the same tenderness you would give someone you love.",
      }),
    }
  }
  return { ...topic, opening }
}
