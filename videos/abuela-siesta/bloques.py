# ---- suelo de tablas
x=W0;i=0;HX0,HX1,HY0,HY1=.42,1.02,.42,1.12
pal=['#c98a4e','#bf7f45','#d09558','#b9773d','#c58449']
ys=[0]
y=0
while y<PR-.01:
    w=.145;x=W0-random.random()*.8
    while x<W1:
        L=random.choice([.9,1.2,1.5]);a,b=max(x,W0),min(x+L,W1)
        if b-a>.03:
            seg=[(a,b)]
            if y+w>HY0+.02 and y<HY1-.02:
                seg=[q for q in((a,min(b,HX0)),(max(a,HX1),b)) if q[1]-q[0]>.03]
            m=mat(random.choice(pal),.38,coat=.3,bump=.25,scale=22,var=.12)
            for p,q in seg:box((q-p-.004,w-.004,.03),((p+q)/2,y+w/2,-.015),m,.004,seg=1)
        x+=L
    y+=w
def losa(x0,x1,y0,y1):box((x1-x0,y1-y0,SL-.03),((x0+x1)/2,(y0+y1)/2,-.03-(SL-.03)/2),corte,.004,seg=1)
losa(W0-.14,HX0,0,PR+.14);losa(HX1,W1+.14,0,PR+.14);losa(HX0,HX1,0,HY0);losa(HX0,HX1,HY1,PR+.14)
# ---- paredes y techo
papel=mat('#ffd9a8',.8,bump=.08,scale=90);raya=mat('#ffc98a',.8);zoc=mat('#fff8ec',.45,coat=.3)
WX0,WX1,WZ0,WZ1=.12,1.16,1.12,2.08   # ventana
def muro(x0,x1,z0,z1,m=papel):box((x1-x0,.14,z1-z0),((x0+x1)/2,PR+.07,(z0+z1)/2),m,0)
PX0,PX1,PZ=-1.74,-1.04,1.7
muro(W0,PX0,0,HT);muro(PX1,WX0,0,HT);muro(PX0,PX1,PZ,HT);muro(WX1,W1,0,HT);muro(WX0,WX1,0,WZ0);muro(WX0,WX1,WZ1,HT)
n=int((W1-W0)/.24)
for k in range(n+1):
    xx=W0+.1+k*.24
    if WX0-.12<xx<WX1+.12:
        box((.1,.004,WZ0-.1),(xx,PR-.002,WZ0/2),raya,0);box((.1,.004,HT-WZ1-.1),(xx,PR-.002,(HT+WZ1)/2),raya,0)
    elif PX0-.1<xx<PX1+.1:box((.1,.004,HT-PZ-.05),(xx,PR-.002,(HT+PZ+.05)/2),raya,0)
    else:box((.1,.004,HT),(xx,PR-.002,HT/2),raya,0)
for sx,xx in((-1,W0),(1,W1)):
    if sx<0:box((.14,PR+.14,HT),(xx+sx*.07,(PR+.14)/2,HT/2),papel,0)
    else:
        for (ya,yb,za,zb) in((0,.42,0,HT),(1.42,PR+.14,0,HT),(.42,1.42,0,.93),(.42,1.42,1.98,HT)):box((.14,yb-ya,zb-za),(xx+.07,(ya+yb)/2,(za+zb)/2),papel,0)
        fac=mat('#ff9f7a',.8,bump=.3,scale=30)
        for (ya,yb,za,zb) in((0.01,.42,0,HT),(1.42,PR+.14,0,HT),(.42,1.42,0,.93),(.42,1.42,1.98,HT)):box((.02,yb-ya,zb-za),(xx+.15,(ya+yb)/2,(za+zb)/2),fac,0)
        for (ya,yb,za,zb) in((.36,.46,.88,2.03),(1.38,1.48,.88,2.03),(.36,1.48,.86,.95),(.36,1.48,1.96,2.05)):box((.24 if zb-za>.5 else .25,yb-ya,zb-za),(xx+.08,(ya+yb)/2,(za+zb)/2),mat('#ffffff',.4,coat=.4),.01)
    box((.142,.012,HT),(xx+sx*.07,-.002,HT/2),corte,.003);box((.025,PR,.14),(xx-sx*.012,PR/2,.07),zoc,.006)
