// Routes each master frame to its scene. See SHOTMAP.md for the cut list.
import {scene,time,effects,render} from './core.js'
import {watchShot} from './watch.js'
import {streetShot} from './street.js'
import {CUT_MOON,CUT_WATCH,FPS} from './timeline.js'

window.frameAt = frame => {
  const fx = effects()
  time.value = frame / FPS
  for (const g of scene.children) g.visible = false
  if (frame < CUT_MOON || frame >= CUT_WATCH) watchShot(frame, fx)
  else streetShot(frame, fx)
  fx.zoom *= .57; fx.spin *= .51
  render(fx, frame, 0)
}
window.ready = true
