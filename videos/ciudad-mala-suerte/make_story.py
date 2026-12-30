import json,math
D='projects/mala-suerte/'
W=json.load(open(D+'words.json'))['words']
fr=lambda i: round(W[i]['t']*30)
LOOK={'sky':{'top':'#2f9bf5','horizon':'#9adcff','gradientHeight':.45,'haze':'#d8f3ff','hazeHeight':.04,'cloudLight':'#ffffff','cloudDark':'#d3e9fb','cloudCover':.28,'cloudScale':1.2,'cloudSeed':3},
'fog':{'color':'#bfe6ff','density':.0015},
'lights':{'hemi':{'sky':'#f1f7ff','ground':'#c9b9a4','intensity':1.75},'key':{'color':'#fff3dc','intensity':2.6,'from':[-.45,.8,.75],'shadow':True}},
'post':{'toneMapping':'none','exposure':1,'bloom':{'strength':.12,'radius':.6,'threshold':.97},'grade':{'saturation':1.22,'contrast':1.02,'lift':[0,0,0],'gain':[1,1,1],'gamma':1,'vignette':0}}}
STREET=dict(set='waterStreet',look='DAY_SUN',setParams={'ground':{'stone':'#f0d9b4','stoneDark':'#d8b98c','gap':'#a98a66'},'houses':{'sides':['left','right'],'rightX':17,'rightZ0':6,'wall':'#ffd98a','wallDark':'#e0b05c','roofColor':'#e2574c','roofDark':'#b53c36','trim':'#ffffff','window':'#5fb4e0'}},shadow={'focus':[0,0,-2],'extent':24},lookOverrides=LOOK)
def A(c,x,z,yaw=0,face='neutralTalk',faces=(),clips=(),**k):
    return dict(character=c,pos=[x,z],yaw=yaw,faces=[{'f':0,'v':face}]+[{'word':w,'v':v} for w,v in faces],clips=[({'clip':n,'at':t} if t<0 else {'clip':n,'word':t}) for n,t in clips],**k)
def cam(x,z,ty,d,dx=0,push=.86,h=None,fov=47,whip=0,shake=False):
    h=ty+.3 if h is None else h
    q=lambda r:[x+dx*r,h,z+d*r]
    ks=[{'u':0,'pos':q(1),'target':[x,ty,z]},{'u':1,'pos':q(push),'target':[x,ty,z],'ease':'linear'}]
    if whip: ks=[{'f':-1,'pos':q(1),'target':[x+whip,ty,z]},{'f':4,'pos':q(1),'target':[x,ty,z],'ease':'easeOutCubic'},ks[1]]
    c=dict(fov=fov,keys=ks)
    if shake: c['shake']=[{'f0':2,'f1':11,'ampDeg':[.5,.5],'mode':'alt','decay':.75}]
    return c

s=lambda t,**k:dict(type=t,**k)
L=lambda w,cue:fr(w)-fr(cue)
def N(x,z=0,cue=0,y=7.7,size=3.2,**k): return dict(type='nube',pos=[x,y,z],size=size,**k)
S=[]
def shot(cue,name,actors,camera,vfx=(),base=STREET,**k):
    S.append(dict(id=f'{len(S)+1:02d}_{name}',cue=cue,**json.loads(json.dumps(base)),actors=list(actors),camera=camera,vfx=list(vfx),**k))
