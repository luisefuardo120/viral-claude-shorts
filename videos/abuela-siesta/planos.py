import mundo;from mundo import *
G=mundo.__dict__
def pon(*a):
    mundo.pon(*a)
    for k in('hoja_p','TABLA','perro','gorro','pomp','cola','burb','sk1','OA','OC','cu','pu','PX0','PX1'):
        if k in G:globals()[k]=G[k]
A3=[('p1',0,4.95),('p2',4.95,8.62),('p3',8.62,11.70),('p4',11.70,13.16),('p5',13.16,15.48),('p6',15.48,19.36),('p7',19.36,21.38),('p8',21.38,23.84),('p9',23.84,25.88),('p10',25.88,28.06),('p11',28.06,29.70),('p12',29.70,32.88),('p13',32.88,34.86),('p14',34.86,35.68),('p15',35.68,39.72),('p16',39.72,41.44),('p17',41.44,45.14),('p18',45.14,47.42)]
NN={n:round(b*FPS)-round(a*FPS) for n,a,b in A3}
def F(n):return [(f,(f-1)/FPS) for f in range(1,NN[n]+1)]
Z=V
def parp(f,s=0):return keys((f+s)%71,[(0,0),(40,0),(43,1),(46,0),(71,0)])
def p1():
    pon(*CASA);A=nino();B=abuela();up=cam_([(0,(-.32,-2.6,1.32,-.62,1.7,.92)),(1.9,(-.7,-1.5,1.3,-1.0,2.3,.9)),(2.9,(-.78,-.75,1.22,-1.2,2.7,.92)),(3.45,(-.8,-.6,1.2,-1.22,2.8,.95)),(4.0,(-1.16,.55,1.14,-1.33,3.0,.98)),(4.95,(-1.18,.68,1.14,-1.33,3.0,.99))])[1]
    luces();G['QB']=1
    for f,t in F('p1'):
        up(f);u=smooth(t/2.1);pos=V((lerp(.05,-.93,t/2.1),lerp(1.62,2.3,t/2.1),0));yaw=yaw_de(-.8,-.35) if t<1.8 else lerp(yaw_de(-.8,-.35),yaw_de(-.75,.55),(t-1.8)/.4)
        th=keys(t,[(2.75,0),(3.15,.18),(3.9,1.42)]);hoja_p.rotation_euler=(0,0,-th);K(hoja_p,f,'rotation_euler')
        susto=t>3.35;ex=V((0,0,.12*math.sin(min(1,max(0,(t-3.38)/.32))*math.pi)))
        r3=lambda x,y,z:pos+V((math.cos(yaw)*x-math.sin(yaw)*y,math.sin(yaw)*x+math.cos(yaw)*y,z))
        if t<2.05:
            cy_=math.sin(t*7.5);andar(A,f,pos,yaw,t*1.25,amp=.12,alto=.12,lean=(.22,0,0),head=(-.15,.05*cy_,.35 if .7<t<1.5 else -.1),hands=[r3(-.1,-.3,.66+.03*cy_),r3(.1,-.3,.66-.03*cy_)],boca='lengua',mir=(-.008,0),blink=0)
        else:
            hx=V((PX0+.6*math.cos(th),PR-.08-.6*math.sin(th),.86));h=lerp(0,1,(t-2.05)/.4)*(1 if not susto else max(0,1-(t-3.35)*6))
            gir=lerp(0,1,(t-3.3)/.35) if susto else 0;y2=lerp(yaw,yaw_de(.35,-1),(t-3.75)/.35) if t>3.75 else yaw
            rest=r3(.16,-.12,.45);sus=pos+V((-.24,-.12,.95));m1=rest.lerp(hx,h) if not susto else sus.lerp(sus,1);m2=r3(-.1,-.28,.6) if not susto else pos+V((.26,-.1,.95))
            A.pose(f,pos+ex+V((.16*gir,-.2*gir,0)),y2,lean=(.1-.25*gir,0,0),head=(-.05,0,.1 if t<3.3 else 0),hands=[m2+ex+V((.16*gir,-.2*gir,0)),m1+ex*1+V((.16*gir,-.2*gir,0))] if not susto else [m1+ex+V((.16*gir,-.2*gir,0)),m2+ex+V((.16*gir,-.2*gir,0))],boca='lengua' if t<2.8 else 'o',ojo=1 if not susto else 1.18,mir=(-.006 if t<3.7 else 0,.004))
        pb=V((-1.36,lerp(3.5,3.2,(t-3.05)/.75),0));gol=keys(t,[(3.0,0),(3.9,0),(4.15,1),(4.95,1)]);tap=.022*max(0,math.sin((t-3)*11))
        B.pose(f,pb,yaw_de(.12,-1),lean=(.03+.13*gol,0,0),head=(.08,.05*math.sin(t*3),.1),hands=[pb+V((-.25,-.02,.62)),pb+V((.27,-.02,.62))],pole=(1.6,.1,-.1),boca='triste' if t<4.1 else 'sonrisa',mir=(.007,-.012),blink=.35 if t<4.2 else 0,feet=[pb+V((-.075,-.01,.056)),pb+V((.08,-.03,.056+tap))])
