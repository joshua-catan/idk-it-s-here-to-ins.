import { useEffect, useLayoutEffect, useRef } from 'react'
import Atmosphere from './Atmosphere'

export default function Diorama({ caption, scene, focus, paused, onReady, onError }) {
  const frame = useRef(null)
  const shot = useRef({ focus, paused })
  useLayoutEffect(() => { shot.current = { focus, paused } }, [focus, paused])

  useEffect(() => {
    const container = frame.current
    const image = new Image()
    let disposed = false
    let stop
    image.onerror = onError
    image.onload = async () => {
      if (disposed) return
      const canvas = document.createElement('canvas')
      canvas.className = 'absolute inset-0 size-full pixelated'
      const weather = container.querySelector('canvas')
      try {
        if (!canvas.getContext('webgl2')) {
          onReady()
          return
        }
        const { renderDiorama } = await import('../diorama.js')
        if (disposed) return
        stop = renderDiorama(canvas, image, weather, scene, shot, container, caption)
        weather.hidden = true
        container.appendChild(canvas)
      } catch (error) {
        console.warn('Using the illustrated view', error)
      }
      if (!disposed) onReady()
    }
    image.src = scene.image
    return () => {
      disposed = true
      image.onload = image.onerror = null
      stop?.()
    }
  }, [scene, onReady, onError, caption])

  return (
    <div ref={frame} className="viewport relative aspect-[3/2] overflow-hidden" role="img" aria-label={scene.name + ', ' + focus.title}>
      <img src={scene.image} alt="" className="absolute pixelated max-w-none w-[200%] h-[200%]"
        style={{ left: scene.id%2 ? '-100%' : 0, top: scene.id%4>1 ? '-100%' : 0 }} />
      <Atmosphere paused={paused} scene={scene} focus={focus} />
    </div>
  )
}
