import sys,os,time,re;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *;reset()
from gente2 import *
random.seed(4);FPS=24
W0,W1=-1.95,1.75;PR=2.9;HT=2.55;SL=.16;TZ=-1.98;GZ=-SL
madera=mat('#b9783f',.42,coat=.25,bump=.35,scale=30,col2='#a5652f');mad2=mat('#8a5228',.5,coat=.2,bump=.3,scale=30);crema=mat('#fff4e0',.7);corte=mat('#f3ece0',.85,bump=.3,scale=25)
ng=mat('#1b1412',.2,coat=1);zoc=mat('#fff8ec',.45,coat=.3);mk=mat('#ffffff',.4,coat=.4);oro=mat('#d9a441',.25,metal=1);tz=mat('#6f3f24',.95,bump=1,scale=26,col2='#5a321d');hoja=[mat(c,.7,bump=.6,scale=25) for c in('#58b045','#6fc552','#469a3a')]
FOS=(1.42,-.02,-1.55)
QB=1  # bulto de la colcha
HS=[((1.28,1.15,.72),(-.12,.25,TZ+.69),.05),((.32,.37,.62),(.72,.78,-.5),.02)]
ZP=(-4.2,-.25)
def en_hueco(x,z,m=0):
    for r,l,_ in HS:
        if abs((x-l[0])/(r[0]+.12+m))**3+abs((z-l[2])/(r[2]+.12+m))**3<1:return True
    return False
_t=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'bloques.py')).read()
def _p(a,b):
    global _t
    assert a in _t,a[:60]
    _t=_t.replace(a,b,1)
_p("hs=[hueco((1.28,1.15,.72),(-.12,.25,TZ+.69)),hueco((.32,.37,.62),(.72,.78,-.5),.02)]","hs=[hueco(*h_) for h_ in HS]")
_t=re.sub(r"def en_hueco\(.*\n","",_t);_p("random.uniform(-2.6,2.6),random.uniform(-4.2,-.25)","random.uniform(*XP),random.uniform(*ZP)");XP=(-2.6,2.6)
_p("range(230)","range(int(230*(XP[1]-XP[0])/5.2*(ZP[1]-ZP[0])/3.95))")
_p("b=(.2+br)*math.exp","b=QB*(.2+br)*math.exp");_p("+ .09*math.exp","+QB*.09*math.exp")
_t=re.sub(r"    cer=tube\(.*\n    if sg>0:\n.*\n    ","    OC.append(tube([(sg*.04-.022,-.147,.03),(sg*.066,-.156,.012),(sg*.09+.014,-.134,.032)],.0075,ng,perro));OA.append(_ojop(sg))\n    ",_t)
_p("gb,vox=.01,par=perro)","gb,vox=.01,par=gorro)");_p("t.parent=perro;t.location=(0,.015,.085)","t.parent=gorro;t.location=(0,.015,.085)");_p("(.262,-.002,.285),gw,perro)","(.262,-.002,.285),gw,gorro)")
_p("# ---- perro con gorro\n","# ---- perro con gorro\nOC=[];OA=[]\ndef _ojop(sg):\n    e_=empty((sg*.066,-.138,.03),perro);ball((.031,.018,.036),(0,0,0),mat('#ffffff',.18,coat=.6),e_);p_=empty((0,0,0),e_);ball((.018,.01,.022),(0,-.0115,0),ng,p_);ball((.006,.004,.007),(.006,-.021,.008),mat('#ffffff',.2,emit=2.5),p_);return e_\n")
_p("gb=mat('#3f7fd6'","gorro=empty((0,0,0),perro);gb=mat('#3f7fd6'")
BLK={}
for q in re.split(r'(?m)^# ---- ',_t)[1:]:
    n,b=q.split('\n',1);BLK[n.split(' ')[0].strip(',')+('_s' if n=='puerta secreta' else '')]=b
def pon(*n):
    for k in n:exec(compile(BLK[k],k,'exec'),globals())
CASA=('suelo','paredes','ventana','puerta','cama','muebles')
def K(o,f,*ps):
    for p in ps:o.keyframe_insert(p,frame=f)
