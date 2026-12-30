# usa los instrumentos de los videos anteriores
import json,numpy as np,wave
src=open('projects/mala-suerte/musica.py').read();nb=open('projects/nubes/musica.py').read()
W=json.load(open('projects/campana/words.json'));w=lambda i:W['words'][i]['t'];END=78.54
exec(src[:src.index('G0=16.1')].replace('T=20.63',f'T={END}'))
b=60/114;e=b/2
exec(nb[nb.index('def loop'):nb.index('am,F_')]);exec(nb[nb.index('def pads'):nb.index('pads(w(105)')])
am,F_,E,C,G_,Dm=(57,60,64),(53,57,60),(52,56,59),(60,64,67),(55,59,62),(50,53,57)
gong=lambda m,v,t:(put(t,bell(m,3.5),v),put(t,bell(m-12,3.5),v*.8),put(t,bass(m-24,1.2),v*1.4))
pic=[None,0,1,2,None,2,1,0]
# misterio
loop(0,w(8)-.1,[am,F_],pic,mel=[None,76,None,None,75,None,None,None],mv=.1)
put(w(8),bell(81,1.6),.16)
put(w(10),pad(45,w(15)-w(10)+.6),.15);put(w(10),pad(52,w(15)-w(10)+.6),.09)
for k in range(4): put(w(10)+k*(w(14)-w(10))/4,pizz((69,64)[k%2]),.18,(-.3,.3)[k%2])
gong(57,.15,w(14))
pads(w(15),w(21),[F_,E],.07);loop(w(21),w(28)-.12,[am],[0,None,None,1,None,None,2,None],bas=.3,sh=0,pz=.22)
# dias graciosos
loop(w(28),w(46)-.1,[C,am,F_,G_],[0,1,2,1],mel=[79,None,76,79,84,None,83,None,81,None,79,76,74,None,79,None],cl=.09)
for k,i in enumerate((46,51,53)): # helado: sube y cae
    t0=w(i);t1=w((50,53,54)[k]);q=(C,Dm,E)[k]
    for j in range(5 if k==0 else 3): put(t0+j*(t1-t0)/(5 if k==0 else 3),pizz(q[j%3]+12+(12 if j>2 else 0)),.26,(-.3,.3)[j%2])
    for j in range(3): put(t1+.12+j*.08,pizz(72-j*3),.24)
loop(w(55),w(60)-.1,[F_,G_],[0,1,2,1],mel=[81,None,84,None,83,None,79,None],cl=.1)
loop(w(60),w(67)-.1,[am],[0,None,None,1,None,None,2,None],bas=.32,sh=0,pz=.24)
for k,i in enumerate((67,68,69,71)):
    r=(60,62,64,65)[k]
    for j,m in enumerate((r,r+4,r+7)): put(w(i)+j*.09,pizz(m+12),.26,(-.3,0,.3)[j])
    put(w(i),bass(r-24),.5);put(w(i),clap(),.13)
