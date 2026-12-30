import json,math
D='projects/campana/'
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

