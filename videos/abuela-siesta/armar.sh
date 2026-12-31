#!/bin/bash
# armar.sh N salida.mp4 : une las tomas p1..pN con sonido y subtitulos
cd ~/siesta; N=$1; rm -rf out/seq; mkdir out/seq; k=0
for i in $(seq $N); do for f in out/final/p${i}_????.png; do ln -s ../../$f out/seq/$(printf %05d $k).png; k=$((k+1)); done; done
T=$(python3 -c "print($k/24)"); echo "cuadros $k duracion $T"
nice -n 10 ffmpeg -y -loglevel error -framerate 24 -i out/seq/%05d.png -i audio/mezcla.wav -t $T -vf "scale=1080:1920:flags=lanczos,eq=saturation=1.12,unsharp=5:5:0.35,ass=textos.ass:fontsdir=/root/roblox-animation-studio/public/fonts,format=yuv420p" -af "afade=t=out:st=$(python3 -c "print(max(0,$T-.15))"):d=0.15" -c:v libx264 -preset medium -crf 17 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart "$2"
