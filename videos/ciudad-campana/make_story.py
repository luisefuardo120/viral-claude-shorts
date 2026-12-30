exec(open('projects/campana/base.py').read())
def look(**k):
    q=json.loads(json.dumps(LOOK));[q[a].update(b) for a,b in k.items()];return q
def luz(hs,hg,hi,kc,ki,fr_): return {'hemi':{'sky':hs,'ground':hg,'intensity':hi},'key':{'color':kc,'intensity':ki,'from':fr_,'shadow':True}}
DIA=STREET
ALBA=dict(STREET,lookOverrides=look(sky={'top':'#6f8df0','horizon':'#ffc3b0','haze':'#ffe0b8','cloudLight':'#fff0e2','cloudDark':'#f7b7b4','cloudCover':.4},fog={'color':'#ffd9c4','density':.002},lights=luz('#ffe6ea','#d8a890',1.55,'#ffc88a',2.7,[-.85,.42,.7])))
OCASO=dict(STREET,lookOverrides=look(sky={'top':'#5a4bb0','horizon':'#ff9a5c','haze':'#ffc774','cloudLight':'#ffcf9a','cloudDark':'#d86f7c','cloudCover':.45},fog={'color':'#ff9f6e','density':.0028},lights=luz('#ffc9b0','#8a5a78',1.35,'#ff9d4a',2.9,[.8,.4,.75]),post={'bloom':{'strength':.22,'radius':.6,'threshold':.95}}))
NOCHE=dict(STREET,lookOverrides=look(sky={'top':'#10143c','horizon':'#3b3f96','haze':'#5a5cb4','cloudLight':'#4a51a0','cloudDark':'#262c70','cloudCover':.15},fog={'color':'#2f3580','density':.003},lights=luz('#8794ff','#4c4478',1.35,'#c4d4ff',1.55,[-.5,.8,.7]),post={'bloom':{'strength':.3,'radius':.6,'threshold':.93}}))
CUARTO=dict(STREET,shadow={'focus':[0,2,0],'extent':13},lookOverrides=look(lights=luz('#ffd9b0','#7a5470',1.25,'#ffbf70',2.3,[.5,.75,.95]),post={'bloom':{'strength':.2,'radius':.6,'threshold':.95}}))
SEPIA=dict(STREET,shadow={'focus':[0,2,-4],'extent':30},lookOverrides=look(sky={'top':'#8a7a68','horizon':'#d9c29a','haze':'#ecd9b0','cloudLight':'#efe0c0','cloudDark':'#b8a07c','cloudCover':.6},fog={'color':'#d9c29a','density':.004},lights=luz('#fff0d2','#a88a60',1.5,'#ffe2ac',2.4,[-.5,.8,.7]),post={'grade':{'saturation':.42,'contrast':1.0,'lift':[.08,.055,.02],'gain':[1.08,.98,.78],'gamma':1.0,'vignette':.4}}))
def campo(b): return dict(b,setParams={**b['setParams'],'houses':{**b['setParams']['houses'],'sides':[]}})
def big(b,e=34,z=-6): return dict(campo(b),shadow={'focus':[0,3,z],'extent':e})
v=lambda t,**k:dict(type=t,**k)
def K(*ks,fov=47,shake=None):
    c=dict(fov=fov,keys=[dict(u=u,pos=list(p),target=list(t),**({'ease':e[0]} if e else {})) for u,p,t,*e in ks])
    if shake:c['shake']=[dict(f0=shake[0],f1=shake[1],ampDeg=[.35,.35],mode='alt',decay=.9)]
    return c