def yaw_de(dx,dy):return math.atan2(dx,-dy)
def fwd(y):return V((math.sin(y),-math.cos(y),0))
def vis(o,f,on):o.scale=(1,1,1) if on is True else (max(float(on),.0001),)*3;K(o,f,'scale')
def lerp(a,b,t):t=smooth(t);return a+(b-a)*t
def andar(P,f,pos,yaw,ph,amp=.13,alto=.07,**k):
    d=fwd(yaw);s=V((math.cos(yaw),math.sin(yaw),0));pos=V(pos);ft=[]
    for i,sg in enumerate((-1,1)):
        a=ph*2*math.pi+(math.pi if i else 0);ft.append(pos+s*sg*P.lx*P.k*1.05+d*math.cos(a)*amp+V((0,0,.05*P.k+max(0,math.sin(a))*alto)))
    return P.pose(f,pos,yaw,feet=ft,**{**dict(hipz=P.leg*.97+.015*abs(math.sin(ph*2*math.pi))),**k})
# ---- pala, casco de obra
def pala_():
    e=empty();cyl(.014,.62,(0,0,0),madera,par=e);ho=mat('#c9d1da',.28,metal=1);ball((.085,.016,.12),(0,0,.4),ho,e);cyl(.02,.1,(0,0,.29),ho,par=e);tube([(-.05,0,-.33),(0,0,-.345),(.05,0,-.33)],.014,mat('#e74c3c',.4,coat=.4),e);e.rotation_mode='QUATERNION';return e
def pon_pala(o,f,gp,d):
    d=d.normalized();o.location=gp+d*.1;s=d.cross(V((0,0,1)));s=s.normalized() if s.length>1e-3 else V((1,0,0));u=d.cross(s);o.rotation_quaternion=M((s,u,d)).transposed().to_quaternion();K(o,f,'location','rotation_quaternion')
def minero(P):
    e=empty((0,0,0),P.head);R=P.hr;c=mat('#ffc93c',.28,coat=.8)
    lathe([(R*1.17,-.012),(R*1.2,.04),(R*1.14,.12),(R*.92,.21),(R*.45,.262),(0,.274)],c,(0,.015,.085),e);lathe([(R*1.05,-.005),(R*1.32,-.012),(R*1.33,.002),(R*1.1,.012)],c,(0,-.005,.09),e)
    cyl(.045,.04,(0,-R*1.13,.17),mat('#444a55',.4,coat=.4),rot=(math.radians(78),0,0),par=e);ball((.036,.015,.036),(0,-R*1.13-.022,.175),mat('#fff7d8',.3,emit=9),e)
    sp=D.lights.new('sp','SPOT');sp.energy=22;sp.color=(1,.9,.66);sp.spot_size=1;sp.spot_blend=.6;sp.shadow_soft_size=.03;o=D.objects.new('sp',sp);C.scene.collection.objects.link(o);o.parent=e;o.location=(0,-R*1.13-.07,.175);o.rotation_euler=(math.radians(74),0,0);e['sp']=1;P.luz=sp;return e
CY=26
def cavar(P,f,KP,yaw,pal,cy=CY,fase=0,dn=0,boca=None,mir=None):
    p=((f+fase)%cy)/cy;d2=fwd(yaw);sd=V((math.cos(yaw),math.sin(yaw),0))
    g=keys(p,[(0,(0,0)),(.12,(-.09,.05)),(.30,(.17,-.05)),(.45,(.15,-.04)),(.62,(-.03,.12)),(.74,(-.10,.26)),(.88,(-.05,.1)),(1,(0,0))])
    an=keys(p,[(0,.25),(.12,.18),(.30,.33),(.45,.30),(.62,-.18),(.74,-.75),(.88,-.1),(1,.25)])+dn
    le=keys(p,[(0,.24),(.12,.12),(.30,.42),(.45,.42),(.62,.16),(.74,0),(.88,.12),(1,.24)])
    fw=(d2-sd*.18).normalized();gp=KP+d2*.24-sd*.05+V((0,0,.5-dn*.12))+fw*g[0]+V((0,0,g[1]))
    d=(fw*math.cos(an)+V((0,0,-math.sin(an)))).normalized();pon_pala(pal,f,gp,d)
    P.pose(f,KP+fw*g[0]*.12,yaw,lean=(le,0,.12*math.sin(p*6.28)),hipz=.33-.03*math.sin(p*6.28),head=(-le*.55-.02,.03*math.sin(p*6.28),.42+.06*math.sin(p*6.28)),hands=(gp-d*.12,gp+d*.2),feet=(KP-sd*.07-d2*.15+V((0,0,.05)),KP+sd*.07+d2*.15+V((0,0,.05))),pole=(1,.35,-.75),blink=keys((f%61),[(0,1),(3,0),(58,0),(61,1)]),boca=boca,mir=mir)
    return gp,fw,p
