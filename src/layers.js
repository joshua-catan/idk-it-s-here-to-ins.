import { scenery } from './scenery.js'

const width = 768
const height = 512

// Extend nearby colors into the hidden part of the painting. A moving
// cutout can then uncover a strip of scenery without showing a second copy.
function extendEdges(ctx, mask) {
  const frame = ctx.getImageData(0, 0, width, height)
  const pixels = new Uint32Array(frame.data.buffer)
  const hidden = new Uint8Array(pixels.length)
  const queue = new Uint32Array(pixels.length)
  const source = new Uint32Array(pixels.length)
  let end = 0
  for (let i = 0; i < pixels.length; i++) hidden[i] = mask[i*4+3] >= 128
  for (let i = 0; i < pixels.length; i++) {
    if (!hidden[i] && (hidden[i-width] || hidden[i+width] ||
      (i%width && hidden[i-1]) || (i%width !== width-1 && hidden[i+1]))) queue[end++] = i
  }
  function spread(from, to) {
    if (!hidden[to]) return
    hidden[to] = 0
    // Mirror the texture at the nearest edge instead of stretching one pixel.
    const edge = source[from] || from
    source[to] = edge
    const x = 2*(edge%width) - to%width
    const y = 2*Math.floor(edge/width) - Math.floor(to/width)
    const reflected = y*width+x
    const inside = x >= 0 && x < width && y >= 0 && y < height
    pixels[to] = inside && mask[reflected*4+3] < 128 ? pixels[reflected] : pixels[edge]
    queue[end++] = to
  }
  for (let i = 0; i < end; i++) {
    const p = queue[i]
    if (p%width) spread(p, p-1)
    if (p%width !== width-1) spread(p, p+1)
    spread(p, p-width)
    spread(p, p+width)
  }
  ctx.putImageData(frame, 0, 0)
}

export function paintLayers(scene, image) {
  const layers = Array.from({ length: scenery[scene.id].length + 1 }, () => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    return canvas
  })
  const base = layers[0].getContext('2d', { willReadFrequently: true })
  base.drawImage(image, scene.id%2*width, (scene.id>>1)%2*height, width, height, 0, 0, width, height)
  for (let i = layers.length-1; i > 0; i--) {
    const ctx = layers[i].getContext('2d')
    ctx.clearRect(0, 0, width, height)
    ctx.save()
    ctx.scale(2, 2)
    ctx.clip(new Path2D(scenery[scene.id][i-1]))
    ctx.drawImage(base.canvas, 0, 0, width/2, height/2)
    ctx.restore()
    extendEdges(base, ctx.getImageData(0, 0, width, height).data)
  }
  return layers
}
