// Frame, lens magnification, image offset in percent of frame, roll in degrees.
// Each row is an independent continuous camera move. Pair the outgoing and
// incoming velocities across cuts so the eye can stay on its point of interest.
const shots=[
// 1. Watch: settle on the tick, breathe with the pull-out, hold square for the match.
[[0,1.0,0,0,0],[12,1.012,0,0,.4],[60,1.0,0,0,0],[150,1.01,0,0,-.5],[240,1.0,0,0,0],[299,1.0,0,0,0]],
// 2. Moon in the puddle, crane, freeze, frozen glide.
[[300,1.0,0,0,0],[330,1.0,0,0,0],[470,1.015,0,0,.6],[480,1.0,0,0,0],[560,1.012,0,0,-.4],[659,1.02,0,0,0]],
// 3. The drop and the ripple. Square and still at the end for the match.
[[660,1.0,0,0,0],[719,1.02,0,0,0],[740,1.0,0,0,0],[900,1.0,0,0,0],[1079,1.0,0,0,0]],
// 4. Back to the watch and into the loop seam.
[[1080,1.0,0,0,0],[1140,1.01,0,0,.3],[1200,1.0,0,0,0]]]
// Monotone cubic interpolation in log focal length. Tangents vanish on
// reversals. This makes the endpoint of each hit sharp while the hold glides.
function sample(f,keys){
 let i=1;while(i<keys.length-1&&keys[i][0]<f)i++
 let b=keys[i],a=keys[i-1],prev=keys[i-2]||a,next=keys[i+1]||b
 const d=b[0]-a[0],u=(f-a[0])/d,z=u*u
 let slope=(l,r)=>l*r<=0?0:2*l*r/(l+r)
 return [1,2,3,4].map(j=>{
  const get=k=>j===1?Math.log(k[j]):k[j]
  let x=get(a),y=get(b),sec=(y-x)/d
  let pre=prev===a?sec:slope((x-get(prev))/(a[0]-prev[0]),sec)
  let post=next===b?sec:slope(sec,(get(next)-y)/(next[0]-b[0]))
  let value=x+(y-x)*z*(3-2*u)+d*u*(1-u)*((1-u)*pre-u*post)
  return j===1?Math.exp(value):j===4?value*Math.PI/180:value*.01
 })
}
const impacts=[[0,.22],[60,.16],[120,.16],[180,.16],[240,.2],[300,.42],[480,.9],[660,.36],[720,.8],[1080,.55]]
function pulse(f){
 let a=0,b=0,r=0,g=0
 for(const [n,str] of impacts){
  const d=f-n
  if(d< -1||d>16)continue
  const l=str*Math.exp(-Math.abs(d)*.253)*Math.min(1,d+1)
  a+=l*Math.sin(1.18*d+n)*.022
  b+=l*Math.cos(.97*d-n)*.014
  r+=l*Math.sin(1.3*d+1.)*.035
  g+=l
 }
 return [a,b,r,g]
}
export function lens(f){
 let track=shots.findLast(row=>row[0][0]<=f)
 let maxOverscan=1.024
 const get=t=>{
  let [z,x,y,a]=sample(t,track)
  const [sx,sy,sr]=pulse(t)
  a+=sr;x+=sx;y+=sy
  const sc=Math.abs(Math.sin(a)),cc=Math.abs(Math.cos(a))
  let w=1.033+2*Math.abs(x),h=1.033+2*Math.abs(y)
  maxOverscan=Math.max(maxOverscan,Math.max(w*cc+h*sc/.5625,h*cc+w*sc*.5625)/z)
  return [1/z,x,y,a]
 }
 const lA=get(f-.46),lB=get(f+.46),lC=get(f)
 const speed=Math.abs(lA[0]-lB[0])+Math.abs(lA[3]-lB[3])*.71+Math.hypot(lA[1]-lB[1],(lA[2]-lB[2])*1.6)
 const jolt=pulse(f)[3]
 const warp=Math.min(.047,.126*speed)+.01*jolt
 return {lA,lB,lC,warp,jolt,os:Math.min(2.4,maxOverscan*1.037)}
}
