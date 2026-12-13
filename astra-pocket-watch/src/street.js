// The city street: wet road with a mirror puddle, the moon, buildings, lamps,
// rain that freezes, one drop that falls, its splash and the ripple.
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
import {T,W,H,PI,TAU,sin,cos,pow,mix,s,rand,between,group,mesh,shader,glsl,scene,cam} from './core.js'
import {rainTime,rainRate,ring,sm,FREEZE,CUT_MOON,CUT_DROP,RELEASE,HIT,CUT_WATCH,FPS} from './timeline.js'

export const streetWorld = group(scene)
const V = (x, y, z) => new T.Vector3(x, y, z)

// The moon sits straight down the street, 24 degrees up. Its reflection is seen along
// the line that leaves the water at the same angle towards the camera.
const ELEV = 24 * PI / 180
export const MOON = V(0, Math.sin(ELEV), -Math.cos(ELEV))
export const BACK = V(0, Math.sin(ELEV), Math.cos(ELEV))   // from the water back up to the camera
const MOON_R = .04                                          // angular radius, radians
export const P_HIT = V(.15, 0, .45)
const PUDDLE = new T.Vector2(.15, .55)

// Sky and moon. The sphere follows the camera, so the moon never gets closer.
const sky = mesh(streetWorld, new T.SphereGeometry(600, 64, 32), shader(
`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
glsl + `varying vec3 vW;uniform vec3 moon;uniform float alpha;
void main(){
 vec3 d=normalize(vW-cameraPosition);
 float el=d.y,a=acos(clamp(dot(d,moon),-1.,1.));
 vec3 c=mix(vec3(.045,.04,.055),vec3(.004,.008,.02),ss(-.02,.55,el));
 c+=vec3(.2,.09,.035)*exp(-max(el,0.)*8.)*.7;
 vec2 cp=d.xz/max(.06,d.y)*.55;
 float cl=fbm(cp*1.2+vec2(3.,1.));
 float cloud=ss(.48,.86,cl)*ss(0.,.25,el);
 c+=vec3(.07,.075,.095)*cloud;
 c+=vec3(.55,.62,.8)*exp(-a*16.)*.5+vec3(.5,.58,.75)*exp(-a*4.)*.1;
 c+=vec3(.45,.5,.62)*cloud*exp(-a*5.)*.9;
 if(a<alpha*1.03){
  vec3 u=normalize(cross(moon,vec3(0.,1.,0.))),v=cross(u,moon);
  vec2 m=vec2(dot(d,u),dot(d,v))/sin(alpha);
  float r=length(m),z=sqrt(max(0.,1.-r*r));
  float maria=fbm(m*1.7+vec2(2.3,.7));
  float pits=noise(m*13.)*.6+noise(m*31.)*.4;
  vec3 mc=vec3(1.,.97,.9)*(.9-.38*ss(.42,.66,maria)+.1*pits)*(.62+.38*z)*1.6;
  c=mix(c,mc,ss(1.,.975,r));
 }
 gl_FragColor=vec4(c,1.);
}`, {moon: MOON, alpha: MOON_R}, {side: T.DoubleSide, depthWrite: false}))
sky.renderOrder = -500

// Lamps: positions shared by poles, glows and the light pools on the road.
const lamps = []
for (const side of [-1, 1]) for (let z = 4; z > -110; z -= 15) lamps.push(V(side * 3.9, 5.4, z + (side > 0 ? 7 : 0)))
const lampU = lamps.slice(0, 16)

// Wet road. The puddle is a sharp mirror, the asphalt a streaked, dim one.
// The Reflector reads its plane from the object's rotation, so turn the object, not the geometry.
const groundGeo = new T.PlaneGeometry(40, 160); groundGeo.translate(0, 60, 0)
const RES = (W >= 900 ? .62 : .9)
const ground = new Reflector(groundGeo, {textureWidth: Math.round(W * RES), textureHeight: Math.round(H * RES), multisample: 0, clipBias: .0005, shader: {
  uniforms: {color: {value: null}, tDiffuse: {value: null}, textureMatrix: {value: null}, rt: {value: 0}, hitT: {value: -1}, hitPos: {value: new T.Vector2(P_HIT.x, P_HIT.z)}, puddle: {value: PUDDLE}, lamps: {value: lampU}, swell: {value: 1}},
  vertexShader: `uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;
   void main(){vUv=textureMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
  fragmentShader: glsl.replace('uniform float time;', '') + `
uniform sampler2D tDiffuse;uniform vec4 dummy;varying vec4 vUv;varying vec3 vW;
uniform float rt,hitT,swell;uniform vec2 hitPos,puddle;uniform vec3 lamps[16];
vec2 rain(vec2 p,float t){
 vec2 n=vec2(0.);
 for(int L=0;L<2;L++){
  float cs=L==0?.13:.08;vec2 q=p/cs+float(L)*13.7,id=floor(q);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
   vec2 c=id+vec2(i,j);float h=h2(c);
   vec2 o=c+.5+.7*(vec2(h2(c+1.3),h2(c+2.7))-.5);
   float ph=fract(t*(1.1+h)+h*9.);
   float d=length(q-o),x=d-ph*1.5;
   float w=sin(x*26.)*exp(-x*x*24.)*sq(1.-ph);
   n+=(q-o)/max(d,.001)*w;
  }
 }
 return n*.55;
}
vec3 ripple(vec2 p){
 vec3 n=vec3(0.);if(hitT<=0.)return n;
 vec2 dv=p-hitPos;float d=length(dv);vec2 dir=dv/max(d,1e-4);
 for(int k=0;k<5;k++){
  float t=hitT-float(k)*.17;if(t<=0.)continue;
  float R=.4*(1.-exp(-t/1.5)),sg=.007+.006*min(t,2.);
  float x=d-R,g=exp(-x*x/(sg*sg));
  float a=(.55+.45*exp(-t*.4))*pow(.6,float(k));
  n.xy+=dir*a*(-x/sg)*g*1.6;
  n.z+=a*g;
 }
 return n;
}
void main(){
 vec2 p=vW.xz;
 vec2 q=(p-puddle)/vec2(1.75,1.3);
 float edge=length(q)+.3*(fbm(p*1.1+4.)-.5);
 float pool=max(ss(1.,.9,edge),ss(.63,.69,fbm(p*.21+7.)));
 vec3 rp=ripple(p);
 vec2 n=rain(p,rt)*pool*swell+rp.xy;
 vec4 uv=vUv;uv.xy+=n*vec2(.022,.03)*uv.w;
 vec3 mir=texture2DProj(tDiffuse,uv).rgb;
 vec3 v=normalize(cameraPosition-vW);
 float fres=.35+.65*pow(1.-sat(v.y),3.);
 vec3 streak=vec3(0.);
 for(int k=-4;k<=4;k++){float o=float(k);streak+=texture2DProj(tDiffuse,uv+vec4(.004*sin(o*7.),o*.016,0.,0.)*uv.w).rgb*exp(-o*o*.08);}
 streak/=5.4;
 float grit=noise(p*38.)*.6+noise(p*140.)*.4;
 float paint=ss(.07,.05,abs(p.x+.05))*step(.5,fract(p.y/6.))*(.5+.5*noise(p*9.));
 float curb=ss(.06,0.,abs(abs(p.x)-3.4));
 vec3 alb=vec3(.022,.023,.026)*(.7+.6*grit)+vec3(.12,.12,.11)*paint+vec3(.05)*curb+vec3(.012)*step(3.4,abs(p.x));
 vec3 light=vec3(.02,.025,.04);
 for(int i=0;i<16;i++){vec3 l=lamps[i]-vW;light+=vec3(1.,.6,.28)*1.6*l.y/pow(dot(l,l),1.5)*3.;}
 vec3 dry=alb*light*6.;
 vec3 wet=dry*.6+streak*(.32+.25*fres)*(.6+.4*grit);
 vec3 puddleCol=mir*(.55+.42*fres)*vec3(.95,.97,1.);
 vec3 col=mix(wet,puddleCol,pool);
 col*=1.-.35*ss(.86,1.,edge)*ss(1.08,1.,edge);
 col+=vec3(.6,.65,.8)*.25*sat(dot(n,normalize(vec2(-.2,-1.))))*pool;
 col+=vec3(.75,.8,.95)*rp.z*.32*pool;
 gl_FragColor=vec4(col,1.);
}`}})
ground.rotation.x = -PI / 2
streetWorld.add(ground)

