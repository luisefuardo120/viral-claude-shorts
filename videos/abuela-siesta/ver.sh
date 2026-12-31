#!/bin/bash
# ver.sh "p1 p2" "0.1,0.5,0.9" : fotos chicas de varias tomas
cd ~/siesta; mkdir -p out/v; for p in $1; do rm -f out/v/${p}_*; ~/.craftcast/bpyenv/bin/python planos.py $p ${3:-234} 6 $2 out/v 2>&1 | grep -E "Error|error|line [0-9]+, in p" | grep -v CUEW; done
ffmpeg -y -loglevel error -f image2 -pattern_type glob -i "out/v/*.png" -vf "scale=234:-1,tile=${4:-9x2}" -frames:v 1 out/v.jpg
