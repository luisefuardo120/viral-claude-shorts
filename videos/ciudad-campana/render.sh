#!/bin/bash
# render por tramos de 50 imagenes; se puede relanzar y sigue donde quedo
cd ~/roblox-animation-studio; P=projects/campana; F=out/ca-frames; mkdir -p $F
H=$(ls /opt/pw-browsers/chromium_headless_shell-1243/*/chrome-headless-shell)
N=$(python3 -c "import json;print(sum(s['frames'] for s in json.load(open('$P/final.json'))['shots']['shots']))")
for try in 1 2 3 4; do for ((a=0;a<N;a+=50)); do b=$((a+49)); ((b>=N)) && b=$((N-1))
  [ -f $F/ok_$a ] && continue
  rm -rf out/seg; REMOTION_SS=1.5 npx remotion render src/index.ts Final out/seg --props=$P/final.json --frames=$a-$b --sequence --image-format=jpeg --jpeg-quality=96 --muted --gl=angle --concurrency=$((try==1?3:try==2?2:1)) --timeout=180000 --browser-executable=$H > out/seg.log 2>&1
  if [ $(ls out/seg/*.jpeg 2>/dev/null | wc -l) = $((b-a+1)) ]; then
    for f in out/seg/*.jpeg; do n=$(basename $f .jpeg); n=${n##*-}; mv $f $F/$(printf %04d $((10#$n))).jpeg; done; touch $F/ok_$a; echo "$(date +%T) tramo $a-$b listo"; else echo "$(date +%T) tramo $a-$b FALLO"; grep -m2 -iE 'error' out/seg.log | cut -c1-200; fi
done; done; ls $F/*.jpeg | wc -l
