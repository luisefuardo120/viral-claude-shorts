import numpy as np, wave
R=48000; T=20.63; n=int(R*T); L=np.zeros(n);Rr=np.zeros(n); g=np.random.default_rng(2)
hz=lambda m:440*2**((m-69)/12)
def put(t,x,v=1,pan=0):
    i=int(t*R); x=x[:max(0,n-i)]; L[i:i+len(x)]+=x*v*np.sqrt((1-pan)/2); Rr[i:i+len(x)]+=x*v*np.sqrt((1+pan)/2)
def pizz(m,d=.55):
    t=np.arange(int(R*d))/R;f=hz(m);x=sum(np.sin(2*np.pi*f*k*t*(1+.0003*k*k))*np.exp(-t*(6+3.2*k))/k**1.15 for k in range(1,9))
    return x*np.minimum(1,t*700)+.12*g.standard_normal(len(t))*np.exp(-t*260)
def bell(m,d=1.3):
    t=np.arange(int(R*d))/R;f=hz(m);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for r,a,k in((1,1,3.2),(2.76,.35,6),(5.4,.15,11)))*np.minimum(1,t*900)
def bass(m,d=.42):
    t=np.arange(int(R*d))/R;f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t*300)
def pad(m,d):
    t=np.arange(int(R*d))/R;e=np.minimum(1,t/.35)*np.minimum(1,(d-t)/.5);return sum(np.sin(2*np.pi*hz(m)*(1+q)*t+i) for i,q in enumerate((-.002,0,.0021)))*e/3
def shaker():
    t=np.arange(int(R*.07))/R;x=np.diff(g.standard_normal(len(t)+1));return x*np.exp(-t*60)
def clap():
    t=np.arange(int(R*.16))/R;x=np.diff(g.standard_normal(len(t)+1));return x*(np.exp(-t*30)+.8*(t>.012)*np.exp(-(t-.012)*45))
G0=16.1; b=60/118; e=b/2
# parte 1: la menor, pillina
ch=[(57,60,64),(53,57,60),(52,56,59),(57,60,64)]
t=0;i=0
while t<12.45:
    c=ch[(i//8)%4]; pat=[None,0,1,2,None,2,1,0][i%8]
    if i%4==0: put(t,bass(c[0]-24+(7 if i%8==4 else 0)),.55)
    if pat is not None: put(t,pizz(c[pat]+12),.34,(-.35,.35)[i%2])
    if i%2: put(t,shaker(),.05,.4)
    if i%16 in(6,7): put(t,pizz(76-(i%16==7)*1),.22,.2)
    t+=e;i+=1
# espera: tension
for k in range(6): put(12.58+k*.35,pizz(64+(k%2)),.2,(-.2,.2)[k%2])
put(12.5,pad(45,2.3),.16);put(12.5,pad(51,2.3),.10)
put(14.7,bass(40),.4);put(15.2,pizz(68),.3);put(15.56,pizz(64),.3)
# parte 2: do mayor
ch=[(60,64,67),(55,59,62),(57,60,64),(53,57,60)]; mel=[79,None,76,79,84,None,83,79,81,None,79,76,74,76,79,None]
t=G0;i=0
while t<20.05:
    c=ch[(i//4)%4]
    if i%2==0: put(t,bass(c[0]-24),.55)
    put(t,pizz(c[i%3]+12),.28,(-.4,.4)[i%2]); put(t,shaker(),.07,.3)
    if i%4==2: put(t,clap(),.10,-.1)
    if mel[i%16]: put(t,bell(mel[i%16]),.17,.15)
    if i%4==0:
        for m in c: put(t,pad(m,b*2.2),.06)
    t+=e;i+=1
for m in (60,67,72,76): put(20.05,pizz(m,.6),.2)
def verb(x):
    ir=g.standard_normal(int(R*.9))*np.exp(-np.arange(int(R*.9))/R*7);N=len(x)+len(ir);y=np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(ir,N),N)[:len(x)];return x+y/np.abs(y).max()*np.abs(x).max()*.16
L,Rr=verb(L),verb(Rr);k=max(np.abs(L).max(),np.abs(Rr).max());o=np.stack([L,Rr],1)/k*.8
o[-int(R*.12):]*=np.linspace(1,0,int(R*.12))[:,None]
w=wave.open('projects/mala-suerte/audio/musica.wav','wb');w.setparams((2,2,R,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes());w.close()
