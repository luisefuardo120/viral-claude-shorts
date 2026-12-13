// The pocket watch: gold case, ivory dial, blued hands, red second hand, chain,
// and a rainy city out of focus behind it. Everything is procedural.
import {T,PI,TAU,sin,cos,pow,mix,s,group,mesh,shader,glsl,uvVert,port,paper,scene,cam} from './core.js'
import {seconds,bgRainTime,bgRainRate,CUT_WATCH,sm} from './timeline.js'

export const watchWorld = group(scene)
const watch = group(watchWorld)

// Lighting shared by every metal: a soft window up-left, a cool rim, warm street glow below.
const env = `
vec3 env(vec3 r){
 vec3 c=mix(vec3(.018,.022,.034),vec3(.07,.075,.09),sat(r.y*.5+.5));
 c+=vec3(2.9,2.45,1.95)*pow(sat(dot(r,normalize(vec3(-.55,.62,.62)))),22.);
 c+=vec3(.9,.8,.7)*pow(sat(dot(r,normalize(vec3(-.55,.62,.62)))),4.)*.25;
 c+=vec3(.3,.5,1.)*pow(sat(dot(r,normalize(vec3(.95,.15,.25)))),7.)*.9;
 c+=vec3(1.3,.62,.25)*pow(sat(dot(r,normalize(vec3(.2,-.5,.85)))),9.)*.7;
 float n=noise(r.xy*11.+r.z*5.);c+=vec3(1.,.72,.42)*ss(.78,.9,n)*.5;
 return c;
}`
const vert = `varying vec3 vN,vW;varying vec2 vUv;varying vec3 vP;
void main(){vUv=uv;vP=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`
const metal = (tint, extra = '') => shader(vert, glsl + env + `
varying vec3 vN,vW;varying vec2 vUv;varying vec3 vP;uniform vec3 tint;uniform float knurl;
void main(){
 vec3 n=normalize(vN);
 if(knurl>0.){float a=atan(vP.x,vP.z);n=normalize(n+knurl*vec3(cos(a),0.,-sin(a))*sin(a*46.));}
 vec3 v=normalize(cameraPosition-vW),r=reflect(-v,n);
 float fr=pow(1.-sat(dot(n,v)),5.);
 vec3 col=env(r)*mix(tint,vec3(1.),fr)+tint*.03;
 ${extra}
 gl_FragColor=vec4(col,1.);
}`, {tint: new T.Color(...tint), knurl: 0})
const gold = metal([1, .72, .34])
const blued = metal([.06, .1, .26])
const red = metal([.9, .05, .07], 'col+=vec3(.55,.02,.03);')

// Case: one lathe profile, radius against height, turned to face the camera.
const profile = [[0,-.3],[.6,-.31],[.95,-.28],[1.12,-.2],[1.2,-.1],[1.225,0],[1.21,.07],[1.16,.11],[1.12,.13],[1.08,.135],[1.05,.12],[1.02,.06],[1.0,.035]]
const caseGeo = new T.LatheGeometry(profile.map(([x, y]) => new T.Vector2(x, y)), 160)
caseGeo.rotateX(PI / 2)
mesh(watch, caseGeo, gold)
// Pendant, knurled crown and bow at 12 o'clock.
const pendant = mesh(watch, new T.CylinderGeometry(.1, .13, .22, 40), gold); pendant.position.set(0, 1.3, -.08)
const crownMat = metal([1, .72, .34]); crownMat.uniforms.knurl.value = .55
const crown = mesh(watch, new T.CylinderGeometry(.17, .17, .2, 96), crownMat); crown.position.set(0, 1.5, -.08)
const bow = mesh(watch, new T.TorusGeometry(.36, .045, 20, 120), gold); bow.position.set(0, 1.66, -.08)
// Chain running up and out of frame.
const link = new T.TorusGeometry(.08, .02, 10, 32)
for (let i = 0; i < 26; i++) {
  const m = mesh(watch, link, gold)
  m.position.set(.012 * pow(i, 1.55), 2.08 + i * .128, -.08 - .01 * i)
  m.rotation.set(0, i % 2 ? PI / 2 : 0, .05 * i)
  m.scale.set(1, 1.35, 1)
}

