export const beat = 0.95

export function nextBeat() {
  const audio = document.querySelector('#soundtrack')
  if (!audio || audio.paused || audio.currentSrc.startsWith('blob:')) return 0
  const delay = beat - audio.currentTime % beat
  return delay > beat - .08 ? 0 : delay
}

// Read the track's actual playback position, including after it loops.
export function pulse() {
  const audio = document.querySelector('#soundtrack')
  if (!audio || audio.paused || audio.muted || !audio.volume) return 0
  if (audio.currentSrc.startsWith('blob:')) return 0
  const phase = audio.currentTime / beat
  return Math.pow((1 + Math.cos(phase * 2 * Math.PI)) / 2, 3)
}
