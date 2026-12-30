import sys;exec(open('projects/nubes/base.py').read())
def look(**k):
    q=json.loads(json.dumps(LOOK));[q[a].update(b) if isinstance(b,dict) else None for a,b in k.items()];return q
INT=dict(STREET,shadow={'focus':[0,2,0],'extent':13},lookOverrides=look(lights={'hemi':{'sky':'#fff3e2','ground':'#c99a72','intensity':1.7},'key':{'color':'#fff1d6','intensity':2.3,'from':[-.5,.85,.9],'shadow':True}}))
NOCHE=dict(STREET,lookOverrides=look(sky={'top':'#141a4a','horizon':'#3a3f8c','haze':'#5a58a8','cloudLight':'#5a62a8','cloudDark':'#2f3578','cloudCover':.2},fog={'color':'#3a3f8c','density':.004},lights={'hemi':{'sky':'#8f9cff','ground':'#5a4a78','intensity':1.15},'key':{'color':'#ffb46b','intensity':1.7,'from':[.2,.5,.9],'shadow':True}},post={'bloom':{'strength':.35,'radius':.6,'threshold':.92}}))
SEP=dict(STREET,lookOverrides=look(lights={'hemi':{'sky':'#fff0d2','ground':'#d8b98c','intensity':1.8},'key':{'color':'#ffe2ac','intensity':2.5,'from':[-.4,.8,.8],'shadow':True}},post={'grade':{'saturation':.66,'contrast':.96,'lift':[.10,.07,.02],'gain':[1.08,.99,.80],'gamma':1.05,'vignette':.35}}))
LOLA=dict(bow=True)
F=lambda w,cue,o=0:L(w,cue)+o
def fuego(pts): return [dict(type='fuego',pos=list(q[:3]),size=q[3],light=q[4] if len(q)>4 else 0) for q in pts]
FU=[(-5.3,1.6,-5.6,2.7,30),(5.3,1.6,-5.6,2.7,30),(0,1.0,-5.5,2.0),(-5.4,9.4,-6,2.3),(0,9.4,-6,2.3),(5.4,9.4,-6,2.3),(-3.4,13.1,-7,3.2),(1,13.1,-7,3.8),(5,13.1,-7,3.0)]
cuarto=lambda **k:dict(type='cuarto',**k)
arm=lambda **k:dict(type='armario',**k)
base=lambda x,z=0:charco(x,z)
# 1. el secreto
shot(0,'gancho',[A('abuela',-2.45,.2,24,'nervous',[(3,'worried')],[('rest',-20)]),A('tito',2.45,.2,-24,'hollowShock',[(4,'scream')],[('rest',-9)])],cam(0,-.6,5.9,18.6,push=.86,h=5.2),[cuarto(wall='#7fd0c4'),arm(pos=[0,-2.6],open=[[-10,.75],[8,1]]),N(0,-1.9,y=5.3,size=3.1,dark=.2,rain=0,moods=[[-1,'susto']],tremble=True,**LOLA)],base=INT,sfx=[s('riser',word=4,lead=1.2,gain=-8),s('pop',at=0)],motionBlur='off')
shot(7,'esconde',[A('abuela',0,.8,0,'smug',[(9,'happyArcs')],[('pointUp',9)])],cam(0,.8,5.0,9.8,push=.86),[cuarto(wall='#7fd0c4'),arm(pos=[0,-3.2],open=[[0,0]],rattle=True)],base=INT,sfx=[s('pop_soft',word=9)])
shot(11,'armario',[A('abuela',-2.9,1,34,'dotSmile',clips=[('reachForward',-9)])],cam(.3,-1,4.7,12.5,push=.72),[cuarto(wall='#7fd0c4'),arm(pos=[.3,-2.6],open=[[0,1],[F(14,11,4),1],[F(14,11,13),0]]),N(.3,-1.9,y=4.2,size=2.8,dark=.2,rain=0,moods=[[-1,'feliz'],[F(14,11),'susto']],**LOLA)],base=INT,sfx=[s('hit' if False else 'click',word=14,gain=2)])
shot(15,'policia',[A('policia',0,0,0,'angryFrown',[(17,'grittedAngry')],[('pointUp',17)])],cam(0,0,5.0,12,push=.8,whip=8),[*PLAZA,dict(type='cartel',pos=[2.3,-3.6])],sound='whoosh')
jaula=lambda x,y,z,**k:dict(type='jaula',pos=[x,y,z],**k)
lleva=lambda c,x0,x1:dict(character=c,pos=[x0,0],to=[x1,0],yaw=58,clips=[{'clip':'walk','at':-100},{'clip':'presentPlate','at':-40}],faces=[{'f':0,'v':'smug'}])
shot(18,'llevan',[lleva('policia',-1.6,2.0),A('nina',-3.4,-1.8,40,'scream',clips=[('plead',-9)])],cam(.4,0,5.0,15.5,push=.94),[jaula(.35,4.4,1.1,follow=0),N(.35,1.1,y=4.35,size=1.7,dark=.55,rain=.25,follow=0),*PLAZA],sfx=[s('loading_soft',at=0,gain=-9)])
shot(23,'panadero',[A('panadero',-1.9,0,30,'worried',[(26,'tear')],[('plead',25)]),A('policia',2.4,0,-20,'deadpan',clips=[('presentPlate',-40)])],cam(0,0,5.1,16,push=.84,whip=-7),[jaula(.75,3.3,1.5),N(.75,1.5,y=3.25,size=1.7,dark=.5,rain=.3),PAN],sfx=[s('pop_b',word=26)])
shot(29,'vecina',[A('nina',0,-.4,0,'worried',[(32,'tear')],[('shrugOut',31)])],cam(0,0,5.0,14.5,push=.86,whip=7),[jaula(-2.5,2.2,1),jaula(2.5,2.2,1),N(-2.5,1,y=2.2,size=1.25,dark=.25,rain=0,moods=[[-1,'susto']]),N(2.5,1,y=2.2,size=1.25,dark=.25,rain=0,moods=[[-1,'susto']]),*PLAZA],sound='whoosh')
shot(33,'bebes',[],cam(0,1,3.0,11.8,push=.88,h=3.4),[jaula(-1.45,2.5,1),jaula(1.45,2.5,1),N(-1.45,1,y=2.45,size=1.35,dark=.18,rain=0,tremble=True),N(1.45,1,y=2.45,size=1.35,dark=.18,rain=0,tremble=True),*PLAZA],sfx=[s('pop_soft_in',at=0)])
R2=lambda **k:cuarto(wall='#ffd08a',wall2='#ffdba4',**k)
shot(36,'lola',[A('tito',-2.2,-.6,20,'bigHappy',clips=[('shrugOut',39)]),A('abuela',2.2,-.6,-20,'happyArcs')],cam(0,0,5.6,17,push=.86),[R2(window=-5.6,picture=5.4),N(0,.6,y=6.6,size=3,dark=.05,rain=0,appear=F(37,36),happy=True,**LOLA)],base=INT,sfx=[s('bell_pop',word=37),s('pop',word=40)])
shot(41,'ronca',[],cam(0,-1,3.9,10.5,push=.88,h=5.0),[R2(bed=.01,window=-6,picture=4.6),N(0,-1.2,y=3.5,size=3.1,dark=.12,rain=0,moods=[[-1,'dormida']],squash=[1.1,.86],**LOLA)],base=INT)
shot(43,'truena',[A('tito',-1.8,1.6,10,'scream',clips=[('armsUp',43)])],cam(-.4,0,4.9,12,push=.95,shake=True),[R2(bed=2.2,window=-6),N(2.2,-1.2,y=3.6,size=2.7,dark=.2,rain=0,moods=[[-1,'dormida']],squash=[1.1,.86],**LOLA),dict(type='rayo',pos=[.4,8.4,-1.5],at=1,size=.85)],base=INT,sfx=[s('thunder',at=0,gain=-3)])
shot(44,'rie',[A('tito',-1.9,-1.2,8,'laugh'),A('abuela',1.9,-1.2,-8,'laugh')],cam(0,0,5.6,14.5,push=.88),[R2(window=-6,picture=5.6,table=1.2),N(0,.4,y=8.2,size=3.2,dark=.05,rain=0,happy=True,**LOLA)],base=INT,sfx=[s('pop_c',at=0)])
shot(47,'moja',[A('tito',-1.9,-1.2,8,'blank',[(49,'deadpan')]),A('abuela',1.9,-1.2,-8,'deadpan',[(49,'laugh')])],cam(0,0,5.4,13,push=.9),[R2(window=-6,picture=5.6,table=1.2),N(0,.4,y=8.2,size=4.2,dark=.08,heavy=1,rain=.6,happy=True,**LOLA)],base=INT,sfx=[s('splash',at=1,gain=-2),RAIN])
# 2. la visita
shot(51,'puerta',[A('policia',0,1,180,'angryFrown',clips=[('knock',52)])],dict(fov=47,keys=[{'u':0,'pos':[4.2,4.6,10.5],'target':[0,4.6,-1]},{'u':1,'pos':[3.4,4.5,9],'target':[0,4.5,-1],'ease':'linear'}]),[dict(CASA,pos=[0,-1.6])],sfx=[s('click',word=52),s('click',word=53),s('click',word=54)])
shot(56,'ruido',[A('policia',0,0,0,'angryTalk',talk=True,clips=[('look',57)])],cam(0,0,4.9,8.6,push=.84),[R2(window=5.4)],base=INT,sfx=[s('thunder',at=0,gain=-14)])
shot(60,'barriga',[A('abuela',-.9,1,4,'dotSmile',[(62,'smug')],[('hold',60)],talk=[60,61])],cam(.2,0,4.9,12.2,push=.88),[R2(),arm(pos=[2.3,-3.2],open=[[0,.05]],rattle=True)],base=INT,sfx=[s('pop_soft',at=0)])
shot(63,'silencio',[A('policia',-1.9,0,28,'deadpan'),A('abuela',1.9,0,-24,'dotSmile')],cam(0,0,5.0,14.5,push=.9),[R2(picture=0)],base=INT)
# 3. el fuego
shot(65,'noche',[],cam(0,-6,6.6,22,push=.9,h=6.0),[dict(PAN,pos=[0,-7]),*fuego([FU[0],FU[3]])],base=NOCHE,sfx=[s('riser',word=69,lead=1.1,gain=-5)])
shot(69,'incendio',[A('panadero',0,1.4,0,'scream',clips=[('armsUp',-9)])],cam(0,0,6.3,17.5,push=.84,h=5.0,shake=True),[dict(PAN,pos=[0,-7]),*fuego(FU),dict(type='embers',count=160,box=[18,14,8],centre=[0,7,-3],size=.16)],base=NOCHE,sound='hit',sfx=[s('fire',dur='shot',gain=-6)])
co=lambda c,x0,x1,z:dict(character=c,pos=[x0,z],to=[x1,z],yaw=64,clips=[{'clip':'runLeaning','at':-100}],faces=[{'f':0,'v':'worried'}])
shot(72,'corrimos',[co('tito',-5.5,2.5,1),co('cartero',-8,0,-1.4)],dict(fov=47,keys=[{'u':0,'pos':[-4,4.6,16],'target':[-4.2,4.9,0]},{'u':1,'pos':[2,4.6,15],'target':[1.8,4.9,0],'ease':'linear'}]),[dict(COR,pos=[-3,-7]),dict(CASA,pos=[14,-7])],base=NOCHE,sfx=[s('whoosh_air',at=0),s('fire',dur='shot',gain=-14)])
shot(75,'nohabia',[A('tito',-1.6,-2.6,12,'hollowShock',clips=[('shrugOut',76)]),A('cartero',1.8,-3.4,-10,'worried',clips=[('recoil',76)])],cam(0,-1,4.6,16.5,push=.84,whip=7),[dict(type='rio',boat=4.4),dict(CASA,pos=[-9,-15]),dict(COR,pos=[9,-15])],base=NOCHE,sfx=[s('drip',at=4) if False else s('pop_soft',word=77)])
shot(78,'rioseco',[],dict(fov=47,keys=[{'u':0,'pos':[-2,9.5,14],'target':[.6,.6,-1.6]},{'u':1,'pos':[2.4,7.5,12.5],'target':[1.2,1.0,-1.6],'ease':'easeInOutSine'}]),[dict(type='rio',boat=1.6),dict(CASA,pos=[-9,-15]),dict(COR,pos=[9,-15])],base=NOCHE)
shot(85,'miro',[A('tito',1.5,1.8,-150,'worried')],dict(fov=47,keys=[{'u':0,'pos':[2.8,5.0,9.4],'target':[-.3,5.3,-1]},{'u':1,'pos':[2.4,5.0,8.0],'target':[-.4,5.4,-1],'ease':'linear'}]),[dict(PAN,pos=[0,-9]),*fuego([(q[0],q[1],q[2]-2,q[3]) for q in FU]),N(-1.1,-1,y=5.9,size=2.7,dark=.3,rain=0,moods=[[-1,'susto'],[F(87,85),'triste']],**LOLA)],base=NOCHE,sfx=[s('fire',dur='shot',gain=-12)])
shot(88,'vuela',[],cam(0,-4,8.4,20,push=.96,h=5),[dict(PAN,pos=[0,-7]),*fuego(FU),N(0,0,keys=[[0,-3.4,5.2,2.5],[F(90,88),1.4,8.8,1.5],[F(91,88,6),0,13.2,-1]],size=3.2,dark=.35,rain=0,**LOLA)],base=NOCHE,sfx=[s('whoosh_air',at=1),s('fire',dur='shot',gain=-12)])
shot(91,'todos',[A('tito',-2.5,.8,8,'stunned',look=[0,-.05]),A('panadero',0,-1.6,0,'stunned',look=[0,-.05]),A('policia',2.5,.8,-8,'hollowShock')],cam(0,0,4.9,17,push=.84),PLAZA,base=NOCHE,sfx=[s('riser',word=94,lead=.9,gain=-4)])
lk=F(94,94)
def apaga(cue,f):
    return [dict(type='fuego',pos=[q[0],q[1],q[2]],size=q[3]*f,light=0,fade=[4,24+3*(i%4)]) for i,q in enumerate(FU)] if f else []