// Buildings: instanced boxes, windows from world position, haze with distance.
const blocks = []
for (const side of [-1, 1]) {
  let z = 6
  while (z > -150) {
    const w = between(6, 13), h = between(11, 42), d = between(8, 16)
    blocks.push([side * (5.6 + d / 2 + between(0, .6)), h, z - w / 2, d, w])
    z -= w + between(0, .8)
  }
}
for (let i = 0; i < 26; i++) blocks.push([between(-40, 40), between(20, 48), between(-170, -260), between(10, 20), between(10, 20)])
const bMat = shader(`varying vec3 vW,vN;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix*instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
glsl + `varying vec3 vW,vN;
void main(){
 vec3 n=normalize(vN);
 vec3 c=vec3(.012,.013,.018);
 if(abs(n.y)<.5){
  float u=abs(n.x)>.5?vW.z:vW.x,y=vW.y;
  vec2 cell=vec2(1.8,3.2),id=floor(vec2(u,y)/cell),f=fract(vec2(u,y)/cell);
  float win=ss(.18,.24,f.x)*ss(.82,.76,f.x)*ss(.22,.28,f.y)*ss(.86,.8,f.y);
  float h=h2(id+floor(vW.x*.05)*17.),lit=step(.64,h)*step(4.,y);
  vec3 wc=mix(vec3(1.,.6,.28),vec3(.7,.8,1.),step(.82,h2(id+3.)))*(.5+1.1*h2(id+5.));
  c+=win*(lit*wc*1.25+vec3(.018,.02,.028));
  c+=vec3(.9,.45,.18)*.22*ss(4.5,0.,y)*step(.4,h2(floor(vec2(u/6.,1.))));
  c+=vec3(.05,.055,.07)*sat(dot(n,vec3(0.,.4,-.9)))*.4;
 }
 float dist=length(vW-cameraPosition);
 c=mix(c,vec3(.03,.03,.042),1.-exp(-dist*.016));
 gl_FragColor=vec4(c,1.);
}`)
const bGeo = new T.BoxGeometry(1, 1, 1); bGeo.translate(0, .5, 0)
const bMesh = new T.InstancedMesh(bGeo, bMat, blocks.length)
const o = new T.Object3D()
blocks.forEach(([x, h, z, d, w], i) => { o.position.set(x, 0, z); o.scale.set(d, h, w); o.updateMatrix(); bMesh.setMatrixAt(i, o.matrix) })
bMesh.frustumCulled = false; streetWorld.add(bMesh)

// Lamp poles and heads.
const poleMat = shader(`varying vec3 vW;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
glsl + `varying vec3 vW;void main(){float dist=length(vW-cameraPosition);vec3 c=vec3(.03,.028,.03)+vec3(.25,.14,.06)*ss(4.6,5.4,vW.y);gl_FragColor=vec4(mix(c,vec3(.03,.03,.042),1.-exp(-dist*.016)),1.);}`)
const poleGeo = new T.CylinderGeometry(.06, .09, 1, 10); poleGeo.translate(0, .5, 0)
const poles = new T.InstancedMesh(poleGeo, poleMat, lamps.length * 2)
lamps.forEach((l, i) => {
  o.position.set(l.x + Math.sign(l.x) * .7, 0, l.z); o.scale.set(1, l.y + .1, 1); o.rotation.set(0, 0, 0); o.updateMatrix(); poles.setMatrixAt(2 * i, o.matrix)
  o.position.set(l.x + Math.sign(l.x) * .7, l.y + .1, l.z); o.scale.set(.7, .8, .7); o.rotation.set(0, 0, Math.sign(l.x) * PI / 2); o.updateMatrix(); poles.setMatrixAt(2 * i + 1, o.matrix)
})
poles.frustumCulled = false; streetWorld.add(poles)

