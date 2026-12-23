import { media } from './media.js'
import { storyFor } from './stories.js'

const reflections = {
  "TV": ["See that pixel heart? Who would you send a little love to today?","That little heart is for you. You can switch off the noise for a while."],
  "Headphones": ["What would be the first song on your adventure playlist?","You can turn down the outside world for a while."],
  "Computer": ["What would you make if you opened a blank file right now?","Save your work. Close the tabs. The rest can wait."],
  "Bed": ["What would make tonight feel like a really good end to the day?","You never have to earn a good rest."],
  "Cat": ["Where is your favorite sunny spot?","Stretch out beside this cat. Nothing is expected of you."],
  "Slippers": ["Where would those bunny feet take you on a lazy Sunday?","Slip into something soft. It's okay to stay in today."],
  "Globe": ["Where would you go with a free ticket?","Somewhere on this little planet, someone understands."],
  "Teddy bear": ["What childhood joy would you like to bring back?","Imagine a soft hug, if that would feel nice."],
  "Lamp": ["What small idea would you like to shine a light on?","Just enough light for this little corner. That's all we need."],
  "Books": ["What would you love to learn next?","You’re allowed to close the book for tonight."],
  "Potted plant": ["What changes when you give something daily attention?","Sometimes a different spot by the window helps."],
  "Chair": ["Who would you pull up a chair for?","There's a seat here for you, even on the difficult days."],
  "Chest": ["What memory would you tuck away for later?","Here's somewhere to leave a heavy thought for a while."],
  "Campfire": ["What idea would you like to keep alive?","Come sit by the fire. We can be quiet together."],
  "Moon": ["What would you like to remember from today?","The moon still belongs here when only a sliver shows."],
  "Guitar": ["What song makes you feel ready for anything?","Imagine someone playing your favorite song softly."],
  "Seashell": ["What memory would you bring home from the shore?","Hold this shell to your ear. Imagine the waves."],
  "Starfish": ["Which direction would you explore along this shore?","Even a star can spend a day resting on the sand."],
  "Sailboat": ["Where would you point the sails this year?","You can wait here for a kinder wind."],
  "Lighthouse": ["What's a goal that helps you find your bearings?","A little light can guide you when you can't see the whole coast."],
  "Palm": ["How would you spend an afternoon in that shade?","Let the palm sway. You can bend a little, too."],
  "Hat": ["Where would you wear this on a sunny day?","You can take off the hats you wear for everyone else."],
  "Lantern": ["Who could use a little light from you today?","Here’s a light to keep you company."],
  "Footprints": ["Look how far those steps go. Which step are you proudest of?","If the tide washes away the tracks, the walk still mattered."],
  "Blanket": ["What's your favorite way to make a place feel like home?","Imagine pulling this blanket up around your shoulders."],
  "Wave": ["What would you love to try the next time a chance comes by?","Let's watch one wave come in and go back out."],
  "Apple": ["What would you like to pick from the seeds you plant today?","An apple ripens in its own season. So can you."],
  "Bicycle": ["What has become easier with practice?","It’s okay to hop off and walk the bike."],
  "Kite": ["What could you try with a little help from the wind?","Loosen the string a little. You can let the wind do some work."],
  "Bench": ["Who would make good company on this bench?","We can sit here for a bit. No need to talk."],
  "Duck": ["What feels easier now than when you started?","Nobody sees all the paddling under the water. It still counts."],
  "Fountain": ["If you tossed a coin in, what would you wish for?","Imagine the sound of the water covering the noise for a minute."],
  "Bridge": ["What new connection could you make today?","Take one step onto the bridge whenever you're ready."],
  "Picnic basket": ["Who would you invite to a picnic this weekend?","Imagine someone packed all your favorites, just for you."],
  "Grapes": ["Each grape adds to the bunch. Which small efforts are adding up?","Pick one thing to handle. The rest can wait."],
  "Sunflower": ["What makes you turn toward the light?","If you can’t find sunshine today, we can sit here together."],
  "Tulip": ["What could you open up to this week?","It’s okay to stay closed until you feel safe."],
  "Tree": ["What have you grown from a small beginning?","Even on a busy day, there's shade here for you."],
  "Telescope": ["Which faraway goal looks closer than it used to?","You can look up without figuring out where to go."],
  "Train": ["What would be the next stop on your dream trip?","There will be another train. You can take your time."],
  "Star": ["Which little light helped you find your way?","Even a faint star is easy to love."],
  "Milkshake": ["What small win deserves whipped cream today?","Here's a little sweetness on a tough day."],
  "Flowers": ["Who could you surprise with a bunch of flowers?","These flowers are yours. You don't have to do anything for them."],
  "Satellite dish": ["What ideas are you picking up lately?","It's okay to tune out the noise of the city."],
  "Tower": ["What would you build one floor at a time?","There's no need to get to the top tonight."],
  "Boat": ["Who would you take along for a ride?","Float here for a minute. The lights look lovely from the water."],
  "Cake": ["What good moment deserves a celebration?","You can have a slice of joy on a difficult day."],
  "Deer": ["Stand still a moment. What do you notice now?","You can be gentle and still find your way through the woods."],
  "Backpack": ["Which skill do you take everywhere?","You can put the pack down before you get there."],
  "Map": ["What place nearby have you never explored?","You only need the next turn, not the whole route."],
  "Mountain": ["Which challenge looks exciting from here?","There’s no rule saying you have to reach the top today."],
  "Cable car": ["What would look different from way up there?","It's okay to get a lift up the hard part."],
  "Cabin": ["Who would you bring to this cozy hideaway?","Imagine a warm room waiting for you inside."],
  "Waterfall": ["What could you keep doing a little of each day?","Imagine the sound of falling water drowning out the noise."],
  "Flask": ["What would you bring to keep you going on a long hike?","Here's a good spot to stop for a sip."],
  "Log": ["Imagine the stories in those rings. What would this year say?","Here’s a seat on the trail. Stay as long as you need."],
  "Pine": ["Which part of you stays green through every season?","Let the branches shelter you for a while."],
  "River": ["Follow the current. Where would you like to go next?","The river finds room around the rocks. You can take a detour too."],
  "Daisy": ["Pick a petal in your imagination. What wish would you make?","You don’t have to decide anything while we sit among the daisies."],
  "Rainbow": ["Which bright surprise made you smile recently?","You don’t have to find a bright side to every storm."],
  "Castle": ["What would you put inside your castle in the sky?","Imagine a quiet room up there where nobody needs anything from you."],
  "Airplane": ["Which view would you want from a window seat?","Even long flights have a place to land."],
  "Compass": ["Which value helps you choose a direction?","Feeling lost is a good reason to stop and look around."],
  "Binoculars": ["What's one thing you're looking forward to?","It's okay if the future looks blurry from here."],
  "Sun": ["What gives you energy in the morning?","Imagine a warm patch of sunshine on your shoulders."],
  "Cloud": ["What shape do you see up there?","Let your thoughts drift by like clouds for a moment."],
  "Mug": ["What makes your favorite morning feel special?","Imagine the warmth of a mug between your hands."],
  "Lavender": ["Which scent takes you back to a happy place?","Imagine a faint scent of lavender in the breeze."],
  "Turtle": ["What would you happily work on for years?","You can tuck into your shell for a while."],
  "Jellyfish": ["What would you like to try at a slower pace?","Let yourself drift for a moment with the jellyfish."],
  "Reef fish": ["What color would you add to your surroundings?","Drift with the gentle current here."],
  "Treasure": ["Which everyday thing feels priceless to you?","You still have value when nobody sees it."],
  "Shipwreck": ["What could you give a second life to?","Look at all the life growing around something broken."],
  "Seahorse": ["What makes you wonderfully different?","You can hold on to something steady until the current eases."],
  "Ray": ["What skill feels effortless now after lots of practice?","Imagine gliding quietly through all that blue."],
  "Coral": ["Which little habit is growing into something bigger?","A reef takes years to grow. You can take your time."],
  "Bubbles": ["If you could send a wish to the surface, what would it be?","Watch a bubble float up. Let one thought float away with it."],
  "Seaweed": ["Where could a little flexibility help you?","You can move with the water and still stay rooted."],
  "Light": ["What bright spot did you notice today?","A small bit of light can reach surprisingly far down."],
  "School of fish": ["Who makes the journey more fun for you?","You can let someone else lead for a bit."],
  "Ladder": ["Which rung is just within reach?","Stay on this rung until you feel steady."],
  "Teapot": ["What do you have enough of to share?","You don’t have to keep pouring when you’re empty."],
  "Fireplace": ["What sparks your curiosity tonight?","Warm your hands here. Nothing needs fixing this minute."],
  "Open page": ["What would you write about this chapter?","You don’t need to know the ending yet."],
  "Hourglass": ["What would you love to do with a free hour?","You can let a little time pass without filling it."],
  "Ship": ["What would you take along on a long voyage?","You can leave some baggage on the dock."],
  "Window": ["What catches your eye outside today?","Let the rain take care of the silence."],
  "Fox": ["If the usual trail is blocked, where else could you explore?","There’s a quiet den nearby if you need to hide away."],
  "Blossom": ["What lovely moment would you like to remember?","A good moment can be brief and still matter."],
  "Koi": ["Which colors would you borrow from this pond?","Rest here and watch the ripples settle."],
  "Lotus": ["What are you proud of growing through?","You can float here above the muddy water for a bit."],
  "Bamboo": ["What keeps you steady while you grow?","Even tall bamboo leans in the wind."],
  "Gate": ["What new beginning would you welcome?","You can wait at the gate until you feel ready."],
  "Steps": ["Which step feels possible right now?","Take a seat on the steps. The path will still be here."],
  "Temple": ["Where do you go to feel clearheaded?","Imagine a pocket of quiet behind those doors."],
  "Croissant": ["Which layers of practice helped you get here?","Imagine the smell of a warm bakery on a quiet street."],
  "Baguette": ["What skill would you enjoy practicing by hand?","Even dough needs time to rest."],
  "Strawberry": ["What small treat would make today memorable?","You can enjoy something sweet even on a hard day."],
  "Whisk": ["What new combination would you love to try?","Mixed feelings are welcome here."],
  "Oven": ["What project deserves a little more time to develop?","You don't have to rush something that takes time."],
  "Jam": ["What sweet moment would you save in a jar?","Here's a spoonful of something kind for today."],
  "Rolling pin": ["What would you make from a fresh batch of dough?","Let up on the pressure a little. You're doing enough."],
  "Frying pan": ["What simple thing do you make really well?","One small meal is enough of a project for now."],
  "Tent": ["Where would you sleep under the stars?","Imagine a dry tent and a warm blanket waiting for you."],
  "Canoe": ["Who would you choose to paddle with?","Let the canoe coast between strokes."],
  "Squirrel": ["What little thing could you put aside for future you?","It’s okay to lean on what you’ve saved for days like this."],
  "Mushroom": ["Look what grew in the shade. Where have you surprised yourself?","Some things grow best away from the spotlight."],
  "Axe": ["Which big job could you split into smaller pieces?","You can leave the woodpile for another day."],
  "Galaxy": ["Which big question makes you curious?","There's room in this big sky for whatever you're feeling."],
  "Saturn": ["Which people are part of your orbit?","You can have a little space around yourself, too."],
  "Quill": ["What would the first line of your next story be?","You can leave a page blank tonight."],
  "Candle": ["Who brings warmth into your life?","One little light is enough to sit by."],
  "Star chart": ["What pattern are you starting to notice in your life?","You can leave some dots unconnected for now."],
  "Jupiter": ["What big idea keeps coming back to you?","Even a giant planet carries storms."],
  "Parrot": ["Which kind words are worth repeating?","Try saying something gentle to yourself, even very quietly."],
  "Monkey": ["What would you do today just for fun?","It's okay to hang out on this branch a little longer."],
  "Butterfly": ["Follow those wings. Where is curiosity pulling you?","Even a butterfly folds its wings to rest."],
  "Orchid": ["Which little detail makes you stop and look?","Something delicate can belong in a wild place."],
  "Ruins": ["What would you love to learn from the past?","Time changes things. You can honor what used to be."],
  "Boulder": ["What makes you feel grounded?","Take a seat on this sturdy rock for a moment."],
  "Carving": ["What would you carve into stone to remember?","Deep marks take time to soften."],
  "Vine": ["What's helping you reach a little higher?","Even a climbing vine leans on something."],
  "Microphone": ["What would you say if everyone listened?","Your voice matters even when it’s barely a whisper."],
  "Drum": ["What rhythm helps you get things done?","You don’t have to keep up with anyone else’s beat."],
  "Piano": ["Which tune would you love to learn one note at a time?","There’s space between the notes. Take some for yourself."],
  "Speaker": ["What song would get you on your feet?","You get to choose how quiet this room should be."],
  "Camera": ["Which view would you take home in a photo?","Zoom in on one quiet detail. The rest can blur for now."],
  "Vinyl": ["Which old favorite deserves another spin?","It's okay to have a favorite song on repeat."],
  "Turntable": ["Which song would you play for a friend?","The music can pause whenever you need it to."],
  "Ferris wheel": ["How different might things look from the top?","Every seat comes back down. The high parts pass."],
  "Carousel": ["Which happy memory would you ride around again?","You can step off when everything feels too fast."],
  "Ice cream": ["What would you try before the summer ends?","A little joy is allowed in the middle of a difficult day."],
  "Life ring": ["Who has been there when you needed them?","You can reach for help before you feel overwhelmed."],
  "Popcorn": ["What little surprise made you laugh recently?","Imagine a warm bag of popcorn and no hurry to go anywhere."],
  "Seagull": ["Where would you fly if you had wings for a day?","Fold your wings for a while. This post is yours."],
  "Roller coaster": ["What makes you a little nervous and excited at once?","It's okay to sit this ride out."],
  "Snowman": ["What would you make with a free winter afternoon?","Imagine a scarf tucked gently around your neck."],
  "Sled": ["What would make the journey more playful?","It’s okay to let gravity do some work."],
  "Aurora": ["Which color in this sky would you paint with?","You can just look up. The sky asks nothing of you."],
  "Wreath": ["Who would you welcome through this door?","There's a warm welcome for you here."],
}

