cd ~/roblox-animation-studio/projects/mala-suerte/audio
ffmpeg -y -v error -i mix.wav -i musica.wav -filter_complex "[0:a]aresample=48000,apad=whole_dur=20.63,pan=stereo|c0=c0|c1=c0,asplit[v][k];[1:a]volume=0.78[m];[m][k]sidechaincompress=threshold=0.06:ratio=2.5:attack=15:release=220[d];[v][d]amix=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=9" -ar 48000 -t 20.633 final.wav