class Chorro:
    """bolitas que salen de un punto y caen"""
    def __init__(s,n,rad,m,life,sem=1):
        r=random.Random(sem);s.n=n;s.life=life;s.o=[ball(r.uniform(*rad),(0,0,0),m,seg=10) for _ in range(n)];s.r=[[r.uniform(-1,1) for _ in range(6)] for _ in range(n)]
    def pon(s,f,src,spread=.5,g=4.6,piso=None,on=(0,1e9),freno=0,crece=None):
        t=f/FPS
        for i,(o,r) in enumerate(zip(s.o,s.r)):
            per=s.life;off=i*per/s.n;age=(t-off)%per;t0=t-age;ok=on[0]<=t0<=on[1]
            if ok:
                p,v_=src(t0);v2=V(v_)+V((r[0],r[1],r[2]))*spread;a=age if not freno else (1-math.exp(-freno*age))/freno;q=V(p)+v2*a+V((0,0,-g*age*age/1))
                if piso is not None and q.z<piso:ok=crece is not None and False
                o.location=q
            sc=1 if crece is None else crece(age/per);o.scale=((sc if ok else .0001),)*3;K(o,f,'location','scale')
def humo_m():return mat('#f4f1ec',1,sheen=.3)
def flor(p,c,h=.3,s=1,par=None):
    e=empty(p,par);tube([(0,0,0),(.015,0,h*.5),(0,0,h)],.012*s,hoja[2],e);c_=mat(c,.55);
    for k in range(6):a=k*math.pi/3;ball((.042*s,.022*s,.042*s),(math.sin(a)*.052*s,-.006,h+math.cos(a)*.052*s),c_,e,seg=14)
    ball((.034*s,.026*s,.034*s),(0,-.018,h),mat('#ffc53d',.5),e,seg=14);ball((.05*s,.014*s,.022*s),(.045*s,0,h*.45),hoja[1],e,rot=(0,-.5,0),seg=12);return e
def regadera():
    e=empty();m=mat('#4d9be6',.25,coat=.8);lathe([(0,0),(.1,0),(.112,.02),(.105,.16),(.09,.175),(0,.172)],m,par=e);tube([(0,-.09,.05),(0,-.2,.09),(0,-.3,.2)],.02,m,e,rads=[1.2,1,.8]);cyl(.045,.02,(0,-.31,.21),oro,rot=(math.radians(52),0,0),par=e);tube([(0,.09,.03),(0,.2,.1),(0,.09,.17)],.012,m,e);tube([(0,-.07,.17),(0,0,.28),(0,.07,.17)],.012,m,e);return e
def tazon():
    e=empty();lathe([(0,0),(.05,0),(.1,.05),(.115,.1),(.106,.1),(.09,.06),(0,.05)],mat('#ff7a6b',.2,coat=.8),par=e);cyl(.103,.01,(0,0,.082),mat('#ffb54a',.15,coat=1),par=e)
    for x,y in((.03,.02),(-.04,.03),(0,-.05),(.06,-.03)):ball((.018,.018,.012),(x,y,.09),mat('#ff7a2e',.5),e,seg=12)
    ball((.02,.014,.006),(-.05,-.02,.091),hoja[1],e,seg=12);return e