RAIN=s('rain_heavy',dur='shot',gain=-12)
PAN=dict(type='fachada',kind='pan',pos=[0,-7],wall='#ffcf86',awning='#ef4b3f',sign='PANADERÍA',signColor='#c23a30',accent='#ef4b3f')
COR=dict(type='fachada',pos=[0,-7],wall='#8fd0ff',awning='#2f6fd6',sign='CORREOS',signColor='#1f4fa8',base='#4b74b5',door='#1f4fa8',accent='#ffc93c')
CASA=dict(type='fachada',pos=[0,-7],wall='#ffb3d1',base='#c86a9a',door='#8a4fd0',accent='#8a4fd0',h=11)
PLAZA=[dict(PAN,pos=[-9.4,-12]),dict(COR,pos=[9.4,-12])]
charco=lambda x=0,z=.6,r=2.4,**k:dict(type='charco',pos=[x,z],r=r,**k)
W2=dict(at=0)
shot(0,'gancho',[A('tito',0,0,0,'scream',[(2,'grittedAngry')],[('armsUp',-9)],talk=[0,3])],cam(0,0,6.7,17,push=.84,h=5.0,shake=True),[N(0,size=3.9,y=8.1,dark=.85,rain=1),charco(r=2.8),dict(type='rayo',pos=[2.3,8.4,-1.2],at=2,size=.95),*PLAZA],sfx=[s('thunder',at=1,gain=-5),RAIN],motionBlur='off')
shot(4,'contagio',[A('nina',-2.6,.4,14,'scream',clips=[('recoil',-9)]),A('cartero',0,-2.2,0,'worried',clips=[('shrugOut',-9)]),A('panadero',2.6,.4,-14,'hollowShock',clips=[('recoil',-9)])],cam(0,0,5.4,21,push=.88,whip=8),[N(-2.6,.4,size=2.2,y=7.7,appear=L(5,4),dark=.6),N(0,-2.2,size=2.2,y=9.0,appear=L(6,4)-2,dark=.6),N(2.6,.4,size=2.2,y=7.9,appear=L(7,4)-3,dark=.6),*PLAZA],sound='whoosh',sfx=[s('pop',word=5),s('pop_b',word=6),s('pop_c',word=7)])
shot(8,'nube',[A('nina',0,0,0,'worried',look=[0,-.05])],cam(0,0,6.2,12.5,push=.86,h=5.6),[N(0,size=3.4,dark=.65,y=7.9),*PLAZA],sfx=[s('bell_pop',at=0)])
run=dict(character='nina',pos=[-5,0],to=[5,0],yaw=62,clips=[{'clip':'runLeaning','at':-100}],faces=[{'f':0,'v':'scream'}])
shot(11,'sigue',[run],dict(fov=47,keys=[{'u':0,'pos':[-5.6,4.6,15],'target':[-5.4,5.0,0]},{'u':1,'pos':[4.2,4.6,14],'target':[4.4,5.0,0],'ease':'linear'}]),[N(-5.6,follow=0,lag=3,size=3,dark=.7,rain=.9),*PLAZA],sfx=[s('whoosh_quick',at=0)])
shot(15,'llueve',[A('nina',0,0,0,'worried',[(17,'deadpan')])],cam(0,0,5.6,12.5,push=.86),[N(0,size=3.7,y=8,dark=.85,heavy=L(16,15)),charco(r=2.7,grow=[L(16,15),L(16,15)+14]),*PLAZA],sfx=[s('splash',word=16,gain=-4),RAIN])
def pair(cue,name,a,b,t,fa,fb,fb2,bg,whip=0,d=16.5,extra=(),drk=.7):
    k=L(t,cue)
    shot(cue,name,[A(a,-1.75,0,46,fa,[(t,'bigHappy')],[('reachForward',t)]),A(b,1.75,0,-34,fb,[(t+1,fb2)],[('armsUp' if fb2=='scream' else 'rest',t+1)])],cam(0,0,5.3,d,whip=whip,push=.86),[N(-1.75,size=2.7,y=7.7,dark=drk,rain=.8,hop=dict(f0=k+2,f1=k+13,to=[1.75,0])),dict(type='toque',pos=[.35,3.4,1.1],at=k+1),*bg],sfx=[s('pop',at=k+1),s('whoosh_quick',at=k+3),*extra])
