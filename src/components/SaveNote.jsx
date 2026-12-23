import { media } from '../media'
﻿import { useState } from 'react'

function linesFor(ctx, text, maxWidth) {
  const lines = ['']
  for (const word of text.split(' ')) {
    const line = (lines.at(-1) + ' ' + word).trim()
    if (ctx.measureText(line).width > maxWidth) lines.push(word)
    else lines[lines.length - 1] = line
  }
  return lines
}

async function makeCard(reply) {
  const image = new Image()
  image.src = media('starlight-mobile.png')
  await Promise.all([image.decode(), document.fonts.load('55px "Jersey 10"')])
  const card = document.createElement('canvas')
  card.width = image.naturalWidth
  card.height = image.naturalHeight
  const ctx = card.getContext('2d')
  ctx.drawImage(image,0,0)
  ctx.shadowColor = '#100a2e'
  ctx.shadowBlur = 9
  ctx.shadowOffsetY = 3
  ctx.textAlign = 'center'
  const center = card.width / 2
  const width = card.width * .78
  ctx.font = '55px "Jersey 10"'
  let size = 55
  let body = linesFor(ctx,reply.message,width)
  while (body.length * (size+5) > card.height*.48 && size > 32) {
    size -= 2
    ctx.font = size + 'px "Jersey 10"'
    body = linesFor(ctx,reply.message,width)
  }
  let y = card.height * .37 - body.length * (size+5)/2
  ctx.save()
  ctx.shadowColor = 'transparent'
  ctx.fillStyle = '#ffcc99'
  for (const x of [center-53,center+7]) {
    ctx.fillRect(x,y-105,45,30)
    ctx.fillRect(x,y-115,20,10)
    ctx.fillRect(x+10,y-125,20,10)
    ctx.fillRect(x+20,y-135,25,10)
  }
  ctx.restore()
  ctx.fillStyle = '#fff6e4'
  for (const line of body) {
    ctx.fillText(line,center,y,width)
    y += size + 5
  }
  ctx.fillStyle = '#ffaec7'
  ctx.font = '42px "Jersey 10"'
  ctx.fillText('\u2014  Pax64  \u2014',center,y+32)
  return card.toDataURL('image/png')
}

export default function SaveNote({ reply }) {
  const [status, setStatus] = useState('Save note')
  async function download() {
    setStatus('Making note…')
    try {
      const link = document.createElement('a')
      link.download = 'a-note-from-pax64.png'
      link.href = await makeCard(reply)
      link.click()
      setStatus('Save again')
    } catch {
      setStatus('Try saving again')
    }
  }
  return (
    <button onClick={download} disabled={status === 'Making note…'}
      className="text-2xl text-[#ffc2cf] underline decoration-1 underline-offset-4 hover:text-white">
      {status}
    </button>
  )
}