def silla(c):
    e=empty();m=mat(c,.3,coat=.7);cz=mat('#3a3f4b',.4,coat=.3);cr=mat('#d5dbe3',.12,metal=1);go=mat('#22252d',.7);cj=mat('#fff1d6',.8,bump=.3,scale=130,sheen=.3);ws=[]
    for sx in(-.25,.25):
        tube([(sx,-.55,.34),(sx,-.32,.17),(sx,0,.14),(sx,.34,.17),(sx,.58,.36)],.026,m,e,order=3)
        for y in(-.33,.34):
            w=empty((sx*1.16,y,.1),e);ws.append(w);cyl(.1,.06,(0,0,0),go,rot=(0,math.pi/2,0),par=w,bev=.015);cyl(.055,.066,(0,0,0),cr,rot=(0,math.pi/2,0),par=w);box((.07,.02,.09),(0,0,0),m,.004,par=w)
        for y in(-.2,.22):tube([(sx,y,.16),(sx,y,.42)],.02,m,e,order=2)
        tube([(sx,-.24,.62),(sx*1.06,0,.67),(sx,.25,.66)],.026,m,e);tube([(sx,-.22,.42),(sx,-.23,.62)],.017,m,e,order=2);tube([(sx,.23,.42),(sx,.3,.8),(sx*.94,.38,1.2)],.026,m,e)
    box((.54,.5,.05),(0,0,.43),m,.02,par=e);box((.47,.44,.07),(0,-.01,.48),cj,.034,par=e,seg=5)
    for k in range(5):x=(k-2)*.095;tube([(x,.24,.45),(x,.3,.8),(x,.37,1.16)],.016,m,e)
    box((.58,.05,.13),(0,.385,1.2),m,.024,rot=(-.16,0,0),par=e)
    # motor
    box((.3,.2,.2),(0,.5,.34),cz,.03,par=e)
    for k in range(5):box((.34,.012,.16),(0,.44+k*.032,.47),cr,.003,par=e)
    cyl(.07,.05,(.0,.62,.36),mat('#ff4d4d',.25,coat=1),rot=(math.pi/2,0,0),par=e)
    for sx in(-1,1):tube([(sx*.12,.5,.3),(sx*.27,.55,.34),(sx*.3,.68,.6),(sx*.3,.76,.74)],.03,cr,e,rads=[.8,1,1,1.25])
    # manubrio
    tube([(0,-.24,.43),(0,-.4,.6),(0,-.36,.8)],.018,cr,e);tube([(-.2,-.33,.84),(0,-.37,.8),(.2,-.33,.84)],.015,cr,e)
    for sx in(-1,1):tube([(sx*.13,-.35,.825),(sx*.225,-.325,.845)],.023,go,e,order=2)
    cyl(.05,.04,(0,-.44,.66),mat('#fff3c4',.2,emit=5),rot=(math.pi/2,0,0),par=e);return e,ws
def en_silla(P,ch,ws,f,pos,yaw,pit=0,rol=0,giro=0,manos=None,**k):
    pos=V(pos);ch.location=pos;ch.rotation_euler=(pit,rol,yaw);K(ch,f,'location','rotation_euler')
    for w in ws:w.rotation_euler=(giro,0,0);K(w,f,'rotation_euler')
    m=M.Translation(pos)@Euler((pit,rol,yaw)).to_matrix().to_4x4();h=manos or [m@V((-.18,-.335,.85)),m@V((.18,-.335,.85))];h=[m@V(q[:3]) if len(q)==4 else V(q) for q in h] if manos else h
    base=m@V((0,.07,0));kw=dict(lean=(pit+.06,rol,0),hipz=.6/P.k,knee=(0,-1,.6),pole=(1,.3,-.7));kw.update(k)
    P.pose(f,base,yaw,hands=h,feet=[m@V((-.1,-.36,.2)),m@V((.1,-.36,.2))],**kw);return m
def cam_(kf,lens=50,temblor=None):
    cd=D.cameras.new('c');o=D.objects.new('c',cd);C.scene.collection.objects.link(o);C.scene.camera=o;cd.sensor_fit='VERTICAL';cd.sensor_height=36;cd.lens=lens;o.rotation_mode='QUATERNION'
    def upd(f):
        p=keys(f,[(1+a*FPS,b) for a,b in kf]);q=V(p[:3]);t=V(p[3:])
        if temblor:
            for t0,am in temblor:
                a=(f-1)/FPS-t0
                if 0<=a<.5:e=math.exp(-a*8)*am;q=q+V((math.sin(a*70)*e,0,math.cos(a*83)*e));t=t+V((math.sin(a*77)*e,0,math.cos(a*61)*e))
        o.location=q;o.rotation_quaternion=(t-q).to_track_quat('-Z','Y');K(o,f,'location','rotation_quaternion')
    return o,upd
