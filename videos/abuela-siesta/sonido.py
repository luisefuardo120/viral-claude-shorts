import json,wave,subprocess,numpy as np
R=48000;T=5.5;n=int(R*T);X=np.zeros((n,2));g=np.random.default_rng(3);S='/root/roblox-animation-studio/sfx/'
def load(p):return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
def put(t,x,v=1,pan=0):
    i=int(t*R);x=x[:max(0,n-i)];X[i:i+len(x),0]+=x*v*np.sqrt((1-pan)/2);X[i:i+len(x),1]+=x*v*np.sqrt((1+pan)/2)
nr=lambda x:x/(abs(x).max()+1e-9)
hz=lambda m:440*2**((m-69)/12)
def pizz(m,d=.5):
    t=np.arange(int(R*d))/R;f=hz(m);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+3*k))/k**1.15 for k in range(1,8))*np.minimum(1,t*700)
b=60/112/2;pat=[0,None,1,2,None,1,2,None];ch=[(60,64,67),(57,60,64),(53,57,60),(55,59,62)]
for i in range(int(T/b)):
    c=ch[(i//5)%4];q=pat[i%8]
    if i%4==0:put(i*b,pizz(c[0]-12,.6),.10)
    if q is not None:put(i*b,pizz(c[q]+12),.055,(-.3,.3)[i%2])
put(.1,nr(load('audio/voz.mp3')),.95)
b_=nr(load(S+'pajaros.wav'));e=np.linspace(1,1,min(len(b_),int(2.6*R)));e[-int(.8*R):]=np.linspace(1,.1,int(.8*R));put(0,b_[:len(e)]*e,.10)
put(18/24,nr(load(S+'pop_soft.wav')),.3);put(40/24,nr(load(S+'pop_soft_in.wav')),.18)
put(44/24,nr(load(S+'whoosh_air.wav')),.32)
def pala(v):
    d=.22;t=np.arange(int(R*d))/R;x=np.convolve(g.standard_normal(len(t)),np.ones(9)/9,'same')*(np.exp(-t*22)+.5*np.exp(-((t-.07)/.03)**2));return nr(x)*v
def tierra():
    d=.45;t=np.arange(int(R*d))/R;x=np.zeros(len(t))
    for _ in range(16):
        k=int(g.uniform(0,.32)*R);m=int(.03*R);q=np.convolve(g.standard_normal(m),np.ones(30)/30,'same')*np.exp(-np.arange(m)/R*110);x[k:k+m]+=q*g.uniform(.3,1)
    return nr(x)
for c in range(6):
    v=(0,0,.5,1,1,1)[c]
    if v:put((c+.24)*26/24,pala(1),.3*v,-.3);put((c+1.12)*26/24,tierra(),.2*v,.25)
pk=abs(X).max();X/=max(1,pk/.95)
w=wave.open('audio/m.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((X*32767).astype(np.int16).tobytes())
