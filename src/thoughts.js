// Priority matters for overlapping thoughts, such as missing a parent who died.
// Only a theme and a hand-written line leave the writing screen.
const themes = [
  ['Grieving a loss', /\b(grief|grieving|bereavement|died|dead|death|funeral|passed (away|on)|lost ((my|our) (mom|mother|mum|dad|father|parents?|grand\w+|wife|husband|partner|brother|sister|son|daughter|child|baby|friend|best friend|cat|dog|pet)|a loved one|someone)|heaven|gone forever|rip|rest in peace|pumanaw|namatay|sumakabilang buhay)\b/],
  ['Hard to say', /\b(can'?t|cannot|couldn'?t|afraid to|scared to|hard to|don'?t know how to|unable to) (open up|talk|tell|say|share|explain|confide)|\b(bottled up|keep (it|this|everything) (inside|to myself)|nobody knows|secret|no one to tell|pretend(ing)?|fake a smile|di ko masabi)\b/],
  ['Missing someone', /\b(miss(ing)? (my|them|him|her|someone|you|us)|long distance|far away|homesick|miss ko)\b/],
  ['Someone close', /\b(broke up|break ?up|heartbro\w+|relationship|argument|argued|fight(ing)?|fought|betray\w*|cheat\w*|dumped|left me|iniwan|naghiwalay)\b/],
  ['Under pressure', /\b(pressur\w*|expectations?|expect\w* (me|so much)|disappoint\w*|behind|keep up|not (good )?enough|money|debt|rent|bills?|afford|financial\w*|future|failure|worthless|pabigat|kulang)\b/],
  ['Worn out', /\b(tired|exhaust\w*|drained|weary|fatigue\w*|burn(t|ed)? ?out|worn out|sleep\w*|rest|no energy|pagod\w*|nakakapagod)\b/],
  ['Feeling lonely', /\b(lonely|loneliness|alone|isolated|ignored|left out|unloved|invisible|nobody|no one|no friends|mag isa|malungkot)\b/],
  ['Work or school', /\b(work\w*|office|boss|job|career|layoff|fired|school|class|stud(y|ies|ying)|college|university|tests?|exam\w*|grades?|assignments?|deadlines?|thesis|failed|trabaho|aral)\b/],
  ['Too much at once', /\b(overwhelm\w*|too much|everything|anxi\w*|panic\w*|stress\w*|worri\w*|worry\w*|overthink\w*|scared|afraid|lost|too many|sobra)\b/],
  ['Someone close', /\b(mom|dad|mother|father|family|parents?|friends?|wife|husband|partner|girlfriend|boyfriend|gf|bf|kapatid|pamilya)\b/],
]

const normalize = text => text.toLowerCase().replaceAll('’', "'").replace(/[-\s]+/g, ' ').trim()

export function suggestTheme(text) {
  const words = normalize(text)
  return themes.find(([, pattern]) => pattern.test(words))?.[0] ?? 'Something else'
}

export function needsSupport(text) {
  return /\b(suicid\w*|self harm\w*|kill myself|end (it all|my life)|hurt myself|want to die|wanna die|don'?t want to (live|be alive|wake up)|can'?t stay safe|unsafe|in danger|magpakamatay|ayoko na mabuhay)\b/.test(normalize(text))
}

const details = {
  'Under pressure': [
    [/\b(debt|money|rent|bills?|financial\w*|afford)\b/, "It's hard to switch off when you're doing sums in your head just to get through the month."],
    [/\b(parents?|family|mom|dad)\b/, "It's hard to hear what you want for yourself when you're worried about letting your family down."],
    [/\b(behind|keep up|everyone else)\b/, "It hurts to watch people reach the things you hoped you'd have by now."],
  ],
  'Grieving a loss': [
    [/\b(dog|cat|pet|puppy|kitten)\b/, "Losing a pet can change the sound of a whole house."],
    [/\b(mom|mother|mum|mama|nanay)\b/, "I'm so sorry about your mom."],
    [/\b(dad|father|papa|tatay)\b/, "I'm so sorry about your dad."],
    [/\b(grandma|grandmother|lola)\b/, "I'm so sorry about your grandmother."],
    [/\b(grandfather|grandpa|lolo)\b/, "I'm so sorry about your grandfather."],
  ],
  'Hard to say': [
    [/\b(family|parents?|loved ones|mom|dad)\b/, "Even with the people you love, finding the first words can feel impossible."],
    [/\b(pretend\w*|smile|fake)\b/, "It takes so much energy to keep smiling when you're hurting."],
  ],
  'Worn out': [
    [/\b(sleep\w*|awake|insomnia)\b/, "It's a lonely feeling to be worn out and still wide awake."],
    [/\b(work\w*|shift|job)\b/, "Some shifts stay in your shoulders long after you've clocked out."],
  ],
  'Work or school': [
    [/\b(exam\w*|tests?|grades?)\b/, "A grade can feel like a verdict when you've given it everything you had."],
    [/\b(fired|lost my job|laid off)\b/, "Losing a job can make tomorrow feel very uncertain."],
  ],
  'Someone close': [
    [/\b(broke up|break ?up|heartbro\w*|dumped|left me)\b/, "After a breakup, even the little things can hurt, like reaching for your phone out of habit."],
  ],
}

export function personalLine(theme, text) {
  const words = normalize(text)
  if (theme === 'Grieving a loss') {
    // Avoid guessing who died from a relative mentioned elsewhere.
    const person = words.match(/\blost (?:my|our) (\w+)\b|\b(?:my|our) (\w+) (?:has |just |recently )*(?:passed away|died)\b/)
    const subject = person?.[1] || person?.[2]
    return subject && details[theme].find(([pattern]) => pattern.test(subject))?.[1]
  }
  return details[theme]?.find(([pattern]) => pattern.test(words))?.[1]
}