def luz(kind,loc,e,c,size=.1,to=None,par=None):
    l=D.lights.new('l',kind);l.energy=e;l.color=c
    if kind=='AREA':l.size=size
    else:l.shadow_soft_size=size
    o=D.objects.new('l',l);C.scene.collection.objects.link(o);o.location=loc;o.parent=par;o.visible_glossy=kind!='AREA'
    if to is not None:o.rotation_euler=(V(to)-V(loc)).to_track_quat('-Z','Y').to_euler()
    return l
def luces(interior=False,cx=0,cz=0):
    w=D.worlds.new('w');C.scene.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background']
    if interior:bg.inputs[0].default_value=(.55,.4,.5,1);bg.inputs[1].default_value=.35;return
    bg.inputs[0].default_value=(.42,.68,1,1);bg.inputs[1].default_value=.75
    sl=D.lights.new('sol','SUN');sl.energy=5.2;sl.angle=.02;sl.color=(1,.84,.62);o=D.objects.new('sol',sl);C.scene.collection.objects.link(o);o.rotation_euler=V((.60,.80,-.44)).to_track_quat('-Z','Y').to_euler()
    luz('AREA',(-.1,1.3,HT-.06),38,(1,.9,.76),2.4,(-.1,1.3,0));luz('AREA',(cx-2.5,-6,cz+1.5),60,(1,.95,.9),4,(cx,.5,cz-.4))
def linterna(f):
    t=f/FPS;lam.rotation_euler=(.03*math.sin(t*2.1),.07*math.sin(t*2.6),0);K(lam,f,'rotation_euler');pl.energy=26+1.6*math.sin(f*1.1)+1.1*math.sin(f*2.7);pl.keyframe_insert('energy',frame=f)
def ojosperro(f,a,b,mx=0):
    for e,c,v_ in zip(OA,OC,(a,b)):vis(e,f,True if v_ else 0);vis(c,f,0 if v_ else True)
def texto(s,loc,size,m,par=None,rot=(math.pi/2,0,0),ex=.006,sp=.85,al='CENTER'):
    import glob
    ft=D.curves.new('tx','FONT');ft.body=s;ft.align_x=al;ft.align_y='CENTER';ft.size=size;ft.extrude=ex;ft.space_line=sp;ft.font=fuente();o=D.objects.new('tx',ft);link(o,m,par);o.location=loc;o.rotation_euler=rot;return o
_f=[]
def fuente():
    if not _f:
        import glob;p=glob.glob('/root/**/Poppins*ExtraBold.ttf',recursive=True)+glob.glob('/root/**/*oppins*Bold*.ttf',recursive=True)+glob.glob('/usr/share/fonts/**/*Sans-Bold.ttf',recursive=True);_f.append(D.fonts.load(p[0]))
    return _f[0]
def render(nombre,NF,arg,exp=.4):
    S=C.scene;S.frame_start=1;S.frame_end=NF;S.render.fps=FPS;S.render.engine='CYCLES';cy=S.cycles;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=6;cy.diffuse_bounces=3;cy.glossy_bounces=2;cy.transmission_bounces=4;cy.caustics_reflective=False;cy.caustics_refractive=False;cy.sample_clamp_indirect=4;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.05
    S.render.use_persistent_data=True;S.render.use_motion_blur=True;S.render.motion_blur_shutter=.45;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=exp
    rx,sp,fr,out=int(arg[0]),int(arg[1]),arg[2],arg[3];S.render.resolution_x=rx;S.render.resolution_y=rx*16//9;cy.samples=sp
    F=range(1,NF+1) if fr=='todo' else [max(1,round(float(x)*NF)) for x in fr.split(',')]
    os.makedirs(out,exist_ok=True)
    for f in F:
        p=os.path.abspath(f'{out}/{nombre}_{f:04d}.png')
        if fr=='todo' and os.path.exists(p):continue
        t0=time.time();S.frame_set(f);S.render.filepath=p[:-4]+'.tmp.png';bpy.ops.render.render(write_still=True);os.replace(p[:-4]+'.tmp.png',p);print('CUADRO',nombre,f,round(time.time()-t0,1),flush=True)