box((W1-PX1-.05,.025,.14),((PX1+.05+W1)/2,PR-.012,.07),zoc,.006);box((W1-W0,.03,.07),((W0+W1)/2,PR-.015,HT-.035),zoc,.01)
box((W1-W0+.28,PR+.14,.16),((W0+W1)/2,(PR+.14)/2,HT+.08),mat('#fffaf0',.8),0);box((W1-W0+.3,.012,.162),((W0+W1)/2,-.003,HT+.08),corte,.003)
# tejado
teja=[mat(c,.6,bump=.3,scale=30) for c in('#d2553c','#c2492f','#dd6a48')]
for r in range(9):
    for k in range(16):cyl(.13,.36,(W0-.25+k*.262+(r%2)*.13,.0+r*.3,HT+.24+r*.17),random.choice(teja),rot=(math.radians(60),0,0),seg=14)
# ---- ventana, cortinas, jardin
mk=mat('#ffffff',.4,coat=.4)
for (a,b,c,d) in((WX0-.05,WX1+.05,WZ0-.05,WZ0+.02),(WX0-.05,WX1+.05,WZ1-.02,WZ1+.05),(WX0-.05,WX0+.02,WZ0,WZ1),(WX1-.02,WX1+.05,WZ0,WZ1),((WX0+WX1)/2-.02,(WX0+WX1)/2+.02,WZ0,WZ1),(WX0,WX1,1.6,1.635)):box((b-a,.1 if b-a>.5 else (.108 if b-a>.05 else .092),d-c),((a+b)/2,PR+.0,(c+d)/2),mk,.008)
box((WX1-WX0+.24,.2,.04),((WX0+WX1)/2,PR-.08,WZ0-.05),mk,.012)
cor=mat('#4cb5a8',.8,sheen=.4,bump=.2,scale=140)
for sg,xc in((-1,WX0-.1),(1,WX1+.1)):
    for k in range(6):
        xa=xc+(k-2.5)*.052;tube([(xa,PR-.09,2.24),(xa+sg*.0,PR-.1,1.9),(xc+(k-2.5)*.026,PR-.08,1.45),(xa+(k-2.5)*.012,PR-.09,1.0)],.032,cor,rads=[.9,1.1,.8,1.2],order=4)
cyl(.014,1.75,((WX0+WX1)/2,PR-.09,2.26),mat('#d9a441',.25,metal=1),rot=(0,math.pi/2,0))
for sx in(-.87,.87):ball(.032,((WX0+WX1)/2+sx,PR-.09,2.26),mat('#d9a441',.25,metal=1))
pasto=mat('#6cc04a',.9,bump=.8,scale=60,col2='#4fa53a')
box((30,24,.3),(0,PR+.3+12,-.12),pasto,0)
for sx in(-1,1):box((12,3.4,.3),(sx*7.99+(W0+W1)/2,1.61,-.12),pasto,0)
hoja=[mat(c,.7,bump=.6,scale=25) for c in('#58b045','#6fc552','#469a3a')]
for k in range(16):ball((.8+random.random()*.6,)*2+(.7+random.random()*.7,),(-7+k*1.0+random.random(),9+random.random()*3,.7),random.choice(hoja),seg=20)
for k in range(8):
    xx=.1+k*.17;tube([(xx,4.0,0),(xx+.03,4,.5),(xx,4,1.05+.2*(k%3))],.012,hoja[2]);ball(.075,(xx,4,1.08+.2*(k%3)),mat(['#ff6fa3','#ffd23f','#ffffff','#ff8a3d'][k%4],.6),seg=16);ball(.03,(xx,3.93,1.08+.2*(k%3)),mat('#f5a623',.6),seg=12)
