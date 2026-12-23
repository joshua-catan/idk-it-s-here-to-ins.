import * as T from 'three'
import { paintLayers } from './layers.js'

const width = 768
const height = 512
const lens = 800
const { clamp, smootherstep, lerp } = T.MathUtils

// Shift the lens as the camera tracks sideways. The subject keeps its
// framing while nearby cards pass faster than the distant painting.
function moveCamera(camera, focus, phase) {
  const approach = smootherstep(phase, 0, .32)
  const drift = smootherstep(phase, .22, .81)
  const retreat = smootherstep(phase, .74, 1)
  const amount = approach * (1 - retreat)
  const zoom = clamp(121 / focus.radius, 1.65, 2.48)
  const scale = lerp(1.012, zoom * (.9 + .1 * drift), amount)
  const travel = 1 - 1 / scale
  const x = focus.x - width/2
  const y = height/2 - focus.y
  const direction = x > 0 ? -1 : 1
  const pan = (point, extent) => clamp(point, -extent, extent) * amount
  const cx = pan(x, width/2 * (1-1/(zoom*.9)) - 4)
  const cy = pan(y, height/2 * (1-1/(zoom*.9)) - 4)
  const truck = (drift - .5) * direction
  const px = amount * (travel*x + truck*44)
  const py = amount * (travel*y + Math.sin(phase*Math.PI)*11)
  camera.position.set(px, py, lens/scale)
  camera.setViewOffset(width, height, (cx-px)*scale, (py-cy)*scale, width, height)
}

function particleArt(weather) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 16
  const c = canvas.getContext('2d')
  if (weather === 'bubbles') {
    c.strokeStyle = '#b3efff'
    c.beginPath()
    c.arc(8,8,6,0,Math.PI*2)
    c.stroke()
    c.fillStyle = '#ffffff'
    c.fillRect(4,4,3,2)
  } else if (weather === 'petals' || weather === 'leaves') {
    c.fillStyle = weather === 'petals' ? '#ffb4ca' : '#ff992e'
    c.fillRect(2,6,12,5)
    c.fillRect(5,3,9,5)
    c.fillRect(2,9,6,4)
    c.fillStyle = '#ffe5ad'
    c.fillRect(6,5,6,2)
  } else {
    c.fillStyle = weather === 'snow' ? '#ffffff' : '#ffe3ab'
    c.fillRect(6,1,4,14)
    c.fillRect(1,6,14,4)
  }
  return canvas
}

export function renderDiorama(canvas, image, weather, map, shot, container, captionRef) {
  const layers = paintLayers(map, image)
  const renderer = new T.WebGLRenderer({ canvas, alpha: false, antialias: false })
  const world = new T.Scene()
  const camera = new T.PerspectiveCamera(2*Math.atan(height/(2*lens))*180/Math.PI, width/height, 1, 1200)
  const geometry = new T.PlaneGeometry(1,1)
  const materials = []
  const textures = []

  function texture(source) {
    const map = new T.CanvasTexture(source)
    map.colorSpace = T.SRGBColorSpace
    map.minFilter = map.magFilter = T.NearestFilter
    map.generateMipmaps = false
    textures.push(map)
    return map
  }
  function card(map, z, opacity = 1) {
    const material = new T.MeshBasicMaterial({ map, transparent: true, opacity, depthWrite: false })
    materials.push(material)
    const mesh = new T.Mesh(geometry, material)
    mesh.position.z = z
    mesh.renderOrder = z
    world.add(mesh)
    return mesh
  }

  // Match the three planes exactly in the establishing shot.
  const atmosphere = texture(weather)
  const planes = [...layers.map(texture), atmosphere].map((map, i) => {
    const z = [0, 23, 46, 49][i]
    const plane = card(map, z)
    const ratio = 1 - z/lens
    plane.scale.set(width*ratio, height*ratio, 1)
    return plane
  })
  const flakes = texture(particleArt(map.weather))
  const falling = ['leaves','petals','snow'].includes(map.weather)
  const particles = Array.from({length: 28}, (_,i) => {
    const mesh = card(flakes, 90+(i*71)%146)
    const size = (map.weather === 'bubbles' ? 9 : falling ? 6 : 2) * (1+(i%4)*.2)
    mesh.scale.set(size, size, 1)
    return mesh
  })
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let frame, last = -100, time = 0, caption, clock
  const resize = () => {
    const w = Math.min(1536, Math.max(1, Math.round(container.clientWidth*devicePixelRatio)))
    renderer.setSize(w, Math.round(w*height/width), false)
    last = -100
  }
  resize()
  reduced.addEventListener('change', resize)
  const observer = new ResizeObserver(resize)
  observer.observe(container)
  function draw(now) {
    frame = requestAnimationFrame(draw)
    if (now-last < 1000/45) return
    const { focus, paused } = shot.current
    if ((paused || reduced.matches) && last >= 0 && caption === captionRef.current) return
    if (!paused && !reduced.matches) time += Math.min(50, now-last)/1000
    last = now
    const current = captionRef.current
    if (caption !== current || !clock) {
      caption = current
      clock = caption?.getAnimations()[0]
    }
    const timing = clock?.effect.getTiming()
    const phase = timing ? clamp((clock.currentTime - timing.delay)/timing.duration,0,1) : 0
    moveCamera(camera, focus, reduced.matches ? 0 : phase)
    const strength = Math.sin(phase*Math.PI)
    // A slight difference in exposure separates the depth planes without defocus.
    planes[0].material.color.setScalar(1 - strength*.09)
    particles.forEach((mesh,i) => {
      const cycle = ((time*(.032+i%5*.009)+i*.618)%1)
      mesh.position.x = (i*131)%680-340 + Math.sin(time*.47+i)*14
      mesh.position.y = (cycle-.5)*460*(falling ? -1 : 1)
      mesh.rotation.z = i + time*(.25+i%3*.18)
      mesh.material.opacity = .48*Math.sin(cycle*Math.PI)**2
    })
    atmosphere.needsUpdate = true
    renderer.render(world, camera)
  }
  draw(performance.now())
  return () => {
    cancelAnimationFrame(frame)
    reduced.removeEventListener('change', resize)
    observer.disconnect()
    for (const resource of [...materials, ...textures, geometry, renderer]) resource.dispose()
    canvas.remove()
    weather.hidden = false
  }
}