// Camera-facing glows: lamps and a red neon ring on the left (the circle again).
function glows(list) {
  const q = new T.PlaneGeometry(2, 2), g = new T.InstancedBufferGeometry()
  g.index = q.index; g.setAttribute('position', q.getAttribute('position'))
  g.setAttribute('offset', new T.InstancedBufferAttribute(new Float32Array(list.flatMap(e => e.p)), 3))
  g.setAttribute('tint', new T.InstancedBufferAttribute(new Float32Array(list.flatMap(e => e.c)), 3))
  g.setAttribute('size', new T.InstancedBufferAttribute(new Float32Array(list.map(e => e.s)), 1))
  g.instanceCount = list.length
  const m = new T.Mesh(g, shader(`attribute vec3 offset,tint;attribute float size;varying vec2 q;varying vec3 vt;varying float fog;
  void main(){q=position.xy;vt=tint;vec4 mv=viewMatrix*vec4(offset,1.);fog=exp(-length(mv.xyz)*.012);mv.xy+=position.xy*size;gl_Position=projectionMatrix*mv;}`,
  `varying vec2 q;varying vec3 vt;varying float fog;void main(){float r=length(q);vec3 c=vt*(exp(-r*9.)*2.4+exp(-r*3.2)*.28)*fog;gl_FragColor=vec4(c*(1.-smoothstep(.85,1.,r)),1.);}`, {}, {transparent: true, depthWrite: false, blending: T.AdditiveBlending}))
  m.frustumCulled = false; m.renderOrder = 20; streetWorld.add(m); return m
}
glows([...lamps.map(l => ({p: [l.x, l.y - .05, l.z], c: [1.6, .95, .45], s: 2.2})),
  {p: [-5.5, 7.2, -21], c: [2.2, .12, .16], s: 4.5}])
