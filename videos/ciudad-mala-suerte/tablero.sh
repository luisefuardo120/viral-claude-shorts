cd ~/roblox-animation-studio; set -e; O=/tmp/claude-0/s/741189366510/scratchpad
python3 projects/mala-suerte/make_story.py
.venv/bin/python scripts/produce.py mala-suerte --reuse --custom-shots --prepare-only 2>&1 | grep -iE "error|shots," | cut -c1-120
python3 -c "
import json;a=json.load(open('projects/mala-suerte/storyboard.json'));f=json.load(open('projects/mala-suerte/final.json'));a['marca']=f.get('marca');a['title']={**f['title'],'until':1};json.dump(a,open('projects/mala-suerte/storyboard.json','w'))"
rm -rf out/ms-board
npx remotion render src/index.ts Final out/ms-board --props=projects/mala-suerte/storyboard.json --sequence --image-format=jpeg --gl=angle --concurrency=4 --timeout=180000 --browser-executable=$(ls /opt/pw-browsers/chromium_headless_shell-1243/*/chrome-headless-shell) 2>&1 | grep -E "rror|19/19" | head
ffmpeg -y -loglevel error -pattern_type glob -i 'out/ms-board/*.jpeg' -vf "scale=300:-1,tile=7x3" -frames:v 1 $O/ms-board.jpg
