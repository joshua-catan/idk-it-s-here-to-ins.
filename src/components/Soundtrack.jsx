import soundtrackUrl from '../soundtrack.mp3?url'
﻿import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { pulse } from '../music'

const defaultTrack = globalThis.paxMedia?.soundtrack ?? soundtrackUrl
const trackTitle = 'Love Is in the Air, Pt. 2'

export default function Soundtrack({ ref, active }) {
  const audio = useRef(null)
  const local = useRef(null)
  const panel = useRef(null)
  const toggle = useRef(null)
  const [name, setName] = useState(trackTitle)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(35)
  const [muted, setMuted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(false)

  function play() {
    const track = audio.current
    if (track.error) track.load()
    track.volume = volume / 100
    setFailed(false)
    track.play().catch(error => {
      if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') setFailed(true)
    })
  }

  useImperativeHandle(ref, () => ({ play }))

  useEffect(() => {
    if (!active) {
      audio.current.pause()
      audio.current.currentTime = 0
      setOpen(false)
    }
  }, [active])

  useEffect(() => {
    if (!playing || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const style = document.documentElement.style
    const timer = setInterval(() => style.setProperty('--pulse', pulse().toFixed(2)), 55)
    return () => {
      clearInterval(timer)
      style.removeProperty('--pulse')
    }
  }, [playing])

  useEffect(() => {
    if (!open) return
    function close(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      } else if (event.type === 'pointerdown' && !panel.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [open])

  useEffect(() => () => {
    if (local.current) URL.revokeObjectURL(local.current)
  }, [])

  function selectTrack(file) {
    if (local.current) URL.revokeObjectURL(local.current)
    local.current = file ? URL.createObjectURL(file) : null
    audio.current.src = local.current || defaultTrack
    setName(file?.name || trackTitle)
    setMuted(false)
    setFailed(false)
    if (active) play()
  }

  const quiet = muted || volume === 0
  const playbackAction = active && !playing && !quiet ? (failed ? 'Retry' : 'Play') : null
  return (
    <aside ref={panel} className="fixed top-3 right-3 z-10 text-xl text-[#fff3da] sm:top-5 sm:right-6" aria-label="Music">
      <audio id="soundtrack" ref={audio} src={defaultTrack} loop muted={muted} preload="metadata"
        onError={() => { setPlaying(false); setFailed(true) }}
        onPlaying={() => { setPlaying(true); setFailed(false) }} onPause={() => setPlaying(false)} />
      <div className="flex justify-end">
        <button ref={toggle} className="sound-toggle flex items-center gap-2 px-3 py-1.5"
          aria-expanded={open} aria-label="Music settings" onClick={() => setOpen(!open)}>
          <span aria-hidden="true" className="flex h-4 items-center gap-[3px]">
            {[6,12,17,9,5].map(height => <i key={height} className="w-[3px] bg-[#ffadb8]"
              style={{ height: quiet ? 2 : height, transform: 'scaleY(calc(1 - var(--pulse, 0) * 0.6))' }} />)}
          </span>
          {playbackAction || (quiet ? 'Off' : playing ? 'Playing' : 'Sound')}
        </button>
      </div>
      {open && (
        <div className="dialog mt-3 grid w-64 gap-3 p-5 text-center">
          {name && <p className="truncate text-2xl text-[#ffdf96]">{name}</p>}
          {name && !active && <p>Music begins with Start.</p>}
          {failed && <p role="alert">The music couldn't load.</p>}
          {name && <div className="flex items-center gap-3">
            <input className="min-w-0 flex-1 accent-[#ffa9bc]" type="range" aria-label="Volume"
              value={volume} onChange={event => {
                const value = Number(event.target.value)
                audio.current.volume = value/100
                setVolume(value)
                setMuted(false)
              }} />
            <button className="min-w-16 bg-[#ffe6ad] px-1 text-[#321b45]" onClick={() => {
              if (playbackAction) return play()
              if (!volume) {
                audio.current.volume = .35
                setVolume(35)
              }
              setMuted(!quiet)
            }}>{playbackAction || (quiet ? 'Unmute' : 'Mute')}</button>
          </div>}
          <label className="relative cursor-pointer underline focus-within:outline">
            Choose local music
            <input type="file" accept="audio/*,.m4a" className="absolute inset-0 w-full cursor-pointer opacity-0"
              onChange={event => {
                const file = event.target.files[0]
                if (file) selectTrack(file)
                event.target.value = ''
              }} />
          </label>
          {defaultTrack && local.current && <button onClick={() => selectTrack(null)}>Restore soundtrack</button>}
        </div>
      )}
    </aside>
  )
}
