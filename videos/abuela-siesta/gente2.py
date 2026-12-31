from lib import *
PIEL='#f5a672'
class Persona:
    """personaje de juguete redondeado; mira a -y. todo se coloca por cuadro con pose()"""
    def __init__(s,k,piel,torso,mangas,pant,zap,leg=.36,armr=.05,legr=.062,hr=.235):
        s.k=k;s.ks=.52;s.leg=leg;s.hr=hr;s.root=empty();s.hip=empty(par=s.root);s.tor=empty(par=s.hip);s.head=empty(par=s.tor)
        s.sk=mat(piel,.42,sss=.35,coat=.12);s.arm=[tube([(0,0,0),(0,0,.1),(0,0,.2)],armr*k,mangas,rads=[1.12,1,.92]) for _ in(0,1)]
        s.lg=[tube([(0,0,0),(0,0,.1),(0,0,.2)],legr*k,pant,rads=[1.15,1,.95]) for _ in(0,1)]
        s.hand=[];s.foot=[]
        for i in(0,1):
            e=empty();sg=1 if i else -1
            blob([((.047,.038,.052),(0,0,-.03)),((.02,.02,.034),(-sg*.036,-.012,-.018),(0,sg*.5,0))],s.sk,vox=.007,par=e,smooth=4);e.scale=(k,)*3;s.hand.append(e)
            cuff=ball((.052*armr/.05,.052*armr/.05,.02),(0,0,.012),mangas,par=e)
            q=empty();zap(q);q.scale=(k,)*3;s.foot.append(q)
        s.al=.19*k;s.torso=torso;s.shz=.285;s.shx=.098;s.lx=.07
    def cara(s,ojo='#3a2215',ceja='#4a2a18',boca='sonrisa',cej=0,mirada=(0,0)):
        h=s.head;R=s.hr;blanco=mat('#ffffff',.18,coat=.6);iris=mat(ojo,.12,coat=1);neg=mat('#0c0a0a',.08,coat=1);br=mat('#ffffff',.2,emit=2.5)
        def en(az,el,out=1.0):
            a,e=math.radians(az),math.radians(el);return V((math.sin(a)*math.cos(e)*R*1.0*out,-math.cos(a)*math.cos(e)*R*.94*out,math.sin(e)*R*.96*out))
        s.ojos=[];s._ir=[]
        for sg in(-1,1):
            g=empty(en(sg*21,1,.93),h);g.rotation_euler=(0,0,math.radians(sg*17));s.ojos.append(g)
            ball((.041,.02,.056),(0,-.004,0),blanco,g);ir=empty((mirada[0],-.017,mirada[1]),g);s._ir.append(ir);ball((.027,.012,.036),(0,0,0),iris,ir);ball((.016,.008,.022),(0,-.0065,0),neg,ir);ball((.0075,.004,.0085),(.009,-.012,.013),br,ir);ball((.0035,.003,.004),(-.008,-.0125,-.012),br,ir)
            tube([en(sg*31,20+cej*-1,1.02),en(sg*22,27,1.05),en(sg*11,22+cej,1.04)],.0095,mat(ceja,.6),h,rads=[.6,1.15,.8])
            ball((.036,.012,.024),en(sg*37,-15,.965),mat('#f08a76',.6),h,rot=(0,0,math.radians(sg*37)))
            ball((.03,.045,.045),(sg*R*.99,.012,-.012),s.sk,h);ball((.012,.02,.024),(sg*R*1.09,-.016,-.012),mat('#e59a76',.5),h)
        ball((.021,.019,.017),en(0,-9,1.03),s.sk,h)
        bo=mat('#6d1f22',.4);s.bocas={}
        def bc(n):
            e=empty((0,0,0),h);s.bocas[n]=e;return e
        e=bc('sonrisa');tube([en(-13,-22,1.005),en(0,-32,1.02),en(13,-22,1.005)],.0062,bo,e,rads=[.6,1,.6])
        e=bc('lengua');tube([en(-13,-23,1.0),en(2,-31,1.015),en(14,-21,1.0)],.0062,bo,e,rads=[.6,1,.6]);ball((.018,.02,.012),en(10,-27,1.03),mat('#f2737a',.35,coat=.4),e,rot=(.3,0,.2))
        e=bc('o');ball((.021,.012,.027),en(0,-27,1.0),bo,e,rot=(-.35,0,0))
        e=bc('triste');tube([en(-11,-30,1.01),en(0,-24,1.02),en(11,-30,1.01)],.0062,bo,e,rads=[.6,1,.6])
        e=bc('risa');ball((.052,.016,.036),en(0,-26,.985),bo,e,rot=(-.32,0,0));ball((.044,.012,.011),en(0,-19.5,1.02),mat('#ffffff',.3,coat=.4),e,rot=(-.2,0,0));ball((.03,.012,.014),en(0,-32,1.005),mat('#f2737a',.4),e,rot=(-.4,0,0))
        s.boca0=boca;s.iris=[o.children[1] for o in s.ojos] if 0 else s._ir
    def pose(s,f,pos,yaw,lean=(0,0,0),hipz=None,head=(0,0,0),hands=None,feet=None,hrot=((0,0,0),(0,0,0)),pole=(0,1,-.4),knee=(0,-1,0),blink=0,mir=None,boca=None,ojo=1):
        for n,e in s.bocas.items():
            v_=1 if n==(boca or s.boca0) else .0001;e.scale=(v_,)*3;e.keyframe_insert('scale',frame=f)
        if mir is not None:
            for ir in s._ir:ir.location=(mir[0],-.017,mir[1]);ir.keyframe_insert('location',frame=f)
        k=s.k;hz=(s.leg if hipz is None else hipz)*k;Rm=M.Translation(V(pos))@M.Rotation(yaw,4,'Z')
        s.root.location=pos;s.root.rotation_euler=(0,0,yaw);s.root.scale=(1,1,1);s.hip.location=(0,0,hz);s.hip.scale=(k,k,k);s.tor.rotation_euler=lean;s.head.location=(0,-.004,s.neck);s.head.rotation_euler=head
        T=Rm@M.Translation((0,0,hz))@M.Scale(k,4)@Euler(lean).to_matrix().to_4x4()
        R3=Rm.to_3x3()
        atr=R3@V((0,math.sin(max(0,lean[0]))*hz*1.05,0)) if getattr(s,'falda',0) and tuple(knee)==(0,-1,0) else None  # la falda se va hacia atras al inclinarse: los pies la siguen
        if atr is not None:knee=(0,1,0)
        for i,sg in enumerate((-1,1)):
            sh=T@V((sg*s.shx,0,s.shz));h=V(hands[i]) if hands else sh+R3@V((sg*.05,0,-.3))
            e,h=ik(sh,h,s.al,s.al,R3@V((pole[0]*sg,pole[1],pole[2])));_pts(s.arm[i],(sh,e,h),f)
            s.hand[i].location=h;d=(h-e).normalized();q=(-d).to_track_quat('Z','Y');s.hand[i].rotation_mode='QUATERNION';s.hand[i].rotation_quaternion=q@Euler(hrot[i]).to_quaternion()
            s.hand[i].keyframe_insert('location',frame=f);s.hand[i].keyframe_insert('rotation_quaternion',frame=f)
            hp=Rm@V((sg*s.lx*k,0,hz+.02*k));ft=V(feet[i]) if feet else Rm@V((sg*s.lx*1.15*k,0,.05*k))
            if atr is not None:ft=ft+atr
            kn,ft=ik(hp,ft,s.leg*s.ks*k,s.leg*s.ks*k,R3@V(knee));_pts(s.lg[i],(hp,kn,ft),f);s.foot[i].location=(ft.x,ft.y,ft.z-.05*k);s.foot[i].rotation_euler=(0,0,yaw+sg*.12)
            s.foot[i].keyframe_insert('location',frame=f);s.foot[i].keyframe_insert('rotation_euler',frame=f)
        for o in s.ojos:o.scale=(ojo,1,max(.08,1-blink)*ojo);o.keyframe_insert('scale',frame=f)
        for o,ps in((s.root,('location','rotation_euler')),(s.hip,('location','scale')),(s.tor,('rotation_euler',)),(s.head,('location','rotation_euler'))):
            for p in ps:o.keyframe_insert(p,frame=f)
        return T
