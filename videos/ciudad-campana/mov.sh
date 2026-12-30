# mov.sh A-B SUF : tramo de cuadros a tamano chico, 1 de cada 3
cd ~/roblox-animation-studio; O=/tmp/claude-0/s/741189366510/scratchpad
rm -rf out/mov$2; npx remotion render src/index.ts Final out/mov$2 --props=projects/campana/final.json --frames=$1 --every-nth-frame=1 --sequence --image-format=jpeg --scale=0.25 --muted --gl=angle --concurrency=3 --timeout=180000 --browser-executable=$(ls /opt/pw-browsers/chromium_headless_shell-1243/*/chrome-headless-shell) 2>&1 | grep -iE "^error|rror:" | head -3
ffmpeg -y -loglevel error -pattern_type glob -i "out/mov$2/*.jpeg" -vf "select='not(mod(n,3))',scale=200:-1,tile=9x2" -vsync 0 -frames:v 1 $O/mov$2.jpg
