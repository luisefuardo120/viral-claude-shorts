cd ~/roblox-animation-studio; set -e; O=/tmp/claude-0/s/741189366510/scratchpad
python3 projects/nubes/make_story.py
.venv/bin/python scripts/produce.py nubes --reuse --custom-shots --prepare-only 2>&1 | grep -iE "error|shots," | cut -c1-120
python3 -c "
import json;a=json.load(open('projects/nubes/storyboard.json'));f=json.load(open('projects/nubes/final.json'));a['marca']=f.get('marca');a['title']={**f['title'],'until':1};json.dump(a,open('projects/nubes/storyboard.json','w'))"
rm -rf out/nb-board
npx remotion render src/index.ts Final out/nb-board --props=projects/nubes/storyboard.json --sequence --image-format=jpeg --gl=angle --concurrency=4 --timeout=180000 --browser-executable=$(ls /opt/pw-browsers/chromium_headless_shell-1243/*/chrome-headless-shell) 2>&1 | grep -E "rror|board" | head
ffmpeg -y -loglevel error -pattern_type glob -i 'out/nb-board/*.jpeg' -vf "scale=220:-1,tile=9x5" -frames:v 1 $O/nb-board.jpg
