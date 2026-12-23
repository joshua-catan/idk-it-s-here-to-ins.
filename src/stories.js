// Each pair follows two objects in one illustration. The first sentence
// can be replaced with a more specific acknowledgment from the writing screen.
const stories = {
  stay: [
    [8, 'Bridge', 'Koi',
      "When you're afraid of losing someone, asking them to stay can feel like the only way to hold on. Look at the bridge for a moment. How often do you feel like you're the one crossing the whole distance?",
      "See those two fish drifting side by side? Maybe what you long for is a moment when you can stop reaching and feel someone reach back. It's okay to want that kind of closeness."],
    [2, 'Bench', 'Duck',
      "When someone matters to you, the thought of them leaving can make you search for the perfect words to keep them close. There's room on that bench. You can sit here without having to find those words.",
      "Let's watch the ducks together for a minute. Maybe what you wanted all along was for someone to sit down beside you because they wanted to be there. That's a very human thing to want."],
  ],
  illness: [
    [7, 'Chair', 'Window',
      "It's hard to see someone you love unwell. Pull up that chair for a minute. Even the hours spent waiting for news can take a lot out of you.",
      "Watch the rain run down the glass. A moment to yourself can sit right alongside your concern for them. I hope someone asks how you're holding up, too."],
  ],
  unreturned: [
    [1, 'Wave', 'Lantern',
      "It hurts to care for someone and wonder why they don't feel the same. Let's sit by the waves. You can take a moment to miss what you hoped would happen.",
      "See the lantern by the water? There's room in that circle of light for you just as you are. You can let yourself be sad without picking yourself apart."],
  ],

  'Worn out': [
    [0, 'Slippers', 'Cat',
      "It's a long way home when you're running on empty. See those slippers waiting by the bed? Imagine getting to take off everything you've had to be for people today.",
      "The cat has claimed the best spot on the blanket. There's just enough room beside it for you. If all you do with the rest of tonight is rest, that sounds like time well spent."],
    [7, 'Chair', 'Window',
      "It sounds like you could use a place where nobody needs anything from you. I found this chair by the window. Let the back of it take some of your weight.",
      "Look at the rain on the other side of the glass. Out there, the whole street can hurry home. In here, you can take as long as you like to finish one page."],
  ],
  'Grieving a loss': [
    [11, 'Star chart', 'Candle',
      "I'm sorry you've lost someone you love. Look at all those tiny marks on the star chart. If it feels right, pick one for a moment with them you'd like to keep.",
      "I'll leave this candle burning for a while. You can remember them just as they were on an ordinary afternoon. We can sit quietly here if remembering feels too tender today."],
    [13, 'Vinyl', 'Headphones',
      "I'm so sorry for your loss. A song can bring someone back to mind before you even know what's playing. Maybe there's one on that shelf that holds a whole afternoon for you.",
      "We can leave the headphones hanging right there. You get to choose when you're ready to hear that song again. The love in that memory will still be yours whenever you come back to it."],
  ],
  'Hard to say': [
    [7, 'Books', 'Fireplace',
      "There are things we can barely say to ourselves. See those books with their covers closed? You get to keep some pages private, even with people you love.",
      "Come a little closer to the fire. If you wanted company, you could start with just “Can you sit with me for a bit?” Someone can be there for you before they know the whole story."],
    [1, 'Wave', 'Lantern',
      "It can feel lonely to keep something painful to yourself. Listen to the water for a minute. You can let a sentence come to mind and let it go again.",
      "That lantern lights a few steps of sand. If you ever want to tell someone, one small piece is enough to start. You get to pause there and see how it feels to be heard."],
  ],
  'Under pressure': [
    [4, 'Backpack', 'River',
      "It's tiring to feel like you should be further along by now. See the pack beside the trail? Let's set it down long enough to feel how much you've been carrying.",
      "From here you can see where the river bends. There's a whole stretch of it hidden behind those rocks. For tonight, try picking just the next thing within reach, even if that's asking for a hand."],
    [3, 'Train', 'Telescope',
      "It's hard to slow down when you feel like you're falling behind. Look at that train crossing the city. Every lit window has a different destination.",
      "Imagine turning that telescope toward a place you'd like to go. Would you still choose it if nobody else could see you arrive? You deserve a little time to work out what you want for yourself."],
  ],
  'Work or school': [
    [0, 'Computer', 'Lamp',
      "Some days the work follows you home. Even when the screen goes dark, you can still see the thing you got stuck on. Let's save your place here for tonight.",
      "See the little lamp by the bed? It gives you just enough light for a few pages of something you chose yourself. I hope there's a part of this evening that belongs entirely to you."],
    [7, 'Books', 'Window',
      "I wonder how many hours you've put in that nobody else saw. Look at the books piled up here. Even the chapters you had to read twice count toward what you know now.",
      "Let's turn toward the window while the rain comes down. If someone you cared about had a day like yours, what would you say to them? Try keeping a little of that kindness for yourself."],
  ],
  'Someone close': [
    [8, 'Bridge', 'Koi',
      "It hurts when things feel unsettled with someone you care about. We can stop on this side of the bridge. You have time to work out what you want to say.",
      "Watch the fish slip under the bridge. While we wait for them to come around again, think of one thing you wish someone understood about your side. That matters too."],
    [1, 'Wave', 'Lantern',
      "Sometimes you replay the same conversation all the way home. Let's give the waves a turn. Listen for the little pause after the water pulls away.",
      "I brought a light for the walk back. If you're trying to find the perfect reply tonight, you can leave a draft unfinished. Tomorrow you might know a little more about what you need."],
  ],
  'Feeling lonely': [
    [2, 'Bench', 'Duck',
      "I wish somebody had asked how you were doing a little sooner. There's a spot on that bench with a view of the pond. I'll take the other end.",
      "See the duck making little circles in the water? I like having someone to point things out to. I hope you get more of that easy kind of company, where it's okay to be quiet together."],
    [10, 'Campfire', 'Guitar',
      "It's possible to spend all day around people and still feel alone. Come sit by the fire. I saved you the spot where the smoke won't reach you.",
      "There's a guitar leaning against the tree. Maybe there's a song you'd like to share with someone. Sending it with a little “this made me think of you” can be a way to open a door."],
  ],
  'Too much at once': [
    [6, 'School of fish', 'Bubbles',
      "It's hard to know where to begin when everything needs you at once. See all the fish changing direction? Let's give our eyes one small thing to follow.",
      "Pick a bubble and stay with it until it disappears. For a few seconds, that was the only thing you needed to do. What's one thing that could make the next few minutes easier?"],
    [4, 'Backpack', 'Cabin',
      "That sounds like a lot for one person. Imagine emptying that pack onto the ground. Which things really have to go back in before tomorrow?",
      "See the lights in the cabin? Imagine someone there asking what they can take off your hands. If an answer came to mind, maybe that's a good place to ask for help."],
  ],
  'Missing someone': [
    [13, 'Vinyl', 'Headphones',
      "Sometimes you miss a person most when something good happens and you want to tell them. Look through the records with me. Which one would you play for them?",
      "I like the idea of sharing a pair of headphones, one ear each. If a memory comes back with the music, you can stay with it for a while. I'll wait here with you."],
    [11, 'Telescope', 'Candle',
      "Missing someone can make the evenings feel especially long. Let's look through the telescope for a minute. What would you want to show them if they were beside you?",
      "There's a candle on the desk. You could sit here and think of one ordinary thing you'd like to tell them about today. Sometimes it helps just to put it into words."],
  ],
  'Something else': [
    [15, 'Lantern', 'Aurora',
      "Whatever brought you here, I'm glad you took a minute for yourself. There's a little lantern beside the cabin. We can stand close enough to warm our hands.",
      "Look up at the color spreading over the mountains. We can watch for a while without trying to make sense of the day. You deserve some quiet even while things are still unresolved."],
    [9, 'Mug', 'Croissant',
      "I'm sorry today has been hard. I found a warm spot for us near the oven. Imagine wrapping both hands around that cup and letting your shoulders drop.",
      "They've just put a fresh batch on the counter. Let's split one while the middle is still warm. I hope the next person you meet offers you a little kindness without asking you to explain why you need it."],
  ],
}

export function storyFor(concern, previous) {
  const paths = stories[concern.story ?? concern.label]
  const options = paths.length > 1 ? paths.filter(([id]) => id !== previous) : paths
  const [id, first, second, start, end] = options[Math.floor(Math.random() * options.length)]
  if (concern.story) return { id, stops: [[first, start], [second, end]] }
  if (concern.opening && concern.label === 'Work or school') {
    const pause = id === 7
      ? "Let's leave a bookmark in those pages. You can come back to them when you're ready."
      : "See the screen glowing in the corner? For the next minute, there's nothing you need to check."
    return { id, stops: [[first, concern.opening + ' ' + pause], [second, end]] }
  }
  const opening = concern.opening ? start.replace(/^[^.]+[.]/, concern.opening) : start
  return { id, stops: [[first, opening], [second, end]] }
}
