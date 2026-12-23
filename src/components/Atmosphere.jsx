import { pulse as musicalPulse } from '../music'
import { useEffect, useRef } from 'react'

// Particle positions use the same local coordinates as the objects in maps.js.
export default function Atmosphere({ scene, focus, paused }) {
  const ref = useRef(null)
  const frozen = useRef(false)
  useEffect(() => { frozen.current = paused }, [paused])
  useEffect(() => {
    const ctx = ref.current.getContext('2d')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let start = performance.now()
    let previous = start
    let frame
    const objects = scene.objects
    const find = title => objects.find(o => o.title === title)
    function glow(x,y,r,color) {
      const gradient = ctx.createRadialGradient(x,y,0,x,y,r)
      gradient.addColorStop(0,color)
      gradient.addColorStop(1,'transparent')
      ctx.fillStyle = gradient
      ctx.fillRect(x-r,y-r,r*2,r*2)
    }
    function rect(x,y,w,h,color) {
      ctx.fillStyle = color
      ctx.fillRect(Math.round(x),Math.round(y),w,h)
    }
    const particles = Array.from({length:64},()=>[Math.random()*768,Math.random()*512,Math.random()])
    const lights = objects.filter(o => ['TV','Computer','Lamp','Fireplace','Campfire','Star','Sun','Moon','Oven','Lantern','Lighthouse','Candle','Aurora','Galaxy','Tower'].includes(o.title))
    const {weather} = scene
    function paint(now) {
      if (frozen.current && !reduced) {
        start += now-previous
        previous = now
        frame = requestAnimationFrame(paint)
        return
      }
      previous = now
      const t = reduced ? 3 : (now-start)/1000
      ctx.clearRect(0,0,768,512)
      ctx.globalCompositeOperation = 'lighter'
      const beatLight = reduced ? 0 : musicalPulse()
      for(const light of lights) {
        const pulse = Math.sin(t*3+light.x)*.07 + Math.sin(t*9)*.04
        ctx.globalAlpha = .3+pulse+beatLight*.18
        glow(light.x,light.y,light.radius*1.65,light.title==='TV'?'#ff55dd':'#ff9822')
      }
      ctx.globalAlpha = 1
      for (const [i,[x,y,s]] of particles.entries()) {
        const wave = Math.sin(i+t*(1+s)) + beatLight*.15
        const px = x+wave*15
        const py = (y+t*(12+s*22))%512
        if (weather==='snow') rect(px,py,2+s*3,2+s*3,'#ffffffad')
        else if (weather==='rain') rect(430+x*.19,20+(y+t*160)%214,1,7,'#b0deffaa')
        else if (weather==='bubbles') {
          ctx.strokeStyle='#a8efffa8'
          ctx.lineWidth=1.5
          ctx.beginPath()
          ctx.arc(80+px*.8,385-py*.68,1+s*4,0,Math.PI*2)
          ctx.stroke()
        } else if (weather==='leaves' || weather==='petals') {
          if (i<28) rect(px,py,3+s*5,2+s*2,weather==='leaves'?'#ffa327b0':'#ffc2e4cc')
        } else if (weather==='surf' || weather==='city' || weather==='mist') {
          const line = weather==='surf' ? 233 : weather==='city' ? 185 : 411
          if(wave>.15) rect(px,line+y*.15,4+s*11,2,'#9bedffaa')
        } else if(wave>.3) {
          const dy = 512-py
          rect(px,dy,2+s*2,2+s*2,'#fff5b19a')
          if(wave>.98) {
            rect(px-4,dy+1,11,1,'#fffada')
            rect(px+1,dy-4,1,11,'#fffada')
          }
        }
      }
      const fire = find('Campfire') || find('Fireplace')
      if(fire) {
        for(let i=0;i<20;i++) {
          const rise = (t*32+i*17)%88
          rect(fire.x+Math.sin(i*8+t*2)*19,fire.y-rise,2,3,'#ffb340')
        }
      }
      if(focus) {
        const {x,y,title} = focus
        if(title==='TV' || title==='Computer') {
          for(let i=0;i<6;i++) rect(x-30,y-15+i*6,58,2,'#ff9fee69')
        }
        if(['Headphones','Guitar','Piano','Drum','Turntable','Microphone','Speaker'].includes(title)) {
          ctx.font='bold 26px sans-serif'
          ctx.fillStyle='#fffabe'
          for(let i=0;i<3;i++) ctx.fillText('♪',x-20+i*18,y-20-(i*20+t*25)%60)
        }
        if(title==='Cat') {
          ctx.font='20px monospace'
          ctx.fillStyle='white'
          ctx.fillText('z Z',x+15,y-24-t*5%22)
        }
      }
      ctx.globalAlpha=1
      if(!reduced) frame=requestAnimationFrame(paint)
    }
    paint(start)
    return () => cancelAnimationFrame(frame)
  },[scene,focus])
  return <canvas aria-hidden="true" ref={ref} width="768" height="512" className="pointer-events-none absolute inset-0 size-full" />
}


