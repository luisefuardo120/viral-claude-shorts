# usa los instrumentos del video anterior
import json,numpy as np,wave
src=open('projects/mala-suerte/musica.py').read()
W=json.load(open('projects/nubes/words.json'));w=lambda i:W['words'][i]['t'];END=W['speech_end']+22/30
exec(src[:src.index('G0=16.1')].replace('T=20.63',f'T={END}'))
b=60/112;e=b/2
def loop(t0,t1,ch,pat,bas=.5,pz=.32,sh=.05,cl=0,mel=None,mv=.15,oct=12):
    t=t0;i=0
    while t<t1-.05:
        c=ch[(i//8)%len(ch)];q=pat[i%len(pat)]
        if bas and i%4==0: put(t,bass(c[0]-24+(7 if i%8==4 else 0)),bas)
        if q is not None: put(t,pizz(c[q]+oct),pz,(-.35,.35)[i%2])
        if sh and i%2: put(t,shaker(),sh,.4)
        if cl and i%4==2: put(t,clap(),cl,-.1)
        if mel and mel[i%len(mel)]: put(t,bell(mel[i%len(mel)]),mv,.2)
        t+=e;i+=1
am,F_,E,C,Gm,Dm=(57,60,64),(53,57,60),(52,56,59),(60,64,67),(55,59,62),(50,53,57)
pic=[None,0,1,2,None,2,1,0]
loop(0,w(36)-.1,[am,F_,Dm,E],pic)                                   # secreto
put(w(29),pad(57,1.8),.10);put(w(33),bell(76),.13);put(w(33)+.3,bell(72),.13)
loop(w(36),w(51)-.12,[C,F_,Gm,C],[0,1,2,1],mel=[79,None,76,None,84,None,79,None],cl=.07)   # lola
loop(w(51),w(60)-.1,[am],[0,None,None,1,None,None,2,None],bas=.35,sh=0,pz=.26)
for k,m in enumerate((72,71,69)): put(w(60)+k*.18,pizz(m),.3)
# fuego: motor tenso
t=w(65);put(t,pad(45,w(69)-t+.4),.2);put(t,pad(48,w(69)-t+.4),.13)
t=w(69);i=0
while t<w(75)-.05:
    c=(am,am,F_,E)[(i//8)%4];put(t,bass(c[0]-24),.42);put(t,pizz(c[i%3]+12),.26,(-.4,.4)[i%2]);put(t,shaker(),.09,.3)
    if i%4==2: put(t,clap(),.13)
    t+=e*.8;i+=1
d=w(88)-w(75);put(w(75),pad(45,d),.17);put(w(75),pad(52,d),.11);put(w(75),pad(56,d),.07)
for k,m in ((78,69),(80,68),(82,64),(85,72),(87,71)): put(w(k),bell(m),.12)
# lola vuela: sube y gana
for k in range(10): put(w(88)+k*(w(94)-w(88))/10,pizz((57,60,64,69,72,76,81,84,88,93)[k]),.22+.01*k,(-.3,.3)[k%2])
loop(w(94),w(100)-.1,[C,Gm,am,F_],[0,1,2,1],mel=[84,79,76,79,83,79,74,79],cl=.14,bas=.6,mv=.17)
t=w(100);i=0
while t<w(104): put(t,bass(33),.6);put(t+b*.5,bass(32),.3);t+=b;i+=1
put(w(104),bass(28,.9),.8);put(w(104),pad(44,1),.2)
# encuentro y recuerdo: solo campanas y colchon
def pads(t0,t1,ch,v=.10):
    q=(t1-t0)/len(ch)
    for k,c in enumerate(ch):
        for m in c: put(t0+k*q,pad(m,q+.35),v)
pads(w(105),w(120),[am,F_,C,Gm],.075)
for k,m in ((105,76),(107,74),(108,72),(111,79),(114,84),(118,76),(120,79),(121,84)): put(w(k),bell(m),.13,.2)
pads(w(122),w(135),[F_,C,Dm,am],.085)
mb=[72,76,79,84,83,79,76,74,72,69,72,65]
for k in range(12): put(w(122)+k*(w(133)-w(122))/12,bell(mb[k],1.6),.15,(-.2,.2)[k%2])
pads(w(135),w(142),[am,F_,Gm],.10);put(w(135),bass(33,.8),.6)
for k,m in ((139,72),(140,76),(141,79)): put(w(k),bell(m,1.7),.16)
loop(w(142),W['speech_end']-.1,[C,F_,Gm,C],[0,1,2,1],mel=[79,84,88,84,81,84,79,76],cl=.13,bas=.6,sh=.07,mv=.17)
for m in (60,67,72,76,84): put(W['speech_end']+.05,pizz(m,.65),.2)
a=src[src.index('def verb'):].replace('mala-suerte','nubes');exec(a)