const neon = mesh(streetWorld, new T.TorusGeometry(1.1, .07, 12, 96), shader(`void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, `void main(){gl_FragColor=vec4(3.2,.18,.25,1.);}`))
neon.position.set(-5.55, 7.2, -21); neon.rotation.y = PI / 2

// Rain. Each drop has a frozen resting place; while time runs it falls through it.
// Drops near the camera line of the last street shot are left out so they never fill the lens.
const RT_STOP = rainTime(FREEZE + 20)
function rainField(count, min, max, keepOut) {
  const off = [], seed = []
  while (seed.length < count) {
    const p = V(between(min.x, max.x), between(min.y, max.y), between(min.z, max.z))
    if (keepOut(p)) continue
    const k = rand(), speed = 6.5 + 2 * k, span = max.y - min.y
    off.push(p.x, ((p.y - min.y + RT_STOP * speed) % span) + min.y, p.z); seed.push(k)
  }
  const q = new T.PlaneGeometry(1, 1), g = new T.InstancedBufferGeometry()
  g.index = q.index; g.setAttribute('position', q.getAttribute('position'))
  g.setAttribute('offset', new T.InstancedBufferAttribute(new Float32Array(off), 3))
  g.setAttribute('seed', new T.InstancedBufferAttribute(new Float32Array(seed), 1))
  g.instanceCount = count
  const mat = shader(`attribute vec3 offset;attribute float seed;uniform float rt,rate,px;uniform vec3 lo,hi;
  varying vec2 q;varying float bright,streak;
  void main(){
   float sp=6.5+2.*seed,span=hi.y-lo.y;
   vec3 p=offset;p.y=lo.y+mod(offset.y-lo.y-rt*sp,span);
   float r=.0012+.0012*seed;
   vec3 up=vec3(0.,1.,0.),toCam=normalize(cameraPosition-p),side=normalize(cross(up,toCam));
   vec4 vp=viewMatrix*vec4(p,1.);
   float ppm=projectionMatrix[1][1]*px*.5/max(.02,-vp.z);
   float grow=max(1.,1.6/(2.*r*ppm));
   float wdt=r*grow,len=max(wdt,.5*sp*rate/60.*.85+wdt);
   streak=len/wdt;
   bright=(1./grow)*exp(-length(vp.xyz)*.05)*smoothstep(lo.y,lo.y+.05,p.y)*mix(1.,smoothstep(.35,1.,length(vp.xyz)),min(1.,rate));
   q=position.xy*2.;
   vec3 pos=p+side*position.x*2.*wdt+up*position.y*2.*len;
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
  }`, `varying vec2 q;varying float bright,streak;uniform float rate;
  void main(){
   vec2 a=vec2(q.x,q.y*streak);
   float lineDrop=pow(max(0.,1.-abs(q.x)),2.)*smoothstep(1.,.55,abs(q.y));
   float r=length(q);
   float bead=smoothstep(1.,.85,r)*(.18+.9*smoothstep(.55,.95,r))+1.6*exp(-length(q-vec2(-.35,.4))*9.)+1.2*exp(-length(q-vec2(.05,-.42))*10.);
   float k=smoothstep(1.4,2.2,streak);
   vec3 c=vec3(.6,.68,.85)*mix(bead,lineDrop*.55,k);
   gl_FragColor=vec4(c*bright*.75,1.);
  }`, {rt: 0, rate: 1, px: H * 1.3, lo: min, hi: max}, {transparent: true, depthWrite: false, blending: T.AdditiveBlending})
  const m = new T.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 30; streetWorld.add(m); return mat
}
const lineDist = p => { const d = p.clone().sub(P_HIT), t = Math.max(0, d.dot(BACK)); return d.sub(BACK.clone().multiplyScalar(t)).length() }
const keepOut = p => lineDist(p) < .11 || p.distanceTo(P_HIT.clone().add(V(0, .3, 0))) < .07
const rainFar = rainField(26000, V(-7, 0, -32), V(7, 11, 6), keepOut)
const rainNear = rainField(4200, V(-1.4, 0, -1.2), V(1.8, 2.8, 4.5), keepOut)

// The one drop that moves, and its splash.
const waterVert = `varying vec3 vN,vW;void main(){vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`
const waterFrag = glsl + `varying vec3 vN,vW;uniform vec3 moon;uniform float fade;
void main(){
 vec3 n=normalize(vN),v=normalize(cameraPosition-vW),r=reflect(-v,n);
 float fr=.04+.96*pow(1.-sat(dot(n,v)),4.);
 vec3 t=refract(-v,n,.75);
 vec3 c=vec3(.03,.035,.05)+vec3(.5,.55,.7)*fr*.9;
 c+=vec3(1.,.96,.9)*3.*pow(sat(dot(r,moon)),300.);
 c+=vec3(1.,.95,.88)*1.6*pow(sat(dot(t,vec3(moon.x,-moon.y,moon.z))),60.);
 c+=vec3(1.,.6,.3)*.3*pow(sat(dot(r,normalize(vec3(.6,.3,-.7)))),20.);
 gl_FragColor=vec4(c*fade,1.);
}`
const waterMat = shader(waterVert, waterFrag, {moon: MOON, fade: 1})
const hero = mesh(streetWorld, new T.SphereGeometry(.0055, 32, 24), waterMat)
const splashGeo = new T.IcosahedronGeometry(1, 2)
const SPL = 38
const splashMat = shader(waterVert.replace('mat3(modelMatrix)*normal','mat3(modelMatrix*instanceMatrix)*normal').replace('modelMatrix*vec4(position','modelMatrix*instanceMatrix*vec4(position'), waterFrag, {moon: MOON, fade: 1})
const splash = new T.InstancedMesh(splashGeo, splashMat, SPL); splash.frustumCulled = false; streetWorld.add(splash)
const kicks = Array.from({length: SPL}, (_, i) => {
  const a = i / SPL * TAU + between(-.08, .08), vr = between(.28, .62), vy = between(.55, 1.15)
  return {a, vr, vy, r: between(.0007, .0016), d: between(0, .03)}
})
const crown = mesh(streetWorld, new T.CylinderGeometry(1, 1.15, 1, 64, 1, true), shader(waterVert, glsl + `varying vec3 vN,vW;uniform float fade;
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float fr=pow(1.-abs(dot(n,v)),3.);gl_FragColor=vec4(vec3(.55,.6,.75)*fr*fade*1.4,1.);}`, {fade: 1}, {transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide}))
const jet = mesh(streetWorld, new T.CapsuleGeometry(1, 1, 8, 16), waterMat)

function setSplash(t) {
  // t: seconds since the drop touched the water
  splash.visible = crown.visible = jet.visible = t > 0 && t < .75
  if (!splash.visible) return
  kicks.forEach((k, i) => {
    const tt = Math.max(0, t - k.d), y = k.vy * tt - 4.9 * tt * tt
    const rr = .004 + k.vr * tt
    o.position.set(P_HIT.x + cos(k.a) * rr, Math.max(-.01, y), P_HIT.z + sin(k.a) * rr)
    const sc = y < 0 ? 0 : k.r * (1 + .5 * Math.max(0, .06 - tt) / .06)
    o.scale.set(sc, sc * (1 + 1.5 * Math.abs(k.vy - 9.8 * tt) * .15), sc); o.rotation.set(0, 0, 0); o.updateMatrix(); splash.setMatrixAt(i, o.matrix)
  })
  splash.instanceMatrix.needsUpdate = true
  const ch = Math.max(0, sin(PI * Math.min(1, t / .14))) * .016, cr = .004 + .1 * t
  crown.position.set(P_HIT.x, ch / 2, P_HIT.z); crown.scale.set(cr, Math.max(1e-4, ch), cr)
  crown.material.uniforms.fade.value = 1 - sm(.06, .16, t)
  const jt = (t - .08) / .26, jh = jt > 0 && jt < 1 ? .028 * sin(PI * jt) : 0
  jet.visible = jh > .001
  jet.position.set(P_HIT.x, jh / 2, P_HIT.z); jet.scale.set(.0018, Math.max(1e-4, jh * .5), .0018)
}

// Camera helpers.
const tmp = V(0, 0, 0)
function place(pos, look, fov) { cam.position.copy(pos); cam.up.set(0, 1, 0); cam.lookAt(tmp.copy(pos).add(look)); cam.fov = fov; cam.near = .01; cam.far = 1500 }
export const R1 = V(.3, 0, .57)                       // moon reflection point for the hero wide
const C1 = R1.clone().addScaledVector(BACK, 1.35 / BACK.y)
const lerpLog = (a, b, u) => Math.exp(mix(Math.log(a), Math.log(b), u))
export const MOON_FOV = 2 * Math.atan(Math.tan(MOON_R) / .70 / .5625) * 180 / PI   // moon radius = 36% of width
export const RING_D = 2.3

export function streetShot(f, fx) {
  streetWorld.visible = true
  const rt = rainTime(f), rate = rainRate(f)
  for (const m of [rainFar, rainNear]) { m.uniforms.rt.value = rt; m.uniforms.rate.value = rate }
  ground.material.uniforms.rt.value = rt * .9
  const hitT = (f - HIT) / FPS
  ground.material.uniforms.hitT.value = hitT
  ground.material.uniforms.swell.value = 1 - .7 * sm(HIT, HIT + 90, f)
  // Drop: hangs with the rest, falls on the release, gone once it touches the water.
  const fall = Math.max(0, (f - RELEASE) / FPS)
  hero.visible = f >= FREEZE && f < HIT
  hero.position.set(P_HIT.x, .306 - 4.9 * fall * fall, P_HIT.z)
  hero.scale.set(1, 1 + .9 * fall, 1)
  setSplash(hitT)

  if (f < FREEZE) {
    // Telephoto on the reflection, then crane up and widen to the street.
    const e = sm(318, 476, f), w = sm(306, 478, f)
    const pos = R1.clone().addScaledVector(BACK, mix(2.4, 1.35 / BACK.y, e))
    const look = BACK.clone().negate().lerp(V(0, 0, -1), e).normalize()
    place(pos, look, lerpLog(MOON_FOV, 66, w))
  } else if (f < CUT_DROP) {
    // The frozen city: slow glide forward between the hanging drops.
    const g = sm(FREEZE, CUT_DROP + 40, f)
    place(C1.clone().lerp(V(.05, 1.0, 2.2), g), V(0, -.06 * g, -1).normalize(), mix(66, 58, g))
    fx.mono = .28
  } else {
    // Low over the water, then rise along the reflection line, impact centred.
    const D = f < HIT ? mix(.86, .75, sm(CUT_DROP, HIT, f)) : lerpLog(.75, RING_D, sm(728, 1066, f))
    const pos = P_HIT.clone().addScaledVector(BACK, D)
    const target = P_HIT.clone().add(V(0, .15 * (1 - sm(HIT, 800, f)), 0))
    const fovRing = 2 * Math.atan(ring((CUT_WATCH - 1 - HIT) / FPS) / RING_D / .72 / .5625) * 180 / PI
    place(pos, target.sub(pos).normalize(), mix(40, fovRing, sm(730, 1050, f)))
    fx.mono = .28 * (1 - sm(HIT, HIT + 200, f))
  }
  // Freeze hit: a short flash and radial push.
  const k = (n, w) => Math.exp(-(((f - n) / w) ** 2))
  fx.flash = .11 * k(FREEZE + 1, 1.6) + .12 * k(HIT + 1, 1.2)
  fx.zoom = .1 * k(FREEZE + 2, 3) + .1 * k(HIT + 2, 2.5) + .08 * k(CUT_MOON, 2)
  fx.bloom = .26; fx.edge = 1.05
}
