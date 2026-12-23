import { useState } from 'react'
import NightSky from './NightSky'
import PixelButton from './PixelButton'
import SaveNote from './SaveNote'
import { comfort, encouragement, reassurance } from '../messages'

export function drawReply(mood, concern) {
  return concern?.draw() ?? ({ fine: encouragement, okay: reassurance, 'not-okay': comfort })[mood]()
}

export default function ClosingNote({ mood, note, onReplay, onRestart }) {
  const [reply] = useState(() => note ?? drawReply(mood))
  return (
    <main className="finale relative isolate grid min-h-dvh items-center bg-black text-center text-[#fff4df]">
      <NightSky ending />
      <article className="mx-auto max-w-xl px-6 py-8 sm:px-10">
        <h1 className="sr-only">{reply.title}</h1>
        <figure>
          <svg aria-hidden="true" viewBox="0 0 21 12" className="mx-auto mb-5 w-12 fill-[#ffcb91]" shapeRendering="crispEdges">
            <path id="mark" d="M4 0h5v2H6v2H4v2h5v6H0V4h2V2h2Z" />
            <use href="#mark" x="12"/>
          </svg>
          <blockquote className="text-balance text-[clamp(1.85rem,4.6vmin,2.65rem)] leading-[1.07]">
            {reply.message}
          </blockquote>
          <figcaption className="signature mt-6 text-2xl text-[#ffb7bd]">Pax64{reply.generated && <small className="text-lg">Local AI</small>}</figcaption>
        </figure>
        <div className="mt-7 flex items-center justify-center gap-x-6 gap-y-4 flex-wrap">
          {onReplay && <PixelButton onClick={onReplay}>Replay</PixelButton>}
          <button className="text-3xl text-[#ffe4b1] underline underline-offset-4" onClick={onRestart}>Thank you</button>
          <SaveNote reply={reply} />
        </div>
      </article>
    </main>
  )
}