shot(94,'llueve',[A('panadero',-1.6,1.8,8,'bigHappy',clips=[('armsUp',-9)]),A('tito',1.8,1.8,-8,'bigHappy',clips=[('cheerLoop',-9)])],cam(0,-3,7.4,19,push=.93,h=5.5),[dict(PAN,pos=[0,-7]),*apaga(94,.95),N(0,-3.6,y=13.2,size=6.4,dark=.55,heavy=0,rain=1,**LOLA)],base=NOCHE,sound='hit',sfx=[s('thunder',at=0,gain=-3),RAIN])
shot(97,'apago',[A('panadero',0,1.8,0,'laugh',clips=[('cheerLoop',-9)])],cam(0,-3,7.0,17.5,push=.9,h=5.2),[dict(PAN,pos=[0,-7]),*[dict(type='steam',pos=[x,1.5,-5],count=14,spread=1.6,rise=.09,size=1.5,color='#dfe6ff',opacity=.4) for x in(-5,0,5)],N(0,-2.6,y=12.0,size=5,dark=.25,rain=.7,happyAt=F(99,97),**LOLA)],base=NOCHE,sfx=[RAIN,s('crowd_cheer',word=99,gain=-10)])
# 4. el alcalde
AM=STREET
shot(100,'llega',[dict(character='alcalde',pos=[0,-5],to=[0,.4],yaw=0,clips=[{'clip':'walk','at':-100}],faces=[{'f':0,'v':'angryFrown'}]),dict(character='policia',pos=[-3,-6.4],to=[-3,-1],yaw=6,clips=[{'clip':'walk','at':-94}],faces=[{'f':0,'v':'deadpan'}])],cam(0,0,4.8,15.5,push=.92,h=3.4),PLAZA,base=AM,sfx=[s('clock_tick',dur='shot',gain=-9)])
shot(104,'llevensela',[A('alcalde',0,0,0,'scream',clips=[('pointUp',-3)])],cam(0,0,4.9,9.6,push=.8,shake=True),PLAZA,base=AM,sound='hit')
shot(105,'baja',[A('alcalde',0,0,0,'grittedAngry',[(107,'stunned')],look=[0,-.05])],cam(0,0,6.6,15.5,push=.84,h=5.2),[*PLAZA,N(0,.3,keys=[[0,0,11.4,.3],[F(106,105),0,11,.3],[F(108,105,12),0,8.3,.3]],size=2.9,dark=.4,rain=0,**LOLA)],base=AM,sfx=[s('whoosh_quick',word=107)])
gota={'type':'props','items':[]}
shot(109,'nariz',[A('alcalde',0,0,0,'blank',[(113,'stunned')],look=[0,-.02])],cam(0,0,5.7,10.4,push=.82,h=5.3),[*PLAZA,N(0,.75,y=8.0,size=1.75,dark=.35,rain=.35,**LOLA)],base=AM,sfx=[s('pop_soft',word=111),s('pop_soft_in',word=114)])
shot(115,'quieto',[A('alcalde',0,0,0,'stunned',[(118,'worried')])],cam(0,0,4.8,8.6,push=.72),PLAZA,base=AM)
shot(120,'erestu',[A('alcalde',-1.45,0,44,'tear',talk=True,clips=[('reachForward',120)])],cam(.1,0,5.2,14.6,push=.88),[*PLAZA,N(1.9,.2,y=5.1,size=2.3,dark=.3,rain=0,moods=[[-1,'triste'],[F(121,120,3),'susto']],**LOLA)],base=AM,sfx=[s('bell_pop',at=0,gain=-3)])
CAMPO=[{'type':'props','items':[{'shape':'box','pos':[0,.05,0],'size':[60,.12,30],'color':'#8fd16a'}]},dict(CASA,pos=[9,-13]),*[dict(type='flor',pos=[x,z],h=h,color=cc,head=.42) for x,z,h,cc in[(-4,2,1.2,'#ff8a1f'),(-2.4,3,1,'#ff4d6d'),(3.6,2.4,1.2,'#ffd23f'),(4.8,.6,1.6,'#9b5de5'),(-5,-1.5,1.9,'#ffffff'),(1.6,3.3,.9,'#ff70c0')]]]
shot(122,'nino',[dict(character='alcaldito',pos=[-3.6,0],to=[2.4,0],yaw=46,clips=[{'clip':'runLeaning','at':-100}],faces=[{'f':0,'v':'laugh'}])],dict(fov=47,keys=[{'u':0,'pos':[-2.4,4.8,15],'target':[-2.4,5.4,0]},{'u':1,'pos':[1.4,4.8,14.2],'target':[1.4,5.4,0],'ease':'linear'}]),[N(-2.4,0,y=7.6,follow=0,size=2.7,dark=.05,rain=0,happy=True,**LOLA),*CAMPO],base=SEP,sfx=[s('transition',at=0,gain=-4)])
shot(128,'viento',[A('alcaldito',-1.4,.4,24,'scream',clips=[('reachForward',130),('armsUp',134)])],cam(.2,0,6.2,16.5,push=.95,h=5),[N(0,0,keys=[[0,-.6,7.7,.2],[F(130,128),-.4,7.9,.2],[F(134,128,14),12,14,-8]],size=2.7,dark=.2,rain=0,moods=[[-1,'susto']],**LOLA),*CAMPO],base=SEP,sfx=[s('whoosh_air',word=131)])
shot(135,'prohibio',[A('alcalde',-1.6,0,10,'grittedAngry',[(138,'worried')],[('pointUp',137)])],cam(0,0,5.0,14.5,push=.86),[*PLAZA,dict(type='cartel',pos=[2.2,-.8])],base=SEP,sound='hit')
shot(139,'abrazo',[A('alcalde',0,0,0,'tear',[(141,'happyArcs')],[('hug',-9)])],cam(0,0,3.9,12.5,push=.86,h=4.6),[*PLAZA,N(0,1.35,y=3.15,size=1.75,dark=.1,rain=0,moods=[[-1,'feliz']],**LOLA)],base=AM,sfx=[s('pop_soft_in',at=0)])
# 5. los martes
NUB=[N(-3.4,-1.5,y=9.6,size=2.2,dark=.05,rain=.6,happy=True),N(3.4,-1.5,y=9.8,size=2.2,dark=.08,rain=.6,happy=True)]
par=lambda x,z,c,y=7.0:dict(type='paraguas',pos=[x,y,z],color=c,r=1.75)
shot(142,'martes',[A('tito',-2.7,.6,10,'bigHappy',clips=[('wave',144)]),A('panadero',0,-1.9,0,'laugh'),A('abuela',2.7,.6,-10,'happyArcs')],cam(0,0,5.9,20,push=.86,h=5.2),[*PLAZA,*NUB,N(0,-3,y=11.2,size=3,dark=.05,rain=.8,happy=True,**LOLA),par(-2.7,.6,'#ff4d6d'),par(0,-1.9,'#4aa8ff',7.9),par(2.7,.6,'#ffc929'),charco(-1,2.6,1.8)],base=AM,sound='whoosh',sfx=[RAIN])
shot(145,'rio',[A('nina',-2.4,-6.2,10,'laugh',clips=[('cheerLoop',-9)])],dict(fov=47,keys=[{'u':0,'pos':[2,7.5,15],'target':[0,2.8,-2]},{'u':1,'pos':[-1,6,13],'target':[-.4,3.0,-2],'ease':'easeOutSine'}]),[dict(type='rio',boat=1.4,wet=True),dict(CASA,pos=[-9,-15]),dict(PAN,pos=[9,-15]),N(1.5,-1,y=8.0,size=2.6,dark=.05,rain=.7,happy=True)],base=AM,sfx=[s('splash',at=2,gain=-6)])
shot(148,'final',[A('alcalde',0,0,0,'laugh',clips=[('cheerLoop',-9)])],cam(0,0,6.0,16,push=.78,h=5.0),[*PLAZA,N(0,.2,y=8.1,size=3.3,dark=.04,rain=1,happy=True,**LOLA),charco(r=2.8)],base=AM,sfx=[RAIN,s('bell_pop',word=153)])
json.dump(dict(title={'lines':['LAS NUBES ESTÁN','PROHIBIDAS'],'until':fr(7)},marca='@curiosferagfx',width=1080,height=1920,names=['Lola'],sfx=[],endHoldFrames=22,shots=S),open(D+'story.json','w'),ensure_ascii=False,indent=1)
print(len(S),'planos')