def p2():
    G['XP']=(-.5,5);pon(*CASA,'tierra');A=nino();B=abuela();rg=regadera();G['QB']=0
    fl=[flor((2.2+.17*(k%4)+.03*k,.42+.36*(k//4)+.05*(k%3),.03),['#ff6fa3','#ffd23f','#ffffff','#ff8a3d','#9b7bea'][k%5],.24+.05*(k%3),1.1) for k in range(8)]
    val();luces(cx=2);up=cam_([(0,(1.25,-3.0,1.62,1.5,.9,1.38)),(1.45,(1.5,-3.1,1.55,1.78,.9,1.32)),(2.35,(2.2,-4.7,1.15,2.28,.8,.98)),(3.67,(2.22,-4.35,1.15,2.3,.8,.98))])[1]
    g=Chorro(46,(.008,.015),mat('#8fdcff',.05,coat=1),.42,3);so=mat('#9adfff',.1)
    for f,t in F('p2'):
        up(f);p0,p1_,p2_=V((1.08,.98,.64)),V((1.62,.93,.95)),V((1.97,.92,.97))
        q=p0.lerp(p1_,smooth(t/.75)) if t<.75 else p1_.lerp(p2_,smooth((t-.75)/.6));q.z+=.16*math.sin(math.pi*min(1,t/.75));ve=t>2.55
        sus=smooth((t-2.55)/.2) if ve else 0;y=yaw_de(1,-.42);d=fwd(y)
        hz=lerp(.36,.2,t/.8);ag=q+V((.12,-.33,.36));
        A.pose(f,q,y,lean=(lerp(.1,.32,(t-1)/.5)-.35*sus,0,0),hipz=hz,head=(lerp(-.1,.42,(t-1.3)/.4)-.25*sus,0,-.15),hands=[V((1.9,.5,1.42)),V((1.9,1.32,1.4))] if t>.85 else [q+V((.22,-.18,.62)),q+V((.24,.2,.62))],feet=[q+V((-.02,-.1,.05)),q+V((.03,.1,.05))],knee=(.5,-1,.5),boca='lengua' if not ve else 'o',ojo=1+.18*sus,mir=(.006,-.012 if t>1.2 else 0),blink=0 if ve else parp(f,10))
        pb=V((3.02,.72,.03));yb=yaw_de(-1,-.55);db=fwd(yb);alza=smooth((t-2.5)/.45);bal=.05*math.sin(t*2.2)
        mano=pb+db*.42+V((bal*.4,-.05,.66+.02*math.sin(t*3)));rg.location=mano+V((0,0,-.27));rg.rotation_euler=(.42+.06*math.sin(t*2.2),0,yb);K(rg,f,'location','rotation_euler')
        B.pose(f,pb,yb,lean=(.1-.08*alza,0,0),head=(lerp(.18,-.5,alza),.0,.04),hands=[mano,mano+V((.02,.05,-.05))],boca='sonrisa' if t<2.9 else 'risa',mir=(0,lerp(-.01,.014,alza)),blink=parp(f,30) if t<2.4 else 0)
        m=M.Translation(rg.location)@Euler(rg.rotation_euler).to_matrix().to_4x4();s_=m@V((0,-.32,.215));g.pon(f,lambda t0:(s_,db*.55+V((0,0,.1))),spread=.16,g=3.6,piso=.03)
def val():
    # cerca de madera blanca y arbustos del jardin
    bl=mat('#fffaf0',.6,coat=.2)
    for k in range(26):x=2.05+k*.2;box((.12,.03,.62),(x,3.0,.33),bl,.02);box((.085,.03,.085),(x,3.0,.64),bl,.01,rot=(0,math.pi/4,0))
    for z in(.2,.48):box((5.2,.03,.06),(4.55,3.03,z),bl,.008)
    for k,(x,y,r) in enumerate(((2.5,2.7,.3),(3.3,2.75,.24),(4.4,2.7,.34),(5.2,2.6,.3))):
        for j in range(4):ball((r*(1-.12*j),r*.8,r*(.9-.1*j)),(x+.17*(j-1.5),y+.05*(j%2),r*.7+.04*j),hoja[(k+j)%3],seg=24)
    rr=random.Random(5)
    for k in range(150):
        x,y=rr.uniform(1.98,6),rr.uniform(.03,2.7);h=rr.uniform(.04,.09);tube([(x,y,.02),(x+rr.uniform(-.02,.02),y,.02+h*.6),(x+rr.uniform(-.05,.05),y,.02+h)],.006,hoja[k%3],rads=[1.3,1,.2])
def p3():
    G['QB']=0;pon(*CASA,'tierra');A=nino();E_=minero(A);pal=None
    TABLA.location=(9,9,-9);ta=empty((.72,.77,.0));tp=[mat(c,.38,coat=.3,bump=.25,scale=22) for c in('#c98a4e','#bf7f45','#d09558')]
    for k in range(5):box((.6,.138,.035),(0,(k-2)*.142,0),tp[k%3],.006,par=ta)
    for x in(-.2,.2):box((.05,.66,.02),(x,0,-.026),mad2,.004,par=ta)
    tj=[mat('#6f3f24',.95,bump=1,scale=26)];g=Chorro(60,(.014,.036),tz,.95,5);mon=blob([((.3,.22,.1),(0,0,.0)),((.17,.14,.1),(.05,.02,.07))],tz,vox=.02,smooth=2,loc=(-.35,.17,0))
    luces();up=cam_([(0,(.3,-2.5,.62,.34,.5,.42)),(1.2,(.32,-2.35,.58,.36,.5,.36)),(1.55,(.36,-2.05,.42,.36,.6,.24)),(3.08,(.4,-1.75,.36,.4,.6,.2))])[1]
    for f,t in F('p3'):
        up(f);b=t>=1.38;a1=smooth((t-.4)/.35);a2=smooth((t-.72)/.45)
        ta.location=(.72-.78*a2,.77-.6*a2,.02+.12*math.sin(math.pi*min(1,a1*.5+a2*.5))+.0);ta.rotation_euler=(-.25*a1*(1-a2),-.28*a1*(1-a2)+.0,.35*a2)
        if b:ta.location=(-.02,.13,-9)
        K(ta,f,'location','rotation_euler');vis(E_,f,b);A.luz.energy=22 if b else 0;A.luz.keyframe_insert('energy',frame=f)
        if not b:
            k=V((.28,.12,0));y=yaw_de(.8,-.5);bor=ta.location+V((-.27,-.2,.02)) if a2<.05 else ta.location+V((.05,-.12,.03))
            A.pose(f,k+V((-.1*a2,0,0)),y,lean=(.55-.2*a2,0,0),hipz=.2,head=(-.2,0,-.35),hands=[ta.location+V((-.29,-.27,.03)),ta.location+V((.02,-.33,.03))],feet=[k+V((-.18,.0,.05)),k+V((-.02,-.05,.05))],knee=(0,-1,.7),boca='lengua',mir=(.006,-.01),blink=parp(f,31))
        else:
            ph=(t-1.38)*2.3;bo=math.sin(ph*2*math.pi);sin_=smooth((t-2.85)/.25);k=V((.72,.72,-.80+.05*bo-.35*sin_));y=yaw_de(-.35,-1)+.12*bo
            A.pose(f,k,y,lean=(.1+.08*bo,0,0),head=(-.12-.05*bo,.06*bo,0),hands=[k+V((-.2,-.1,.62)),k+V((.2,-.1,.62))],boca='lengua' if ph%2<1.2 else 'o',mir=(-.006,.004),blink=0)
        g.pon(f,lambda t0:(V((.55,.45,-.02)),V((-1.15,-.12,1.35))),spread=.35,g=2.3,piso=.0,on=(1.45+1/24,9))
        s_=smooth((t-1.5)/1.5)*1.15;mon.scale=(max(.001,s_),)*3;K(mon,f,'scale')
def p4():
    G['QB']=0;pon(*CASA,'tierra');A=nino();E_=minero(A);B=abuela();hoja_p.rotation_euler=(0,0,-1.45);TABLA.location=(.0,.16,.03);TABLA.rotation_euler=(0,0,.3)
    mt=empty();mc=['#5cc8b8','#fff1d6','#ff7a6b'];[box((.36,.26,.05),(0,0,.052*i),mat(mc[i],.85,bump=.4,scale=120,sheen=.3),.024,par=mt,seg=5) for i in range(3)]
    luces();up=cam_([(0,(-.2,-4.6,1.1,-.22,.9,.72)),(1.46,(-.17,-4.15,1.0,-.2,.9,.68))])[1]
    for f,t in F('p4'):
        up(f);u=min(1,t/1.35);pb=V((-1.3+.25*u,2.55-1.35*u,0));yb=yaw_de(.3,-1);m=pb+fwd(yb)*.33+V((0,0,.72+.015*math.sin(t*12)))
        mt.location=m-V((0,0,.02));mt.rotation_euler=(0,0,yb);K(mt,f,'location','rotation_euler')
        s=V((math.cos(yb),math.sin(yb),0));andar(B,f,pb,yb,t*1.7,amp=.1,alto=.05,hands=[m-s*.17,m+s*.17],head=(-.02,.05*math.sin(t*10),0),lean=(.04,0,.05*math.sin(t*10)),boca='sonrisa',mir=(.004,0))
        su=keys(t,[(0,-1.25),(.25,-.83),(1.2,-.80),(1.46,-1.1)]);k=V((.72,.68,su));A.pose(f,k,yaw_de(-.75,-.65),head=(-.1,0,lerp(.4,-.1,(t-.25)/.3)),hands=[k+V((-.1,-.2,.6)),k+V((.2,-.1,.6))],boca='o',ojo=1.15,mir=(-.012,.006))
def perro_base(f,t,br=1):
    b=.5+.5*math.sin(t*2*math.pi/2.4);sk1.value=b;sk1.keyframe_insert('value',frame=f);cola.rotation_euler=(0,.35*math.sin(t*9),0);K(cola,f,'rotation_euler');return b
def p5():
    G['QB']=1;pon(*CASA,'perro');burb.scale=(.0001,)*3;A=nino();luces();up=cam_([(0,(.05,-2.0,1.32,-.13,.9,1.07)),(1.5,(-.02,-1.75,1.24,-.17,.9,1.05)),(2.32,(-.05,-1.6,1.2,-.2,.9,1.02))])[1]
    for f,t in F('p5'):
        up(f);b=perro_base(f,t);sq=keys(t,[(0,0),(1.38,0),(1.5,1),(1.68,0)]);perro.location=(-.27,.72,.86+.01*b-.03*sq);perro.scale=(1+.05*sq,1+.05*sq,1-.09*sq);K(perro,f,'location','scale')
        dz=keys(t,[(0,.46),(.9,.40),(1.2,.44),(1.45,0)]);ad=min(1,dz/.34);gorro.location=(.27*ad,-.22*ad,dz-.17*ad);gorro.rotation_euler=(0,.12*math.sin(t*6)*(dz>.05),0);K(gorro,f,'location','rotation_euler')
        ce=t>1.95;ojosperro(f,not ce,not ce)
        hun=smooth((t-1.85)/.4);k=V((-.50+.1*hun,1.04+.15*hun,.60-.8*hun));w=V((-.27+.27*ad,.74-.22*ad,.86+dz-.17*ad+.09));
        man=[w+V((-.16,.06,0)),w+V((.17,.06,0))] if t<1.62 else [k+V((-.27,-.1,.8)),k+V((.27,-.1,.8))]
        A.pose(f,k,yaw_de(.42,-.9),lean=(.12,0,.05*math.sin(t*5)),hipz=.22,head=(.16+.1*(dz<.05),.1*math.sin(t*3),.05),hands=man,feet=[k+V((-.1,.1,.05)),k+V((.1,.1,.05))],pole=(1.2,.2,-.2),boca='lengua' if t<1.45 else 'risa',mir=(-.003,-.014 if t<1.6 else 0),blink=parp(f,20))
        pomp.location=(.262,-.002,.285+.02*sq);K(pomp,f,'location')
def abu_perro(B,f,t,hab=False,pal=True):
    pat=.035*math.sin(t*6.5) if pal else 0;BP=V((-.92,.64,0));fr_=V((-.385,.565,.975+max(0,pat)))
    return BP,fr_
def p6():
    G['QB']=1;pon(*CASA,'perro');B=abuela();tz_=tazon();vap=Chorro(9,(.014,.024),humo_m(),1.3,2);luces();up=cam_([(0,(-.38,-2.75,1.12,-.36,.8,.93)),(1.6,(-.42,-2.3,1.1,-.42,.8,.97)),(2.75,(-.40,-2.25,1.1,-.42,.8,.95)),(3.88,(-.36,-2.55,1.1,-.36,.8,.92))])[1]
    for f,t in F('p6'):
        up(f);b=perro_base(f,t);perro.location=(-.27,.72,.86+.012*b);K(perro,f,'location');bs=.25+.9*b;burb.scale=(bs,)*3 if t<.35 or 1.6<t<2.8 else (.0001,)*3;burb.location=(-.205,.472-.03*bs,.845+.012*b);K(burb,f,'scale','location')
        ab=.45<t<1.35 or t>2.95;ojosperro(f,t>2.95,ab)
        for e in OA:e.children[-1].location=(-.007 if t<1 or t>3.3 else .005,0,0);K(e.children[-1],f,'location')
        BP,fr_=abu_perro(B,f,t,pal=t<1.6);hab=(1.72<t<2.55 or 2.86<t<3.45);bo=('risa' if math.sin(t*26)>-.2 else 'o') if hab else 'sonrisa'
        q=smooth((t-2.55)/.4);ta=V((-1.35,.35,.4)).lerp(V((-.76,.27,.70)),q);tz_.location=ta;tz_.rotation_euler=(0,.05*math.sin(t*5),0);K(tz_,f,'location','rotation_euler')
        vap.pon(f,lambda t0:(ta+V((0,0,.1)),V((0,0,.32))),spread=.06,g=0,on=(99,100))
        izq=ta+V((-.09,.0,.0)) if q>0 else BP+V((-.25,-.2,.48));izq=(BP+V((-.25,-.2,.48))).lerp(ta+V((-.1,-.01,.03)),q)
        sac=.03*math.sin(t*11) if hab else 0
        B.pose(f,BP,yaw_de(.72,-.70),lean=(.16+.02*math.sin(t*2),0,-.05),head=(.10+sac,.07+.05*math.sin(t*2.3),.32-.28*q*(t>2.9)),hands=(izq,fr_.lerp(BP+V((.2,-.25,.6)),q*0)),hrot=((0,0,0),(.9,0,0)),pole=(1,.6,-.7),boca=bo,blink=parp(f,55),mir=(.004,-.006))
def p7():
    G['QB']=1;pon(*CASA,'perro','tierra','puerta_s','dentro','monton','cubeta');burb.scale=(.0001,)*3;A=nino();minero(A);pal=pala_();B=abuela();tz_=tazon();cu_=tube([(0,0,0),(0,0,.12),(0,0,.24)],.009,oro,order=2);cb_=ball((.03,.02,.012),(0,0,0),oro)
    ch=Chorro(26,(.014,.03),tz,.7,7);luces();up=cam_([(0,(-.34,-3.35,1.1,-.30,.8,.88)),(.28,(-.32,-3.3,1.08,-.30,.8,.86)),(1.28,(.38,-7.35,-.25,-.08,.3,-.80)),(2.02,(.28,-7.1,-.33,-.08,.3,-.82))])[1]
    for f,t in F('p7'):
        up(f);linterna(f);b=perro_base(f,t);sor=max(0,math.sin(t*9));perro.location=(-.27+.03,.66,.86-.045*sor);perro.rotation_euler=(math.radians(6)+.22*sor,math.radians(4),math.radians(-10));K(perro,f,'location','rotation_euler');ojosperro(f,True,True)
        ta=V((-.18,.43,.67));tz_.location=ta;K(tz_,f,'location')
        BP=V((-.92,.64,0));m=V((-.52,.42,.9+.03*math.sin(t*9)));cu_.location=m-V((0,0,.05));cu_.rotation_euler=(0,1.85,0);cb_.location=m+V((.235,0,-.116));K(cu_,f,'location','rotation_euler');K(cb_,f,'location')
        B.pose(f,BP,yaw_de(.72,-.70),lean=(.14,0,-.05),head=(.12,.07*math.sin(t*4),.3),hands=(BP+V((-.25,-.2,.48)),m),pole=(1,.6,-.7),boca='sonrisa',blink=parp(f,20),mir=(.004,-.008))
        gp,fw,p=cavar(A,f,V((-.34,.36,TZ+.015)),yaw_de(-.80,-.60),pal,fase=4)
        ch.pon(f,lambda t0:(gp+fw*.1+V((0,0,.4)),V((1.35,-.05,1.4))),spread=.35,g=2.3,piso=TZ+.05)
LARGO=[((2.75,1.15,.72),(1.35,.25,TZ+.69),.05),((.32,.37,.62),(.72,.78,-.5),.02),((.24,.34,.75),(3.42,.62,-.62),.03)]
def monta(esc=1):
    # montana de tierra en el jardin
    o=blob([((.74,.62,.34),(0,0,.0)),((.5,.45,.42),(.03,.02,.18)),((.28,.27,.3),(-.03,.02,.48))],tz,vox=.03,smooth=3)
    for v_ in o.data.vertices:v_.co+=V((0,0,1))*noise.noise(v_.co*5)*.06+v_.co.normalized()*noise.noise(v_.co*13)*.025
    rr=random.Random(3)
    for k in range(60):a=rr.random()*6.28;r=rr.random();ball(rr.uniform(.015,.045),(math.cos(a)*(.12+.68*r),math.sin(a)*(.1+.55*r),.74*(1-r)**.9),tz,o,seg=8)
    return o
def jar(*x):
    G['HS']=LARGO;G['FOS']=(1.2,-.02,-2.5);G['XP']=(.3,6);pon(*CASA,'tierra',*x);val()
def p8():
    G['QB']=0;jar('dentro','cubeta');cu.location=(2.0,.2,TZ+.02);A=nino();minero(A);pal=pala_();mo=monta();mo.location=(3.42,.75,.0);l2=luz('POINT',(2.9,.35,TZ+1.1),22,(1,.62,.27),.07)
    c1=Chorro(70,(.02,.05),tz,1.05,4);c2=Chorro(30,(.014,.03),tz,.5,8);luces(cx=3);up=cam_([(0,(2.75,-4.9,-.75,2.7,.6,-.85)),(.7,(2.8,-5.9,-.2,2.78,.6,-.3)),(2.46,(2.85,-6.3,-.05,2.82,.6,-.12))])[1]
    for f,t in F('p8'):
        up(f);linterna(f);s_=keys(t,[(0,.02),(.35,.06),(1.0,.5),(1.7,.85),(2.46,1.08)]);pu_=1+.05*max(0,math.sin(t*14))*(t>.3);mo.scale=(.35+.65*min(1,s_)*1,.35+.65*min(1,s_),max(.02,s_*pu_));K(mo,f,'scale')
        gp,fw,p=cavar(A,f,V((2.72,.34,TZ+.015)),yaw_de(.70,-.72),pal,cy=18,mir=(.004,.004))
        c1.pon(f,lambda t0:(V((3.42,.7,.0+.72*min(1,s_))),V((0,-.1,1.7))),spread=.75,g=2.4,piso=.04,on=(.25,9));c2.pon(f,lambda t0:(gp+fw*.35+V((0,0,.2)),V((.55,.1,2.2))),spread=.25,g=.6)
def flores(mo,n=15):
    rr=random.Random(8);L=[];cs=['#ff6fa3','#ffd23f','#ffffff','#ff8a3d','#9b7bea','#ff5d5d']
    for k in range(n):
        a=-math.pi*(.08+.84*((k*7)%n)/(n-1)) ;r=[.25,.48,.68][k%3];z={.25:.62,.48:.40,.68:.16}[r]
        e=flor(V((math.cos(a)*r,math.sin(a)*r*.8,z-.02)),cs[k%6],.2+.05*(k%3),1.5,mo);e.rotation_euler=(-math.sin(a)*-.35,math.cos(a)*.35,0);L.append(e)
    return L
def p9():
    G['QB']=0;jar();A=nino();mo=monta();mo.location=(3.42,.75,0);L=flores(mo);fm=flor((0,0,0),'#ff6fa3',.2,1.5);luces(cx=3);up=cam_([(0,(2.85,-3.8,.95,2.98,.7,.62)),(2.04,(2.95,-3.35,.85,3.0,.7,.64))])[1]
    for f,t in F('p9'):
        up(f)
        for k,e in enumerate(L):
            a=t-.12-k*.105;s=0 if a<0 else (1+.35*math.exp(-a*7)*math.cos(a*22))*smooth(a/.12);vis(e,f,s)
        fin=smooth((t-1.6)/.25);pl_=(t*2.6)%1;k=V((2.52,.28,.03)).lerp(V((2.45,.2,.03)),fin);k.z+=.1*math.sin(math.pi*min(1,max(0,(t-1.6)/.3)));bj=math.sin(pl_*math.pi)
        m1=V((2.92,.3,.28)).lerp(V((2.78,.25,.62)),1-bj);A.pose(f,k,yaw_de(.75,-.65) if t<1.6 else lerp(yaw_de(.75,-.65),yaw_de(.1,-1),fin),lean=(.35*bj*(1-fin)+.05,0,0),hipz=.3-.05*bj*(1-fin)+.05*fin,head=(-.05,.1*fin,-.1),hands=[m1+V((-.1,-.1,0)),m1] if t<1.6 else [k+V((-.4,-.05,.85)),k+V((.4,-.05,.85))],boca='lengua' if t<1.6 else 'risa',blink=parp(f,12),mir=(.005,-.004) if t<1.6 else (0,0))
        fm.location=m1+V((0,-.02,-.06));fm.scale=((.0001 if t>1.6 or bj>.9 else 1),)*3;K(fm,f,'location','scale')
def agua(x0,x1,y0,y1):
    me=D.meshes.new('ag');NX=90;NY=14;vs=[];fs=[]
    for j in range(NY+1):
        for i in range(NX+1):vs.append((x0+(x1-x0)*i/NX,y0+(y1-y0)*j/NY,0))
    n0=len(vs)
    for i in range(NX+1):vs.append((x0+(x1-x0)*i/NX,y0,-2))
    for j in range(NY):
        for i in range(NX):a=j*(NX+1)+i;fs.append((a,a+1,a+NX+2,a+NX+1))
    for i in range(NX):fs.append((n0+i,n0+i+1,i+1,i))
    me.from_pydata(vs,[],fs);o=D.objects.new('ag',me);m=D.materials.new('agua');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=hexc('#62ccfa');b.inputs['Roughness'].default_value=.04;b.inputs['Transmission Weight'].default_value=.7;b.inputs['Emission Color'].default_value=hexc('#49bdf5');b.inputs['Emission Strength'].default_value=.16;b.inputs['IOR'].default_value=1.08;b.inputs['Coat Weight'].default_value=1;link(o,m)
    a_=o.shape_key_add(name='base');S=[o.shape_key_add(name='w%d'%k) for k in range(4)]
    for k,s in enumerate(S):
        for i in range(n0):
            x,y,_=vs[i];q=x*5.2+y*1.3;q2=x*9.1-y*2;s.data[i].co=(x,y,[math.sin(q),math.cos(q),math.sin(q2)*.45,math.cos(q2)*.45][k]*.05)
    for s in S:s.slider_min=-2;s.slider_max=2
    def upd(f,z,am=1):
        t=f/FPS;o.location=(0,0,z);K(o,f,'location')
        for s,v_ in zip(S,(math.cos(t*6),math.sin(t*6),math.cos(t*-8),math.sin(t*-8))):s.value=v_*am;s.keyframe_insert('value',frame=f)
    return upd
def pato():
    e=empty();am=mat('#ffd23f',.22,coat=1)
    bpy.ops.mesh.primitive_torus_add(major_radius=.27,minor_radius=.09,major_segments=64,minor_segments=24);t=C.object;t.data.materials.append(am);t.parent=e
    for p in t.data.polygons:p.use_smooth=True
    ball((.11,.11,.105),(0,-.33,.19),am,e);ball((.055,.06,.02),(0,-.44,.175),mat('#ff8a2e',.3,coat=.8),e)
    for sg in(-1,1):ball((.016,.012,.02),(sg*.05,-.42,.225),ng,e);ball((.03,.11,.06),(sg*.33,.05,.05),am,e,rot=(.3,0,0))
    return e
def p10():
    G['QB']=0;jar('dentro','cubeta');cu.location=(2.0,.2,TZ+.02);A=nino();minero(A);B=abuela();mo=monta();mo.location=(3.42,.75,0);flores(mo);rg=regadera();l2=luz('POINT',(2.9,.35,TZ+1.1),22,(1,.62,.27),.07);ag=agua(-1.6,4.4,.05,1.6)
    g=Chorro(90,(.01,.02),mat('#8fdcff',.05,coat=1),.6,3);g2=Chorro(70,(.018,.04),mat('#5cc4f5',.05,coat=1),.55,6);luces(cx=3);up=cam_([(0,(2.8,-3.9,.9,2.88,.7,.68)),(1.05,(2.82,-3.75,.88,2.88,.7,.66)),(1.75,(2.85,-6.3,-.1,2.82,.6,-.2)),(2.18,(2.85,-6.2,-.15,2.82,.6,-.25))])[1]
    for f,t in F('p10'):
        up(f);linterna(f);r=smooth((t-1.05)/.3);pb=V((2.38,.3,.03));yb=yaw_de(.85,-.5);db=fwd(yb);ca=pb+V((0,0,.92))+db*.2;sd=V((math.cos(yb),math.sin(yb),0))
        man=pb+db*.40+V((0,0,.86));rg.location=(man+V((0,0,-.27))) if r>.02 else pb+V((-.25,-.1,0));rg.rotation_euler=(.5*r,0,yb);K(rg,f,'location','rotation_euler')
        B.pose(f,pb+V((0,0,.05*abs(math.sin(t*8))*(1-r))),yb,lean=(.02+.12*r,0,.1*math.sin(t*8)*(1-r)),head=(.02+.1*r,.12*math.sin(t*4)*(1-r),0),hands=[(ca-sd*.17).lerp(man,r),(ca+sd*.17).lerp(man+V((.02,.04,-.04)),r)],boca='risa' if t<1.2 else 'sonrisa',mir=(.004,-.004),blink=.0)
        m=M.Translation(rg.location)@Euler(rg.rotation_euler).to_matrix().to_4x4();s_=m@V((0,-.32,.215));g.pon(f,lambda t0:(s_,db*.95+V((0,0,.35))),spread=.28,g=3.2,on=(1.3,9),piso=.1)
        g2.pon(f,lambda t0:(V((3.42,.55,-.25)),V((0,-.05,-1.2))),spread=.3,g=3,on=(1.42,9),piso=TZ+.05);ag(f,TZ-.1+.28*smooth((t-1.5)/.68),.5)
        k=V((2.6,.32,TZ+.015));mira=smooth((t-1.45)/.25);A.pose(f,k,yaw_de(.6,-.8),head=(-.55*mira,0,0),hands=[k+V((-.2,-.15,.5+.2*mira)),k+V((.25,-.1,.5+.2*mira))],boca='o',ojo=1.15,mir=(.004,.012))
def p11():
    G['QB']=0;jar('dentro','cubeta');A=nino();pa=pato();ag=agua(-1.6,4.4,.05,1.6);l2=luz('POINT',(2.6,.35,TZ+1.15),24,(1,.7,.4),.07);g=Chorro(170,(.02,.055),mat('#7fd4fa',.05,coat=1),.5,3);es=Chorro(60,(.02,.05),mat('#e8f8ff',.2),.45,9);ch=[empty((0,0,0)) for _ in range(2)]
    luces(cx=1.6,cz=-1.4);up=cam_([(0,(2.2,-3.9,-.95,2.1,.5,-1.22)),(1.64,(1.35,-3.45,-1.0,1.25,.5,-1.2))])[1]
    for f,t in F('p11'):
        up(f);linterna(f);z=TZ+.24+.27*smooth(t/1.2);ag(f,z,1.3);x=2.35-1.15*t/1.64;q=V((x,.42,z+.05*math.sin(t*6-x*5.2)));rol=.16*math.sin(t*5);gi=yaw_de(-.45,-1)+.35*math.sin(t*2.2)
        pa.location=q+V((0,0,.03));pa.rotation_euler=(.1*math.sin(t*6),rol,gi);K(pa,f,'location','rotation_euler');cu.location=(x-.75,.25,z-.06+.04*math.sin(t*6+1));cu.rotation_euler=(.2*math.sin(t*5),.25*math.sin(t*4),t);K(cu,f,'location','rotation_euler')
        k=q+V((0,.03,-.36));A.pose(f,k,gi,lean=(.05,rol,0),head=(-.12,-rol*.6,0),hands=[k+V((-.42,-.1,.95+.12*math.sin(t*17))),k+V((.42,-.1,.95-.12*math.sin(t*17)))],feet=[k+V((-.07,-.15,-.0)),k+V((.07,-.1,.0))],boca='o',ojo=1.18,mir=(0,.006))
        g.pon(f,lambda t0:(V((3.42,.55,-.4)),V((-.45,-.05,-2.0))),spread=.35,g=3.4,piso=z);es.pon(f,lambda t0:(V((3.1,.5,z)),V((-.3,-.1,1.1))),spread=.9,g=3,piso=z-.02)
HON=[((1.75,1.2,.8),(.25,.3,-3.42),.05),((.33,.4,.8),(-1.0,.7,-2.45),.03)]
PZ0=-4.16
def fondo(puerta=True):
    G['HS']=HON;G['ZP']=(-5.8,-1.2);G['XP']=(-3,3);pon('tierra')
    if puerta:
        pon('puerta_s')
        b=[o for o in pu.children if o.type=='FONT'];[D.objects.remove(o) for o in b]
        texto('PROHIBIDO\nNIETOS',(0,-.1,.088),.076,mat('#a3243b',.5),pu)
        pu.scale=(1.42,1.3,1.42);pu.location=(1.02,.95,PZ0+.95);pu.rotation_euler=(0,0,-.62)
    for x in(-1.25,.42):cyl(.05,1.45,(x,1.15,PZ0+.75),mad2)
    box((2.0,.1,.09),(-.4,1.15,PZ0+1.42),mad2,.015)
    l=empty((-.25,.75,PZ0+1.38));tube([(0,0,.05),(0,0,-.1)],.006,ng,l,order=2);cyl(.062,.02,(0,0,-.12),oro,par=l);cyl(.062,.025,(0,0,-.29),oro,par=l);lathe([(.045,-.28),(.058,-.24),(.058,-.17),(.045,-.13)],mat('#fff0b8',.3,emit=14),par=l);G['lam']=l;G['pl']=luz('POINT',(0,-.09,-.21),26,(1,.62,.27),.07,par=l)
def p12():
    fondo();A=nino();minero(A);pal=pala_();mon=blob([((.3,.26,.17),(0,0,0)),((.18,.17,.16),(.06,.02,.12))],tz,vox=.02,smooth=2,loc=(-1.05,.55,PZ0+.03));cap=[ball((random.uniform(.1,.17),.09,random.uniform(.1,.17)),(0,0,0),tz,seg=16) for _ in range(26)];r=random.Random(4);lay=[(r.uniform(-.52,.52),r.uniform(-.95,.42),r.uniform(0,.2),r.random()) for _ in cap]
    for o in cap:
        for v_ in o.data.vertices:v_.co*=1+.25*noise.noise(v_.co*14+V((o.dimensions.x*50,0,0)))
    chis=[ball(.02,(0,0,0),mat('#fff2b0',.3,emit=18),seg=8) for _ in range(14)];cd=[(r.uniform(-1,1),r.uniform(-1,-.2),r.uniform(-.3,1.4)) for _ in chis]
    ch=Chorro(40,(.016,.036),tz,.7,7);luces(cz=-3.2);up=cam_([(0,(-.1,-3.7,-2.95,-.1,.4,-3.4)),(1.75,(.3,-3.8,-3.05,.3,.4,-3.42)),(2.25,(.42,-3.7,-3.1,.42,.5,-3.42)),(3.18,(.44,-3.5,-3.12,.44,.5,-3.42))],temblor=[(1.9,.05)])[1];MP=pu.matrix_world
    C.view_layer.update();MP=pu.matrix_world.copy();TC=1.9
    for f,t in F('p12'):
        up(f);linterna(f);u=smooth(t/1.6);KP=V((lerp(-.55,.12,u),.42,PZ0+.02));y=yaw_de(.88,-.48)
        for o,(a,b_,c,d) in zip(cap,lay):
            q=MP@V((a*.8,-.13-c*.3,b_*.95-.02));cae=t-(TC*(.35+.6*(1-(a+.52)/1.04))+.18*d);
            if cae>0:q=q+V((-.25*cae,-.35*cae,-2.6*cae*cae))
            q.z=max(q.z,PZ0+.04);o.location=q;o.scale=(1,1,1) if q.z>PZ0+.05 or d<.35 else (.4,.4,.4);o.rotation_euler=(cae*4*(cae>0)*(q.z>PZ0+.06)+d*3,d*5,0);K(o,f,'location','scale','rotation_euler')
        for o,(vx,vy,vz) in zip(chis,cd):
            a=t-TC;p0=V((.62,.5,PZ0+.62));o.location=p0+V((vx-.6,vy,vz))*a*1.6+V((0,0,-2.4*a*a)) if a>0 else p0;o.scale=((max(.0001,1-a/.38) if 0<=a<.38 else .0001),)*3;K(o,f,'location','scale')
        if t<TC:
            fa=0;gp,fw,p=cavar(A,f,KP,y,pal,cy=19,fase=6);cong=(gp,fw)
        else:
            a=t-TC;vb=.03*math.exp(-a*5)*math.sin(a*75);d2=fwd(y);sd=V((math.cos(y),math.sin(y),0));gp=KP+d2*(.26-.1*smooth(a/.5))+V((0,0,.55+vb));baja=smooth((a-.55)/.35)
            pon_pala(pal,f,gp,(d2+V((0,0,-.12-1.6*baja+vb*6))));A.pose(f,KP-d2*.12*smooth(a/.4),y+.3*baja,lean=(.12-.12*baja+vb*2,0,vb*3),head=(-.12+vb*4,vb*3,.15),hands=[gp-d2*.12,gp+d2*.16-V((0,0,.05+.15*baja))],boca='o',ojo=1.12,mir=(.006,.004),blink=1 if a<.09 else (1 if 1.0<a<1.09 else 0))
        ch.pon(f,lambda t0:(gp+fwd(y)*.1+V((0,0,.35)),V((-1.3,-.05,1.5))),spread=.35,g=2.3,piso=PZ0+.05,on=(0,1.6))
def p13():
    fondo();A=nino();minero(A);luces(cz=-3.2);l3=luz('POINT',(.35,-.1,PZ0+1.25),7,(1,.85,.6),.15);up=cam_([(0,(.1,-2.1,-3.0,.52,.75,-3.22)),(1.98,(.18,-1.7,-3.0,.55,.75,-3.16))])[1]
    for f,t in F('p13'):
        up(f);linterna(f);u=smooth(t/.55);y=lerp(yaw_de(.95,.1),yaw_de(.95,.25),u);k=V((lerp(-.25,.18,u),.52,PZ0+.02+.015*math.sin(t*4)))
        ti=smooth((t-1.25)/.35);A.pose(f,k,yaw_de(.93,-.12)-.5*ti,lean=(.16*u,0,0),head=(-.02,.12*math.sin(t*1.6),.1+.1*math.sin(t*2)-.35*ti),hands=[k+V((.02,-.24,.55)),k+V((.3,.12,.62)) if t<.6 else V((.6,.42,PZ0+.75))],boca='o' if t<1.25 else 'risa',mir=(.012*math.sin(t*5) if t<1.2 else 0,.004),blink=parp(f,30))
def p14():
    fondo();A=nino();minero(A);luces(cz=-3.2);b=empty(pu.matrix_basis@V((-.37,0,0)));C.view_layer.update();b.rotation_euler=(0,0,-.62);C.view_layer.update();pu.parent=b;pu.matrix_parent_inverse=b.matrix_world.inverted()
    C.view_layer.update();pm_=box((.02,.02,.02),(0,0,-20),mat('#ffd98a',.5,emit=5),0);ds=box((1.0,.02,1.36),(1.18,1.22,PZ0+.68),mat('#ffb84a',.5,emit=3),0,rot=(0,0,-.62));l=luz('AREA',(1.05,1.05,PZ0+.8),0,(1,.78,.42),.9,(-.3,-.6,PZ0+.7));up=cam_([(0,(.2,-2.3,-3.0,.5,.7,-3.28)),(.82,(.2,-2.6,-3.0,.48,.7,-3.28))])[1]
    for f,t in F('p14'):
        up(f);linterna(f);a=smooth(t/.62);b.rotation_euler=(0,0,-.62-1.35*a);K(b,f,'rotation_euler');l.energy=85*a;l.keyframe_insert('energy',frame=f);k=V((-.02-.1*a,.42,PZ0+.02))
        A.pose(f,k,yaw_de(.9,-.35),lean=(-.08*a,0,0),head=(-.08,0,.1),hands=[k+V((-.1,-.3,.6+.25*a)),k+V((.3,.1,.62+.2*a))],boca='o',ojo=1+.2*a,mir=(.006,.004))
# ---------- carrera
COL=[('#d8344a','#6a3f8f','#e6e1dc','#3fa7a0','#f0a272','#4a6b3a','#ff4d4d'),('#2f9e8f','#3b4f9a','#b9b3c4','#f2a03d','#c97f4e','#3a2215','#ffc93c'),('#f2a03d','#9a3b5e','#f4ead8','#d8344a','#8a5230','#2a1a10','#4d9be6'),('#8a5cc9','#2f7d5a','#d9c7b0','#ffd23f','#f3b188','#3f6fa8','#ff7ac0'),('#4d9be6','#c44f3a','#cfd3da','#9b7bea','#e09a68','#5a3a22','#58c06a')]
SC=['#5b8fd9','#ff5d4a','#33b89f','#ffb02e','#a56be0']
CE=V((0,4.4,0));RX_,RY_=3.5,2.5
def pista(gente=5,cas=True):
    ti=G_tierra();
    # cueva: cilindro ondulado
    bm=bmesh.new();n=96;H=[(0,8.8),(1.4,9.2),(2.8,8.6),(3.9,6.6),(4.5,3.6),(4.7,.01)];vs=[[bm.verts.new((math.cos(2*math.pi*i/n)*r*(1+.05*noise.noise(V((math.cos(2*math.pi*i/n)*2,math.sin(2*math.pi*i/n)*2,z)))),4.4+math.sin(2*math.pi*i/n)*r*.92*(1+.05*noise.noise(V((i*.2,z,3)))),z)) for i in range(n)] for z,r in H]
    for a,b in zip(vs,vs[1:]):
        for i in range(n):bm.faces.new((a[i],b[i],b[(i+1)%n],a[(i+1)%n]))
    me=D.meshes.new('cueva');bm.to_mesh(me);bm.free();link(D.objects.new('cueva',me),ti)
    box((22,22,.2),(0,4.4,-.1),mat('#8a5a3c',.9,bump=.8,scale=14,col2='#7a4c30'),0)
    # pista
    me=D.meshes.new('pista');vs=[];fs=[];n=128
    for i in range(n):
        for k in(-.75,.75):a=2*math.pi*i/n;vs.append((CE.x+math.cos(a)*(RX_+k),CE.y+math.sin(a)*(RY_+k),.006))
    for i in range(n):a=2*i;b=2*((i+1)%n);fs.append((a,a+1,b+1,b))
    me.from_pydata(vs,[],fs);link(D.objects.new('pista',me),mat('#565b6b',.75,bump=.3,scale=120))
    for i in range(72):
        a=2*math.pi*i/72
        for k in(-.8,.8):
            x,y=CE.x+math.cos(a)*(RX_+k),CE.y+math.sin(a)*(RY_+k);ta=math.atan2(math.cos(a)*(RY_+k),-math.sin(a)*(RX_+k));L=math.hypot(math.cos(a)*(RY_+k),math.sin(a)*(RX_+k))*2*math.pi/72;box((L*.97,.13,.05),(x,y,.02),mat('#ff4d4d' if i%2 else '#ffffff',.45,coat=.3),.012,rot=(0,0,ta))
    for i in range(14):
        for j in range(4):box((.107,.107,.008),(CE.x-.16+j*.107,CE.y-RY_-.7+i*.107,.009),mat('#ffffff' if (i+j)%2 else '#22252d',.6),0)
    # bolas de estambre, focos, banderines, letrero
    rr=random.Random(6);yc=['#ff7a6b','#ffd166','#5cc8b8','#6aa7f0','#f59ac0','#a56be0']
    def estam(x,y,r,c):
        m=mat(c,.9,bump=.5,scale=60,sheen=.4);e=empty((x,y,r));ball(r*.93,(0,0,0),m,e,seg=24)
        for k in range(16):
            ax=V((rr.uniform(-1,1),rr.uniform(-1,1),rr.uniform(-1,1))).normalized();bpy.ops.mesh.primitive_torus_add(major_radius=r*.95,minor_radius=r*.075,major_segments=40,minor_segments=8);t=C.object;t.data.materials.append(m);t.parent=e;t.rotation_mode='QUATERNION';t.rotation_quaternion=ax.to_track_quat('Z','Y')
            for p in t.data.polygons:p.use_smooth=True
    for i in range(15):a=math.pi*(-.06+1.12*i/14);r=rr.choice([.32,.42,.52]);estam(CE.x+math.cos(a)*(RX_+1.5),CE.y+math.sin(a)*(RY_+1.4),r,yc[i%6])
    for i in range(3):estam((i-1)*.95,CE.y+.1*(i%2),.42,yc[(i+2)%6])
    fo=mat('#ffe7a6',.3,emit=16)
    for (x0,y0,x1,y1,z) in((-5.5,2.6,5.5,2.6,3.2),(-6,5.6,6,5.6,3.5),(-5,8.8,5,8.8,3.3)):
        P_=lambda u:V((x0+(x1-x0)*u,y0+(y1-y0)*u,z-.55*4*u*(1-u)));tube([P_(u/12) for u in range(13)],.012,ng,order=3)
        for u in range(1,16):q=P_(u/16);ball(.055,q-V((0,0,.08)),fo,seg=14)
        for u in range(22):
            q=P_((u+.5)/22);me=D.meshes.new('b');me.from_pydata([(-.11,0,0),(.11,0,0),(0,0,-.24)],[],[(0,1,2)]);o=D.objects.new('b',me);link(o,mat(yc[u%6],.7),smooth=False);o.location=q-V((0,0,.01))
    for sx in(-1.75,1.75):tube([(sx,7.75,0),(sx,7.75,2.75)],.05,mat('#fff8ec',.4,coat=.4),order=2)
    box((3.7,.08,.78),(0,7.75,2.45),mat('#7b3fa0',.45,coat=.3),.03);texto('GRAN PREMIO\nDE LA SIESTA',(0,7.70,2.45),.3,mat('#ffe27a',.4,emit=.7))
    # luces
    w=D.worlds.new('w');C.scene.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(.7,.6,.75,1);bg.inputs[1].default_value=.4
    luz('AREA',(-2.5,1.5,4.0),230,(1,.88,.68),2.2,(0,3.5,0));luz('AREA',(3.6,6.5,4.0),200,(1,.66,.42),2,(0,4,.5));luz('AREA',(0,-2.2,2.4),150,(.95,.95,1),2.5,(0,2.5,.7));luz('AREA',(0,9.5,3),120,(.75,.55,1),2.4,(0,4,.8))
    for x,y,c in((-6.5,6,(1,.6,.3)),(6.5,6,(.8,.5,1)),(0,10.5,(1,.65,.4)),(-6.5,1.5,(.9,.5,.9)),(6.5,1.5,(1,.6,.35))):luz('AREA',(x*.8,(y-4.4)*.8+4.4,.5),170,c,2.0,(x*1.2,(y-4.4)*1.2+4.4,3.6))
    R=[]
    for i in range(gente):
        c=COL[i];P=abuela(c[0],c[1],c[2],c[3],c[4],c[5],casco=c[6] if cas or i else None);ch,ws=silla(SC[i]);h=Chorro(18,(.07,.13),humo_m(),.7,i+3);R.append((P,ch,ws,h))
    return R
def G_tierra():
    exec(BLK['tierra'].split('tm=tierra()')[0],G);return G['tierra']()
def en_pista(a,k=0):
    p=V((CE.x+math.cos(a)*(RX_+k),CE.y+math.sin(a)*(RY_+k),.0));tn=V((-math.sin(a)*RX_,math.cos(a)*RY_,0)).normalized();return p,yaw_de(tn.x,tn.y)
def corre(r,f,t,a0,w,k,i,**kw):
    P,ch,ws,h=r;a=a0+w*t;p,y=en_pista(a,k);bo=abs(math.sin(t*13+i*2));pit=.10*math.sin(t*8+i*1.7);p.z=.02*bo
    br=kw.pop('brazo',False);m=en_silla(P,ch,ws,f,p,y,pit,.05*math.sin(t*6+i),t*w*-34,head=(-.05-pit*.7,.05*math.sin(t*5+i),kw.pop('mira',0)),manos=[(-.18,-.335,.85,1),(.42,-.1,1.42+.1*math.sin(t*14),1)] if br else None,boca=kw.pop('boca','risa'),blink=0,**kw)
    def src(t0):q,yy=en_pista(a0+w*t0,k);d=fwd(yy);s=V((math.cos(yy),math.sin(yy),0));sg=1 if int(t0*16)%2 else -1;return q-d*.72+s*.3*sg+V((0,0,.78)),d*(w*2.0*.35)*0-d*.5+V((0,0,.55))
    h.pon(f,src,spread=.10,g=-.1,crece=lambda x:.25+1.0*x if x<.75 else 1.0*(1-x)*4);return m
def p15():
    R=pista();up=cam_([(0,(.5,-1.5,1.35,-.15,3.6,.95)),(1.1,(.75,-.55,.85,-.45,2.6,.8)),(2.4,(.55,-.45,.72,-.35,2.6,.82)),(4.04,(.45,-1.35,1.3,-.1,3.6,.95))],lens=30)[1]
    for f,t in F('p15'):
        up(f)
        for i,r in enumerate(R):corre(r,f,t,[-1.95,-2.72,-3.45,-4.38,-5.5][i],[1.15,1.18,1.13,1.16,1.14][i],[.32,-.34,.28,-.3,.3][i],i,brazo=i in(1,3),mira=.55)
def p16():
    R=pista(4);A=nino();E_=minero(A);A.luz.energy=4;luz('AREA',(-.9,-2.2,1.6),26,(1,.96,.9),.9,(0,-.35,.9));up=cam_([(0,(.0,-2.35,1.0,0,.0,.93)),(1.72,(.0,-1.95,1.0,0,.0,.93))],lens=46)[1]
    for f,t in F('p16'):
        up(f)
        for i,r in enumerate(R):corre(r,f,t,[-2.5,-3.6,-4.7,-5.75][i],[1.75,1.7,1.72,1.7][i],[.3,-.3,.25,-.3][i],i)
        k=V((0,-.45,0));A.pose(f,k,yaw_de(.02,-1),head=(.03+.05*smooth((t-1.0)/.2),.0,keys(t,[(0,.75),(.35,.75),(.7,0)])),hands=[k+V((-.21,-.03,.33)),k+V((.21,-.03,.33))],boca='triste' if t>.55 else 'o',blink=keys(t,[(0,0),(.95,0),(1.03,1),(1.12,0),(1.25,0),(1.32,1),(1.4,0),(2,0)]),mir=(0,.002),ojo=1.06)
def p17():
    R=pista(4,cas=False);B=R[0][0];C0=R[0];C0[1].location=(0,0,-20);[setattr(o,'location',(0,0,-20)) for o in C0[3].o];CASC=B.casco;CASC.parent=None;lo=empty();A=nino();E_=minero(A);A.luz.energy=4;luz('AREA',(-.9,-2.2,1.8),30,(1,.96,.9),1,(0,-.2,.9))
    up=cam_([(0,(.0,-1.95,1.0,0,.0,.95)),(.8,(.08,-3.15,1.1,.06,.0,1.02)),(1.6,(.08,-3.05,1.1,.06,.0,1.03)),(2.3,(.12,-2.75,1.1,.12,.0,1.04)),(3.0,(.18,-2.3,1.12,.22,.0,1.06)),(3.7,(.2,-2.15,1.12,.24,.0,1.06))],lens=46)[1]
    for f,t in F('p17'):
        up(f)
        for i,r in enumerate(R[1:]):corre(r,f,t+1.72,[-3.6,-4.7,-5.75][i],[1.7,1.72,1.7][i],[-.3,.25,-.3][i],i+1)
        en=smooth((t-.15)/.7);pb=V((lerp(.95,.42,(t-.1)/.8),lerp(.7,-.08,(t-.1)/.8),0));y=lerp(yaw_de(-.6,-1),yaw_de(-.32,-1),(t-.6)/.4);hd=B
        ha=smooth((t-1.02)/.35);po=smooth((t-1.55)/.32);cab=pb+V((0,0,(B.leg+B.neck)*B.k))+fwd(y)*.03
        hz=keys(t,[(1.0,.62),(1.5,1.72),(1.88,0)]) if t<1.5 else keys(t,[(1.5,.45),(1.86,0)])
        cp=(cab+V((0,0,.0)))
        orig=pb+V((.32,-.12,.5));cp=orig.lerp(cab+V((0,-.0,.45)),ha) if t<1.5 else (cab+V((0,0,.45))).lerp(cab,po)
        gira=2*math.pi*min(1,max(0,(t-1.05)/.72))
        s=V((math.cos(y),math.sin(y),0));hab=2.32<t<2.62 or 2.95<t<3.5;ap=smooth((t-2.85)/.2)
        if t<1.0:mm=[pb-s*.24+V((0,-.05,.42)),cp+s*-.02+V((0,-.02,.0))]
        elif t<1.95:q=smooth((t-1.0)/.16);mm=[(orig-s*.02+V((0,-.02,0))).lerp(cab-s*.40+V((0,-.05,.10)),q),(orig+s*.02).lerp(cab+s*.40+V((0,-.05,.10)),q)]
        else:q=smooth((t-1.95)/.25);mm=[(cab-s*.40+V((0,-.05,.10))).lerp(pb-s*.27+V((0,-.02,.6)),q),(cab+s*.40+V((0,-.05,.10))).lerp(pb+s*.27+V((0,-.02,.6)),q).lerp(pb-s*.02+fwd(y)*.42+V((0,0,.70)),ap)]
        TB=None
        if t<.85:andar(B,f,pb,y,t*1.9,amp=.1,alto=.05,hands=mm,boca='sonrisa')
        hc=(.22*smooth((t-1.87)/.14),.05*math.sin(t*3),-.25*smooth((t-1.9)/.3))
        if t>=.85:TB=B.pose(f,pb,y,lean=(.05+.1*ap,0,0),head=hc,hands=mm,pole=(1.4,.2,-.3),boca=('risa' if math.sin(t*24)>-.2 else 'o') if hab else 'sonrisa',mir=(-.008,-.012) if t>1.9 else (0,.004),blink=1 if 2.05<t<2.12 else 0)
        if TB is None:CASC.location=cp;CASC.rotation_euler=(0,0,y)
        else:
            MC=TB@M.Translation((0,-.004,B.neck))@Euler(hc).to_matrix().to_4x4();hp=MC.translation;rc=MC.to_euler()
            alto_=hp+V((0,0,.62));CASC.location=(orig.lerp(alto_,1-(1-min(1,max(0,(t-1.02)/.45)))**2) if t<1.47 else alto_.lerp(hp,min(1,(t-1.47)/.38)**2))
            if t<1.85:CASC.rotation_euler=(-gira,0,y)
            else:CASC.rotation_euler=(rc.x-.2*smooth((t-1.87)/.14),rc.y,rc.z);CASC.location=hp+MC.to_3x3()@V((0,.01,.025))
        CASC.scale=(B.k*1.15,)*3;K(CASC,f,'location','rotation_euler','scale')
        k=V((-.28,-.42,0));gi=smooth((t-.75)/.25);A.pose(f,k,lerp(0,yaw_de(.62,-1),gi),head=(-.02-.24*gi,0,.38*gi),lean=(-.06*gi,0,0),hands=[k+V((-.21,-.05,.35)),k+V((.21,-.05,.35))],boca='triste' if t<.8 else 'o',ojo=1.1,mir=(.008*gi,.010*gi),blink=parp(f,60))
def p18():
    R=pista(4);A=nino();E_=minero(A);A.luz.energy=6;[setattr(o,'location',(0,0,-20)) for o in R[0][3].o];R[0]=(*R[0][:3],type('SinHumo',(),{'pon':lambda *a,**k:None})());pol=Chorro(40,(.03,.07),mat('#c9a184',1),.6,5);a0,w=-1.93,.40
    luz('AREA',(-.5,-1.2,2.0),60,(1,.9,.75),1.5,(0,1.8,.7));up=cam_([(0,(-1.5,-1.75,.95,-1.62,1.9,.86)),(1.14,(-.1,-1.9,.92,-.18,1.9,.84)),(2.28,(1.2,-2.05,1.0,1.12,1.9,.86))],lens=36)[1]
    for f,t in F('p18'):
        up(f);m=corre(R[0],f,t,a0,w,.42,0,brazo=True,mira=-.45)
        for i,r in enumerate(R[1:]):corre(r,f,t,[-3.0,-4.1,-5.2][i],[1.15,1.17,1.15][i],[-.45,-.4,-.45][i],i+1)
        p,y=en_pista(a0+w*t-.345,.42);d=fwd(y);s=V((math.cos(y),math.sin(y),0));ph=t*3.1;pj=.02*abs(math.sin(ph*6.28))
        andar(A,f,p+V((0,0,pj)),y,ph,amp=.24,alto=.17,lean=(.5,0,.08*math.sin(ph*6.28)),hipz=.33,head=(-.42,0,-.55),hands=[m@V((-.2,.42,.98)),m@V((.2,.42,.98))],boca='o' if int(t*3)%3 else 'risa',mir=(-.004,0),blink=1 if t%1<.09 else 0)
        pol.pon(f,lambda t0:(lambda q:(q[0]+V((0,0,.05)),-fwd(q[1])*.6+V((0,0,.35))))(en_pista(a0+w*t0-.33,.42)),spread=.25,g=0,crece=lambda x:math.sin(math.pi*x)*1.1)
if __name__=='__main__':
    n=sys.argv[1];globals()[n]();render(n,NN[n],sys.argv[2:],exp=.4 if n not in('p15','p16','p17','p18') else .55)