def _pts(o,ps,f):
    sp=o.data.splines[0]
    for i,p in enumerate(ps):sp.points[i].co=(*p,1);sp.points[i].keyframe_insert('co',frame=f)
def cabeza(s,R):
    # craneo con cachetes: una bola apenas mas ancha abajo
    o=ball((R,R*.94,R*.96),(0,0,0),s.sk,s.head,seg=64)
    for v_ in o.data.vertices:
        z=v_.co.z/R;w=1+.07*max(0,-z)*(1-max(0,-z-.55)*1.6);v_.co.x*=w;v_.co.y*=1+.03*max(0,-z)
def nino():
    pj=mat('#3f7fd6',.75,bump=.25,scale=180,sheen=.3);est=mat('#ffe27a',.6);bl=mat('#f6f1e6',.7,bump=.2,scale=160)
    def zap(q):
        ball((.056,.088,.045),(0,-.03,.035),mat('#ffffff',.7,bump=.5,scale=90,sheen=.5),q)
        for sg in(-1,1):
            ball((.016,.012,.034),(sg*.024,-.055,.082),mat('#ffffff',.7,sheen=.5),q,rot=(.5,0,0));ball((.0065,.005,.007),(sg*.02,-.11,.05),mat('#1c1512',.2,coat=1),q)
        ball((.009,.007,.007),(0,-.119,.036),mat('#f58ea0',.4),q)
    s=Persona(1.0,PIEL,None,pj,pj,zap);s.neck=.56
    lathe([(0,-.05),(.09,-.045),(.135,.0),(.142,.08),(.13,.2),(.118,.29),(.085,.345),(.05,.365),(0,.37)],pj,par=s.tor,sy=.82)
    for i,(a,z) in enumerate([(-34,.24),(28,.27),(-14,.12),(38,.12),(8,.03),(-50,.04),(-100,.2),(-120,.08),(80,.2),(110,.07),(150,.2),(190,.1),(215,.25)]):
        a=math.radians(a);r=.137-.05*max(0,z-.18);p=(math.sin(a)*r,-math.cos(a)*r*.82,z);e=empty(p,s.tor);e.rotation_euler=(0,0,a)
        for j in range(5):ball((.0065,.004,.017),(math.sin(j*1.2566)*.011,-.001,math.cos(j*1.2566)*.011),est,e,rot=(0,j*1.2566,0),seg=12)
    for sg in(-1,1):ball((.05,.028,.016),(sg*.042,-.062,.338),bl,s.tor,rot=(.5,sg*.35,sg*.5))
    for z in(.24,.16,.08):ball((.011,.006,.011),(0,-.112-.006*(z<.2),z),bl,s.tor)
    R=s.hr;cabeza(s,R);s.cara(boca='lengua',cej=-3,mirada=(-.004,-.004))
    pelo=mat('#6b3a1e',.42,coat=.35,bump=.25,scale=45)
    P=[((R*1.06,R*1.03,R*.86),(0,.022,.062)),((R*.95,R*.75,R*.8),(0,.075,-.02))]
    for a,b_,c,r in [((-.05,-.12,.2),(.06,-.25,.19),(.17,-.2,.1),.05),((-.06,-.1,.21),(-.02,-.27,.2),(.09,-.235,.13),.052),((-.07,-.09,.2),(-.13,-.24,.17),(-.13,-.2,.09),.05),((-.1,-.03,.2),(-.23,-.12,.15),(-.225,-.09,.03),.05),((.08,-.06,.2),(.22,-.13,.14),(.228,-.07,.02),.05),((0,.05,.25),(.06,-.02,.31),(.12,-.07,.30),.036),((-.03,.06,.25),(-.05,.0,.31),(-.0,-.04,.325),.03),((.02,.1,.24),(.1,.12,.29),(.15,.08,.285),.03)]:P.append(([a,b_,c],r,[1.25,1.05,.25]))
    blob(P,pelo,vox=.0095,par=s.head,smooth=5);return s
