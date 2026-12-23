import { useCallback, useRef, useState } from 'react'
import { pickJourney, captionFor } from '../maps'
import { beat, nextBeat } from '../music'
import Television from './Television'
import Diorama from './Diorama'
import ClosingNote, { drawReply } from './ClosingNote'

const colors = [
  '#ad6385', '#337daa', '#69964f', '#8051a3', '#61928f', '#df8464', '#2186a3', '#a46039',
  '#c6799d', '#d49255', '#b96636', '#6d64ab', '#338969', '#aa5375', '#be6b53', '#4f8599',
]

export default function Journey({ mood, concern, onRestart }) {
  const [{ scene, objects }] = useState(() => pickJourney(concern))
  const [note] = useState(() => drawReply(mood, concern))
  const [paused, setPaused] = useState(false)
  const [delay, setDelay] = useState(null)
  const [index, setIndex] = useState(0)
  const focus = objects[index]
  const caption = useRef(null)
  const ready = useCallback(() => setDelay(nextBeat()), [])
  const failed = useCallback(() => setIndex(objects.length), [objects])

  function replay() {
    setPaused(false)
    setDelay(null)
    setIndex(0)
    window.scrollTo(0, 0)
  }

  if (!focus) return <ClosingNote note={note} onReplay={replay} onRestart={onRestart} />

  const message = focus.script ?? captionFor(scene, focus, mood, index)
  const duration = beat * Math.ceil(3 + message.split(/\s+/).length * .38)
  const last = index === objects.length - 1
  return (
    <section data-paused={paused} style={{ '--duration': duration + 's' }} className="film min-h-dvh grid place-items-center overflow-clip relative bg-black text-center text-white">
      <div data-loading={delay === null} className={last ? 'shot fade-out' : 'shot'}
        style={{'--glow': colors[scene.id], '--delay': (index ? 0 : delay ?? 0) + 's'}}>
        <Television channel={index}>
          <Diorama caption={caption} paused={paused} scene={scene} focus={focus} onReady={ready} onError={failed} />
        </Television>
        <div ref={caption} key={index} className="caption" onAnimationEnd={event => {
          if (event.target === event.currentTarget && event.elapsedTime > 0) setIndex(index+1)
        }}>
          <blockquote>&ldquo;{message}&rdquo;</blockquote>
        </div>
      </div>
      <div className="story-controls absolute left-5 top-4 flex items-center gap-4">
        <button className="flex items-center gap-2 py-1 text-2xl text-[#ffe1b3]" onClick={() => setPaused(value => !value)}>
          <span aria-hidden="true" className={paused ? 'play' : 'pause-symbol'} />
          {paused ? 'Resume' : 'Pause'}
        </button>
        <span aria-hidden="true" className="flex gap-1.5">
          {objects.map((item, i) => <span key={item.title} className={i === index ? 'bg-[#ffce90]' : 'bg-[#fff2df44]'} />)}
        </span>
      </div>
      <span role="status" className="sr-only">{focus.title}. {message}</span>
    </section>
  )
}
