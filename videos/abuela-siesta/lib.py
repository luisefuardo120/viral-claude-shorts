import bpy, math, random
from mathutils import Vector as V, Matrix as M, Euler, noise
C=bpy.context; D=bpy.data
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def hexc(h):
    h=h.lstrip('#'); f=lambda c:(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4); return tuple(f(int(h[i:i+2],16)/255) for i in(0,2,4))+(1,)
_m={}
def mat(col,rough=.5,bump=0,scale=60,sss=0,coat=0,emit=0,metal=0,kind=None,name=None,sheen=0,col2=None,var=.0):
    key=(col,rough,bump,scale,sss,coat,emit,metal,kind,name,sheen,col2,var)
    if key in _m:return _m[key]
    m=D.materials.new(name or 'm'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n.get('Principled BSDF')
    if b is None:
        b=n.new('ShaderNodeBsdfPrincipled'); o=n.new('ShaderNodeOutputMaterial'); l.new(b.outputs[0],o.inputs[0])
    S=lambda k,v:b.inputs[k].__setattr__('default_value',v)
    S('Base Color',hexc(col));S('Roughness',rough);S('Metallic',metal)
    if sss: S('Subsurface Weight',sss);S('Subsurface Radius',(1,.35,.2));S('Subsurface Scale',.035)
    if coat: S('Coat Weight',coat);S('Coat Roughness',.15)
    if sheen: S('Sheen Weight',sheen);S('Sheen Roughness',.4)
    if emit: S('Emission Color',hexc(col));S('Emission Strength',emit)
    tc=n.new('ShaderNodeTexCoord')
    if bump:
        t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=4;l.new(tc.outputs['Object'],t.inputs['Vector'])
        bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.01;l.new(t.outputs[0],bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal'])
    if var or col2:
        t2=n.new('ShaderNodeTexNoise');t2.inputs['Scale'].default_value=3.5;t2.inputs['Detail'].default_value=3;l.new(tc.outputs['Object'],t2.inputs['Vector'])
        r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.65
        c=hexc(col);r.color_ramp.elements[0].color=c;r.color_ramp.elements[1].color=hexc(col2) if col2 else tuple(min(1,x*(1+var)) for x in c[:3])+(1,)
        l.new(t2.outputs[0],r.inputs[0]);l.new(r.outputs[0],b.inputs['Base Color'])
    _m[key]=m; m['bsdf']=1; return m
def link(o,m=None,par=None,smooth=True):
    C.scene.collection.objects.link(o)
    if m: o.data.materials.append(m)
    if par: o.parent=par
    if smooth and o.type=='MESH':
        for p in o.data.polygons:p.use_smooth=True
    return o
def empty(loc=(0,0,0),par=None):
    o=D.objects.new('e',None);C.scene.collection.objects.link(o);o.location=loc;o.parent=par;return o
import bmesh
def box(size,loc,m,bev=.015,rot=(0,0,0),par=None,seg=3):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=size,verts=bm.verts)
    bev=min(bev,min(size)*.49)
    if bev>0:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=bev,segments=seg,affect='EDGES',profile=.5)
    me=D.meshes.new('b');bm.to_mesh(me);bm.free();o=D.objects.new('b',me);link(o,m,par);o.location=loc;o.rotation_euler=rot
    return o
def ball(r,loc,m,par=None,rot=(0,0,0),sub=4,seg=40):
    if not hasattr(r,'__len__'):r=(r,r,r)
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=1);bmesh.ops.scale(bm,vec=r,verts=bm.verts)
    me=D.meshes.new('s');bm.to_mesh(me);bm.free();o=D.objects.new('s',me);link(o,m,par);o.location=loc;o.rotation_euler=rot;return o
def cyl(r,h,loc,m,rot=(0,0,0),par=None,r2=None,bev=.006,seg=40):
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h)
    if bev:bmesh.ops.bevel(bm,geom=[e for e in bm.edges if len(e.link_faces)==2 and any(len(f.verts)>4 for f in e.link_faces)],offset=bev,segments=2,affect='EDGES')
    me=D.meshes.new('c');bm.to_mesh(me);bm.free();o=D.objects.new('c',me);link(o,m,par);o.location=loc;o.rotation_euler=rot;return o