// Each illustration is a 768 by 512 quadrant. Coordinates are in its local pixels.
const layouts = `
Twilight Bedroom|glow
TV 286 192 50,Headphones 601 165 35,Computer 654 231 44,Bed 103 406 80,Cat 146 328 48,Slippers 630 463 54,Globe 153 35 32,Teddy bear 165 120 27,Lamp 118 222 43,Books 439 304 31,Potted plant 385 204 39,Chair 557 323 52,Chest 349 456 55
Moonlit Beach|surf
Campfire 316 323 55,Moon 563 46 33,Guitar 109 328 45,Seashell 640 470 31,Starfish 719 481 30,Sailboat 366 191 39,Lighthouse 645 108 44,Palm 129 74 69,Hat 434 273 34,Lantern 36 350 37,Footprints 425 451 47,Blanket 240 324 34,Wave 585 310 51
Apple Park|petals
Apple 250 44 31,Bicycle 121 330 72,Kite 625 60 44,Bench 648 316 60,Duck 392 295 31,Fountain 638 210 55,Bridge 411 222 62,Picnic basket 285 389 50,Grapes 354 439 31,Sunflower 49 399 40,Tulip 679 422 48,Lamp 730 74 38,Tree 61 200 61
Neon City|city
Telescope 545 268 57,Train 600 167 50,Bridge 347 158 53,Star 646 439 41,Books 566 440 31,Chair 110 396 63,Lantern 246 377 28,Milkshake 298 359 30,Flowers 221 302 39,Satellite dish 698 78 36,Tower 418 79 35,Boat 457 226 36,Cake 75 259 34
Alpine Cabin|snow
Deer 701 274 52,Backpack 121 392 56,Map 291 418 42,Mountain 359 54 62,Cable car 594 101 36,Cabin 189 166 76,Waterfall 662 191 45,Bridge 497 298 48,Flask 216 397 31,Log 174 272 32,Pine 38 102 45,River 481 416 49,Daisy 193 480 31
Above the Clouds|sky
Rainbow 473 204 36,Castle 643 124 64,Airplane 279 74 39,Compass 444 399 38,Binoculars 323 405 61,Apple 535 393 33,Sun 242 166 31,Moon 690 29 28,Lantern 96 265 54,Cloud 187 246 38,Mug 616 391 34,Lavender 699 302 44
Blue Aquarium|bubbles
Turtle 232 112 78,Jellyfish 628 123 51,Reef fish 152 190 34,Starfish 179 366 45,Treasure 564 339 58,Shipwreck 405 278 67,Seahorse 665 232 32,Ray 512 181 58,Coral 136 263 46,Bubbles 145 78 24,Seaweed 40 109 39,Light 409 66 37,School of fish 316 199 41
Rainy Library|rain
Cat 662 396 61,Globe 230 150 47,Ladder 131 111 53,Books 267 380 51,Teapot 394 367 44,Telescope 422 182 49,Fireplace 721 288 59,Lamp 344 282 48,Chair 108 335 75,Open page 355 422 45,Hourglass 336 142 26,Ship 272 61 35,Window 514 133 54
Blossom Shrine|petals
Fox 199 228 48,Bridge 575 286 65,Blossom 159 48 71,Koi 649 416 47,Lotus 544 410 28,Lantern 102 277 43,Mountain 555 56 44,Bamboo 724 81 40,Gate 325 128 66,Fountain 191 369 41,Steps 345 336 42,Temple 622 147 59,Flowers 54 389 48
Morning Bakery|glow
Cake 361 289 54,Croissant 349 389 52,Teapot 586 198 48,Baguette 201 290 56,Strawberry 658 329 35,Whisk 738 281 30,Sunflower 81 226 59,Oven 546 294 41,Jam 286 356 32,Mug 468 365 34,Rolling pin 556 414 56,Apple 67 359 43,Frying pan 538 121 39
Autumn Camp|leaves
Tent 254 225 79,Campfire 464 340 53,Guitar 114 228 48,Canoe 644 259 68,Squirrel 230 394 39,Compass 514 445 35,Map 610 459 52,Backpack 69 348 63,Lantern 252 90 37,Binoculars 435 430 39,Mushroom 198 467 33,Axe 702 358 41,Mountain 633 67 55
Starlight Observatory|stars
Telescope 452 169 83,Galaxy 507 56 65,Saturn 239 105 41,Globe 59 266 49,Open page 529 415 65,Hourglass 731 311 27,Quill 258 392 29,Candle 572 307 30,Books 287 354 41,Star chart 213 217 56,Lamp 150 311 51,Blanket 63 436 60,Jupiter 159 81 34
Emerald Jungle|mist
Parrot 107 74 57,Monkey 661 59 54,Waterfall 513 107 57,Butterfly 222 307 34,Rainbow 432 189 45,Bridge 498 299 64,Lotus 550 441 31,Orchid 81 292 57,Ruins 302 180 57,Boulder 381 387 40,River 417 462 41,Carving 134 411 51,Vine 375 57 38
Sunset Studio|music
Guitar 337 298 58,Headphones 151 152 36,Microphone 406 236 35,Drum 616 284 66,Piano 78 352 60,Speaker 257 238 45,Camera 133 73 32,Vinyl 216 85 31,Turntable 138 258 53,Star 726 310 38,Sun 654 158 31,Mug 611 435 29,Flowers 557 381 38
Pier Carnival|lights
Ferris wheel 279 121 89,Carousel 586 242 81,Ice cream 130 288 37,Lighthouse 105 103 38,Bench 342 436 64,Life ring 341 346 33,Popcorn 633 386 45,Teddy bear 720 308 29,Seagull 281 287 29,Roller coaster 602 77 42,Sailboat 195 235 36,Flowers 505 383 50,Ship 423 268 42
Aurora Village|snow
Snowman 230 364 56,Deer 685 282 57,Sled 651 436 67,Bridge 484 301 58,Star 296 110 30,Cabin 62 249 51,Aurora 456 59 71,Log 51 353 34,Lantern 111 370 26,Pine 298 219 55,River 436 428 51,Mountain 578 125 49,Wreath 127 252 24
`.trim().split('\n')