loop(w(72),w(78)-.1,[C,G_],[0,1,2,1],mel=[79,None,84,None,88,None,84,None],cl=.1)
# abuela
pads(w(78),w(101),[F_,C,Dm,am,F_,G_],.085)
mb=[72,76,79,76,74,72,69,72,77,76,74,72,69,71,74,79]
for k in range(16): put(w(78)+k*(w(99)-w(78))/16,bell(mb[k],1.7),.13,(-.2,.2)[k%2])
# presa: tension
t=w(101);i=0
while t<w(107)-.05: put(t,bass(33+(i%4==3)),.42);put(t,pizz((57,60,64,60)[i%4]),.18,(-.3,.3)[i%2]);t+=e;i+=1
put(w(107),bass(28,1),.8);put(w(107),pad(44,w(109)-w(107)+.3),.17)
loop(w(109),w(114)-.1,[am,E],pic,cl=.1);gong(57,.15,w(116) if w(116)<w(117) else w(114))
pads(w(117),w(119),[F_],.08)
t=w(119);i=0
while t<w(125)-.05: put(t,bass((33,33,32,32)[i%4]),.45);put(t,pizz((69,68)[i%2]),.17,(-.3,.3)[i%2]);t+=e;i+=1
put(w(125),bass(28,1),.8);put(w(125),pad(44,w(131)-w(125)-.1),.17);put(w(125),pad(51,w(131)-w(125)-.1),.10)
for k,i in enumerate((127,129,130)): put(w(i),bell((64,65,69)[k]),.15)
# todo vuelve: decidido y alegre
loop(w(131),w(159)-.1,[C,G_,am,F_],[0,1,2,1],mel=[84,79,76,79,83,79,74,79,81,76,72,76,81,84,79,None],cl=.14,bas=.62,sh=.07,mv=.15)
# carrera y compuerta
t=w(159);i=0
while t<w(169)-.05:
    c=(am,am,F_,E)[(i//8)%4];put(t,bass(c[0]-24),.5);put(t,pizz(c[i%3]+12),.27,(-.4,.4)[i%2]);put(t,shaker(),.09,.3)
    if i%4==2: put(t,clap(),.15)
    t+=e*.8;i+=1
put(w(169),pad(45,w(173)-w(169)),.13)
for k,i in enumerate((169,170,171,172)): put(w(i),pizz((69,67,65,64)[k]),.26)
# llega la abuela: heroico
loop(w(173),w(180)-.1,[F_,G_],[0,1,2,1],mel=[77,None,81,None,84,None,86,None],cl=.16,bas=.66,mv=.2)
for i in (173,176,179):
    for m in (53,60,65,69): put(w(i),pizz(m+12,.7),.17)
for i in (180,181):
    put(w(i),bass(31,1),.8);put(w(i),clap(),.22)
    for m in (55,59,62,67): put(w(i),pizz(m+12,.7),.22)
    for k in range(4): put(w(i)+.12+k*.11,pizz(67+k*(2 if i==180 else 3)),.2,(-.3,.3)[k%2])
loop(w(182),w(186)-.1,[C,G_],[0,1,2,1],mel=[84,88,91,88,86,83,79,83],cl=.17,bas=.66,mv=.2)
# el giro
pads(w(186),w(198)-.05,[F_,C,Dm,am,F_],.085)
for i,m in ((186,72),(188,76),(189,77),(190,76),(192,72),(193,81),(194,79),(195,76),(196,74),(197,72)): put(w(i),bell(m,1.8),.15,.15)
# sepia
pads(w(198),w(213),[am,Dm,E,am],.075);put(w(202),bass(28,1.2),.8);put(w(204),bass(33,1),.5)
for i,m in ((198,69),(200,72),(205,76),(206,74),(208,72),(210,69),(212,68)): put(w(i),bell(m,1.9),.13,-.15)
pads(w(213),w(221),[F_,Dm,E],.085)
for i,m in ((215,65),(217,69),(218,72),(219,71),(220,68)): put(w(i),bell(m,1.8),.13)
pads(w(221),w(227),[F_,C],.09)
for i,m in ((221,77),(223,76),(224,79),(226,84)): put(w(i),bell(m,1.8),.15)
# noche final: sube... y se corta del todo en Medianoche
t=w(227);i=0;t1=w(235)-.12
while t<t1-.05:
    u=(t-w(227))/(t1-w(227));c=(am,F_,Dm,E)[min(3,int(u*4))];put(t,bass(c[0]-24),.3+.35*u);put(t,pizz(c[i%3]+12),.16+.14*u,(-.4,.4)[i%2]);put(t,shaker(),.03+.07*u,.3);t+=e*.8;i+=1
k0=int((w(235)-.08)*R);fd=int(.06*R)
for q in (L,Rr): q[k0-fd:k0]*=np.linspace(1,0,fd);q[k0:]=0
# la manana: vuelve bajito
pads(w(237),w(245),[F_,G_],.08)
for i,m in ((237,72),(239,76),(241,77),(244,79)): put(w(i),bell(m,1.7),.14)
loop(w(245),w(249)-.1,[C,G_],[0,1,2,1],mel=[84,88,91,88,86,83,79,83],cl=.17,bas=.66,mv=.19)
put(w(249),pad(53,w(255)-w(249)+.3),.08);put(w(249),pad(57,w(255)-w(249)+.3),.06)
for i,m in ((255,76),(256,79),(257,84)): put(w(i),bell(m,1.8),.18)
pads(w(258),END-.05,[C],.10)
for k,m in enumerate((72,76,79,84,88)): put(w(259)+.05+k*.12,bell(m,1.9),.15,(-.2,.2)[k%2])
a=src[src.index('def verb'):].replace('mala-suerte','campana');exec(a)
