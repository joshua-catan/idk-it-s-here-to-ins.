import { useEffect, useRef, useState } from 'react'
import { concerns } from '../messages'
import { needsSupport } from '../thoughts'
import { responseFor } from '../respond'
import { composeReply } from '../composeReply'
import PixelButton from './PixelButton'

export default function ThoughtBox({ onShare }) {
  const [thought, setThought] = useState('')
  const [choice, setChoice] = useState('')
  const [busy, setBusy] = useState(false)
  const pending = useRef(null)
  useEffect(() => () => pending.current?.abort(), [])
  const urgent = needsSupport(thought)

  async function done() {
    const text = thought.trim()
    if (pending.current) return
    const controller = new AbortController()
    pending.current = controller
    setBusy(true)
    try {
      const reply = await composeReply(text, choice, controller.signal)
      if (!controller.signal.aborted) onShare(reply)
    } catch {
      if (!controller.signal.aborted) onShare(responseFor(text, choice))
    }
  }

  function skipWait() {
    pending.current?.abort()
    onShare(responseFor(thought, choice))
  }

  return (
    <div className="thought text-left">
      <h1 className="text-balance text-4xl leading-none sm:text-[2.7rem]">
        <label htmlFor="thought">What's been weighing on you?</label>
      </h1>
      <p className="mt-3 text-2xl leading-tight text-[#ffbec8]">A few words are enough. You can leave this blank, too.</p>
      <textarea id="thought" rows="3" maxLength={2400} autoComplete="off" spellCheck={false}
        aria-describedby="privacy" placeholder="The part I keep to myself is…"
        className="my-4 block min-h-28 w-full resize-y border-2 border-[#876389] bg-[#100d24] px-4 py-3 text-2xl leading-tight text-[#fff3da] placeholder:text-[#ad9cb9] focus:border-[#ffcf94] focus:outline-none"
        readOnly={busy} value={thought} onChange={event => setThought(event.target.value)} />
      <p id="privacy" className="text-xl leading-tight text-[#d4c5e2]">Your words stay in this browser. Pax64 uses built-in AI when available or finds a matching note on this device.</p>
      {urgent && (
        <aside role="alert" className="mt-4 border-l-2 border-[#ffcf94] pl-3 text-2xl leading-tight">
          <h2 className="text-[#ffcf94]">Your safety comes first.</h2>
          <p>If you might hurt yourself or you're in immediate danger, call local emergency services or go to the nearest emergency department now. If you can, ask someone you trust to stay with you. This page can't contact help for you.</p>
        </aside>
      )}
      {busy ? (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3" role="status">
          <span className="text-2xl text-[#ffce9d] motion-safe:animate-pulse">Writing your reply...</span>
          <button className="text-xl underline underline-offset-4" onClick={skipWait}>Use a quick note</button>
        </div>
      ) : (
        <>
          <details open={Boolean(choice)} className="mt-4 text-xl text-[#ffce9d]">
            <summary className="cursor-pointer">{choice || 'Choose a topic yourself'}</summary>
            <select aria-label="Topic" value={choice} onChange={event => setChoice(event.target.value)}
              className="w-full border-b border-[#aa7c99] bg-[#211939] py-2 text-2xl text-[#fff3da]">
              <option value="">Use my words</option>
              {concerns.map(item =>
                <option key={item.label} value={item.label}>
                  {item.label === 'Something else' ? 'A quiet moment' : item.label}
                </option>)}
            </select>
          </details>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <PixelButton onClick={done}>Done</PixelButton>
            <button className="text-xl underline underline-offset-4" onClick={() => onShare(null)}>I'd rather not say</button>
          </div>
        </>
      )}
    </div>
  )
}