tx=lambda x,y,z,t,**k:v('texto',pos=[x,y,z],text=t,**k)
q=lambda x,y,z,at=None,**k:tx(x,y,z,'?',size=1.9,tilt=.12,**({'at':at} if at is not None else {}),**k)
LPAN,LCOR,LCASA=[dict(f,lit=1) for f in(PAN,COR,CASA)]
PLN=[dict(LPAN,pos=[-9.4,-12]),dict(LCOR,pos=[9.4,-12])]
NO=v('noche')
CN=v('colinas',clear=14)
def torre(**k): return v('torre',**k)
# ---------- 1. la regla
GE=[A('panadero',-3.1,-2.6,8,'blank'),A('alcalde',3.1,-2.6,-8,'blank'),A('cartero',-1.35,-5.4,4,'blank'),A('mama',1.35,-5.4,-4,'blank')]
shot(0,'gancho',[A('tito',0,1.0,0,'nervous',[(4,'worried')],[('shrugOut',3)]),*GE],cam(0,0,5.5,18.5,push=.72,h=4.8),[q(-3.1,7.4,-2.6),q(3.1,7.6,-2.6),q(-1.45,8.2,-5.4),q(1.45,8.2,-5.4),*PLAZA],sfx=[s('pop',at=1),s('riser',word=8,lead=1.2,gain=-7)],motionBlur='off')
shot(8,'menostu',[A('tito',0,0,0,'hollowShock',[(9,'nervous')])],cam(0,0,4.8,9.2,push=.8),PLAZA,sound='hit')
shot(10,'torre',[],K((0,(-3,3,9),(0,13,-14)),(1,(-1,5,5),(0,17.5,-14),'easeOutSine')),[torre(lit=1,min=0,tick=3),NO,dict(LPAN,pos=[-14,-13]),dict(LCASA,pos=[14,-13])],base=big(NOCHE,30,-10),sfx=[s('clock_tick',at=0,gain=-2)])
shot(12,'campana',[],K((0,(-1.5,6.2,14),(0,7.2,0)),(1,(1.2,6.0,12),(0,7.2,0),'linear')),[v('campana',pos=[0,9.6,0],size=3,swing=[0,.5],ring=2),NO,CN],base=big(NOCHE,20,0),sfx=[s('campanada',at=3,gain=2)],sound='hit')
shot(15,'pueblo',[A('panadero',-2.7,.4,10,'dotSmile',[(18,'stunned'),(20,'blank')]),A('mama',0,-2.2,0,'happyArcs',[(18,'stunned'),(20,'blank')]),A('alcalde',2.7,.4,-10,'smug',[(18,'stunned'),(20,'blank')])],cam(0,0,5.6,19.5,push=.84),[q(-2.7,7.6,.4,L(19,15)),q(0,8.6,-2.2,L(19,15)+3),q(2.7,7.8,.4,L(19,15)+6),*PLN,NO],base=NOCHE,sfx=[s('pop',word=19),s('pop_b',word=20)])
def tcama(**k): return [v('cuarto',wall='#5a78c8',wall2='#6a88d6',bed=.01,window=-6.2,glass='#2a3580',**k)]
shot(21,'tuno',[A('tito',0,1.2,0,'deadpan',[(24,'worried')],[('deny',21),('shrugOut',24)],look=[0,-.02])],cam(0,1.2,5.0,11.5,push=.8),tcama(picture=5.8),base=CUARTO,sfx=[s('pop_soft',at=0)])
# ---------- 2. lo gracioso
COL=['#ff4d4d']*4
shot(28,'regalo',[A('mama',-2.0,-.4,28,'bigHappy',clips=[('presentPlate',28)]),A('tito',2.0,-.4,-20,'bigHappy',clips=[('cheerLoop',31)])],cam(0,0,4.8,16,push=.88,whip=8),[v('bici',pos=[0,2.4],at=2,yaw=.25),tx(0,9.0,-1,'DÍA 1',size=1.7,at=2),CASA],base=ALBA,sfx=[s('whoosh_quick',at=0),s('bell_pop',at=7)])
d3=L(36,35)
shot(35,'cuatro',[A('mama',-2.0,-2.6,20,'bigHappy',clips=[('presentPlate',-20)]),A('tito',1.9,-2.6,-10,'deadpan',[(37,'blank')])],cam(0,0,4.9,19.5,push=.92,h=6.2),[v('bici',pos=[-3.0,.6],yaw=.4,size=.86),v('bici',pos=[2.7,.6],yaw=.4,at=0,size=.86),v('bici',pos=[-2.5,4.0],yaw=.4,at=d3,size=.86),v('bici',pos=[2.6,4.0],yaw=.4,at=L(37,35),size=.86),tx(0,9.6,-2.6,'DÍA 2',size=1.7,off=d3),tx(0,9.6,-2.6,'DÍA 3',size=1.7,at=d3,off=L(37,35)),tx(0,9.6,-2.6,'DÍA 4',size=1.7,at=L(37,35)),CASA],base=ALBA,sfx=[s('pop',at=8),s('pop_b',at=d3+8),s('pop_c',at=L(37,35)+8)])
shot(38,'chiste',[A('panadero',-1.7,0,24,'laugh',talk=True,clips=[('shrugOut',40)]),A('tito',1.8,.3,-22,'happyArcs',[(42,'deadpan')])],cam(0,0,5.0,14.5,push=.86),[PAN],sfx=[s('pop_soft',word=42)])
shot(43,'mismo',[A('tito',0,.6,0,'deadpan',talk=[43,45],look=[-.04,0]),A('panadero',-2.7,-2.4,20,'laugh',clips=[('cheerLoop',-9)])],cam(0,.6,4.9,10.5,push=.88),[PAN])
def hel(f): return dict(type='helado',size=1.05,splat=f+9,keys=[[0,-.25,5.05,2.3,0],[f,-.25,5.05,2.3,0],[f+9,-1.0,.75,2.9,2.4],[f+10,-1.0,.55,2.9,2.9]])
HC=lambda pu=.96:cam(.8,0,4.7,15.2,push=pu)
def calle(cue,n,dia,f,f0,f1,at,extra=(),**k): shot(cue,n,[A('alcalde',1.3,0,0,f0,[(at,f1)],[('presentPlate',-20)])],HC(),[hel(f),tx(.8,9.3,-1,dia,size=1.7,at=0),*PLAZA,*extra],sfx=[s('splat',at=f+9,gain=2),s('pop_soft',at=0)],**k)
calle(46,'helado1','DÍA 1',L(50,46),'bigHappy','scream',50)
calle(51,'helado2','DÍA 2',2,'bigHappy','scream',53)
calle(53,'helado3','DÍA 3',1,'bigHappy','tear',54)
shot(55,'vera',[A('vera',0,0,0,'bigHappy',clips=[('wave',56)])],cam(0,0,4.8,10.5,push=.84,whip=-7),[CASA,v('flor',pos=[-3.2,-1.5],h=2.6,color='#ffd23f'),v('flor',pos=[3.2,-1.5],h=2.2,color='#ff8a1f')],sound='whoosh')
shot(60,'conoce',[A('tito',-1.75,0,40,'bigHappy',[(65,'worried')],[('wave',60)]),A('vera',1.75,0,-34,'blank',clips=[('look',61)])],cam(0,0,5.3,15.5,push=.86),[q(1.9,7.9,0,L(61,60)),CASA],base=ALBA,sfx=[s('pop',word=61)])
def forma(cue,n,clip,fa,fb,bg,extra=(),x=0): shot(cue,n,[A('tito',-1.9,0,34,fa,clips=[(clip,-6)]),A('vera',1.9,0,-30,fb)],cam(0,0,5.0,15.2,push=.95),[*bg,*extra],sfx=[s('pop_c',at=0)])
forma(67,'forma1','cheerLoop','laugh','blank',PLAZA,[tx(0,9.2,-1,'N.º 1',size=1.6)])
forma(68,'forma37','plead','tear','disgust',[PAN],[tx(0,9.2,-1,'N.º 37',size=1.6)])
forma(69,'forma62','armsUp','scream','hollowShock',[COR],[tx(0,9.2,-1,'N.º 62',size=1.6)])
forma(71,'forma99','hug','happyArcs','deadpan',PLAZA,[tx(0,9.2,-1,'N.º 99',size=1.6)])
f1=L(75,72)
shot(72,'avion',[A('tito',-2.4,0,52,'smug',clips=[('castForward',74)]),A('vera',2.4,0,-40,'blank',[(77,'stunned')],[('handUpQuick',77)])],cam(0,0,5.4,16.5,push=.86),[v('avion',size=.95,keys=[[f1-8,-1.4,4.4,1.2],[f1-2,-.8,5.2,1.6],[f1+12,.5,6.6,2.2],[f1+26,1.55,5.0,1.3]]),CASA],sfx=[s('whoosh_air',word=74),s('bell_pop',word=77)])
shot(77,'verafeliz',[A('vera',0,0,0,'bigHappy',clips=[('offer',-12)])],cam(0,0,4.8,9.6,push=.86),[v('avion',size=.9,keys=[[0,-.95,3.9,1.9],[60,-.95,4.0,1.9]],rot=[-.5,.5,.2]),CASA],sfx=[s('money' if False else 'pop',at=0)])
# ---------- 3. la abuela
def alcoba(**k): return [v('cuarto',wall='#c86a94',wall2='#d67ca4',window=-5.6,glass='#26307a',**k)]
ALG=lambda x,y,z,s_=.24:[dict(s='bola',pos=[x-.80,y,z],size=[s_,s_*1.05,s_],color='#ffffff',glow=.25),dict(s='bola',pos=[x+.80,y,z],size=[s_,s_*1.05,s_],color='#ffffff',glow=.25)]
shot(78,'cama',[A('abuela',-1.55,.2,40,'dotSmile',clips=[('reachForward',82)]),A('tito',1.4,.4,-18,'happyArcs')],cam(0,0,5.0,14.5,push=.82),alcoba(bed=5.2,picture=0),base=CUARTO,sfx=[s('transition',at=0,gain=-5)])
shot(84,'algodon',[A('tito',0,0,0,'dotSmile',[(87,'laugh')])],cam(0,0,4.9,8.2,push=.86),[v('cosas',items=ALG(0,4.45,.05)),*alcoba(picture=0)],base=CUARTO,sfx=[s('pop_soft_in',word=84),s('pop_soft',word=87)])
shot(88,'frio',[A('abuela',0,0,0,'dotSmile',[(92,'smug')],[('nod',90)],talk=[88,91])],cam(0,0,5.0,9.4,push=.84),alcoba(picture=3.4),base=CUARTO)
AG=[dict(s='cyl',pos=[-.55,3.35,1.5],size=[.05,1.9,.05],color='#ffe9b8',rot=[.4,0,.9]),dict(s='cyl',pos=[.55,3.35,1.55],size=[.05,1.9,.05],color='#ffe9b8',rot=[.4,0,-.9]),dict(s='bola',pos=[-1.05,3.95,1.2],size=[.12]*3,color='#ff4d6d'),dict(s='bola',pos=[1.05,3.95,1.25],size=[.12]*3,color='#ff4d6d'),dict(s='box',pos=[0,1.2,-1.1],size=[3.6,2.4,.5],color='#7a4fd0'),dict(s='box',pos=[0,3.6,-1.3],size=[3.6,3.6,.5],color='#8a5fe0')]
shot(93,'teje',[A('abuela',0,0,0,'happyArcs',clips=[('hold',-9)])],cam(0,0,4.5,12.2,push=.9),[v('cosas',items=[*AG,dict(s='bola',pos=[2.8,.75,2.2],size=[.75]*3,color='#ffd23f')]),v('bufanda',pts=[[0,3.0,1.5],[0,1.5,2.0],[-.3,.45,2.8],[-2.2,.35,3.6],[-4.6,.35,2.6],[-6,.35,1]],w=1.25,n=70,wave=.03),*alcoba(picture=-1.2)],base=CUARTO,sfx=[s('click',at=4),s('click',at=12),s('click',at=20)])
sp=[[0,3.0,-1.4],[0,1.0,-.6]]+[[(1.6+i*.33)*math.cos(i*.85+1.6),.35+.02*i,1.6+(1.2+i*.2)*math.sin(i*.85+1.6)] for i in range(17)]
shot(97,'nunca',[A('abuela',0,-2.6,0,'dotSmile',clips=[('hold',-9)]),A('tito',-3.6,-3,24,'stunned',look=[.05,.03])],K((0,(0,8,10),(0,3.4,-1.6)),(1,(0,14,13.5),(0,1.6,.6),'easeInOutSine')),[v('cosas',items=[dict(it,pos=[it['pos'][0],it['pos'][1],it['pos'][2]-2.6]) for it in AG]),v('bufanda',pts=sp,w=1.0,n=210),*alcoba(picture=5)],base=CUARTO,sfx=[s('loading_anim',at=0,gain=-8)])
# ---------- 4. el peligro
OR=[dict(type='props',items=[{'shape':'box','pos':[0,.05,4],'size':[70,.12,30],'color':'#6fcf5a'}]),v('colinas')]
CAM=[v('colinas')]
shot(101,'presa',[A('tito',-2.2,6,176,'stunned')],K((0,(-7,3.4,17.5),(1,8.2,-12)),(1,(-2.4,3.6,13.5),(0,9.4,-12),'easeInOutSine')),[v('presa',crack=[[0,0],[1,0]]),*OR],base=big(DIA,34,-6),sfx=[s('riser_burst',word=107,lead=1.6,gain=-6)])
k=L(107,105)
shot(105,'grieta',[],K((0,(0,9.5,5),(-1.2,11,-12)),(1,(-.4,9.6,1),(-1.2,10.6,-12),'linear'),shake=(k,k+22)),[v('presa',crack=[[k-1,0],[k+10,.62]]),*OR],base=big(DIA,26,-10),sound='hit',sfx=[s('crujido',at=k,gain=3)])
CR=lambda f,clips=():[A('panadero',-2.9,-.6,14,f[0],clips=clips),A('mama',0,-3,0,f[1],clips=clips),A('alcalde',2.9,-.6,-14,f[2],clips=clips)]
shot(109,'avisas',[A('tito',0,2.6,180,'scream',clips=[('armsUp',109)]),*CR(['stunned','worried','stunned'])],cam(0,0,5.2,19,push=.88,whip=8),PLAZA,sound='whoosh')
shot(112,'creen',CR(['worried','worried','stunned'],[('nod',112)]),cam(0,0,5.0,17,push=.86),PLAZA)
shot(114,'otravez',[],K((0,(1,5.4,12.5),(0,7.4,0)),(1,(-.8,5.4,11),(0,7.4,0),'linear')),[v('campana',pos=[0,9.6,0],size=3,swing=[0,.5],ring=1),NO,CN],base=big(NOCHE,20,0),sfx=[s('campanada',at=2,gain=2)])
shot(117,'olvidan',CR(['blank','blank','blank']),cam(0,0,5.7,18.5,push=.9),[q(-2.9,7.8,-.6,1),q(0,8.8,-3,4),q(2.9,8,-.6,7),*PLN,NO],base=NOCHE,sfx=[s('pop',at=1),s('pop_b',at=4),s('pop_c',at=7)])
shot(119,'doble',[],K((0,(-3,7,11),(-.6,10,-12)),(1,(0,8,5),(-.8,9.4,-12),'easeInOutSine'),shake=(L(125,119),L(125,119)+16)),[v('presa',crack=[[0,.62],[L(125,119),.64],[L(125,119)+9,1]]),*OR],base=big(ALBA,28,-10),sound='hit',sfx=[s('crujido',word=125,gain=4),s('agua',dur='shot',gain=-10)])
shot(127,'hoy',[A('tito',0,0,0,'worried',[(129,'angryFrown')])],cam(0,0,4.9,9.6,push=.74),[tx(0,9.6,-3,'HOY',size=2.2,at=L(130,127),color='#ff5a4a') if False else CASA],base=ALBA,sfx=[s('riser',word=130,lead=1.0,gain=-6)])
# ---------- 5. todo vuelve
shot(131,'remate',[A('panadero',-1.7,0,24,'laugh',[(134,'stunned')],[('recoil',134)]),A('tito',1.8,.3,-22,'smug',talk=[131,134],clips=[('pointUp',133)])],cam(0,0,5.0,14.5,push=.84,whip=7),[PAN],sound='whoosh',sfx=[s('pop',word=134)])
c=L(142,137)
shot(137,'atrapa',[A('alcalde',1.3,0,0,'bigHappy',[(139,'scream')],[('presentPlate',-20)]),dict(character='tito',pos=[-6.6,1.8],path=[{'f':0,'pos':[-6.6,1.8]},{'f':14,'pos':[-2.9,1.5]}],yaw=62,clips=[{'clip':'runLeaning','at':-60},{'clip':'reachForward','at':12}],faces=[{'f':0,'v':'grittedAngry'},{'f':16,'v':'smug'}])],cam(-.3,0,4.7,16.4,push=.9),[dict(type='helado',size=1.05,keys=[[0,-.25,5.05,2.3,0],[9,-.25,5.05,2.3,0],[15,-.6,3.5,3.1,.9],[19,-.55,4.4,3.1,0],[26,-.55,4.7,3.1,0]]),v('toque',pos=[-.6,3.6,3.5],at=15),*PLAZA],sfx=[s('whoosh_air',at=6),s('pop',at=16)])
shot(141,'aire',[A('tito',.6,.3,0,'smug',clips=[('offer',-20)]),A('alcalde',2.5,-2.4,-14,'stunned',clips=[('recoil',141)])],cam(0,0,5.0,13,push=.84),[dict(type='helado',size=1.05,keys=[[0,-1.0,5.05,2.5,0],[60,-1.0,5.15,2.5,0]]),*PLAZA],sound='hit',sfx=[s('bell_pop',at=1)])
shot(145,'averavion',[A('vera',0,-.5,0,'blank',[(150,'stunned')])],cam(0,0,5.2,13,push=.86),[v('avion',size=1.05,keys=[[0,-6,6,7],[8,-3.4,6.6,5],[18,-.6,7.0,2.6],[L(151,145)+3,.9,4.6,1.2]]),CASA],sfx=[s('whoosh_air',at=1),s('bell_pop',word=151)])
shot(152,'como',[A('vera',0,0,0,'stunned',talk=True,clips=[('offer',-12)])],cam(0,0,4.8,9.2,push=.88),[v('avion',size=.85,keys=[[0,-.95,3.8,1.9],[60,-.95,3.8,1.9]],rot=[-.5,.5,.2]),CASA])
shot(155,'vivimos',[A('tito',0,0,0,'dotSmile',[(157,'happyArcs')],talk=True)],cam(0,0,4.8,9.2,push=.82),PLAZA)
# ---------- 6. la presa
cr=lambda ch,x,z,f='worried':dict(character=ch,pos=[x,z],to=[x+7.5,z],yaw=64,clips=[{'clip':'runLeaning','at':-100-7*int(x)}],faces=[{'f':0,'v':f}])
shot(159,'corren',[cr('tito',-2.6,1.4,'angryFrown'),cr('vera',-5.2,.2),cr('panadero',-8,1.2),cr('alcalde',-10.4,-.4,'scream')],K((0,(-4,4.2,16.5),(-3.6,4.6,0)),(1,(3.4,4.2,16),(3.2,4.6,0),'linear')),[dict(COR,pos=[-6,-8]),dict(CASA,pos=[12,-8]),dict(PAN,pos=[-24,-8])],base=OCASO,sfx=[s('whoosh_air',at=0),s('pasos',dur='shot',gain=-5)])
PR=lambda **k:v('presa',**{**dict(crack=[[0,1],[1,1]],gate=5),**k})
shot(164,'compuerta',[A('tito',-1.2,1,168,'worried'),A('vera',1.0,1.6,176,'worried'),A('alcalde',-3.4,2.0,164,'worried')],K((0,(-3,4.5,17),(1.5,8.5,-12)),(1,(2,4.6,11.5),(4.6,5.6,-12),'easeInOutSine')),[PR(),*OR],base=big(OCASO,30,-6),sfx=[s('agua',dur='shot',gain=-9)])
shot(169,'falta',[A('alcalde',-2.4,0,16,'worried',clips=[('shrugOut',171)]),A('tito',0,.8,0,'worried',clips=[('shrugOut',170)]),A('panadero',2.4,0,-16,'nervous',clips=[('shrugOut',172)])],cam(0,0,4.7,16.5,push=.84),[PR(z=-16),*OR],base=big(OCASO,24,-4),sfx=[s('pop_soft',word=172)])
shot(173,'llega',[dict(character='abuela',pos=[0,-7],to=[0,-2],yaw=0,clips=[{'clip':'walk','at':-100}],faces=[{'f':0,'v':'angryFrown'},{'word':176,'v':'smug'}])],K((0,(0,1.3,10.5),(0,4.4,-6)),(1,(0,1.5,8.2),(0,4.6,-3),'easeOutSine')),[v('bufanda',pts=[[1.0,4.4,-3.4],[2.6,4.9,-6],[1.2,6.4,-9],[4.5,7.2,-12],[1.5,8.6,-16],[6,9.4,-20]],w=1.3,n=110,wave=.34),*OR,v('cosas',items=[dict(s='bola',pos=[0,7,-60],size=[13,13,1],color='#ffb84d',glow=.35)])],base=big(OCASO,24,-4),sound='hit',sfx=[s('whoosh_air',at=0,gain=-3)])
shot(177,'conbufanda',[A('abuela',0,0,0,'smug',clips=[('castUpBoth',178)])],cam(0,0,5.6,13.5,push=.9,h=3.6),[v('bufanda',pts=[[-7,2.2,3],[-3.4,3.0,-1.6],[0,1.8,-2.6],[3.4,3.6,-1.4],[3.0,6.6,1.0],[0,8.4,-1.6],[-3.4,7.2,-1],[-6,9.6,2]],w=1.25,n=130,wave=.22,grow=[0,18]),*OR,v('cosas',items=[dict(s='bola',pos=[0,9,-60],size=[15,15,1],color='#ffb84d',glow=.35)])],base=big(OCASO,24,-4),sfx=[s('whoosh_quick',at=1),s('bell_pop',word=179)])
pull=lambda ch,x,z,f,w:A(ch,x,z,58,f,[(w,'grittedAngry')],[('hold',-20)])
def tira(cue,n,camr,gush=None,f2='grittedAngry',j=.05,**k): shot(cue,n,[pull('tito',-2.2,-1.4,'grittedAngry',cue),pull('vera',-4.3,-1.2,'grittedAngry',cue),pull('panadero',-6.4,-1.4,'scream',cue),pull('abuela',-.2,-1.5,'angryFrown',cue)],camr,[PR(**({'gush':gush} if gush else {})),v('bufanda',pts=[[-8,3.5,.5],[-4.3,3.75,.55],[-.2,3.85,.5],[2.0,4.1,-2.6],[5,5.0,-9.1]],w=1.3,n=110,pull=j,up=[0,.55,.85]),*OR],base=big(OCASO,24,-5),**k)
tira(180,'tiran1',K((0,(-1,5,16),(-1,4.8,-3)),(1,(-.4,4.8,13.6),(-.6,4.8,-3),'linear')),sfx=[s('estira',at=2,gain=-2)])
tira(181,'tiran2',K((0,(4.2,4.3,8.6),(-2.4,4.3,-1.4)),(1,(3.4,4.3,7.4),(-2.2,4.3,-1.4),'linear'),shake=(0,22)),j=.09,sfx=[s('estira',at=0,gain=1),s('riser',word=183,lead=.7,gain=-5)])
g=L(184,182)
shot(182,'agua',[A('tito',-5.2,3,150,'bigHappy',clips=[('armsUp',184)]),A('vera',-3.2,3.6,160,'bigHappy',clips=[('armsUp',185)])],K((0,(-3,5.2,18),(3.6,5.4,-12)),(1,(-2.4,6.4,21),(2.6,6.8,-12),'easeOutSine')),[PR(gush=[1,g+6]),*OR],base=big(OCASO,32,-6),sound='hit',sfx=[s('agua',at=0,dur='shot',gain=-1),s('crowd_cheer',word=185,gain=-9)])
# ---------- 7. el giro
shot(186,'cuanto',[A('tito',-1.5,0,36,'stunned',talk=True),A('abuela',1.7,0,-24,'dotSmile')],cam(0,0,5.0,13.5,push=.86),[PR(z=-18,gush=[-30,-10],pool=1),*OR],base=big(OCASO,22,-4))
shot(189,'punto',[A('abuela',0,0,0,'happyArcs',talk=True,clips=[('nod',191)])],cam(0,0,4.9,9.4,push=.86),[PR(z=-22,gush=[-30,-10]),*OR],base=big(OCASO,22,-4))
shot(193,'sesenta',[],K((0,(-8,6.6,9),(-6,2.6,-1)),(1,(9,5.4,9),(8,2.4,-2),'easeInOutSine')),[v('bufanda',pts=[[-16,.5,2],[-11,.5,-2],[-6,.5,2.6],[-1,.5,-1.6],[4,.5,2.6],[9,.5,-1.8],[14,.5,2.4],[20,.5,-1]],w=2.3,n=230),v('flor',pos=[-3,4],h=1.4,color='#ffd23f'),v('flor',pos=[6,4.4],h=1.2,color='#ffffff'),*OR],base=big(OCASO,26,0),sfx=[s('whoosh_air',at=0,gain=-5)])
shot(195,'recordaba',[A('abuela',0,0,0,'dotSmile',[(197,'tear')])],cam(0,0,4.8,8.6,push=.74),[PR(z=-22,gush=[-30,-10]),*OR],base=big(OCASO,22,-4))
shot(198,'hace',[A('joven',-1.8,5.4,172,'stunned'),A('cartero',1.4,4.2,186,'worried')],K((0,(-4,4,18),(0,8,-12)),(1,(-2,4.2,15),(0,8.6,-12),'linear')),[v('presa',crack=[[0,.2],[30,.6]],nojets=1),*OR],base=SEPIA,sfx=[s('transition',at=0,gain=-3)])
shot(202,'rompio',[A('joven',0,3.6,10,'scream',clips=[('armsUp',203)])],K((0,(0,4.4,15),(0,7,-8)),(1,(0,4.4,13.6),(0,7,-8),'linear'),shake=(2,30)),[v('presa',crack=[[0,1],[1,1]],broken=1,gate=0,gush=[-6,12]),*OR],base=SEPIA,sound='hit',sfx=[s('agua',at=0,dur='shot',gain=2),s('crujido',at=0,gain=4)])
shot(205,'dolio',[A('joven',0,.4,0,'tear',clips=[('sob',-9)]),A('cartero',-2.8,-1.4,16,'tear',clips=[('sob',-14)]),A('nina',2.8,-1.4,-16,'tear',clips=[('sob',-4)])],cam(0,0,4.6,15.5,push=.84),PLAZA,base=SEPIA)
shot(208,'pusieron',[A('joven',-2.4,4,170,'worried')],K((0,(-5,3.4,16),(0,10,-10)),(1,(-3.2,3.6,13),(0,15.5,-10),'easeInOutSine')),[torre(pos=[0,-12],swing=[L(210,208),.45],ring=L(210,208)),dict(PAN,pos=[-15,-13]),dict(CASA,pos=[15,-13])],base=SEPIA,sfx=[s('campanada',word=210,gain=0)])
shot(213,'olvida',[dict(character='panadero',pos=[-5,4.6],to=[1.4,4.6],yaw=70,clips=[{'clip':'walk','at':-100}],faces=[{'f':0,'v':'happyArcs'}]),dict(character='mama',pos=[4.6,6],to=[-1.4,6],yaw=-70,clips=[{'clip':'walk','at':-90}],faces=[{'f':0,'v':'dotSmile'}])],K((0,(0,4.6,19),(0,7.6,-12)),(1,(0,4.8,17),(-.6,8.4,-12),'linear')),[v('presa',crack=[[0,.12],[L(219,213),.55],[L(220,213)+14,.62]],nojets=1),*OR],base=big(DIA,30,-4),sfx=[s('crujido',word=219,gain=-3)])
shot(221,'poreso',[A('abuela',-1.4,.2,44,'dotSmile',[(224,'happyArcs')],[('reachForward',-12)]),A('tito',1.25,.4,-20,'happyArcs')],cam(0,0,5.0,11.6,push=.78),[v('cosas',items=[dict(s='bola',pos=[.42,4.5,.85],size=[.25]*3,color='#ffffff',glow=.3)]),*alcoba(bed=5.2,picture=0)],base=CUARTO,sfx=[s('pop_soft_in',word=226)])
# ---------- 8. el final
shot(227,'arriba',[],K((0,(-7,2.6,13),(0,12,-14)),(1,(-3,8,5),(0,18.6,-14),'easeInOutSine')),[torre(lit=1,min=-4),NO,dict(LPAN,pos=[-14,-13]),dict(LCASA,pos=[14,-13])],base=big(NOCHE,30,-10),sfx=[s('viento',dur='shot',gain=-8)])
shot(231,'envuelven',[A('tito',-3.2,2.2,40,'grittedAngry',[(234,'bigHappy')],[('castUpBoth',231)]),A('vera',3.2,2.2,-40,'angryFrown',[(234,'bigHappy')],[('castUpBoth',232)])],K((0,(0,6.0,22),(0,6.2,0)),(1,(0,6.0,19.5),(0,6.2,0),'linear')),[v('campana',pos=[0,9.4,0],size=2.7,wrap=1,wrapAt=[L(233,231)-6,L(234,231)+8]),NO,CN],base=big(NOCHE,20,0),sfx=[s('viento',dur='shot',gain=-10),s('whoosh_quick',word=233),s('pop_soft_in',word=234)])
shot(235,'medianoche',[],K((0,(0,14.2,2.4),(0,13.4,-14)),(1,(0,14,-1),(0,13.3,-14),'linear')),[torre(lit=1,min=0,tick=1.2,wrap=1),NO],base=big(NOCHE,26,-10),sfx=[s('viento',dur='shot',gain=-9),s('click',at=L(236,235)-4,gain=2)])
shot(236,'silencio',[],K((0,(0,6.0,13),(0,7.4,0)),(1,(0,6.8,17),(0,7.6,0),'easeInOutSine')),[v('campana',pos=[0,9.8,0],size=3,wrap=1,swing=[2,.4]),NO,CN],base=big(NOCHE,20,0),sfx=[s('viento',dur='shot',gain=-9)])
shot(237,'manana',[A('panadero',0,0,0,'laugh',talk=[240,244],clips=[('shrugOut',242)])],cam(0,0,5.0,13,push=.82),[PAN],base=ALBA,sfx=[s('pajaros',dur='shot',gain=-6),s('transition',at=0,gain=-6)])
shot(245,'yaloconto',[A('alcalde',-2.8,0,14,'scream',talk=True,clips=[('armsUp',245)]),A('mama',0,-2.4,0,'scream',talk=True,clips=[('cheerLoop',245)]),A('cartero',2.8,0,-14,'scream',talk=True,clips=[('armsUp',246)])],cam(0,0,5.0,18.5,push=.86,whip=8),PLAZA,base=ALBA,sound='whoosh',sfx=[s('crowd_cheer',word=246,gain=-6)])
shot(249,'puerta',[A('tito',0,1.4,0,'stunned',[(253,'worried')],look=[.05,0])],cam(0,1,4.9,11.5,push=.84),[v('cuarto',wall='#ffd08a',wall2='#ffdba4',window=-5.4,picture=4.8)],base=CUARTO,sfx=[s('toc',word=251,gain=2)])
shot(255,'avionverde',[A('tito',-3.4,2.6,150,'stunned')],K((0,(-1.4,4.7,10.5),(.8,4.5,0)),(1,(-.6,4.6,7.6),(.8,4.4,0),'easeInOutSine')),[v('avion',size=1.2,keys=[[0,3.2,7.4,3],[10,2.0,6,2.6],[L(257,255)+8,.8,4.6,1.6],[90,.8,4.6,1.6]]),CASA],base=ALBA,sfx=[s('whoosh_quick',at=0),s('bell_pop',word=257)])
shot(258,'hola',[A('vera',0,0,0,'bigHappy',[(259,'happyArcs')],[('offer',-12)],talk=True)],cam(0,0,4.8,10.6,push=.74),[v('avion',size=.9,keys=[[0,-.98,3.75,1.9],[90,-.98,3.8,1.9]],rot=[-.5,.5,.2]),CASA,v('flor',pos=[-3.4,-1.6],h=2.8,color='#ffd23f'),v('flor',pos=[3.4,-1.6],h=2.4,color='#9b5de5')],base=ALBA,sfx=[s('pajaros',dur='shot',gain=-6),s('money' if False else 'bell_pop',word=259)])
json.dump(dict(title={'lines':['TODOS OLVIDAN AYER','MENOS TÚ'],'until':fr(8)},marca='@curiosferagfx',width=1080,height=1920,names=['Vera','Tito'],sfx=[],endHoldFrames=48,shots=S),open(D+'story.json','w'),ensure_ascii=False,indent=1)
print(len(S),'planos')
