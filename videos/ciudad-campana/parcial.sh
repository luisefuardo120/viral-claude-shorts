# fotos de planos sueltos: parcial.sh 0,6,8 ...   (indices de plano)
cd ~/roblox-animation-studio; O=/tmp/claude-0/s/741189366510/scratchpad
python3 - $1  $2 <<'PY'
import json,sys
a=json.load(open("projects/campana/storyboard.json"));f=json.load(open('projects/campana/final.json'));I=[int(x) for x in sys.argv[1].split(',')]
a['shots']['shots']=[a['shots']['shots'][i] for i in I];a['captions']=[dict(c,f=k) for k,i in enumerate(I) for c in a['captions'][i:i+1]];a['marca']=f['marca']
if I[0]==0:a['title']={**f['title'],'until':1}
json.dump(a,open('projects/campana/parcial'+sys.argv[2]+'.json','w'))
PY
rm -rf out/par$2; npx remotion render src/index.ts Final out/par$2 --props=projects/campana/parcial$2.json --sequence --image-format=jpeg --scale=0.33333 --gl=angle --concurrency=2 --timeout=180000 --browser-executable=$(ls /opt/pw-browsers/chromium_headless_shell-1243/*/chrome-headless-shell) 2>&1 | grep -iE "^error|rror:" | head -3
ffmpeg -y -loglevel error -pattern_type glob -i "out/par$2/*.jpeg" -vf "scale=240:-1,tile=9x4" -frames:v 1 $O/par$2.jpg
