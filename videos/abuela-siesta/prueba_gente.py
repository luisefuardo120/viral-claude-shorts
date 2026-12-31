import sys;sys.path.insert(0,'.')
from lib import *;reset()
from gente import *
a=nino();b=abuela();a.pose(1,(-.33,0,0),.25);b.pose(1,(.33,0,0),-.25)
box((6,6,.1),(0,0,-.05),mat('#d9cfc0',.7),0)
w=D.worlds.new('w');C.scene.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.7,.85,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.7
L=D.lights.new('s','SUN');L.energy=3.2;L.angle=.05;L.color=(1,.9,.76);o=D.objects.new('s',L);C.scene.collection.objects.link(o);o.rotation_euler=(.9,0,-.6)
c=D.cameras.new('c');o=D.objects.new('c',c);C.scene.collection.objects.link(o);C.scene.camera=o;o.location=(0,-3.4,.85);o.rotation_euler=(math.radians(86),0,0);c.lens=62
S=C.scene;S.render.engine='CYCLES';S.cycles.samples=24;S.cycles.use_denoising=True;S.render.resolution_x=900;S.render.resolution_y=1000;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.render.filepath='//out/gente.png';S.render.filepath=__import__('os').path.abspath('out/gente.png');bpy.ops.render.render(write_still=True)
