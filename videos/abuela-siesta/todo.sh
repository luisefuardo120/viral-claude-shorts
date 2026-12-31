#!/bin/bash
# genera todas las tomas; se puede relanzar y sigue donde quedo
cd ~/siesta; mkdir -p out/final
for try in 1 2 3; do for i in $(seq 18); do p=p$i; [ -f out/final/ok_$p ] && continue
 ~/.craftcast/bpyenv/bin/python planos.py $p 720 16 todo out/final >> out/final/log_$p 2>&1
 N=$(python3 -c "
import re;t=open('planos.py').read();A=eval(re.search(r'A3=(\[.*\])',t).group(1));print([round(b*24)-round(a*24) for n,a,b in A if n=='$p'][0])")
 [ $(ls out/final/${p}_????.png | wc -l) = $N ] && touch out/final/ok_$p && echo "$(date +%T) $p listo $N"
done; done; echo FIN