def lathe(prof,m,loc=(0,0,0),par=None,sx=1,sy=1,seg=48,rot=(0,0,0)):
    # prof: [(r,z)] ; suave con catmull
    P=[];n=len(prof)
    for i in range(n-1):
        a,b_,c,d=[prof[max(0,min(n-1,j))] for j in(i-1,i,i+1,i+2)]
        for k in range(6):
            t=k/6;P.append(tuple(.5*((2*b_[q])+(-a[q]+c[q])*t+(2*a[q]-5*b_[q]+4*c[q]-d[q])*t*t+(-a[q]+3*b_[q]-3*c[q]+d[q])*t**3) for q in(0,1)))
    P.append(prof[-1]);vs=[];fs=[]
    for r,z in P:
        for s in range(seg):vs.append((max(r,.0004)*math.cos(2*math.pi*s/seg)*sx,max(r,.0004)*math.sin(2*math.pi*s/seg)*sy,z))
    for i in range(len(P)-1):
        for s in range(seg):a=i*seg+s;b_=i*seg+(s+1)%seg;fs.append((a,b_,b_+seg,a+seg))
    fs.append(tuple(reversed(range(seg))));fs.append(tuple(range((len(P)-1)*seg,len(P)*seg)))
    me=D.meshes.new('l');me.from_pydata(vs,[],fs);o=D.objects.new('l',me);link(o,m,par);o.location=loc;o.rotation_euler=rot;return o
def tube(pts,rad,m,par=None,order=3,res=16,rads=None,cap=True):
    cu=D.curves.new('t','CURVE');cu.dimensions='3D';cu.bevel_depth=rad;cu.bevel_resolution=8;cu.use_fill_caps=True;cu.resolution_u=res
    s=cu.splines.new('NURBS');s.points.add(len(pts)-1);s.order_u=min(order,len(pts));s.use_endpoint_u=True
    for i,p in enumerate(pts):s.points[i].co=(*p,1);s.points[i].radius=rads[i] if rads else 1
    o=D.objects.new('t',cu);C.scene.collection.objects.link(o);cu.materials.append(m);o.parent=par;return o
def blob(parts,m,vox=.012,par=None,smooth=6,loc=(0,0,0)):
    # une bolas (r,loc,rot) y mechones [(pts,rad,rads)] en una sola masa suave
    dg=[];
    for p in parts:
        if len(p)==3 and hasattr(p[0],'__len__') and hasattr(p[0][0],'__len__'):o=tube(p[0],p[1],m,rads=p[2])
        else:o=ball(p[0],p[1],m,rot=p[2] if len(p)>2 else (0,0,0),seg=24)
        dg.append(o)
    C.view_layer.update();dep=C.evaluated_depsgraph_get();bm=bmesh.new()
    for o in dg:
        me=D.meshes.new_from_object(o.evaluated_get(dep));me.transform(o.matrix_world);bm.from_mesh(me);D.objects.remove(o)
    me=D.meshes.new('bl');bm.to_mesh(me);bm.free();me.materials.clear();o=D.objects.new('bl',me);link(o,m)
    r=o.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=vox;r.use_smooth_shade=True
    s=o.modifiers.new('s','SMOOTH');s.iterations=smooth;s.factor=.5
    C.view_layer.update();me2=D.meshes.new_from_object(o.evaluated_get(C.evaluated_depsgraph_get()));o.modifiers.clear();o.data=me2
    for p in me2.polygons:p.use_smooth=True
    o.parent=par;o.location=loc;return o
def ik(s,h,a,b,pole):
    s,h=V(s),V(h);d=h-s;L=d.length;mx=(a+b)*.999
    if L>mx:h=s+d*(mx/L);d=h-s;L=mx
    u=d.normalized();x=(a*a-b*b+L*L)/(2*L);y=math.sqrt(max(0,a*a-x*x));p=V(pole);p=(p-u*p.dot(u));p=p.normalized() if p.length>1e-5 else V((0,0,1))
    return s+u*x+p*y*1.25,h
def smooth(x):x=max(0,min(1,x));return x*x*(3-2*x)
def keys(f,ks):
    if f<=ks[0][0]:return ks[0][1]
    for (a,x),(b,y) in zip(ks,ks[1:]):
        if f<=b:
            t=smooth((f-a)/(b-a));return tuple(p+(q-p)*t for p,q in zip(x,y)) if hasattr(x,'__len__') else x+(y-x)*t
    return ks[-1][1]