cie=D.materials.new('cielo');cie.use_nodes=True;n_=cie.node_tree.nodes;l_=cie.node_tree.links;em=n_.new('ShaderNodeEmission');tc=n_.new('ShaderNodeTexCoord');mp=n_.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.16,1,.34);nz=n_.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=1.4;nz.inputs['Detail'].default_value=5;rr=n_.new('ShaderNodeValToRGB');rr.color_ramp.elements[0].position=.5;rr.color_ramp.elements[0].color=hexc('#4db4ff');rr.color_ramp.elements[1].position=.64;rr.color_ramp.elements[1].color=hexc('#ffffff')
l_.new(tc.outputs['Object'],mp.inputs[0]);l_.new(mp.outputs[0],nz.inputs['Vector']);l_.new(nz.outputs[0],rr.inputs[0]);l_.new(rr.outputs[0],em.inputs[0]);em.inputs[1].default_value=1.5;l_.new(em.outputs[0],[x for x in n_ if x.type=='OUTPUT_MATERIAL'][0].inputs[0])
box((60,.1,30),(0,17,8),cie,0)
# ---- puerta
for (a,b,c,d) in((PX0-.07,PX0+.01,0,PZ+.07),(PX1-.01,PX1+.07,0,PZ+.07),(PX0-.07,PX1+.07,PZ-.01,PZ+.07)):box((b-a,.06 if d-c>1 else .07,d-c),((a+b)/2,PR-.01,(c+d)/2),mk,.01)
hoja_p=empty((PX0+.01,PR+.02,0));PT=mat('#5b8fd9',.55,coat=0,bump=.15,scale=30);PW=PX1-PX0-.02
box((PW,.05,PZ-.02),(PW/2,0,PZ/2),PT,.01,par=hoja_p)
for zz,hh in((.45,.6),(1.22,.62)):
    box((PW-.2,.015,hh),(PW/2,-.028,zz),mat('#4a7cc4',.55),.012,par=hoja_p)
ball(.032,(PW-.08,-.06,.86),mat('#d9a441',.2,metal=1),hoja_p)
box((1.6,.1,HT),(-1.4,PR+1.5,HT/2),mat('#b98fd0',.8),0);box((1.6,1.5,.08),(-1.4,PR+.8,.005),mat('#a8693a',.5,coat=.2),0)
for sx in(-2.15,-.65):box((.06,1.5,HT),(sx,PR+.85,HT/2),mat('#b98fd0',.8),0)
plz=D.lights.new('hall','POINT');plz.energy=22;plz.color=(1,.85,.65);plz.shadow_soft_size=.2;_o=D.objects.new('hall',plz);C.scene.collection.objects.link(_o);_o.location=(-1.4,PR+.6,2.2)
# ---- cama
CX0,CX1,CY0,CY1=-.62,1.42,.34,1.36;cb=mat('#e9864a',.4,coat=.35,bump=.2,scale=25)
for xx,h in((CX0,.76),(CX1,.62)):
    box((.07,CY1-CY0,h-.42),(xx,(CY0+CY1)/2,.42+(h-.42)/2-.04),cb,.03)
    for yy in(CY0+.03,CY1-.03):box((.075,.075,h),(xx,yy,h/2),cb,.02);ball(.055,(xx,yy,h+.03),cb)
box((CX1-CX0,.04,.13),((CX0+CX1)/2,CY0+.03,.40),cb,.012);box((CX1-CX0-.05,CY1-CY0-.05,.2),((CX0+CX1)/2,(CY0+CY1)/2,.52),mat('#fffdf6',.85,bump=.15,scale=80),.07,seg=6)
alm=ball((.2,.36,.1),(CX0+.27,.85,.69),mat('#ffffff',.85,bump=.15,scale=60,sheen=.3))
for v_ in alm.data.vertices:
    v_.co.x=math.copysign(abs(v_.co.x/.2)**.6*.2,v_.co.x);v_.co.y=math.copysign(abs(v_.co.y/.36)**.6*.36,v_.co.y)
# colcha de parches con el bulto del perro
nx,ny=10,7;QX0,QX1=-.06,1.33
pcol=['#ff7a6b','#ffd166','#5cc8b8','#6aa7f0','#fff1d6','#f59ac0'];pm=[mat(c,.85,bump=.35,scale=130,sheen=.3) for c in pcol]
me=D.meshes.new('q');G=9;NX,NY=nx*G,ny*G;qv=[];qf=[];
def qz(u,v_,br=0):
    X=QX0+(QX1-QX0)*u;t=(v_-.5)*2;Yc=(CY0+CY1)/2;half=(CY1-CY0)/2+.045
    arc=abs(t)*(half+.2);yy=min(arc,half);dz=max(0,arc-half);yy+=.02*(dz>0)
    b=(.2+br)*math.exp(-((X-.32)/.42)**2*1.2-((yy*math.copysign(1,t))/.27)**2)+ .09*math.exp(-((X-.92)/.2)**2-((yy*math.copysign(1,t)-.05)/.2)**2)
    fold=.012*math.sin(X*23+t*3)*(.3+dz*6)
    g=1/G;pu=(u*nx)%1;pv=(v_*ny)%1;pad=.014*(math.sin(math.pi*pu)*math.sin(math.pi*pv))**.35
    return (X,Yc+math.copysign(yy,t)+(-fold if t<0 else fold)*(dz>0)-math.copysign(1,-t)*pad*(dz>0),.632+b-dz+pad*(dz==0)+.006*math.sin(X*9+t*5))
