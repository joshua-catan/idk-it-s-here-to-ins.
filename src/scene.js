import * as T from 'three'

// One coordinate system for the distant shore, the jetty and its reflection.
export function createLake(canvas, reduced) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: false })
  const scene = new T.Scene()
  const world = new T.Group()
  scene.add(world)
  const camera = new T.PerspectiveCamera(46, 1, .03, 260)
  const reflection = new T.WebGLRenderTarget(512, 256)
  const shapes = new Set()
  const paints = new Map()
  const cube = new T.BoxGeometry()
  const pine = new T.ConeGeometry(1, 1, 6)
  function material(color, lit) {
    const key = color + lit
    if (!paints.has(key)) {
      paints.set(key, lit ? new T.MeshLambertMaterial({ color }) : new T.MeshBasicMaterial({ color }))
    }
    return paints.get(key)
  }
  function mesh(parent, shape, paint, x, y, z) {
    const obj = new T.Mesh(shape, paint)
    obj.position.set(x,y,z)
    parent.add(obj)
    shapes.add(shape)
    return obj
  }
  function box(parent, x,y,z, w,h,d, color, lit=true) {
    const obj = mesh(parent, cube, material(color,lit), x,y,z)
    obj.scale.set(w,h,d)
    return obj
  }
  function group(x,y,z) {
    const g = new T.Group()
    g.position.set(x,y,z)
    world.add(g)
    return g
  }
  let seed = 471
  const random = () => ((seed = seed * 16807 % 2147483647) / 2147483647)
  const sky = new T.ShaderMaterial({
    vertexShader: `varying float altitude;
      void main() {
        altitude = position.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `varying float altitude;
      void main() {
        float y = max(0., altitude);
        vec3 c = mix(vec3(1.,.30,.09),vec3(.36,.065,.24),smoothstep(0.,15.,y));
        c = mix(c,vec3(.033,.019,.115),smoothstep(9.,34.,y));
        c = mix(c,vec3(.003,.003,.023),smoothstep(28.,66.,y));
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  })
  mesh(world,new T.PlaneGeometry(420,240),sky,0,0,-118)
  const stars = []
  for(let i=0;i<2100;i++) stars.push(random()*300-150,random()*83, -113)
  const points = new T.BufferGeometry()
  points.setAttribute('position',new T.Float32BufferAttribute(stars,3))
  const specks = new T.PointsMaterial({color:0xfddaff,size:1.3,sizeAttenuation:false})
  world.add(new T.Points(points,specks))
  const moon = group(27,28,-98)
  for (let i=-18;i<=18;i++) {
    const outer = Math.sqrt(340-i*i)
    const cut = -7+Math.sqrt(Math.max(0,320-(i-5)**2))
    const left = Math.max(-outer,cut)
    if(outer>left) box(moon,(left+outer)*.12,i*.24,0,(outer-left)*.24,.25,.2,'#ffedbf',false)
  }

  // Low-poly mountain silhouettes with slightly different slopes on each range.
  for (let layer=0;layer<3;layer++) {
    const geometry = new T.BufferGeometry()
    const vertices = []
    const z = -83+layer*21
    let height = 0
    for(let x=-145;x<145;x+=2) {
      const peak = 4+Math.abs(Math.sin(x*.071+layer))*(9-layer*2)+random()*2
      const next = peak*(.35+.65*Math.min(1,Math.abs(x)*.04))*(1-layer*.17)
      vertices.push(x,0,z, x+2,0,z, x,height,z, x,height,z, x+2,0,z, x+2,next,z)
      height = next
    }
    geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    mesh(world,geometry,material(['#64396f','#37255a','#201843'][layer],false),0,0,0)
  }

  // Batch the forest and village into a handful of draw calls.
  const batches = new Map()
  function detail(shape,x,y,z,w,h,d,color,rotation=0) {
    if(!batches.has(shape)) batches.set(shape,[])
    const model = new T.Object3D()
    model.position.set(x,y,z)
    model.scale.set(w,h,d)
    model.rotation.z = rotation
    model.updateMatrix()
    batches.get(shape).push([model.matrix,new T.Color(color)])
  }
  function fir(x,y,z,h,color) {
    detail(cube,x,y+h*.2,z,h*.08,h*.42,h*.08,color)
    for(let j=0;j<4;j++) {
      const r = h*(.235-j*.036)
      detail(pine,x,y+h*(.4+j*.15),z,r,h*.45,r,color)
    }
  }
  for(let i=0;i<490;i++) {
    const x = random()*126-63
    fir(x,0,-29-random()*7,1+random()*5,random()>.5?'#171834':'#231a40')
  }
  for(let i=0;i<36;i++) {
    const x = i*2.5-44+random()
    const z = -23-random()*5
    if(Math.abs(x)<3) continue
    const h = .6+random()*1.15
    detail(cube,x,h/2,z,1.9,h,1.7,'#40223c')
    for(const side of [-1,1]) {
      detail(cube,x+side*.53,h+.23,z,1.45,.16,1.95,'#17132c',-side*.6)
      for(let j=0;j<2;j++)
        detail(cube,x+side*.49+j*.19,h*.55,z+.87,.13,.32,.04,random()>.2?'#ffbb70':'#ff8154')
    }
    detail(cube,x+.54,h+.58,z,.24,.75,.3,'#251c38')
    detail(cube,x,.27,z+.88,.32,.54,.05,'#a75143')
  }
  for(const side of [-1,1]) {
    for(let i=0;i<50;i++) {
      const z = random()*16-12
      const x = side*(6.2-z*.31+random()*4)
      detail(cube,x,.02,z,2,.56,2,'#100e25')
      fir(x,0,z,2.1+random()*4.8,z<-5?'#191434':z<0?'#120f29':'#0c0b20')
    }
  }
  for(const [geo,items] of batches) {
    const trees = new T.InstancedMesh(geo,material('#ffffff',false),items.length)
    items.forEach(([matrix,color],i) => {
      trees.setMatrixAt(i,matrix)
      trees.setColorAt(i,color)
    })
    world.add(trees)
    shapes.add(geo)
  }

  // The reflected pass uses the same camera. Small UV offsets break the
  // reflected lights into horizontal ripples that get wider near the dock.
  const lake = new T.ShaderMaterial({
    uniforms:{ mirror:{value:reflection.texture}, time:{value:0} },
    vertexShader:`varying vec4 clip; varying vec3 pos;
      void main(){
        pos = (modelMatrix*vec4(position,1.)).xyz;
        clip = projectionMatrix*viewMatrix*vec4(pos,1.);
        gl_Position=clip;
      }`,
    fragmentShader:`uniform sampler2D mirror; uniform float time;
      varying vec4 clip; varying vec3 pos;
      void main(){
        vec2 uv = clip.xy/clip.w*.5+.5;
        float z = floor(pos.z*22.)/22.;
        float ripple = sin(z*24.+time*1.5+pos.x*1.8)+sin(z*41.-time*1.3+pos.x*3.);
        uv += vec2(.002,.009)*ripple;
        vec3 c = texture2D(mirror,clamp(uv,.001,.999)).rgb;
        c = c*vec3(.61,.58,.86)+vec3(.009,.008,.038);
        c += vec3(.13,.065,.14)*smoothstep(1.74,2.,ripple);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  })
  const water = mesh(scene,new T.PlaneGeometry(190,160),lake,0,0,-31)
  water.rotation.x = -Math.PI/2
  scene.add(new T.HemisphereLight(0xffddff,0x9c669a,1.45))
  const rim = new T.DirectionalLight(0xb5abff,1.45)
  rim.position.set(-3,4,-2)
  scene.add(rim)
  const wood = ['#754654','#643644','#885356','#693d4a']
  for(let i=0;i<21;i++) {
    const z = 4.65-i*.35
    box(world,0,.42,z,3.52,.17,.335,wood[i%4])
    for(const side of [-1,1]) box(world,side*1.49,.51,z,.045,.018,.045,'#301d32')
  }
  for(const side of [-1,1]) {
    for(let i=0;i<4;i++) {
      const z = -2.2+i*2.47
      box(world,side*1.77,.23,z,.22,1.37,.22,'#472b3e')
      box(world,side*1.77,.74,z,.25,.14,.25,'#bc7861')
    }
  }

  const robot = group(-.33,.51,.14)
  const shell = '#ffe7bf', dark = '#241935', rose = '#cb5c79'
  box(robot,0,.32,0,.56,.56,.42,shell)
  box(robot,0,.34,.216,.25,.16,.025,dark)
  box(robot,0,.34,.235,.17,.08,.02,'#ff9679',false)
  const head = new T.Group()
  head.position.y=.92
  robot.add(head)
  box(head,0,0,0,.97,.65,.59,shell)
  box(head,0,0,0,.81,.79,.53,shell)
  box(head,0,0,.30,.81,.51,.035,dark)
  box(head,0,.51,0,.044,.31,.044,dark)
  box(head,0,.68,0,.115,.115,.115,'#ffc278',false)
  const eyes = []
  for(const side of [-1,1]) {
    box(head,side*.52,-.03,0,.12,.32,.37,rose)
    eyes.push(box(head,side*.19,.025,.327,.082,.142,.02,'#81f9ff',false))
    box(robot,side*.36,.27,.04,.15,.37,.23,shell).rotation.z=side*.22
    box(robot,side*.2,.115,.27,.205,.21,.32,dark)
    box(robot,side*.2,.12,.43,.195,.19,.07,rose)
  }
  box(head,0,-.082,.33,.1,.025,.02,'#72ebff',false)
  const lantern = group(.63,.52,.34)
  for (const y of [.05,.57]) box(lantern,0,y,0,.44,.09,.44,'#6c3540')
  box(lantern,0,.31,0,.32,.46,.32,'#ffe382',false)
  for (const x of [-.18,.18]) for(const z of [-.18,.18]) box(lantern,x,.31,z,.035,.52,.035,'#76393b')
  box(lantern,0,.64,0,.3,.07,.30,'#a35c40')
  const handle = new T.TorusGeometry(.13,.019,6,12)
  mesh(lantern,handle,material('#ae6147',true),0,.72,0)
  const light = new T.PointLight(0xff8a36,4,5,1.65)
  light.position.set(.56,1.06,.65)
  scene.add(light)
  const halo = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `varying vec2 v;
      void main(){
        v = uv-.5;
        vec4 center = modelViewMatrix * vec4(0.,0.,0.,1.);
        center.xy += position.xy;
        gl_Position = projectionMatrix * center;
      }`,
    fragmentShader: `varying vec2 v;
      void main(){
        float glow = pow(max(0., 1.-length(v)*2.),3.);
        gl_FragColor = vec4(1.,.52,.16,glow*.55);
      }`,
  })
  mesh(lantern,new T.PlaneGeometry(1.9,1.9),halo,0,.32,.26)
  const dust = []
  for(let i=0;i<32;i++) {
    const mote = box(world,random()*12-6,random()*2.7+.28,random()*9-6,.022,.022,.022,'#ffe7a2',false)
    dust.push({mote,origin:mote.position.clone()})
  }

  let frame, last=-100, start=performance.now()
  let pointer=0, sway=0, chat=0
  function resize() {
    const {clientWidth:w,clientHeight:h}=canvas
    const scale = Math.max(1,Math.max(w,h)/960)
    renderer.setSize(Math.round(w/scale),Math.round(h/scale),false)
    camera.aspect = w/h
    camera.updateProjectionMatrix()
    reflection.setSize(Math.round(w/scale/2),Math.round(h/scale/2))
    moon.position.x = Math.min(62, camera.aspect*33)
    if (reduced) render(0)
  }
  function render(t) {
    const ending = canvas.dataset.mode==='ending'
    const portrait = innerWidth < 820 || innerWidth / innerHeight <= 1.06
    const target = !portrait && canvas.dataset.mode==='chat' ? 1 : 0
    chat = reduced ? target : chat + (target-chat)*.09
    const ease = reduced ? 1 : 1-Math.pow(1-Math.min(1,t/4.6),3)
    sway += (pointer-sway)*.05
    const lateral = Math.sin(t*.22)*.32+sway*.52
    const distance = ending ? (portrait ? 6.2 : 4.35) : Math.max(8.45,4.15/camera.aspect)
    camera.position.set(lateral+(ending?1.1:0), ending ? 1.27+ease*.78 : 2.94, ending ? 2.35+(distance-2.35)*ease : distance+.68*(1-ease)-chat*2.5)
    camera.lookAt(ending ? .62*(1-ease) : 0, ending ? .86+ease*.17 : 2.81-1.33*chat,0)
    if(ending && !portrait) camera.setViewOffset(canvas.width,canvas.height,canvas.width*.25*ease,0,canvas.width,canvas.height)
    else if(chat>.001) camera.setViewOffset(canvas.width,canvas.height,canvas.width*.245*chat,0,canvas.width,canvas.height)
    else camera.clearViewOffset()
    head.rotation.y = .16*Math.sin(t*.57)+sway*.19+.13
    head.rotation.z = .042*Math.cos(t*.87)
    head.position.y = .92+.014*Math.sin(t*1.7)
    for(const eye of eyes) eye.scale.y = t%5.7>5.49 ? .021 : .142
    light.intensity = 4.4+.34*Math.sin(t*4)+.21*Math.sin(t*9)
    dust.forEach(({mote,origin},i)=>{
      mote.position.y=origin.y+.13*Math.sin(t*.69+i)
      mote.position.x=origin.x+.17*Math.sin(t*.51+i)
      mote.visible=Math.sin(i+t*1.4)>.05
    })
    lake.uniforms.time.value=t
    water.visible=false
    world.scale.y=-1
    renderer.setRenderTarget(reflection)
    renderer.render(scene,camera)
    world.scale.y=1
    water.visible=true
    renderer.setRenderTarget(null)
    renderer.render(scene,camera)
  }
  function tick(now) {
    if(now-last>=1000/32) {
      render((now-start)/1000)
      last=now
    }
    frame=requestAnimationFrame(tick)
  }
  function move(event) { pointer=event.clientX/innerWidth*2-1 }
  resize()
  if(!reduced) {
    window.addEventListener('pointermove',move)
    tick(start)
  }
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  const modeObserver = new MutationObserver(() => render(0))
  if (reduced) modeObserver.observe(canvas,{ attributes:true, attributeFilter:['data-mode'] })
  return () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    modeObserver.disconnect()
    window.removeEventListener('pointermove',move)
    world.traverse(obj=>{if(obj.isInstancedMesh)obj.dispose()})
    for(const resource of [...shapes,...paints.values(),reflection,points,specks,halo,lake,sky,renderer]) resource.dispose()
  }
}
