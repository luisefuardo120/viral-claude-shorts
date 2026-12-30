import numpy as np, wave
R=48000; g=np.random.default_rng(4)
def lp(x,fc):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X/(1+(f/fc)**4)**.5,len(x))
def bp(x,a,b): return lp(x,b)-lp(x,a)
def save(n,x,pk):
    x=x/np.abs(x).max()*pk
    w=wave.open(f'sfx/{n}.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes());w.close()
T=lambda s:np.arange(int(R*s))/R
t=T(2.2);n=g.standard_normal(len(t))
save('thunder',lp(n,170)*6*np.exp(-t*1.7)*(1+.6*np.sin(2*np.pi*5*t))+bp(n,500,5000)*np.exp(-t*16),.8)
t=T(8);save('rain_heavy',bp(g.standard_normal(len(t)),700,7000)*(1+.15*lp(g.standard_normal(len(t)),4)*60),.35)
t=T(.7);n=g.standard_normal(len(t));save('splash',bp(n,400,4500)*np.minimum(1,t*60)*np.exp(-t*7),.7)
t=T(.16);save('pop',np.sin(2*np.pi*np.cumsum(300+900*t/.16)/R)*np.exp(-t*22),.7)
t=T(3);x=np.zeros(len(t))
for i in range(22):
    f0=g.uniform(260,620);p=np.cumsum(f0*(1+.05*np.sin(2*np.pi*g.uniform(4,7)*t+i)))/R*2*np.pi
    x+=bp(sum(np.sin(p*k)/k for k in range(1,9)),600,2600)*(.6+.4*np.sin(2*np.pi*g.uniform(.4,1.2)*t+i))
save('crowd_cheer',x+bp(g.standard_normal(len(t)),900,4000)*np.abs(x).max()*.25,.6)