pair(18,'regla','nina','cartero',22,'smug','dotSmile','scream',PLAZA)
shot(24,'libre',[A('nina',0,0,0,'laugh',clips=[('cheerLoop',-9)])],cam(0,0,4.9,12,whip=-7),PLAZA,sound='whoosh')
shot(26,'a_mi',[A('tito',0,0,0,'dotSmile',[(28,'hollowShock')],[('shrugOut',28)],talk=[26,28])],cam(0,0,5.7,14,push=.74),[N(0,size=3.3,appear=L(28,26),dark=.8,rain=.8),dict(type='rayo',pos=[2.2,8,-1],at=L(28,26)+4,size=.8),*PLAZA],sfx=[s('thunder',word=28,gain=-7)])
pair(31,'panadero','tito','panadero',33,'grittedAngry','happyArcs','scream',[PAN],whip=8)
pair(36,'cartero','panadero','cartero',38,'nervous','dotSmile','scream',[COR],whip=8)
pair(41,'abuela','cartero','abuela',44,'worried','happyArcs','blank',[CASA],whip=8,extra=[s('riser',word=47,lead=1.1,gain=-6)])
shot(48,'esperan',[A('tito',-2.3,.8,16,'nervous',look=[.05,0]),A('panadero',0,-1.8,4,'worried',look=[.05,0]),A('cartero',2.3,.8,-4,'hollowShock')],cam(0,0,4.7,19,push=.85),PLAZA,sfx=[s('clock_tick',at=0,gain=-3)])
shot(51,'mira',[A('abuela',0,0,0,'blank',[(54,'smug')],look=[0,-.05])],cam(0,0,6.0,14,push=.72),[N(0,size=3.4,y=7.9,dark=.75,rain=.9),charco(r=2.4),CASA],sfx=[RAIN])
shot(57,'nadie',[A('abuela',0,0,-6,'dotSmile',[(60,'smug')],[('deny',58),('shrugOut',60)])],cam(0,0,5.7,13.5,push=.9),[N(0,size=3.4,y=7.9,dark=.7,rain=.8),charco(r=2.6),CASA],sfx=[s('pop_soft',word=60)])
G=STREET
cols=['#ff3f68','#ffd23f','#9b5de5','#ff8a1f','#fff4fb','#ff70c0','#38b6ff']
pts=[(-5.4,-2.2,4.2),(-4.2,.4,3.3),(-2.9,-2.6,4.6),(2.9,-2.6,4.6),(4.2,.4,3.3),(5.4,-2.2,4.2),(-3.2,2.8,1.9),(3.2,2.8,1.9),(-1.7,3.3,1.35),(1.7,3.3,1.35),(0,3.7,1.1),(-6.4,-3.6,5),(6.4,-3.6,5)]
def garden(t0=None,sm=False):
    it=[{'shape':'box','pos':[0,.05,0],'size':[36,.12,13.4],'color':'#5ccc48'}]
    for i in range(-11,12):
        it+=[{'shape':'box','pos':[i*1.15,1.1,-4.9],'size':[.62,2.1,.18],'color':'#ffffff'},{'shape':'box','pos':[i*1.15,2.15,-4.9],'size':[.44,.44,.17],'color':'#ffffff','rotZ':45}]
    it+=[{'shape':'box','pos':[0,y,-5],'size':[27,.24,.14],'color':'#f3f3fa'} for y in(.8,1.7)]
    out=[{'type':'props','items':it},CASA]
    for j,(x,z,h) in enumerate(pts):
        f=dict(type='flor',pos=[x,z],h=h,color=cols[j%7],head=.62 if z<2 else .5)
        if sm:f['grow']=[900,901]
        elif t0 is not None:f['grow']=[t0+(j*5)%13,t0+(j*5)%13+13]
        out.append(f)
    return out
walk=dict(character='abuela',pos=[-4.4,0],to=[0,0],yaw=48,clips=[{'clip':'walk','at':-100}],faces=[{'f':0,'v':'happyArcs'}])
shot(63,'jardin',[walk],dict(fov=47,keys=[{'u':0,'pos':[-4,4.6,17],'target':[-3.6,5.1,0]},{'u':1,'pos':[0,4.8,16],'target':[0,5.2,0],'ease':'easeOutSine'}]),[N(-4.8,follow=0,lag=3,size=3,dark=.6),*garden(sm=True)],base=G,sfx=[s('transition',at=0,gain=-4)])
k=L(69,68)
shot(68,'riega',[A('abuela',0,0,0,'dotSmile',[(69,'laugh')],[('armsUp',69)])],cam(0,0,6.0,18.5,push=.92,h=5.4),[N(0,size=4.6,y=9.3,dark=.42,rain=.4,heavy=k,happyAt=k),*garden(t0=k+5)],base=G,sfx=[RAIN,s('riser',word=72,lead=1.6,gain=-8)])
shot(72,'flores',[A('abuela',0,0,0,'laugh',clips=[('cheerLoop',-9)])],cam(0,0,5.4,17,push=.8,h=4.6),[N(0,size=4,y=8.7,dark=.08,rain=.5,happy=True),*garden()],base=G,sound='hit',sfx=[s('bell_pop',at=0)])
shot(73,'todos',[A('tito',-2.7,.6,8,'bigHappy',clips=[('pointUp',-3)]),A('cartero',2.7,.6,-8,'bigHappy',clips=[('nod',73)]),A('panadero',0,-2,0,'laugh',clips=[('armsUp',-9)])],cam(0,0,5.1,20,push=.88,whip=8),[N(0,-1,size=3,y=9.6,dark=.05,rain=0,happy=True),*garden()],base=G,sfx=[s('crowd_cheer',dur='shot',gain=-12)])
shot(76,'bucle',[A('tito',0,0,0,'bigHappy',[(77,'laugh')],[('armsUp',-9)],look=[0,-.05])],cam(0,0,6.7,17,push=.98,h=5.0),[N(0,size=3.9,y=8.1,appear=L(77,76)+1,dark=.85,rain=1),charco(r=2.8,grow=[8,22]),dict(type='rayo',pos=[2.3,8.4,-1.2],at=L(77,76)+10,size=.95),*PLAZA],sfx=[s('pop',word=77),s('thunder',word=77,gain=-7)])
json.dump(dict(title={'lines':['LA MALA SUERTE','SE CONTAGIA'],'until':fr(4)},marca='@curiosferagfx',width=1080,height=1920,names=[],sfx=[],endHoldFrames=16,shots=S),open(D+'story.json','w'),ensure_ascii=False,indent=1)
print(len(S),'planos')