export const scenes = []
for (let i = 0; i < layouts.length; i += 2) {
  const id = i / 2
  const [name, weather] = layouts[i].trim().split('|')
  const objects = layouts[i+1].split(',').map(entry => {
    const [, title, x, y, radius] = entry.match(/^(.+) (\d+) (\d+) (\d+)$/)
    const [yes, no] = reflections[title]
    return { title, x: Number(x), y: Number(y), radius: Number(radius), yes, no }
  })
  scenes.push({ id, name, weather, objects, image: media('scenes/' + Math.floor(id/4) + '.png') })
}

let lastScene
export function pickJourney(concern) {
  if (concern) {
    const { id, stops } = storyFor(concern, lastScene)
    lastScene = id
    const scene = scenes[id]
    const objects = stops.map(([title, script], index) => ({
      ...scene.objects.find(object => object.title === title),
      script: concern.captions?.[index] ?? script,
    }))
    return { scene, objects }
  }

  const choices = scenes.filter(s => s.id !== lastScene)
  const scene = choices[Math.floor(Math.random() * choices.length)]
  lastScene = scene.id
  const pool = [...scene.objects]
  const count = 2
  const objects = Array.from({ length: count }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0])
  return { scene, objects }
}

// The first stop sets the scene. The second brings us back to the dock.
const passages = [
  ["I like this room just before bedtime. Everything takes on the color of the sky outside.", "I'll leave the lamp on a little longer. We can head back when the room goes quiet."],
  ["Let's take our shoes off here. The sand is still holding a little warmth from this afternoon.", "Hear the water pulling the tiny stones back with it? I could listen to that sound for hours."],
  ["We got here just as the shadows started stretching across the grass. There's a sweet apple smell in the air.", "I picked up a leaf here once and pressed it inside a book. I still find it every time I get to that page."],
  ["I like watching the city change shifts. Just as the offices go dark, the little shops light up.", "Somewhere below us somebody is bringing dinner home. I hope there's something waiting for you that you're looking forward to, too."],
  ["It took a while to get this high up. Let's catch our breath and see what we can spot from here.", "We made it all the way up here together. Going back down, you get to set the pace."],
  ["We slipped through a little gap in the clouds. Look how much sky there is up here.", "For a minute I forgot how noisy it gets down below. I'd like to take a little of this quiet home with us."],
  ["This is my favorite place to come when my head feels busy. The whole room moves at the speed of a fish.", "See how the blue light moves over everything? I'll stay beside you while we watch it drift by."],
  ["We can wait out the rain in here. I like the smell of old paper and wet coats.", "We can leave a bookmark right here. I like knowing there's a place we can come back to."],
  ["We caught the last few days of blossom season. There's pink on every path.", "A petal just landed on my antenna. I think I'll leave it there for the walk home."],
  ["We're early enough to get the first batch. I could smell the warm bread all the way down the street.", "I always end up with flour on my sleeves in here. Let's take something warm back to the lake."],
  ["The air got chilly as soon as the sun went down. Come a little closer to the fire.", "We'll smell like woodsmoke all the way home. It's one of my favorite things about nights like this."],
  ["Give your eyes a second to get used to the dark. More stars keep turning up.", "I like to imagine someone far away looking up at this very same patch of sky. For a second the distance feels a little smaller."],
  ["It rained just before we arrived. Every few seconds a drop falls from one leaf onto another.", "Let's listen to the sounds we can hear between the leaves. I keep thinking I hear a bird answering the rain."],
  ["We've got the studio to ourselves. I turned the volume down so we can hear each other.", "There's a little space at the end of a song before the next one starts. Let's leave it quiet for a moment."],
  ["The lights along the pier just came on. We can look around before the evening crowd arrives.", "I like the walk back along the boards best. The music gets softer and you can hear the sea again."],
  ["The sky started changing color just as we got here. Pull your collar up around your ears.", "My favorite part is how the snow picks up the colors overhead. Even the ground gets a little piece of the sky."],
]

export function captionFor(scene, focus, mood, index) {
  const line = mood === 'okay' ? focus.yes : focus.no
  const [arrival, departure] = passages[scene.id]
  return index === 0 ? arrival + ' ' + line : line + ' ' + departure
}
