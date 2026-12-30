# fotos de planos sueltos: parcial.sh 0,6,8 ...   (indices de plano)
cd ~/roblox-animation-studio; O=/tmp/claude-0/s/741189366510/scratchpad
python3 projects/nubes/make_story.py >/dev/null; .venv/bin/python scripts/produce.py nubes --reuse --custom-shots --prepare-only 2>&1 | grep -iE "error" | cut -c1-200
python3 - $1 <<'PY'
import json,sys
a=json.load(open('projects/nubes/storyboard.json'));f=json.load(open('projects/nubes/final.json'));I=[int(x) for x in sys.argv[1].split(',')]
a['shots']['shots']=[a['shots']['shots'][i] for i in I];a['captions']=[dict(c,f=k) for k,i in enumerate(I) for c in a['captions'][i:i+1]];a['marca']=f['marca']
if I[0]==0:a['title']={**f['title'],'until':1}
json.dump(a,open('projects/nubes/parcial.json','w'))
PY
rm -rf out/par; npx remotion render src/index.ts Final out/par --props=projects/nubes/parcial.json --sequence --image-format=jpeg --scale=0.5 --gl=angle --concurrency=3 --timeout=180000 --browser-executable=$(ls /opt/pw-browsers/chromium_headless_shell-1243/*/chrome-headless-shell) 2>&1 | grep -iE "^error|rror:" | head -3
ffmpeg -y -loglevel error -pattern_type glob -i 'out/par/*.jpeg' -vf "scale=270:-1,tile=7x2" -frames:v 1 $O/par.jpg
