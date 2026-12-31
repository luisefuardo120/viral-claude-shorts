# musica (sigue el cuento) + efectos + voz -> audio/mezcla.wav
import os,json,wave,subprocess,numpy as np
H=os.path.dirname(os.path.abspath(__file__));os.chdir('/root/roblox-animation-studio')
src=open('projects/mala-suerte/musica.py').read();nb=open('projects/nubes/musica.py').read();END=47.42
exec(src[:src.index('G0=16.1')].replace('T=20.63',f'T={END}'))
b=60/116;e=b/2
exec(nb[nb.index('def loop'):nb.index('am,F_')]);exec(nb[nb.index('def pads'):nb.index('pads(w(105)')])
am,F_,E,C,G_,Dm=(57,60,64),(53,57,60),(52,56,59),(60,64,67),(55,59,62),(50,53,57)
gong=lambda m,v,t:(put(t,bell(m,3),v),put(t,bell(m-12,3),v*.8),put(t,bass(m-24,1.2),v*1.4))
pic=[0,None,1,2,None,1,2,None]
def corre_(t,t1,cs,v=1):
    i=0
    while t<t1-.05:
        c=cs[(i//8)%len(cs)];put(t,bass(c[0]-24),.5*v);put(t,pizz(c[i%3]+12),.25*v,(-.4,.4)[i%2]);put(t,shaker(),.08*v,.3)
        if i%4==2:put(t,clap(),.14*v)
        t+=e*.8;i+=1
# puntillas -> descubierto
loop(0,3.2,[am,E],pic,mel=[None,None,76,None,None,75,None,None],mv=.10,bas=.45)
put(3.62,pad(44,1.2),.14);gong(56,.14,3.62)
loop(4.98,7.45,[C,G_],[0,1,2,1],mel=[79,None,84,None,83,None,79,None],cl=.09)
for k,m in enumerate((76,75,74,73)):put(7.5+k*.16,pizz(m),.26,(-.3,.3)[k%2])
put(8.14,bass(33,.8),.6)
loop(8.66,11.62,[am,F_],[0,1,2,1],mel=[81,None,None,76,None,79,None,None],cl=.10)
corre_(11.72,13.1,[am,E])
loop(13.16,15.4,[C,F_],[0,1,2,1],mel=[84,None,83,None,81,None,79,None],cl=.09)
# la mano en la frente: suspenso de juguete
loop(15.5,18.2,[am,E],[0,None,None,1,None,None,2,None],bas=.32,sh=0,pz=.24);put(17.2,bell(76,1.6),.13)
for j,m in enumerate((67,71,74,79)):put(18.66+j*.07,bell(m,1.6),.14)
loop(19.38,21.3,[am,F_],[0,1,2,1],cl=.12)
for k in range(9):put(21.4+k*.26,pizz(57+k*2),.18+.012*k,(-.3,.3)[k%2]);put(21.4+k*.26,bass(33+k,.3),.35)
# jardin: vals dulce
pads(23.86,28.0,[C,am,F_,G_],.085)
for k,m in enumerate((79,84,83,79,76,81,79,76,77,81,84,83,79,74)):put(23.86+k*.29,bell(m,1.5),.13,(-.2,.2)[k%2])
corre_(28.1,29.6,[Dm,E]);
loop(29.76,31.45,[am],[0,1,2,1],cl=.12)
put(31.6,bass(28,1.2),.8);put(31.9,pad(45,1.0),.10)
pads(32.9,34.8,[am,E],.09)
for t_,m in((33.56,69),(34.04,68)):put(t_,bell(m,1.8),.16)
for k in range(5):put(34.9+k*.15,pizz(64+(0,3,5,8,12)[k]),.22)
# carrera de abuelas
def heroe(t0,t1,cs,mel):
    loop(t0,t1,cs,[0,1,2,1],mel=mel,cl=.17,bas=.68,sh=.08,mv=.19)
    t=t0
    while t<t1-.1:put(t,bass(36,.2),.35);t+=b
for m in(53,60,65,69):put(35.7,pizz(m+12,.8),.2)
heroe(35.7,39.6,[F_,G_,am,C],[84,None,81,84,86,None,83,None,88,86,84,81,84,None,79,None])
# lo entiende: silencio y pizzicato
for t_,m in((39.76,69),(40.02,67),(40.18,65),(40.58,64)):put(t_,pizz(m,.8),.30)
put(40.95,bass(33,.8),.5)
loop(41.46,43.1,[am,F_],[0,None,1,None,2,None,1,None],bas=.4,sh=.04,pz=.26)
gong(60,.13,43.3)
heroe(44.42,46.3,[F_,G_],[81,None,84,None,86,None,88,None])
for t_ in(46.32,46.58):
    for m in(48,60,64,67,72):put(t_,pizz(m+12,.9),.18)
    put(t_,bass(36,.9),.7);put(t_,clap(),.2)
ML,MR=L.copy(),Rr.copy()
# ---------- efectos
L[:]=0;Rr[:]=0;S='sfx/'
def load(p):return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
nr=lambda x:x/(abs(x).max()+1e-9);cache={}
def sfx(t,n,v,pan=0,dur=None,vel=1,ini=0):
    if n not in cache:cache[n]=nr(load(S+n+'.wav'))
    x=cache[n][int(ini*R):]
    if vel!=1:x=np.interp(np.arange(0,len(x)-1,vel),np.arange(len(x)),x)
    if dur:
        x=x[:int(dur*R)].copy();k=min(len(x)//2,int(.2*R));x[-k:]*=np.linspace(1,0,k);h=min(k,int(.05*R));x[:h]*=np.linspace(0,1,h)
    put(t,x,v,pan)
def ruido(m,k):return np.convolve(g.standard_normal(m),np.ones(k)/k,'same')
def pala(t,v=.3,pan=0):
    d=.22;q=np.arange(int(R*d))/R;put(t,nr(ruido(len(q),9)*(np.exp(-q*22)+.5*np.exp(-((q-.07)/.03)**2))),v,pan)
def tierra(t,v=.2,pan=0,n_=16):
    x=np.zeros(int(R*.45))
    for _ in range(n_):
        k=int(g.uniform(0,.32)*R);m=int(.03*R);x[k:k+m]+=ruido(m,30)*np.exp(-np.arange(m)/R*110)*g.uniform(.3,1)
    put(t,nr(x),v,pan)
def cava(t,t1,c,v=1):
    while t<t1:pala(t,.32*v,-.2);tierra(t+c*.45,.24*v,.3);t+=c
def golpe(t,f=95,v=.6):
    q=np.arange(int(R*.35))/R;put(t,(np.sin(2*np.pi*(f*q+18*np.exp(-q*30)/30))*np.exp(-q*14)+.5*nr(ruido(len(q),5))*np.exp(-q*60)),v)
def motor(t,d,f0,f1,v,p0=0,p1=0):
    # motorcito de juguete: explosiones suaves que aceleran
    m=int(R*d);q=np.arange(m)/R;f=np.linspace(f0,f1,m)*(1+.03*np.sin(2*np.pi*3*q));ph=np.cumsum(f)/R;a=ph%1
    x=np.exp(-a*5)*(np.sin(2*np.pi*a*3)+.5*np.sin(2*np.pi*a*7))+.12*ruido(m,6)*np.exp(-a*4);x=np.convolve(x,np.ones(14)/14,'same');x=nr(x)
    en=np.minimum(1,q/.12)*np.minimum(1,(d-q)/.2);pn=np.linspace(p0,p1,m);i=int(t*R);k=min(m,len(L)-i);L[i:i+k]+=(x*en*v*np.sqrt((1-pn)/2))[:k];Rr[i:i+k]+=(x*en*v*np.sqrt((1+pn)/2))[:k]
def patito(t,v=.2):
    q=np.arange(int(R*.16))/R;f=900+500*np.sin(np.pi*q/.16);put(t,np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/R))*np.sin(np.pi*q/.16)**.5,v*.5)
for k in range(5):sfx(.25+k*.4,'pop_soft',.10,(-.3,.3)[k%2],vel=.7)
sfx(2.80,'crujido',.42,-.2);golpe(3.62,70,.35);sfx(4.2,'pop_soft_in',.2)
sfx(5.0,'whoosh_quick',.3,-.2);sfx(5.7,'whoosh_short',.22);sfx(5.9,'pajaros',.14,.3,2.7);sfx(6.3,'agua',.16,.4,2.3);sfx(7.55,'pop_b',.25,-.3);sfx(7.95,'pop_soft',.2,.4)
sfx(9.25,'crujido',.25,.2,vel=1.5);sfx(9.6,'whoosh_quick',.22);golpe(9.95,140,.4);cava(10.25,11.6,.42)
for k in range(5):golpe(11.75+k*.25,110,.16)
sfx(12.9,'pop_soft_in',.3,.4)
sfx(13.9,'whoosh_quick',.2);sfx(14.76,'pop_c',.38);sfx(15.1,'pop_soft',.16)
sfx(15.86,'pop_soft',.22,.2)
for k in range(4):sfx(16.2+k*.26,'pop_soft',.09,.2,vel=.8)
sfx(18.4,'whoosh_quick',.2,-.3);sfx(18.7,'bell_pop',.22)
cava(19.42,20.3,.4,.8);sfx(20.05,'whoosh_air',.28);cava(20.6,21.3,.4,.8)
sfx(21.45,'estira',.2,vel=.8)
for k in range(8):tierra(21.45+k*.27,.12+.022*k,(-.3,.3)[k%2],22)
golpe(23.45,60,.3)
sfx(23.9,'pajaros',.12,.2,4.0)
for k in range(8):sfx(24.25+k*.15,('pop','pop_b','pop_c')[k%3],.15,(-.4,.4)[k%2],vel=1+.05*k)
sfx(26.3,'agua',.18,.2,1.7);sfx(26.55,'pop_soft',.18)
sfx(27.7,'agua',.25,0,2.0);sfx(28.12,'splash',.42,.2);sfx(28.55,'pop_c',.22);patito(28.95);patito(29.3,.14)
cava(29.72,31.45,19/24)
golpe(31.6,85,.75);golpe(31.62,210,.4);tierra(31.65,.35,.2,30);tierra(31.9,.25,-.2,26)
sfx(32.92,'whoosh_air',.18);golpe(33.5,160,.25)
sfx(34.72,'crujido',.35,.2,vel=.85);sfx(34.95,'whoosh_air',.3)
sfx(35.6,'crowd_cheer',.20,0,4.1)
for k,(t_,f0,f1) in enumerate(((35.55,20,34),(35.9,24,38),(36.6,18,33),(37.5,22,36),(38.3,19,32))):motor(t_,1.9 if k else 2.3,f0,f1,.17,-.8,.8);sfx(t_+.75,'whoosh_quick',.2,.2)
for k in range(3):motor(39.72+k*.55,.9,30-3*k,22,.055,.7,-.7)
sfx(40.72,'pop_soft',.16);sfx(41.04,'pop_soft',.16,vel=.9)
for k in range(3):sfx(41.6+k*.27,'pop_soft',.09,.4,vel=.7)
sfx(42.45,'whoosh_quick',.2,.2);sfx(43.28,'pop_c',.42);golpe(43.3,150,.28);motor(43.7,1.5,14,17,.05,.5,.5)
motor(45.05,2.3,17,34,.2,-.6,.6);sfx(45.2,'crowd_cheer',.17,0,2.2)
for k in range(10):golpe(45.2+k*.161,120,.11)
sfx(46.32,'bell_pop',.2)
FL,FR=L.copy(),Rr.copy()
# ---------- voz al frente
V_=nr(load(H+'/audio/todo.mp3'));vz=np.zeros(len(L));vz[:min(len(V_),len(L))]=V_[:len(L)]
env=np.convolve(abs(vz),np.ones(int(.12*R))/int(.12*R),'same');duck=1-.45*np.clip(env/.07,0,1)
o=np.stack([vz*.9+(ML*.62*duck+FL*(.55+.45*duck)),vz*.9+(MR*.62*duck+FR*(.55+.45*duck))],1)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print('voz',rms(vz*.9),'musica',rms(ML*.62*duck),'efectos',rms(FL))
o=np.tanh(o/max(1,abs(o).max()/1.25)*1.0)
o[-int(.25*R):]*=np.linspace(1,0,int(.25*R))[:,None];o/=abs(o).max()/.95
f_=wave.open(H+'/audio/pre.wav','wb');f_.setparams((2,2,R,0,'NONE',''));f_.writeframes((o*32767).astype('<i2').tobytes());f_.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',H+'/audio/pre.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar',str(R),H+'/audio/mezcla.wav'])