// Dial: ivory enamel, guilloché centre, Roman numerals, railway minute track.
const dialMap = paper(2048, 2048, (c, w) => {
  const o = w / 2
  const g = c.createRadialGradient(o, o, 0, o, o, o)
  g.addColorStop(0, '#f4ecdb'); g.addColorStop(.75, '#eadfc8'); g.addColorStop(1, '#d9cbb0')
  c.fillStyle = g; c.fillRect(0, 0, w, w)
  c.translate(o, o)
  c.strokeStyle = 'rgba(120,100,70,.10)'; c.lineWidth = 2
  for (let r = 18; r < 520; r += 9) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke() }
  c.strokeStyle = '#2b2118'; c.fillStyle = '#2b2118'
  for (const [r, lw] of [[860, 3], [975, 4], [540, 2.5]]) { c.lineWidth = lw; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke() }
  for (let i = 0; i < 60; i++) {
    c.save(); c.rotate(i / 60 * TAU)
    const big = i % 5 === 0
    c.fillRect(big ? -6 : -2.5, -975, big ? 12 : 5, big ? 115 : 70)
    c.restore()
  }
  c.font = '168px Caladea, "Bitstream Charter", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'
  const nums = 'XII I II III IIII V VI VII VIII IX X XI'.split(' ')
  nums.forEach((t, i) => {
    c.save(); c.rotate(i / 12 * TAU); c.translate(0, -735); c.fillText(t, 0, 0, i === 8 ? 260 : 240); c.restore()
  })
})
dialMap.anisotropy = 16
const dial = mesh(watch, new T.CircleGeometry(1.0, 192), shader(vert, glsl + `
varying vec3 vN,vW;varying vec2 vUv;uniform sampler2D map;
void main(){
 vec3 t=texture2D(map,vUv).rgb;t=pow(t,vec3(2.2));
 vec3 n=normalize(vN),v=normalize(cameraPosition-vW),L=normalize(vec3(-.55,.62,.62));
 float r=length(vUv-.5)*2.;
 float lit=.62+.5*sat(dot(n,L));
 float sheen=pow(sat(dot(reflect(-v,n),L)),40.)*.35;
 vec3 col=t*lit*1.15*(1.-.45*ss(.9,1.,r))+sheen*vec3(1.,.95,.85);
 gl_FragColor=vec4(col,1.);
}`, {map: dialMap}))
dial.position.z = .035

// Hands, drawn as flat shapes and stacked above the dial.
function hand(build, mat, z) {
  const sh = new T.Shape(); build(sh)
  const g = new T.ExtrudeGeometry(sh, {depth: .008, bevelEnabled: false, curveSegments: 24})
  const pivot = group(watch); pivot.position.z = z
  mesh(pivot, g, mat); return pivot
}
const hourHand = hand(p => {
  p.moveTo(-.035, -.1); p.lineTo(.035, -.1); p.lineTo(.028, .3)
  p.quadraticCurveTo(.11, .38, 0, .5); p.quadraticCurveTo(-.11, .38, -.028, .3); p.closePath()
}, blued, .045)
const minuteHand = hand(p => {
  p.moveTo(-.03, -.13); p.lineTo(.03, -.13); p.lineTo(.022, .6)
  p.quadraticCurveTo(.06, .68, 0, .82); p.quadraticCurveTo(-.06, .68, -.022, .6); p.closePath()
}, blued, .057)
const secondHand = hand(p => {
  p.moveTo(-.011, -.2); p.lineTo(.011, -.2); p.lineTo(.005, .9); p.lineTo(-.005, .9); p.closePath()
}, red, .069)
const weight = mesh(secondHand, new T.CircleGeometry(.036, 48), red); weight.position.set(0, -.2, .009)
const cap = mesh(watch, new T.CylinderGeometry(.04, .045, .03, 48), gold); cap.rotation.x = PI / 2; cap.position.z = .085

// Crystal: a shallow dome that only adds reflections.
const glass = mesh(watch, new T.SphereGeometry(3, 96, 24, 0, TAU, 0, Math.asin(1.06 / 3)), shader(vert, glsl + env + `
varying vec3 vN,vW;varying vec2 vUv;varying vec3 vP;
void main(){
 vec3 n=normalize(vN),v=normalize(cameraPosition-vW),r=reflect(-v,n);
 float fr=.025+.97*pow(1.-sat(abs(dot(n,v))),5.);
 vec3 col=env(r)*fr*.7;
 col+=vec3(1.,.97,.9)*.22*ss(.05,.0,abs(vP.x*.8+vP.y*.55-.42))*ss(.2,.7,vP.y+.6);
 gl_FragColor=vec4(col,1.);
}`, {}, {transparent: true, depthWrite: false, blending: T.AdditiveBlending}))
glass.rotation.x = PI / 2; glass.position.z = .16 - 3

