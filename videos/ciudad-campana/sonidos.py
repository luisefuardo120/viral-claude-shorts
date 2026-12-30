import numpy as np, wave
R=48000; g=np.random.default_rng(9); T=lambda s:np.arange(int(R*s))/R
def filt(x,a,b):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R)+1e-9;return np.fft.irfft(X/(1+(f/b)**4)**.5/(1+(a/f)**4)**.5,len(x))
nz=lambda t:g.standard_normal(len(t))
def save(n,x,pk):
    x=x/np.abs(x).max()*pk;w=wave.open(f'sfx/{n}.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes());w.close()
t=T(3.2);save('campanada',sum(a*np.sin(2*np.pi*147*r*t+i)*np.exp(-t*d) for i,(r,a,d) in enumerate([(.5,.7,.8),(1,1,1.1),(1.19,.7,1.5),(1.5,.5,1.8),(2,.8,2),(2.52,.35,3),(3.01,.3,4),(4.1,.2,6)]))+filt(nz(t),800,6000)*np.exp(-t*60)*.6,.85)
t=T(.4);save('splat',filt(nz(t),150,1800)*np.exp(-t*20)+.8*np.sin(2*np.pi*(170*t-150*t*t))*np.exp(-t*16),.75)
t=T(.9);x=np.zeros(len(t))
for k in np.sort(g.uniform(0,.5,16)): i=int(k*R);m=len(t)-i;x[i:]+=g.uniform(.3,1)*filt(g.standard_normal(m),300,5000)*np.exp(-np.arange(m)/R*g.uniform(40,120))
save('crujido',x+.5*np.sin(2*np.pi*52*t)*np.exp(-t*6),.85)
t=T(8);save('agua',filt(nz(t),160,2600)*(1+.25*np.sin(t*2.1)+.15*np.sin(t*5.3)),.6)
save('viento',filt(nz(t),180,700)*(.55+.45*np.sin(t*2*np.pi/4)),.5)
x=np.zeros(len(t))
for k in g.uniform(0,7.4,16):
    f0=g.uniform(2300,4200);n=int(R*g.uniform(.07,.16));u=np.arange(n)/n
    for j in range(g.integers(1,4)):
        i=int(k*R+j*n*1.25)
        if i+n<len(x): x[i:i+n]+=np.sin(2*np.pi*np.cumsum(f0*(1+.22*np.sin(np.pi*u)))/R)*np.sin(np.pi*u)*g.uniform(.3,1)
save('pajaros',x,.35)
t=T(.75);x=np.zeros(len(t))
for k in(0,.2,.4): i=int(k*R);u=t[:len(t)-i];x[i:]+=np.sin(2*np.pi*165*u)*np.exp(-u*38)+.5*filt(g.standard_normal(len(u)),300,2500)*np.exp(-u*90)
save('toc',x,.85)
t=T(4);x=np.zeros(len(t))
for k in np.arange(0,3.9,.085): i=int((k+g.uniform(0,.02))*R);u=t[:4000];x[i:i+4000]+=(filt(g.standard_normal(4000),90,900)*np.exp(-u*55)*g.uniform(.5,1))[:len(x)-i]
save('pasos',x,.6)
t=T(.7);f=170+90*t+12*np.sin(2*np.pi*17*t);save('estira',filt(np.sign(np.sin(2*np.pi*np.cumsum(f)/R))*(.6+.4*g.random(len(t))),200,1500)*np.sin(np.pi*t/.7),.5)