for j in range(NY+1):
    for i in range(NX+1):qv.append(qz(i/NX,j/NY))
for j in range(NY):
    for i in range(NX):a=j*(NX+1)+i;qf.append((a,a+1,a+NX+2,a+NX+1))
me.from_pydata(qv,[],qf);q=D.objects.new('q',me);link(q)
for m in pm:me.materials.append(m)
for k,p in enumerate(me.polygons):p.material_index=((k%NX)//G*2+(k//NX)//G*3+((k%NX)//G*(k//NX//G))%2)%6
so=q.modifiers.new('s','SOLIDIFY');so.thickness=.02;ss=q.modifiers.new('ss','SUBSURF');ss.levels=0;ss.render_levels=1
sk0=q.shape_key_add(name='a');sk1=q.shape_key_add(name='b')
for j in range(NY+1):
    for i in range(NX+1):sk1.data[j*(NX+1)+i].co=qz(i/NX,j/NY,.035)
ball((.045,.5,.045),(QX0,.85,.68),mat('#ffffff',.85,sheen=.3))
# ---- perro con gorro
pe=mat('#e8a765',.8,bump=.4,scale=60,sheen=.4);pb=mat('#fff0dc',.8,bump=.4,scale=60,sheen=.4);ng=mat('#1b1412',.2,coat=1)
perro=empty((-.27,.72,.86));perro.rotation_euler=(math.radians(-8),math.radians(6),math.radians(-14))
ball((.165,.15,.15),(0,0,0),pe,perro);ball((.105,.1,.075),(0,-.115,-.045),pb,perro);ball((.036,.024,.026),(0,-.208,-.018),ng,perro);ball((.045,.02,.075),(0,-.139,.055),pb,perro)
for sg in(-1,1):
    ball((.05,.045,.125),(sg*.165,-.01,-.03),mat('#b8733a',.8,bump=.4,scale=60,sheen=.4),perro,rot=(0,sg*-.32,0))
    cer=tube([(sg*.04-.022,-.147,.03),(sg*.066,-.156,.012),(sg*.09+.014,-.134,.032)],.0075,ng,perro)
    if sg>0:
        cerr=cer;espia=empty((.066,-.138,.03),perro);ball((.031,.018,.036),(0,0,0),mat('#ffffff',.18,coat=.6),espia);pup=empty((0,0,0),espia);ball((.018,.01,.022),(0,-.0115,0),ng,pup);ball((.006,.004,.007),(.006,-.021,.008),mat('#ffffff',.2,emit=2.5),pup)
    ball((.03,.01,.02),(sg*.1,-.128,-.02),mat('#f08a76',.6),perro,rot=(0,0,sg*.7))
tube([(-.04,-.203,-.065),(-.02,-.2,-.085),(0,-.205,-.062),(.02,-.2,-.085),(.04,-.203,-.065)],.005,ng,perro,order=3);leng=ball((.022,.012,.04),(.012,-.2,-.092),mat('#f2737a',.35,coat=.5),perro)
gb=mat('#3f7fd6',.8,bump=.3,scale=150,sheen=.3);gw=mat('#ffffff',.95,bump=.8,scale=70,sheen=.6)
blob([((.142,.135,.1),(0,.02,.1)),([(0,.02,.12),(.06,.02,.32),(.24,.0,.3)],.1,[1.25,.85,.3])],gb,vox=.01,par=perro)
bpy.ops.mesh.primitive_torus_add(major_radius=.138,minor_radius=.032,major_segments=48,minor_segments=14);t=C.object;t.data.materials.append(gw);t.parent=perro;t.location=(0,.015,.085);t.rotation_euler=(.12,0,0)
for p in t.data.polygons:p.use_smooth=True
pomp=ball(.052,(.262,-.002,.285),gw,perro)
cola=empty((1.36,.86,.68));tube([(0,0,0),(.06,-.02,.12),(.02,-.04,.24)],.034,pe,cola,rads=[1,1.1,.6]);ball(.026,(.02,-.04,.235),pb,cola)
burb=ball(.05,(-.15,.5,.86),None);bm_=D.materials.new('b');bm_.use_nodes=True;bb=bm_.node_tree.nodes['Principled BSDF'];bb.inputs['Base Color'].default_value=(.75,.92,1,1);bb.inputs['Roughness'].default_value=.02;bb.inputs['Transmission Weight'].default_value=1;bb.inputs['IOR'].default_value=1.05;bb.inputs['Coat Weight'].default_value=1;burb.data.materials.append(bm_)
# ---- muebles y detalles
mesa=(1.45,2.52);cyl(.26,.035,(*mesa,.62),mad2);cyl(.03,.6,(*mesa,.31),mad2);cyl(.17,.03,(*mesa,.02),mad2)
lathe([(0,0),(.075,0),(.085,.03),(.05,.09),(.03,.16),(.02,.2)],mat('#4cb5a8',.2,coat=.8),(mesa[0],mesa[1],.64));pant=mat('#ffe9b8',.8,emit=1.1);cyl(.16,.2,(mesa[0],mesa[1],.93),pant,r2=.1,bev=0)
rel=empty((-1.39,PR-.03,2.13));rel.scale=(.8,)*3;cyl(.19,.05,(0,0,0),mat('#e9864a',.35,coat=.5),rot=(math.pi/2,0,0),par=rel);cyl(.16,.012,(0,-.026,0),mat('#fffdf6',.5),rot=(math.pi/2,0,0),par=rel)
for k in range(12):a=k*math.pi/6;box((.012,.006,.03 if k%3 else .045),(math.sin(a)*.13,-.036,math.cos(a)*.13),ng,.002,rot=(0,a,0),par=rel)
box((.016,.006,.085),(.036,-.04,0),ng,.003,rot=(0,math.pi/2,0),par=rel);box((.012,.006,.12),(0,-.044,.055),ng,.003,par=rel);ball(.014,(0,-.044,0),ng,rel)
def cuadro(x,z,w,h,c,fn):
    e=empty((x,PR-.03,z));box((w,.04,h),(0,0,0),mat(c,.4,coat=.3),.012,par=e);box((w-.07,.01,h-.07),(0,-.02,0),mat('#fff8e6',.7),.002,par=e);fn(e)
def cor_(e):
    r=mat('#ff5d73',.5)
    for sg in(-1,1):ball((.045,.008,.045),(sg*.034,-.028,.025),r,e)
    box((.075,.014,.075),(0,-.028,-.008),r,.004,rot=(0,math.pi/4,0),par=e)
def sol_(e):ball((.06,.008,.06),(0,-.028,.03),mat('#ffc53d',.5),e);ball((.13,.008,.05),(0,-.03,-.07),mat('#6cc04a',.6),e)
cuadro(-.66,1.95,.34,.4,'#6a3f8f',cor_);cuadro(-.18,1.72,.3,.27,'#4cb5a8',sol_)
# repisa con libros y maceta
box((.62,.2,.03),(-.42,PR-.1,1.38),mad2,.008)
bx=-.7
for c,h,w in(('#ff7a6b',.2,.04),('#5cc8b8',.17,.05),('#ffd166',.21,.035),('#6aa7f0',.18,.045),('#f59ac0',.2,.035)):box((w-.003,.13,h),(bx+w/2,PR-.1,1.395+h/2),mat(c,.6),.005);bx+=w
mac=(-.24,PR-.11);cyl(.055,.09,(*mac,1.44),mat('#e07a4a',.7),r2=.07)
for k in range(9):a=k*.7;tube([(*mac,1.47),(mac[0]+math.cos(a)*.06,mac[1]+math.sin(a)*.05,1.6),(mac[0]+math.cos(a)*.15,mac[1]+math.sin(a)*.09,1.58-.03*(k%3))],.014,hoja[k%3],rads=[.6,1.1,.2])
# alfombra trenzada, pantuflas, pelota, regadera
for k,c in enumerate(['#ff7a6b','#fff1d6','#5cc8b8','#ffd166','#6a3f8f','#fff1d6']):
    bpy.ops.mesh.primitive_torus_add(major_radius=.06+k*.075,minor_radius=.034,major_segments=64,minor_segments=10,location=(-1.2,.62,.012));t=C.object;t.scale=(1,.85,.5);t.data.materials.append(mat(c,.95,bump=.9,scale=70,sheen=.4))
    for p in t.data.polygons:p.use_smooth=True
pel=(1.52,.25,.1);ball(.1,pel,mat('#ff5d4a',.25,coat=.7));
bpy.ops.mesh.primitive_torus_add(major_radius=.094,minor_radius=.012,location=pel,rotation=(.5,.6,0));C.object.data.materials.append(mat('#ffffff',.3,coat=.6))
# tabla levantada
TABLA=box((.6,.14,.03),(.95,.2,.1),mat('#c98a4e',.4,coat=.3,bump=.25,scale=22),.004,rot=(0,-.32,.3))
# ---- tierra con tunel (booleano)
def tierra():
    m=D.materials.new('tierra');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF'];b.inputs['Roughness'].default_value=.92
    g=n.new('ShaderNodeNewGeometry');sx=n.new('ShaderNodeSeparateXYZ');l.new(g.outputs['Position'],sx.inputs[0])
    nz=n.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=1.1;l.new(g.outputs['Position'],nz.inputs['Vector'])
    ad=n.new('ShaderNodeMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=.55;l.new(nz.outputs[0],ad.inputs[0]);l.new(sx.outputs[2],ad.inputs[2])
    mr=n.new('ShaderNodeMapRange');mr.inputs[1].default_value=-3.6;mr.inputs[2].default_value=.2;l.new(ad.outputs[0],mr.inputs[0])
    r=n.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=0;e[0].color=hexc('#4a2c22');e[1].position=1;e[1].color=hexc('#5b3420')
    for p,c in((.2,'#4a2c22'),(.23,'#a8683a'),(.36,'#9b5c33'),(.39,'#c98a4c'),(.47,'#c08044'),(.5,'#8a4e2c'),(.86,'#7d4527'),(.9,'#5b3420')):q=e.new(p);q.color=hexc(c)
    l.new(mr.outputs[0],r.inputs[0])
    n2=n.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=16;n2.inputs['Detail'].default_value=6;l.new(g.outputs['Position'],n2.inputs['Vector'])
    mx=n.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=.55
    r2=n.new('ShaderNodeValToRGB');r2.color_ramp.elements[0].position=.3;r2.color_ramp.elements[0].color=(.45,.4,.38,1);r2.color_ramp.elements[1].position=.62;l.new(n2.outputs[0],r2.inputs[0])
    l.new(r.outputs[0],mx.inputs[6]);l.new(r2.outputs[0],mx.inputs[7]);l.new(mx.outputs[2],b.inputs['Base Color'])
    bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.9;bp.inputs['Distance'].default_value=.035;l.new(n2.outputs[0],bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal']);return m
tm=tierra();GZ=-SL
ea=box((12,3.0,6),(0,1.5+.012,GZ-3.0),tm,0)
def hueco(r,loc,am=.05):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=5,radius=1);
    for v_ in bm.verts:
        c=v_.co;s_=lambda q,p:math.copysign(abs(q)**p,q);c.x=s_(c.x,.55)*r[0];c.y=s_(c.y,.6)*r[1];c.z=s_(c.z,.55)*r[2];w=V(loc)+c
        d=noise.noise(w*2.4)*am+noise.noise(w*7)*am*.35;v_.co=c+c.normalized()*d
    me=D.meshes.new('h');bm.to_mesh(me);bm.free();o=D.objects.new('h',me);C.scene.collection.objects.link(o);o.location=loc;me.materials.append(tm);return o
TZ=-1.98   # piso del tunel
hs=[hueco((1.28,1.15,.72),(-.12,.25,TZ+.69)),hueco((.32,.37,.62),(.72,.78,-.5),.02)]
for h in hs:
    mo=ea.modifiers.new('b','BOOLEAN');mo.object=h;mo.operation='DIFFERENCE';mo.solver='EXACT'
C.view_layer.update();nm=D.meshes.new_from_object(ea.evaluated_get(C.evaluated_depsgraph_get()));ea.modifiers.clear();ea.data=nm
for p in nm.polygons:p.use_smooth=len(p.vertices)<=4 and p.normal.y>-.98
for h in hs:D.objects.remove(h)
def en_hueco(x,z,m=.0):return abs((x+.12)/(1.4+m))<1 and abs((z-(TZ+.69))/(.84+m))<1 or(.3-m<x<1.15+m and z>-.7)
pi=[mat(c,.75,bump=.4,scale=20) for c in('#b8aca0','#8f857d','#d8cbb9','#a08a78')]
for k in range(230):
    xx,zz=random.uniform(-2.6,2.6),random.uniform(-4.2,-.25)
    if en_hueco(xx,zz,.06):continue
    r=random.choice([.015,.02,.03,.03,.05,.075]);ball((r*random.uniform(.9,1.5),r*.8,r),(xx,random.uniform(-.004,.03),zz),random.choice(pi),rot=(0,random.random()*3,0),seg=14)
ra=mat('#c08a58',.85,bump=.4,scale=40)
for k in range(26):
    xx=-2.1+k*.165+random.uniform(-.05,.05);p=[xx,-.002,-.19];a=[tuple(p)];dx=random.uniform(-.03,.03);n_=random.randint(4,8)
    for q_ in range(n_):
        dx=dx*.6+random.uniform(-.05,.05);p=[p[0]+dx,random.uniform(-.012,.004),p[2]-random.uniform(.03,.065)]
        if en_hueco(p[0],p[2],.0):break
        a.append(tuple(p))
    if len(a)>2:
        r0=random.uniform(.004,.0105);tube(a,r0,ra,rads=[1.5-1.3*i/(len(a)-1) for i in range(len(a))],order=3)
        if len(a)>4:tube([a[2],(a[2][0]+.05,-.006,a[2][2]-.03),(a[2][0]+.075,-.004,a[2][2]-.09)],r0*.6,ra,rads=[1,.8,.2])
# fosiles y tesoros enterrados
hu=mat('#fff3dc',.6,bump=.3,scale=40)
e=empty((-1.42,-.02,-2.72));e.rotation_euler=(0,.35,0)
blob([((.035,.03,.16),(0,0,0))]+[((.048,.035,.045),(sx*.038,0,sz*.16)) for sx in(-1,1) for sz in(-1,1)],hu,vox=.008,par=e)
e=empty(FOS);bpy.ops.mesh.primitive_torus_add(major_radius=.001,minor_radius=.001);D.objects.remove(C.object)
tube([(math.cos(a*.5)*(.13-.0085*a),-.01,math.sin(a*.5)*(.13-.0085*a)) for a in range(15)],.03,mat('#e9c79a',.5,bump=.3,scale=40),e,rads=[1.2-.07*a for a in range(15)],order=3)
bo=empty((1.45,-.03,-2.62));bo.rotation_euler=(0,-.4,0);ca=mat('#c0392b',.6,bump=.3,scale=40);blob([((.05,.05,.1),(0,0,.05)),((.085,.05,.045),(.045,0,-.045))],ca,vox=.009,par=bo);box((.19,.09,.025),(.035,0,-.09),mat('#fff3dc',.7),.008,par=bo)
# ---- puerta secreta
pu=empty((.12,-.03,-2.98));box((.74,.1,1.0),(0,.0,-.2),mad2,.03,par=pu)
for k in range(4):box((.15,.04,.9),(-.24+k*.16,-.05,-.2),mat('#7b3fa0',.5,coat=.3,bump=.3,scale=30),.012,par=pu)
box((.6,.025,.17),(0,-.085,.09),mat('#ffe9b8',.6),.012,par=pu);ball(.028,(.2,-.09,-.25),mat('#d9a441',.2,metal=1),pu)
ft=D.curves.new('tx','FONT');ft.body='PROHIBIDO\nNIETOS';ft.align_x='CENTER';ft.align_y='CENTER';ft.size=.072;ft.extrude=.004;ft.space_line=.85
F='/home/user/viral-claude-shorts'
import glob
fo=[p for p in glob.glob('/usr/share/fonts/**/*Bold*.ttf',recursive=True) if 'Mono' not in p and 'Oblique' not in p and 'Italic' not in p]
if fo:ft.font=D.fonts.load(sorted(fo)[0])
tx=D.objects.new('tx',ft);link(tx,mat('#a3243b',.5),pu);tx.location=(0,-.1,.088);tx.rotation_euler=(math.pi/2,0,0)
# ---- dentro del tunel
for (xx) in(-1.02,.95):
    cyl(.045,1.2,(xx,.75,TZ+.6),mad2);
box((2.2,.1,.08),(-.03,.75,TZ+1.22),mad2,.015)
# escalera
for sx in(-.15,.15):tube([(.72+sx,1.02,TZ+.02),(.72+sx,1.0,.12)],.022,madera,order=2)
for k in range(8):cyl(.017,.3,(.72,1.015,TZ+.25+k*.235),madera,rot=(0,math.pi/2,0))
lam=empty((.2,.6,TZ+1.16));tube([(0,0,.05),(0,0,-.1)],.006,ng,lam,order=2);me_=mat('#d9a441',.3,metal=1);cyl(.062,.02,(0,0,-.12),me_,par=lam);cyl(.062,.025,(0,0,-.29),me_,par=lam);lathe([(.045,-.28),(.058,-.24),(.058,-.17),(.045,-.13)],mat('#fff0b8',.3,emit=14),par=lam)
for k in range(4):a=k*math.pi/2+.4;cyl(.005,.16,(math.cos(a)*.066,math.sin(a)*.066,-.205),me_,par=lam)
pl=D.lights.new('lt','POINT');pl.energy=26;pl.color=(1,.62,.27);pl.shadow_soft_size=.07;pl_=D.objects.new('lt',pl);C.scene.collection.objects.link(pl_);pl_.parent=lam;pl_.location=(0,-.09,-.21)
# monton de tierra, cubeta, mapa, bocadillo
tz=D.materials.new('tz');tz=mat('#6f3f24',.95,bump=1,scale=26,col2='#5a321d')
# ---- monton
mo_=blob([((.36,.3,.2),(.42,.42,TZ+.05)),((.2,.2,.18),(.5,.45,TZ+.2)),((.2,.18,.12),(.16,.36,TZ+.05))],tz,vox=.02,smooth=2)
for v_ in mo_.data.vertices:v_.co+=v_.co.normalized()*0+V((0,0,1))*noise.noise(v_.co*11)*.03
for k in range(46):a=random.random()*6.28;d=random.random()**.6*.5;ball(random.uniform(.012,.035),(.36+math.cos(a)*d,.35+math.sin(a)*d*.55,TZ+.03+max(0,.27*(1-d*1.9))),tz,seg=8)
# ---- cubeta
cu=empty((.93,.2,TZ+.02));lathe([(0,0),(.09,0),(.125,.2),(.135,.205),(.118,.19),(.085,.02)],mat('#4d9be6',.3,coat=.6),par=cu);tube([(-.128,0,.2),(-.1,-.1,.3),(.1,-.1,.3),(.128,0,.2)],.007,mat('#dddddd',.3,metal=1),cu,order=3)
ma=empty((-.1,1.28,TZ+.78));ma.rotation_euler=(-.05,0,.02);box((.5,.012,.36),(0,-.1,0),mat('#fff1cf',.8),.003,par=ma);tube([(-.18,-.11,-.1),(-.05,-.11,.08),(.05,-.11,-.05),(.17,-.11,.09)],.007,mat('#e74c3c',.6),ma);
for r_ in(-.7,.7):box((.07,.01,.016),(.18,-.112,.1),mat('#e74c3c',.6),.002,rot=(0,r_,0),par=ma)
# ---- personajes
# ---- pala
pala=empty();ps=cyl(.014,.62,(0,0,0),madera,par=pala);ho=mat('#c9d1da',.28,metal=1);hj=ball((.085,.016,.12),(0,.0,.4),ho,pala);cyl(.02,.1,(0,0,.29),ho,par=pala);tube([(-.05,0,-.33),(0,0,-.345),(.05,0,-.33)],.014,mat('#e74c3c',.4,coat=.4),pala)
# casquito con luz
ca_=mat('#ffc93c',.28,coat=.8);R=A.hr
# ---- casquito
hc=lathe([(R*1.13,-.012),(R*1.12,.03),(R*1.02,.12),(R*.72,.195),(R*.3,.235),(0,.243)],ca_,(0,.015,.085),A.head,sy=.98);lathe([(R*1.02,-.005),(R*1.24,-.012),(R*1.25,.002),(R*1.05,.012)],ca_,(0,-.005,.09),A.head)
cyl(.045,.04,(0,-R*1.08,.17),mat('#444a55',.4,coat=.4),rot=(math.radians(78),0,0),par=A.head);ball((.036,.015,.036),(0,-R*1.08-.022,.175),mat('#fff7d8',.3,emit=9),A.head)
sp=D.lights.new('sp','SPOT');sp.energy=22;sp.color=(1,.9,.66);sp.spot_size=1.0;sp.spot_blend=.6;sp.shadow_soft_size=.03;spo=D.objects.new('sp',sp);C.scene.collection.objects.link(spo);spo.parent=A.head;spo.location=(0,-R*1.08-.06,.175);spo.rotation_euler=(math.radians(74),0,0)
# ---- util
def yaw_de(dx,dy):return math.atan2(dx,-dy)