// The city behind the watch: bokeh discs and rain streaks, all out of focus.
const backdrop = shader(uvVert, glsl + `
varying vec2 st;uniform float rt,rate;uniform vec2 pan;
vec3 bokeh(vec2 p,float cell,float seed,float gain){
 vec2 id=floor(p/cell),f=p/cell-id-.5;
 float h=h2(id+seed);if(h<.64)return vec3(0.);
 vec2 o=(vec2(h2(id+seed+3.1),h2(id+seed+7.7))-.5)*.3;
 float r=.18+.16*h2(id+seed+1.3),d=length(f-o);
 float disc=ss(r,r-.025,d)*(.6+.4*ss(r-.06,r-.01,d));
 vec3 tint=h2(id+seed+9.)>.4?vec3(1.,.55,.22):h2(id+seed+4.)>.5?vec3(.35,.55,1.):vec3(1.,.18,.2);
 return tint*disc*gain*(.3+.7*h2(id+seed+5.));
}
float streaks(vec2 p,float w,float speed,float seed){
 p.x+=p.y*.09;
 float col=floor(p.x/w),h=h2(vec2(col,seed));
 if(h<.55)return 0.;
 float y=p.y+rt*speed*(.8+.4*h)+h*7.;
 float period=.55+.4*h,len=max(.006,.07*abs(rate));
 float f=fract(y/period)*period;
 float across=1.-abs(fract(p.x/w)-.5)*2.;
 return ss(len,0.,f)*ss(0.,.004,f)*pow(across,3.);
}
void main(){
 vec2 p=(st-.5)*vec2(.5625,1.)+pan;
 vec3 c=mix(vec3(.012,.02,.032),vec3(.05,.035,.03),ss(.4,-.6,p.y));
 c+=vec3(.25,.11,.04)*ss(.2,-.9,p.y)*.6;
 c+=bokeh(p+vec2(.3,.1),.16,1.,.4)+bokeh(p*1.3+vec2(.1,.6),.11,8.,.28)+bokeh(p*.7,.24,17.,.25);
 float rain=streaks(p,.006,1.7,3.)+.6*streaks(p*1.4+.3,.005,1.3,9.);
 c+=rain*vec3(.55,.6,.7)*(.35+c*2.);
 gl_FragColor=vec4(c,1.);
}`, {rt: 0, rate: 1, pan: new T.Vector2()})
const back = port(watchWorld, backdrop)

// Camera and watch pose for frame f. Shot 1 is 0-299, shot 4 is 1080-1199.
const LOOK_FOV = 30
const MACRO = 2.5     // frame 0 and frame 1199 camera distance
export const MATCH_DIST = 9.22   // dial radius = 36% of frame width at fov 30
export function watchShot(f, fx) {
  watchWorld.visible = true
  const sec = seconds(f), min = 59 + sec / 60
  secondHand.rotation.z = -sec / 60 * TAU
  minuteHand.rotation.z = -min / 60 * TAU
  hourHand.rotation.z = -(11 + min / 60) / 12 * TAU
  let dist, yaw, pitch, tilt = 0
  if (f < CUT_WATCH) {
    // Macro on the pivot, pull out to the whole watch, then push in to the match size.
    const out = sm(0, 168, f), push = sm(170, 299, f)
    dist = Math.exp(mix(Math.log(MACRO), Math.log(10.8), out) + (Math.log(MATCH_DIST) - Math.log(10.8)) * push)
    yaw = .24 * (1 - sm(0, 230, f)); pitch = .14 * (1 - sm(0, 230, f))
  } else {
    // Arrive tilted like the ripple on the ground, swing face on, push back into the macro.
    tilt = -1.15 * (1 - sm(CUT_WATCH, 1138, f))
    const push = sm(1104, 1196, f)
    dist = Math.exp(mix(Math.log(MATCH_DIST), Math.log(MACRO), push))
    yaw = .24 * sm(1120, 1199, f); pitch = .14 * sm(1120, 1199, f)
  }
  watch.rotation.set(tilt, 0, 0)
  cam.fov = LOOK_FOV; cam.near = .02; cam.far = 200
  cam.position.set(dist * sin(yaw) * cos(pitch), dist * sin(pitch), dist * cos(yaw) * cos(pitch))
  cam.lookAt(0, 0, 0)
  backdrop.uniforms.rt.value = bgRainTime(f)
  backdrop.uniforms.rate.value = bgRainRate(f)
  backdrop.uniforms.pan.value.set(-yaw * .35, -pitch * .35)
  fx.bloom = .2; fx.edge = .9
}
