// npm ci, then node render.mjs --preview or node render.mjs
// Options: --preview (432x768), --still 300, --range 290-310 (a short test clip),
//          --music ./track.mp3, --out name.mp4
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {spawn, spawnSync} from 'node:child_process'
import {once} from 'node:events'
import {fileURLToPath, pathToFileURL} from 'node:url'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {parseArgs} from 'node:util'
import {edit} from './edit.js'

const {values:args}=parseArgs({options:{
  preview:{type:'boolean'}, music:{type:'string'}, still:{type:'string'}, range:{type:'string'}, out:{type:'string'}, help:{type:'boolean'}
}})
if(args.help){
 console.log('node render.mjs [--preview] [--still 300] [--range 290-310] [--music ./track.mp3] [--out name.mp4]')
 process.exit(0)
}
const base=path.dirname(fileURLToPath(import.meta.url))
const N=edit.frames, FPS=edit.fps, dur=N/FPS
const music=args.music && path.resolve(args.music)
if(music && !fs.statSync(music,{throwIfNoEntry:false})?.isFile()) throw Error('Cannot find local music file '+music)
const stills = args.still === undefined ? null : args.still.split(',').map(Number)
if(stills && stills.some(n=>!Number.isInteger(n)||n<0||n>=N))throw Error('--still accepts frames from 0 to '+(N-1)+', comma separated')
const frameNumber = stills ? stills[0] : null
let [from,to]=[0,N-1]
if(args.range){[from,to]=args.range.split('-').map(Number);if(!(from>=0&&to<N&&from<=to))throw Error('--range expects a-b inside 0-'+(N-1))}
const whole=from===0&&to===N-1
const width=args.preview?432:1080
const height=width*16/9
const stem=args.preview?'preview':edit.slug
const name=args.out||(frameNumber!==null?'frame-'+frameNumber+(args.preview?'-small':'')+'.png':whole?stem+'.mp4':stem+'-'+from+'-'+to+'.mp4')
const outDir=path.join(base,'output')
const out=path.join(outDir,name)
fs.mkdirSync(outDir,{recursive:true})
if(frameNumber===null && spawnSync('ffmpeg',['-version'],{stdio:'ignore'}).status!==0)throw Error('FFmpeg needs to be available on the PATH.')
// Sound effects are generated from the same timeline as the picture.
const sfx=path.join(base,'assets','sfx.wav')
if(frameNumber===null && !fs.existsSync(sfx)){
  const r=spawnSync(process.execPath,[path.join(base,'sfx.mjs')],{stdio:'inherit'})
  if(r.status!==0)throw Error('Could not build the sound effects')
}
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'astra-film-'))
let browser,ff,problem
try{
  const pack=await build({entryPoints:[path.join(base,'src','main.js')],bundle:true,write:false,format:'iife',minify:true})
  const html=path.join(tmp,'index.html')
  fs.writeFileSync(html,'<!doctype html><meta charset="utf-8"><body style="margin:0"><script>'+pack.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')+'</script>')
  browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'})
  const page=await browser.newPage({viewport:{width,height}})
  page.on('pageerror',e=>{problem=e.message})
  page.on('console',m=>{if(m.type()==='error')problem=m.text()})
  await page.goto(pathToFileURL(html).href,{waitUntil:'domcontentloaded',timeout:90000})
  if(problem)throw Error(problem)
  await page.waitForFunction(()=>window.ready,null,{timeout:60000})
  async function capture(i,png=false){
    const data=await page.evaluate(({i,png})=>{
      window.frameAt(i)
      const c=document.querySelector('canvas')
      if(!c || c.getContext('webgl2').isContextLost())throw Error('WebGL 2 is unavailable. Check Chrome graphics acceleration.')
      return c.toDataURL(png?'image/png':'image/jpeg',.995).split(',')[1]
    },{i,png})
    if(problem)throw Error(problem)
    return Buffer.from(data,'base64')
  }
  const dest=path.join(tmp,name)
  if(stills){
    for(const n of stills){
      const file=path.join(outDir,'frame-'+n+(args.preview?'-small':'')+'.png')
      fs.writeFileSync(file,await capture(n,true));console.log('Saved '+file)
    }
    process.exitCode=0
  }else{
    const t0=from/FPS, len=(to-from+1)/FPS
    const cfg=['-v','error','-framerate',String(FPS),'-f','image2pipe','-vcodec','mjpeg','-i','pipe:0','-ss',String(t0),'-t',String(len),'-i',sfx]
    if(music)cfg.push('-ss',String(t0),'-i',music,'-filter_complex',`[2:a]aresample=48000,apad,atrim=end=${len},afade=t=out:st=${Math.max(0,len-.19)}:d=.19,volume=0.68[m];[1:a][m]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.87:latency=1[a]`,'-map','0:v:0','-map','[a]')
    else cfg.push('-map','0:v:0','-map','1:a:0')
    cfg.push('-c:a','aac','-b:a','256k','-t',String(len),'-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf',args.preview?'18':'16','-preset',args.preview?'veryfast':'slow','-maxrate',args.preview?'10M':'40M','-bufsize',args.preview?'18M':'72M','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-movflags','+faststart',dest)
    ff=spawn('ffmpeg',cfg,{stdio:['pipe','inherit','inherit']})
    ff.stdin.on('error',e=>{problem=e.message})
    const done=once(ff,'close')
    const started=Date.now()
    for(let i=from;i<=to;i++){
      if(ff.exitCode!==null) throw Error('FFmpeg stopped at frame '+i)
      const data=await capture(i)
      if(!ff.stdin.write(data))await once(ff.stdin,'drain')
      if((i-from)%60===0)console.log('Rendering '+i+' / '+to+'  '+((Date.now()-started)/1000).toFixed(0)+'s')
    }
    ff.stdin.end()
    const [code]=await done
    if(code!==0||problem)throw Error(problem||'FFmpeg exited with status '+code)
  }
  // Keep the previous export rather than overwrite it.
  if(!stills){
    if(fs.existsSync(out)){const prev=out.replace(/\.mp4$/,'-previous.mp4');fs.renameSync(out,prev)}
    fs.copyFileSync(dest,out)
    console.log('Saved '+out)
  }
}finally{
  if(ff && ff.exitCode===null)ff.kill()
  if(browser)await browser.close()
  fs.rmSync(tmp,{recursive:true,force:true})
}