def abuela(c1='#d8344a',c2='#6a3f8f',c3='#e6e1dc',c4='#3fa7a0',piel='#f0a272',ojo='#4a6b3a',casco=None):
    ro=mat(c1,.8,bump=.55,scale=120,sheen=.35);fa=mat(c2,.75,bump=.25,scale=150,sheen=.2);me=mat(piel,.5)
    def zap(q):ball((.06,.095,.045),(0,-.03,.038),mat(c4,.8,bump=.5,scale=110,sheen=.5),q);ball(.024,(0,-.085,.075),mat('#fff3df',.9,sheen=.6),q)
    s=Persona(1.12,piel,None,ro,me,zap,leg=.34,armr=.056,legr=.05,hr=.225);s.neck=.59;s.falda=1;s.ks=.495;s.lx=.056;s.shx=.112;s.shz=.3
    lathe([(0,-.2),(.17,-.2),(.185,-.17),(.178,-.08),(.165,.0),(.15,.06),(.1,.1),(0,.1)],fa,par=s.tor,sy=.86)
    lathe([(0,-.03),(.15,-.035),(.166,-.01),(.168,.08),(.155,.2),(.135,.3),(.095,.36),(.05,.385),(0,.39)],ro,par=s.tor,sy=.86)
    bl=mat('#fff3df',.8,bump=.3,scale=150);lathe([(.0,.345),(.09,.35),(.098,.372),(.07,.392),(0,.395)],bl,par=s.tor,sy=.9)
    for z in(.29,.21,.13,.05):ball((.014,.008,.014),(0,-.136-.008*(z<.25)-.006*(z<.15)+.014*(z>.25),z),mat('#ffd36b',.3,coat=.6),s.tor)
    for sg in(-1,1):box((.07,.012,.06),(sg*.085,-.128,.05),ro,.006,rot=(0,0,sg*.6),par=s.tor)
    R=s.hr;cabeza(s,R);s.cara(ojo=ojo,ceja='#cfc6bd',boca='sonrisa',cej=2,mirada=(0,-.008))
    or_=mat('#d9a441',.22,metal=1)
    for sg in(-1,1):
        bpy.ops.mesh.primitive_torus_add(major_radius=.062,minor_radius=.0055,major_segments=48,minor_segments=12);t=C.object;t.data.materials.append(or_);t.parent=s.head;t.location=(sg*.079,-.228,-.002);t.rotation_euler=(math.pi/2,0,sg*.3)
        for p in t.data.polygons:p.use_smooth=True
        tube([(sg*.136,-.205,.006),(sg*.21,-.12,.01),(sg*.228,.0,.0)],.0045,or_,s.head)
    tube([(-.02,-.236,.004),(0,-.243,.014),(.02,-.236,.004)],.0045,or_,s.head)
    pe=mat(c3,.45,coat=.25,bump=.3,scale=50)
    P=[((R*1.06,R*1.02,R*.9),(0,.025,.05)),((R*.97,R*.72,R*.85),(0,.08,-.03)),((.1,.098,.085),(0,.06,.275)),((.06,.06,.04),(0,.06,.335))]
    for sg in(-1,1):
        P.append(([(sg*.01,-.13,.21),(sg*.13,-.245,.16),(sg*.225,-.12,.02)],.055,[1.1,1.15,.6]));P.append(([(sg*.01,-.05,.24),(sg*.2,-.14,.17),(sg*.235,-.03,-.03)],.05,[1.1,1.1,.6]))
    blob(P,pe,vox=.0095,par=s.head,smooth=4);
    bpy.ops.mesh.primitive_torus_add(major_radius=.085,minor_radius=.02,major_segments=40,minor_segments=14);t=C.object;t.data.materials.append(ro);t.parent=s.head;t.location=(0,.06,.222)
    for p in t.data.polygons:p.use_smooth=True
    s.casco=casco_(s,casco or '#ff4d4d');s.casco.scale=(1.15,)*3 if casco else (.0001,)*3
    return s
def casco_(s,c):
    R=s.hr;e=empty((0,0,0),s.head);m=mat(c,.2,coat=1);bl=mat('#ffffff',.25,coat=1);cz=mat('#2b2f3a',.5)
    lathe([(R*1.2,.03),(R*1.22,.07),(R*1.17,.15),(R*.95,.235),(R*.55,.29),(R*.3,.305)],m,(0,.02,.0),e)
    for a in range(9):
        x=(a-4)*.0;q=math.radians(-80+a*20);ball((.034,.03,.018),(0,.02-math.sin(q)*R*1.12,.045+math.cos(q)*.247),bl,e,rot=(q,0,0),seg=16)
    tube([(-R*1.2,.0,.075),(-R*.8,-R*.98,.095),(0,-R*1.28,.105),(R*.8,-R*.98,.095),(R*1.2,.0,.075)],.017,cz,e,order=3)
    for sg in(-1,1):ball((.066,.03,.05),(sg*.076,-R*1.12,.15),mat('#d9a441',.25,metal=1),e,rot=(-.35,0,sg*.28));ball((.054,.03,.039),(sg*.078,-R*1.12-.012,.151),mat('#8fe3ff',.05,coat=1),e,rot=(-.35,0,sg*.28))
    return e
