import { useEffect, useRef } from 'react'

export default function NightSky({ ending = false, chatting = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    let disposed = false
    let release
    if (!canvas.getContext('webgl2')) return
    import('../scene').then(({ createLake }) => {
      if (disposed) return
      release = createLake(canvas, matchMedia('(prefers-reduced-motion: reduce)').matches)
      canvas.style.opacity = '1'
    }).catch(error => console.warn('Using the illustrated lake', error))
    return () => {
      disposed = true
      release?.()
    }
  }, [])
  return (
    <div aria-hidden="true" className="lakeside absolute inset-0 -z-10">
      <canvas ref={ref} data-mode={ending ? 'ending' : chatting ? 'chat' : 'home'}
        className="pixelated size-full opacity-0 motion-safe:transition-opacity duration-700" />
    </div>
  )
}
