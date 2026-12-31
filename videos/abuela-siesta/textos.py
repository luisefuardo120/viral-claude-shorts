# subtitulos de 1-2 palabras + titulo inicial + marca -> textos.ass (1080x1920)
import json,re
W=json.load(open('audio/words.json'))['words'];W[104]['t']=29.76
FIN=47.42;AM={'siesta','puerta','gato','ventana','debajo','hoyo','cama','perro','gorro','frente','peludo','sopa','montaña','flores','encantan','riega','inunda','hondo','prohibido','nietos','todas','abuelas','carrera','mecedoras','motor','dormir','detrás','casco','duermes','empujas'}
lim=lambda s:re.sub(r'[^\wáéíóúñü]','',s.lower());ts=lambda t:f'{int(t//3600)}:{int(t//60)%60:02d}:{t%60:05.2f}'
G=[];i=0
while i<len(W):
    g=[i]
    while len(g)<3 and g[-1]+1<len(W):
        a=W[g[-1]]['w'];n=W[g[-1]+1]['w']
        if re.search(r'[.,:…!?"]$',a) or len(' '.join(W[k]['w'] for k in g)+n)>12 :break
        g.append(g[-1]+1)
    G.append(g);i=g[-1]+1
o=["[Script Info]","ScriptType: v4.00+","PlayResX: 1080","PlayResY: 1920","","[V4+ Styles]",
"Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
"Style: S,Poppins,142,&H00FFFFFF,&H00FFFFFF,&H00201410,&H64000000,-1,0,0,0,100,100,0,0,1,11,5,5,60,60,0,1",
"Style: T,Poppins,172,&H00FFFFFF,&H00FFFFFF,&H00201410,&H64000000,-1,0,0,0,100,100,-1,0,1,13,6,5,40,40,0,1",
"Style: M,Poppins,44,&H30FFFFFF,&H30FFFFFF,&H70201410,&H64000000,-1,0,0,0,100,100,0,0,1,3,0,5,40,40,0,1","","[Events]",
"Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
D=lambda a,b,s,t:o.append(f"Dialogue: 0,{ts(a)},{ts(b)},{s},,0,0,0,,{t}")
D(0,1.62,'T',r"{\pos(540,330)\fad(0,120)}CÓMO ESCAPARTE\N{\c&H32D2FF&}DE LA SIESTA")
D(0,FIN,'M',r"{\pos(540,1700)}@curiosferagfx")
for n,g in enumerate(G):
    a=W[g[0]]['t'];b=W[G[n+1][0]]['t'] if n+1<len(G) else 46.4;b=min(b,W[g[-1]]['end']+.45)
    tx=' '.join((r'{\c&H32D2FF&}' if lim(W[k]['w']) in AM else r'{\c&HFFFFFF&}')+re.sub(r'["“”.,:;]','',W[k]['w']).upper() for k in g)
    D(a,b,'S',r"{\pos(540,1420)\fscx82\fscy82\t(0,90,\fscx106\fscy106)\t(90,150,\fscx100\fscy100)}"+tx)
open('textos.ass','w').write('\n'.join(o)+'\n');print([' '.join(W[k]['w'] for k in g) for g in G])
