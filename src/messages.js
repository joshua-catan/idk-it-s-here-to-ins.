function messagePool(messages) {
  let remaining = []
  let last

  return function draw() {
    if (!remaining.length) remaining = [...messages]

    // Keep the last pick out of the first draw of the next round.
    const choices = remaining.filter(message => message !== last)
    last = choices[Math.floor(Math.random() * choices.length)] ?? remaining[0]
    remaining.splice(remaining.indexOf(last), 1)
    const [title, message] = last
    return { title, message }
  }
}

export const encouragement = messagePool([
  ["Keep a piece of today.", "An ordinary day can hold a moment worth keeping. Sometimes it's just the way a friend laughs. Years later, you can still hear it."],
  ["I'm glad you came by.", "The first ten minutes of a dream look a lot like fooling around. A crooked sketch. A few wrong notes. Give yourself those ten minutes."],
  ["One for the calendar.", "A little joy is worth planning for. Give it a place on the calendar. Let something you love have a say in the shape of your week."],
  ["Tell me the good bit.", "Some victories happen in empty rooms. You're the only one who saw how many tries it took. That makes you a fine person to celebrate with."],
  ["Look how far you've come.", "Somewhere in your ordinary day is a thing you once thought you couldn't do. These days you barely pause to do it. That's how quietly we grow."],
  ["Take the long way home.", "The long way home has its rewards. A window full of warm light. A song you get to hear all the way through."],
])

export const reassurance = messagePool([
  ["An ordinary day counts.", "There are days that give us very little to report. Then the sky turns pink on the walk home. Sometimes that's the part we keep."],
  ["Stay for the song.", "A song can take its time getting to the part you love. A day can, too. There's still a little evening left."],
  ["A little room for you.", "Somewhere between boiling the water and washing the cup, there's a cup of tea. Sit down for that part. It's yours."],
  ["Somewhere in the middle.", "A laugh at lunch and a heavy heart at sunset can belong to the same day. Both were real. You can keep the laugh."],
  ["I'm glad we got this minute.", "One by one, the windows light up across the lake. Behind each one, someone is setting something down. You can set yours down here."],
])

export const comfort = messagePool([
  ["I'll sit with you.", "Some days the brave part is getting through the front door. Some days it's opening it. Either way, you made it here."],
  ["There's time.", "A hard day can keep talking long after it's over. You can let the last word be yours. Enough for tonight."],
  ["You can be honest here.", "It takes courage to let an honest answer out. Even a small one. Especially when you've spent all day saying you're fine."],
  ["Let's leave the light on.", "A lantern shows a few boards of the dock at a time. That's enough light to find a seat. Tomorrow we can look for the shore."],
  ["A soft landing.", "Think of the kindness you'd offer a friend who came home feeling like this. Keep a little for yourself. You're someone you love, too."],
])

export const concerns = [
  {
    label: 'Work or school',
    draw: messagePool([
      ["Save your place.", "A bookmark is a small promise. I'll come back to this. Today, it also means I can rest."],
      ["One hard day.", "A single mark fits in a little box. The hours you gave it would fill a whole calendar. Count those, too."],
      ["After hours.", "The workday ends twice. Once when you close the door. Once when you give yourself permission to leave it closed."],
    ]),
  },
  {
    label: 'Someone close',
    draw: messagePool([
      ["Your side matters.", "Two people can stand in the same rain and feel a different cold. Your side of the story matters. Even when you love the other person."],
      ["Before you hit send.", "An unsent message has a purpose. It lets you hear yourself first. Sometimes that's the person who needed to listen."],
      ["I hear you.", "Sometimes the truest sentence comes to you on the walk home. You can still say it tomorrow. Your turn to speak hasn't expired."],
    ]),
  },
  {
    label: 'Feeling lonely',
    draw: messagePool([
      ["I saved you a seat.", "A place at the table means more when someone saved it for you. You deserve that small, ordinary welcome. There's room here."],
      ["A small hello.", "A whole friendship can begin with a very small hello. Sometimes it's a song sent across town. Sometimes it's a seat offered beside you."],
      ["The quiet can feel loud.", "There's a particular joy in someone remembering how you take your tea. I hope you find people who learn the little things. You're worth knowing that well."],
    ]),
  },
  {
    label: 'Too much at once',
    draw: messagePool([
      ["Let's set a few things down.", "Paper can hold a worry overnight. Put it down in a few untidy words. Let the page stay up with it."],
      ["One corner is enough.", "When the whole room feels impossible, clear a spot to sit. A little room to breathe is a real beginning. You can start from there."],
      ["You can ask for a hand.", "Two hands can pass a weight between them. That's one reason we reach for each other. You can ask before your arms give out."],
    ]),
  },
  {
    label: 'Missing someone',
    draw: messagePool([
      ["There's room for them here.", "Sometimes a whole person comes to mind in the way they said your name. A tiny sound. A world of being known."],
      ["A song can do that.", "A song can keep an afternoon safe for years. Press play and there's the weather, the room, the person. You get to decide when to listen."],
      ["Something you still carry.", "One day you hear their favorite expression come out of your own mouth. For a second, you smile the same way they did. Love leaves little echoes."],
    ]),
  },
  {
    label: 'Worn out',
    draw: messagePool([
      ["You can clock out.", "There's a whole person underneath all the things you get done. That person gets hungry, gets tired, needs a little tenderness. Look after them tonight."],
      ["Today took a lot.", "Only you know how heavy the ordinary things were today. You got through them carrying all that extra weight. Give yourself credit for the part nobody saw."],
      ["A smaller tomorrow.", "A glass of water left by the bed is a small kindness sent ahead. Tomorrow you'll find it waiting. You can be on your own side that way."],
    ]),
  },
  {
    label: 'Grieving a loss',
    draw: messagePool([
      ["I wish you had more time.", "Grief can be as ordinary as having news to tell them. For one sweet second, you reach for the phone. Love remembers the number."],
      ["On days like this.", "The world went on with its Tuesday. Yours changed forever. Take the time you need to learn the shape of these new days."],
      ["You can smile, too.", "You can laugh in the middle of missing them. The love is still there when the laughter fades. It was there while you were laughing, too."],
    ]),
  },
  {
    label: 'Hard to say',
    draw: messagePool([
      ["You decide how much.", "You can ask for a hand without telling the whole story. A few words can open the door. You decide how far."],
      ["You found a beginning.", "Some truths begin as a whisper you can barely hear yourself. Let it be quiet. It still counts as finding your voice."],
      ["There's no rush.", "The first person you tell can be the one who makes it easiest to speak. You get to choose. You get to pause."],
    ]),
  },
  {
    label: 'Under pressure',
    draw: messagePool([
      ["Your life has its own pace.", "Think of something you learned slowly and now do without thinking. There was a time you needed patience with that, too. Give yourself some here."],
      ["A question for tomorrow.", "Imagine nobody could see you arrive. Where would you still want to go? That answer deserves a place in your plans."],
      ["There's still time.", "You can miss the life you pictured by this age. You can also be curious about the life still taking shape. Both feelings can walk home with you."],
    ]),
  },
  { label: 'Something else', draw: comfort },
]
