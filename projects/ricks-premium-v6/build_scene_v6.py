import bpy, json, math, os, random
from mathutils import Vector
random.seed(11)
BASE = os.environ.get("PROJECT_DIR") or os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("OUT", os.path.join(BASE, "still.png"))
RESX = int(os.environ.get("RESX", "1080")); SAMPLES = int(os.environ.get("SAMPLES", "32"))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True
sc.cycles.seed = 0; sc.cycles.use_animated_seed = False
sc.cycles.max_bounces = 6
sc.render.resolution_x = RESX; sc.render.resolution_y = RESX * 16 // 9
sc.render.filepath = OUT; sc.render.image_settings.file_format = 'PNG'
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'
sc.view_settings.exposure = float(os.environ.get("EXPOSURE", "0.15"))
# ---- FULL Poly Haven HDRI (CC0) 4K: asal sky + lighting + reflections ----
w = bpy.data.worlds.new("SkyHDRI"); sc.world = w; w.use_nodes = True
_wnt = w.node_tree
bg = _wnt.nodes["Background"]
_tc_w = _wnt.nodes.new("ShaderNodeTexCoord")
_map_w = _wnt.nodes.new("ShaderNodeMapping")
# sun u=0.595,v=0.766 (48deg uncha); rotation se suraj camera ke peeche-bayein,
# background sky saaf neela+badal, chehre roshan, parchhai dayein-peeche
_map_w.inputs["Rotation"].default_value = (0, 0, float(os.environ.get("HDRI_ROT", "2.45")))
_env = _wnt.nodes.new("ShaderNodeTexEnvironment")
_hdri_path = os.path.join(BASE, "assets", "hdri",
                          "kloofendal_48d_partly_cloudy_puresky_4k.hdr")
_env.image = bpy.data.images.load(_hdri_path)
_wnt.links.new(_tc_w.outputs["Generated"], _map_w.inputs["Vector"])
_wnt.links.new(_map_w.outputs["Vector"], _env.inputs["Vector"])
_wnt.links.new(_env.outputs["Color"], bg.inputs["Color"])
bg.inputs["Strength"].default_value = float(os.environ.get("HDRI_STRENGTH", "1.05"))

# ---------- materials ----------
def mat(name, c1, c2=None, rough=0.9, nscale=6.0, bump=0.3, detail=5.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    bs = m.node_tree.nodes["Principled BSDF"]; bs.inputs["Roughness"].default_value = rough
    if c2:
        tex = m.node_tree.nodes.new("ShaderNodeTexNoise")
        tex.inputs["Scale"].default_value = nscale; tex.inputs["Detail"].default_value = detail
        tex.inputs["Roughness"].default_value = 0.75
        r = m.node_tree.nodes.new("ShaderNodeValToRGB")
        r.color_ramp.elements[0].position = 0.25; r.color_ramp.elements[0].color = (*c1, 1)
        r.color_ramp.elements[1].position = 0.75; r.color_ramp.elements[1].color = (*c2, 1)
        m.node_tree.links.new(tex.outputs["Fac"], r.inputs["Fac"])
        m.node_tree.links.new(r.outputs["Color"], bs.inputs["Base Color"])
        b = m.node_tree.nodes.new("ShaderNodeBump"); b.inputs["Strength"].default_value = bump
        b.inputs["Distance"].default_value = 0.06
        m.node_tree.links.new(tex.outputs["Fac"], b.inputs["Height"])
        m.node_tree.links.new(b.outputs["Normal"], bs.inputs["Normal"])
    else:
        bs.inputs["Base Color"].default_value = (*c1, 1)
    return m

def wood_mat(name, c1, c2, scale=9.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; bs = nt.nodes["Principled BSDF"]; bs.inputs["Roughness"].default_value = 0.88
    tc = nt.nodes.new("ShaderNodeTexCoord")
    wave = nt.nodes.new("ShaderNodeTexWave"); wave.wave_type = 'BANDS'; wave.bands_direction = 'Z'
    wave.inputs["Scale"].default_value = scale*0.55; wave.inputs["Distortion"].default_value = 2.2
    wave.inputs["Detail"].default_value = 4.0
    noise = nt.nodes.new("ShaderNodeTexNoise"); noise.inputs["Scale"].default_value = 3.0
    mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'FLOAT'; mix.inputs[0].default_value = 0.78
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.3; ramp.color_ramp.elements[0].color = (*c1, 1)
    ramp.color_ramp.elements[1].position = 0.72; ramp.color_ramp.elements[1].color = (*c2, 1)
    nt.links.new(tc.outputs["Object"], wave.inputs["Vector"])
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])
    nt.links.new(wave.outputs["Fac"], mix.inputs[2]); nt.links.new(noise.outputs["Fac"], mix.inputs[3])
    nt.links.new(mix.outputs[0], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bs.inputs["Base Color"])
    b = nt.nodes.new("ShaderNodeBump"); b.inputs["Strength"].default_value = 0.35; b.inputs["Distance"].default_value = 0.04
    nt.links.new(wave.outputs["Fac"], b.inputs["Height"]); nt.links.new(b.outputs["Normal"], bs.inputs["Normal"])
    return m

dirt_m  = mat("dirt",  (0.075,0.038,0.014), (0.30,0.18,0.075), 0.97, 7.0, 0.5)
path_m  = mat("path",  (0.09,0.05,0.02),  (0.22,0.14,0.065),  0.97, 9.0, 0.45)
grass_m = mat("grass", (0.012,0.10,0.016), (0.05,0.30,0.05),  1.0, 5.0, 0.35)
hill_m  = mat("hill",  (0.016,0.13,0.04),  (0.07,0.34,0.09),  1.0, 2.2, 0.4)
leaf_m  = mat("leaf",  (0.008,0.09,0.014), (0.045,0.30,0.05), 1.0, 8.0, 0.4)
leaf2_m = mat("leaf2", (0.02,0.13,0.02),   (0.06,0.32,0.05),  1.0, 8.0, 0.4)
trunk_m = wood_mat("trunk", (0.05,0.025,0.01), (0.20,0.11,0.05), 7.0)
plank_m = wood_mat("plank", (0.20,0.075,0.03), (0.38,0.16,0.065), 11.0)      # barn red-brown
plank2_m= wood_mat("plank2",(0.22,0.09,0.035),(0.52,0.26,0.11), 11.0)
beam_m  = wood_mat("beam",  (0.07,0.035,0.014),(0.24,0.14,0.06), 9.0)
crate_m = wood_mat("crate", (0.30,0.18,0.08), (0.50,0.33,0.16), 10.0)
roof_m  = mat("roof",  (0.10,0.035,0.02), (0.30,0.11,0.05), 0.95, 14.0, 0.6)
stone_m = mat("stone", (0.05,0.05,0.055), (0.17,0.17,0.18), 0.95, 6.0, 0.4)
sack_m  = mat("sack",  (0.30,0.22,0.12),  (0.55,0.44,0.27), 1.0, 10.0, 0.35)
hay_m   = mat("hay",   (0.38,0.24,0.05),  (0.72,0.52,0.14), 1.0, 16.0, 0.5)
dark_m  = mat("dark",  (0.03,0.028,0.035), None, 0.6)
iron_m  = mat("iron",  (0.05,0.05,0.06),  (0.16,0.16,0.18), 0.55, 8.0, 0.2)
cream_m = mat("cream", (0.72,0.62,0.42),  (0.88,0.80,0.62), 0.9, 6.0, 0.15)
red_m   = mat("red",   (0.30,0.02,0.015), (0.55,0.06,0.04), 0.85, 6.0, 0.15)
cloud_m = mat("cloud", (0.80,0.84,0.92), None, 1.0)
_cb = cloud_m.node_tree.nodes["Principled BSDF"]
_cb.inputs["Emission Color"].default_value = (0.72,0.78,0.90,1); _cb.inputs["Emission Strength"].default_value = 0.38
cloudsh_m = mat("cloudsh", (0.42,0.48,0.62), None, 1.0)
glow_m = mat("window", (0.85,0.45,0.10), None, 0.4)
_gb = glow_m.node_tree.nodes["Principled BSDF"]
_gb.inputs["Emission Color"].default_value = (1.0,0.42,0.08,1); _gb.inputs["Emission Strength"].default_value = 1.5

# ---------- REAL Poly Haven PBR materials (CC0, downloaded subset) ----------
ASSETS = os.path.join(BASE, "assets")
def pbr_mat(name, asset, scale=0.35, tint=(1,1,1), rot_y=0.0, rough_mul=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; bs = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (scale, scale, scale)
    if rot_y: mp.inputs["Rotation"].default_value = (0, math.radians(rot_y), 0)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    def img(fname, srgb=True):
        n = nt.nodes.new("ShaderNodeTexImage")
        n.image = bpy.data.images.load(os.path.join(ASSETS, asset, fname))
        if not srgb: n.image.colorspace_settings.name = 'Non-Color'
        nt.links.new(mp.outputs["Vector"], n.inputs["Vector"])
        return n
    dif = img("Diffuse.jpg")
    if tint != (1,1,1):
        mix = nt.nodes.new("ShaderNodeMixRGB"); mix.blend_type = 'MULTIPLY'; mix.inputs["Fac"].default_value = 1.0
        mix.inputs["Color2"].default_value = (*tint, 1)
        nt.links.new(dif.outputs["Color"], mix.inputs["Color1"])
        nt.links.new(mix.outputs["Color"], bs.inputs["Base Color"])
    else:
        nt.links.new(dif.outputs["Color"], bs.inputs["Base Color"])
    nor = img("nor_gl.jpg", srgb=False)
    nm = nt.nodes.new("ShaderNodeNormalMap"); nm.inputs["Strength"].default_value = 0.85
    nt.links.new(nor.outputs["Color"], nm.inputs["Color"])
    nt.links.new(nm.outputs["Normal"], bs.inputs["Normal"])
    rgh = img("Rough.jpg", srgb=False)
    nt.links.new(rgh.outputs["Color"], bs.inputs["Roughness"])
    return m

dirt_m   = pbr_mat("dirt_ph",   "park_dirt",        0.30, (0.85,0.72,0.60))
path_m   = pbr_mat("path_ph",   "rocky_trail",      0.85, (0.88,0.80,0.70))
grass_m  = pbr_mat("grass_ph",  "sparse_grass",     0.25, (0.62,0.78,0.58))
hill_m   = pbr_mat("hill_ph",   "sparse_grass",     0.045,(0.55,0.75,0.55))
plank_m  = pbr_mat("plank_ph",  "weathered_planks", 0.42, (1.30,0.98,0.78), rot_y=90)
plank2_m = pbr_mat("plank2_ph", "weathered_planks", 0.42, (1.18,0.92,0.72), rot_y=90)
beam_m   = pbr_mat("beam_ph",   "rough_wood",       0.55, (0.62,0.48,0.38))
crate_m  = pbr_mat("crate_ph",  "rough_wood",       0.70, (1.05,0.88,0.68))
trunk_m  = pbr_mat("trunk_ph",  "rough_wood",       0.45, (0.55,0.42,0.34))
roof_m   = pbr_mat("roof_ph",   "reed_roof_04",     0.38, (0.80,0.55,0.42))
sack_m   = pbr_mat("sack_ph",   "hessian_230",      1.60, (1.25,1.12,0.92))

# ---------- geometry helpers ----------
def box(name, loc, dims, material, rot=(0,0,0), bevel=0.015):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot); o = bpy.context.object; o.name = name
    o.dimensions = dims; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material: o.data.materials.append(material)
    if bevel:
        bev = o.modifiers.new("bev", "BEVEL"); bev.width = min(bevel, min(dims)*0.2); bev.segments = 2; bev.show_viewport=False
    return o
def cyl(name, loc, radius, depth, material, rot=(0,0,0), verts=24):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name
    if material: o.data.materials.append(material)
    return o
def ball(name, loc, dims, material, jitter=0.0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=28, ring_count=14, location=loc)
    o = bpy.context.object; o.name = name; o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if jitter:
        for v in o.data.vertices:
            n = v.co.normalized()
            v.co += n * random.uniform(-jitter, jitter)
    bpy.ops.object.shade_smooth()
    if material: o.data.materials.append(material)
    return o
def cone(name, loc, r1, depth, material, rot=(0,0,0)):
    bpy.ops.mesh.primitive_cone_add(vertices=9, radius1=r1, radius2=0.0, depth=depth, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name
    if material: o.data.materials.append(material)
    return o

# (V6: coded sky/clouds hataye - asal HDRI sky hai)

# ---------- ground, yard, path ----------
bpy.ops.mesh.primitive_plane_add(size=90, location=(0,16,0))
bpy.context.object.data.materials.append(grass_m)
bpy.ops.mesh.primitive_circle_add(vertices=56, radius=6.4, fill_type='NGON', location=(0.1,1.0,0.015))
patch = bpy.context.object; patch.scale = (1.3,0.85,1); patch.data.materials.append(dirt_m)
# winding path: continuous ribbon mesh (no ellipse slab edges)
_pts=[]
for i in range(25):
    t=i/24.0
    _pts.append((0.62+t*0.95+math.sin(t*3.2)*0.20, -2.4+t*8.2))
_verts=[]; _faces=[]; _uvs=[]
for i,(px,py) in enumerate(_pts):
    t=i/24.0; half=0.60-0.16*t
    _verts += [(px-half,py,0.025),(px+half,py,0.025)]
    if i>0:
        a=(i-1)*2; _faces.append((a,a+1,a+3,a+2))
_pme=bpy.data.meshes.new("pathribbon"); _pme.from_pydata(_verts,[],_faces); _pme.update()
_uv=_pme.uv_layers.new(name="UV")
for loop in _pme.loops:
    v=_verts[loop.vertex_index]; _uv.data[loop.index].uv=((v[0]+2)/3.4,(v[1]+2.4)/3.4)
_path=bpy.data.objects.new("pathribbon",_pme); sc.collection.objects.link(_path)
_path.data.materials.append(path_m)
# stones / pebbles scatter
for i in range(150):
    x = random.uniform(-4.6,4.6); y = random.uniform(-2.2,4.6)
    if abs(x) < 1.9 and -0.6 < y < 1.5: continue
    s = random.uniform(0.025,0.085)
    st = ball("stone", (x,y,s*0.32), (s*2.1, s*1.7, s*0.85), stone_m, jitter=s*0.25)
    st.rotation_euler = (0,0,random.uniform(0,3.14))
# grass tufts (3-blade clusters) + flowers at edges/foreground
flower_cols = [(0.65,0.10,0.16),(0.85,0.55,0.06),(0.80,0.80,0.85),(0.55,0.20,0.55)]
flower_ms = [mat(f"fl{i}", c, None, 0.8) for i,c in enumerate(flower_cols)]
for i in range(60):
    x = random.uniform(-4.8,4.8); y = random.uniform(-2.4,5.2)
    if abs(x) < 2.0 and -0.8 < y < 1.7: continue
    if random.random() < 0.5:
        ball("flower", (x, y, 0.05), (0.035,0.035,0.03), random.choice(flower_ms))

# ---------- hills ----------
ball("hillL", (-11,26,-1.6), (24,11,8.5), hill_m, jitter=0.35)
ball("hillR", (12,29,-2.0),  (28,12,10),  hill_m, jitter=0.4)
ball("hillC", (0,34,-2.6),   (30,12,10.5), hill_m, jitter=0.4)

# ---------- barn (right-back) ----------
BX, BY = 2.35, 9.6
# front wall: individual vertical planks
for i in range(15):
    px = BX - 2.45 + i*0.35
    box(f"barnplank{i}", (px, BY, 1.55), (0.33, 0.14, 3.1), plank_m if i%2 else plank2_m, bevel=0.008)
# side wall (left, visible sliver) + back
box("barnside", (BX-2.55, BY+1.5, 1.55), (0.14, 3.0, 3.1), plank2_m)
box("barnsideR", (BX+2.55, BY+1.5, 1.55), (0.14, 3.0, 3.1), plank_m)
# gable triangle (prism via cone 4-sided squashed? use rotated box pair + triangle mesh)
verts = [(BX-2.55,BY-0.02,3.1),(BX+2.55,BY-0.02,3.1),(BX,BY-0.02,4.75),
         (BX-2.55,BY+0.14,3.1),(BX+2.55,BY+0.14,3.1),(BX,BY+0.14,4.75)]
faces = [(0,1,2),(5,4,3),(0,3,4,1),(1,4,5,2),(2,5,3,0)]
me = bpy.data.meshes.new("gable"); me.from_pydata(verts, [], faces); me.update()
gable = bpy.data.objects.new("gable", me); sc.collection.objects.link(gable)
gable.data.materials.append(plank2_m)
# roof slabs + shingle rows + ridge
for sgn in (-1,1):
    roof = box(f"roof{sgn}", (BX+sgn*1.42, BY+1.45, 4.02), (3.35, 3.9, 0.14), roof_m,
               rot=(0, math.radians(sgn*33), 0), bevel=0.01)
    for r in range(5):
        t = r/4.0
        box(f"shingle{sgn}_{r}", (BX+sgn*(2.62-t*2.35), BY+1.45, 3.28+t*1.52),
            (0.30, 3.92, 0.07), roof_m, rot=(0, math.radians(sgn*33), 0), bevel=0.005)
cyl("ridge", (BX, BY+1.45, 4.86), 0.11, 3.95, beam_m, rot=(math.radians(90),0,0))
# big double door with X braces + frame
for sgn in (-1,1):
    box(f"door{sgn}", (BX+sgn*0.62, BY-0.12, 1.12), (1.18, 0.10, 2.24), plank2_m, bevel=0.008)
    for ang in (52,-52):
        box(f"brace{sgn}_{ang}", (BX+sgn*0.62, BY-0.20, 1.12), (0.16, 0.05, 2.55), cream_m,
            rot=(0,math.radians(ang),0), bevel=0.005)
    box(f"doorrail{sgn}", (BX+sgn*0.62, BY-0.20, 2.14), (1.18, 0.05, 0.16), cream_m, bevel=0.005)
    box(f"doorrailb{sgn}", (BX+sgn*0.62, BY-0.20, 0.14), (1.18, 0.05, 0.16), cream_m, bevel=0.005)
box("doorframeT", (BX, BY-0.14, 2.32), (2.7, 0.12, 0.18), beam_m)
for sgn in (-1,1):
    box(f"doorframe{sgn}", (BX+sgn*1.30, BY-0.14, 1.16), (0.18, 0.12, 2.4), beam_m)
    cyl(f"handle{sgn}", (BX+sgn*0.16, BY-0.26, 1.12), 0.055, 0.05, iron_m, rot=(math.radians(90),0,0))
# warm windows with frames + cross bars
def window(x, z, wdt=0.72, hgt=0.92):
    box("winframe", (x, BY-0.13, z), (wdt+0.16, 0.10, hgt+0.16), cream_m, bevel=0.01)
    box("winglow", (x, BY-0.16, z), (wdt, 0.06, hgt), glow_m, bevel=0)
    box("winbarV", (x, BY-0.21, z), (0.06, 0.04, hgt), beam_m, bevel=0)
    box("winbarH", (x, BY-0.21, z), (wdt, 0.04, 0.06), beam_m, bevel=0)
    box("winsill", (x, BY-0.20, z-hgt/2-0.12), (wdt+0.3, 0.18, 0.09), beam_m)
window(BX-1.95, 2.05); window(BX+1.95, 2.05)
window(BX, 3.85, 0.62, 0.72)   # hay-loft window in gable
# hanging lantern by the door
cyl("lampArm", (BX-1.62, BY-0.42, 2.62), 0.03, 0.7, iron_m, rot=(math.radians(90),0,0))
box("lantern", (BX-1.62, BY-0.72, 2.34), (0.20,0.20,0.30), glow_m, bevel=0.01)
box("lanternTop", (BX-1.62, BY-0.72, 2.55), (0.28,0.28,0.07), iron_m)
lamp_data = bpy.data.lights.new("Lantern", "POINT"); lamp_data.energy = 14
lamp_data.color = (1.0, 0.62, 0.25); lamp_data.shadow_soft_size = 0.25
lamp = bpy.data.objects.new("Lantern", lamp_data); sc.collection.objects.link(lamp)
lamp.location = (BX-1.62, BY-0.85, 2.34)
# hay bales beside barn
for i,(hx,hy) in enumerate([(BX-3.15,BY-0.7),(BX-3.05,BY-0.65)]):
    cyl(f"hay{i}", (hx, hy, 0.42+i*0.78), 0.42, 0.85, hay_m, rot=(0,math.radians(90),0), verts=28)
    for off in (-0.25,0.25):
        bpy.ops.mesh.primitive_torus_add(major_radius=0.425, minor_radius=0.018,
            location=(hx+off, hy, 0.42+i*0.78), rotation=(0,math.radians(90),0))
        bpy.context.object.data.materials.append(beam_m)

# ---------- market stall (left-back) ----------
SX, SY = -3.05, 5.6
for dx,dy in [(-1.05,-0.55),(1.05,-0.55),(-1.05,0.55),(1.05,0.55)]:
    box("stallpost", (SX+dx, SY+dy, 1.05), (0.11,0.11,2.1), beam_m)
box("stallcounter", (SX, SY-0.35, 0.92), (2.5, 0.95, 0.12), crate_m)
box("stallfront", (SX, SY-0.78, 0.45), (2.5, 0.09, 0.9), plank2_m)
# striped awning, sloped
for i in range(8):
    box(f"awning{i}", (SX-1.19+i*0.34, SY-0.12, 2.32), (0.33, 1.85, 0.05),
        red_m if i%2 else cream_m, rot=(math.radians(-16),0,0), bevel=0.005)
# goods on counter: jars, bread-ish loaves, fruit piles
jar_ms = [mat("jarA",(0.45,0.12,0.05),None,0.35), mat("jarB",(0.08,0.25,0.30),None,0.35),
          mat("jarC",(0.55,0.35,0.08),None,0.35)]
for i in range(5):
    jx = SX-0.95+i*0.42
    cyl(f"jar{i}", (jx, SY-0.55, 1.14), 0.11, 0.32, jar_ms[i%3], verts=18)
    cyl(f"jarlid{i}", (jx, SY-0.55, 1.33), 0.12, 0.05, beam_m, verts=18)
for i in range(4):
    ball(f"loaf{i}", (SX-0.75+i*0.48, SY-0.08, 1.06), (0.42,0.24,0.20), hay_m, jitter=0.012)
fruit_ms = [mat("apple",(0.45,0.03,0.02),None,0.4), mat("orange",(0.70,0.28,0.02),None,0.5)]
for i in range(9):
    ball(f"fruit{i}", (SX+0.55+ (i%3)*0.17, SY-0.62+(i//3)*0.16, 1.05+(0.09 if i==4 else 0)),
         (0.15,0.15,0.14), fruit_ms[i%2])

# ---------- fence with gate ----------
for i in range(-7,8):
    x = i*0.82
    if -0.5 < x < 0.9: continue  # gate gap on the path
    box(f"post{i}", (x, 3.35, 0.58), (0.14,0.14,1.16), beam_m,
        rot=(0, math.radians(random.uniform(-2.5,2.5)), 0))
    cone(f"postcap{i}", (x, 3.35, 1.22), 0.13, 0.14, beam_m)
for z in (0.40, 0.84):
    box(f"railL{z}", (-3.15, 3.42, z), (5.3, 0.07, 0.17), crate_m)
    box(f"railR{z}", (3.55, 3.42, z), (5.1, 0.07, 0.17), crate_m)
# gate, ajar
gate = box("gate", (0.22, 3.12, 0.55), (1.15, 0.06, 0.95), plank2_m, rot=(0,0,math.radians(-28)))
for dz in (-0.32,0.32):
    box("gatebar", (0.22, 3.09, 0.55+dz), (1.15,0.05,0.13), cream_m, rot=(0,0,math.radians(-28)), bevel=0.005)

# ---------- trees with foliage clusters + apples ----------
def tree(x, y, s):
    cyl("trunk", (x,y,0.95*s), 0.17*s, 1.9*s, trunk_m, verts=14)
    for ang in (-32, 26):
        cyl("branch", (x+math.sin(math.radians(ang))*0.55*s, y, 1.95*s), 0.07*s, 1.25*s, trunk_m,
            rot=(0, math.radians(ang), 0), verts=10)
    blobs = [(0,2.85,1.55),(-0.95,2.35,1.1),(0.95,2.45,1.15),(-0.5,3.35,1.05),(0.55,3.4,1.0),(0,2.2,1.2)]
    for j,(dx,dz,ds) in enumerate(blobs):
        ball("foliage", (x+dx*s, y+random.uniform(-0.15,0.15)*s, dz*s),
             (ds*1.7*s, ds*1.45*s, ds*1.55*s), leaf_m if j%2 else leaf2_m, jitter=0.07*s)
    for i in range(10):
        a = random.uniform(0,6.28); rr = random.uniform(0.7,1.25)*s
        ball("apple", (x+math.cos(a)*rr, y-0.55*s, (2.75+random.uniform(-0.6,0.6))*s),
             (0.13*s,0.13*s,0.13*s), fruit_ms[0])
tree(-4.5, 6.8, 1.05); tree(4.9, 7.4, 1.15); tree(-6.2, 11, 1.5); tree(6.8, 12, 1.6)

# ---------- cart (right-mid) with spoked wheels, sacks, barrel ----------
CX, CY = 2.88, 1.65
box("cartbed", (CX, CY, 0.86), (1.55, 1.0, 0.10), crate_m, rot=(0,0,math.radians(-7)))
for i in range(4):
    box(f"cartplank{i}", (CX-0.58+i*0.39, CY, 0.93), (0.36, 1.02, 0.045), plank2_m,
        rot=(0,0,math.radians(-7)), bevel=0.005)
for sgn in (-1,1):
    box(f"cartside{sgn}", (CX, CY+sgn*0.5, 1.08), (1.55, 0.07, 0.42), plank_m, rot=(0,0,math.radians(-7)))
    # wheel: rim + hub + spokes
    wx, wy = CX+0.1, CY+sgn*0.62
    bpy.ops.mesh.primitive_torus_add(major_radius=0.52, minor_radius=0.055, location=(wx,wy,0.55),
                                     rotation=(math.radians(90),0,0))
    bpy.context.object.data.materials.append(beam_m)
    cyl("hub", (wx,wy,0.55), 0.11, 0.14, beam_m, rot=(math.radians(90),0,0))
    for k in range(6):
        cyl("spoke", (wx,wy,0.55), 0.028, 0.98, crate_m,
            rot=(0, math.radians(k*30), 0), verts=8)
    # handles toward camera-left
    cyl(f"handle{sgn}", (CX-1.05, CY+sgn*0.38, 0.62), 0.04, 1.15, beam_m,
        rot=(0, math.radians(72), 0), verts=10)
# sacks on cart + ground
def sack(x,y,z,s=1.0):
    ball("sack", (x,y,z+0.30*s), (0.62*s,0.55*s,0.72*s), sack_m, jitter=0.02)
    cone("sackknot", (x,y,z+0.72*s), 0.13*s, 0.24*s, sack_m)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.14*s, minor_radius=0.025*s, location=(x,y,z+0.62*s))
    bpy.context.object.data.materials.append(beam_m)
sack(CX-0.38, CY-0.12, 0.95, 0.95); sack(CX+0.34, CY+0.14, 0.95, 0.85); sack(CX+0.02, CY-0.05, 1.55, 0.8)
sack(1.72, 1.95, 0.0, 0.72)
# barrels (tapered look via 2 stacked cylinders + bands + lid)
def barrel(x,y,s=1.0):
    cyl("barrel", (x,y,0.44*s), 0.35*s, 0.88*s, crate_m, verts=26)
    ball("barrelbelly", (x,y,0.44*s), (0.76*s,0.76*s,0.80*s), crate_m)
    cyl("barrellid", (x,y,0.90*s), 0.33*s, 0.05*s, plank2_m, verts=26)
    for z in (0.14,0.46,0.78):
        bpy.ops.mesh.primitive_torus_add(major_radius=(0.365 if z==0.46 else 0.345)*s,
            minor_radius=0.024*s, location=(x,y,z*s))
        bpy.context.object.data.materials.append(iron_m)
barrel(-1.30, 1.12, 0.90); barrel(-1.72, 2.05, 0.82); barrel(3.05, 3.75, 0.92)
# crate stack left with cross battens
def crate(x,y,z,s,ang):
    box("crate", (x,y,z), (s,s,s), crate_m, rot=(0,0,math.radians(ang)))
    for dz in (-s*0.36, s*0.36):
        box("cratebat", (x, y-s*0.52, z+dz), (s*1.02, 0.04, s*0.16), beam_m,
            rot=(0,0,math.radians(ang)), bevel=0.005)
crate(-1.48, 2.7, 0.36, 0.72, 10); crate(-1.44, 2.65, 1.02, 0.60, -6); crate(2.95, 4.35, 0.33, 0.66, 14)
# firewood pile near fence right
for row in range(3):
    for i in range(4-row):
        cyl("log", (3.05+i*0.24+row*0.12, 2.55, 0.13+row*0.21), 0.105, 0.85, trunk_m,
            rot=(math.radians(90),0,0), verts=14)
# water trough left-mid
box("trough", (-2.35, 3.9, 0.26), (1.25, 0.5, 0.5), plank_m)
water_m = mat("water", (0.03,0.16,0.34), None, 0.12)
_wb = water_m.node_tree.nodes["Principled BSDF"]; _wb.inputs["Metallic"].default_value = 0.1
box("water", (-2.35, 3.9, 0.50), (1.12, 0.38, 0.04), water_m, bevel=0.01)

# ===== V4 CHARACTER/GUN REBUILD (Abid 2026-12-16) =====
import math as _m
from mathutils import Vector as _V, Quaternion as _Q, Matrix as _Mtx
_WORLD={}
FPS=24; TOTAL=600
sc.render.fps=FPS; sc.frame_start=1; sc.frame_end=TOTAL
sc.render.resolution_x=int(os.environ.get("RESX","720"))
sc.render.resolution_y=int(os.environ.get("RESX","720"))*16//9
sc.cycles.samples=int(os.environ.get("SAMPLES","16"))
sc.cycles.use_adaptive_sampling=True; sc.cycles.adaptive_threshold=0.08
sc.render.use_persistent_data=True
sc.render.image_settings.file_format='PNG'

def smat(name,color,rough=0.65,metal=0.0,emit=0.0,alpha=1.0):
    m=bpy.data.materials.new(name); m.use_nodes=True
    bs=m.node_tree.nodes["Principled BSDF"]
    bs.inputs["Base Color"].default_value=(*color,1)
    bs.inputs["Roughness"].default_value=rough
    bs.inputs["Metallic"].default_value=metal
    bs.inputs["Alpha"].default_value=alpha
    if emit:
        bs.inputs["Emission Color"].default_value=(*color,1)
        bs.inputs["Emission Strength"].default_value=emit
    if alpha<1: m.surface_render_method='DITHERED'
    return m
def fabric(name,c1,c2):
    return mat(name,c1,c2,0.92,14.0,0.18,6.0)
SKIN=smat("skin",(0.58,0.34,0.19),0.55)
SKIN_SH=smat("skin_sh",(0.46,0.25,0.13),0.6)
INK=smat("ink",(0.035,0.03,0.05),0.5)
WHITE=smat("white",(0.98,0.97,0.94),0.35)
HAIR=smat("hair",(0.035,0.02,0.01),0.75)
BEARD=smat("beard",(0.055,0.035,0.018),0.9)
CHEEK=smat("cheek",(0.92,0.55,0.45),0.7)
GOLD=smat("gold",(0.95,0.62,0.10),0.22,0.9,0.25)
STEEL=smat("steel",(0.16,0.18,0.22),0.32,0.85)
STEEL_D=smat("steel_d",(0.05,0.055,0.07),0.42,0.8)
BRASS=smat("brass",(0.72,0.45,0.14),0.3,0.9)
LENS=smat("lens",(0.05,0.25,0.45),0.08,0.2,0.35)
STOCK=wood_mat("rifle_stock",(0.16,0.06,0.02),(0.42,0.20,0.07),7.0)
LEATHER=smat("leather",(0.24,0.12,0.05),0.65)

def empty(name,loc,parent=None):
    o=bpy.data.objects.new(name,None); sc.collection.objects.link(o); o.location=loc
    _WORLD[id(o)]=_Mtx.Translation(loc)
    if parent:
        if id(parent) not in _WORLD: _WORLD[id(parent)]=parent.matrix_basis.copy()
        o.parent=parent
        o.matrix_parent_inverse=_WORLD[id(parent)].inverted()
    return o
def parent_to(o,parent):
    _WORLD[id(o)]=o.matrix_basis.copy()
    if parent:
        if id(parent) not in _WORLD: _WORLD[id(parent)]=parent.matrix_basis.copy()
        o.parent=parent
        o.matrix_parent_inverse=_WORLD[id(parent)].inverted()
    return o
def rbox(name,loc,dims,material,parent=None,rot=(0,0,0),bev=0.03):
    bpy.ops.mesh.primitive_cube_add(location=loc,rotation=rot); o=bpy.context.object; o.name=name
    o.dimensions=dims; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if material: o.data.materials.append(material)
    b=o.modifiers.new("bev","BEVEL"); b.width=min(bev,min(dims)*0.42); b.segments=4; b.show_viewport=False
    bpy.ops.object.shade_smooth()
    return parent_to(o,parent)
def ellipsoid(name,loc,dims,material,parent=None,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=20,location=loc,rotation=rot)
    o=bpy.context.object; o.name=name; o.dimensions=dims
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    bpy.ops.object.shade_smooth()
    if material: o.data.materials.append(material)
    return parent_to(o,parent)
def capsule(name,a,b,r1,r2,material,parent=None):
    """Tapered limb segment from a to b (world coords at build), origin at a."""
    a=_V(a); b=_V(b); d=b-a; L=d.length
    bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=r1,radius2=r2,depth=L,
        location=tuple(a+d/2))
    o=bpy.context.object; o.name=name
    o.rotation_mode='QUATERNION'
    o.rotation_quaternion=_V((0,0,1)).rotation_difference(d.normalized())
    bpy.ops.object.shade_smooth()
    if material: o.data.materials.append(material)
    # origin at a so rotation pivots at joint
    bpy.context.scene.cursor.location=tuple(a)
    bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
    return parent_to(o,parent)
def joint_ball(name,loc,r,material,parent=None,squash=1.0):
    return ellipsoid(name,loc,(r*2,r*2*squash,r*2),material,parent)
def torus(name,loc,maj,minr,material,parent=None,rot=(0,0,0),scale=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(major_segments=40,minor_segments=12,major_radius=maj,
        minor_radius=minr,location=loc,rotation=rot)
    o=bpy.context.object; o.name=name; o.scale=scale
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    bpy.ops.object.shade_smooth()
    if material: o.data.materials.append(material)
    return parent_to(o,parent)
def lathe(name,profile,loc,material,parent=None,depth_scale=0.62,seg=36):
    """profile: [(radius,z),...] bottom->top, spun around Z, squashed in Y."""
    verts=[]; faces=[]
    for r,z in profile:
        for i in range(seg):
            a=2*_m.pi*i/seg
            verts.append((loc[0]+r*_m.cos(a),loc[1]+r*depth_scale*_m.sin(a),loc[2]+z))
    for j in range(len(profile)-1):
        for i in range(seg):
            a=j*seg+i; b=j*seg+(i+1)%seg
            faces.append((a,b,b+seg,a+seg))
    me=bpy.data.meshes.new(name); me.from_pydata(verts,[],faces); me.update()
    o=bpy.data.objects.new(name,me); sc.collection.objects.link(o)
    bpy.context.view_layer.objects.active=o; o.select_set(True)
    bpy.ops.object.shade_smooth(); o.select_set(False)
    if material: o.data.materials.append(material)
    return parent_to(o,parent)
def curve_tube(name,points,radius,material,parent=None):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'
    cu.bevel_depth=radius; cu.bevel_resolution=4; cu.resolution_u=8
    sp=cu.splines.new('BEZIER'); sp.bezier_points.add(len(points)-1)
    for bp,p in zip(sp.bezier_points,points):
        bp.co=p; bp.handle_left_type=bp.handle_right_type='AUTO'
    o=bpy.data.objects.new(name,cu); sc.collection.objects.link(o)
    if material: o.data.materials.append(material)
    return parent_to(o,parent)

# ---------- HAND with fingers (palm + 4 fingers + thumb, curl animatable) ----------
def make_hand(name, wrist_loc, parent, s=1.0, mirror=1):
    """Hand local: wrist at origin, palm extends +Z (finger direction when open,
    pointing away from forearm), palm front faces -Y (camera). Fingers curl
    toward -Y..-Z around a grip. Returns dict with group + finger joints."""
    g=empty(name,wrist_loc,parent)
    wx,wy,wz=wrist_loc
    palm=rbox(name+"_palm",(wx,wy,wz+0.075*s),(0.17*s,0.075*s,0.19*s),SKIN,g,bev=0.035*s)
    ellipsoid(name+"_palmback",(wx,wy+0.03*s,wz+0.06*s),(0.16*s,0.09*s,0.17*s),SKIN,g)
    fingers=[]
    flen=[0.115,0.135,0.125,0.095]
    for i in range(4):
        fx=wx+mirror*(-0.063+i*0.042)*s
        base=empty(f"{name}_f{i}",(fx,wy-0.01*s,wz+0.165*s),g)
        L1=flen[i]*s; L2=L1*0.72
        capsule(f"{name}_f{i}a",(fx,wy-0.01*s,wz+0.165*s),(fx,wy-0.01*s,wz+0.165*s+L1),
                0.026*s,0.022*s,SKIN,base)
        joint_ball(f"{name}_f{i}k",(fx,wy-0.01*s,wz+0.165*s+L1),0.019*s,SKIN,base)
        tip=empty(f"{name}_f{i}t",(fx,wy-0.01*s,wz+0.165*s+L1),base)
        capsule(f"{name}_f{i}b",(fx,wy-0.01*s,wz+0.165*s+L1),(fx,wy-0.01*s,wz+0.165*s+L1+L2),
                0.021*s,0.016*s,SKIN,tip)
        ellipsoid(f"{name}_f{i}tip",(fx,wy-0.01*s,wz+0.165*s+L1+L2),(0.028*s,0.028*s,0.034*s),SKIN,tip)
        # fingernail
        rbox(f"{name}_f{i}nail",(fx,wy+0.012*s,wz+0.165*s+L1+L2*0.55),(0.024*s,0.008*s,0.04*s),
             smat(name+"_nail",(0.96,0.85,0.78),0.35),tip,bev=0.004)
        fingers.append((base,tip))
    # thumb on inner side
    tx=wx+mirror*0.095*s
    tbase=empty(name+"_thumb",(tx,wy-0.02*s,wz+0.045*s),g)
    capsule(name+"_tha",(tx,wy-0.02*s,wz+0.045*s),(tx+mirror*0.045*s,wy-0.035*s,wz+0.13*s),
            0.024*s,0.020*s,SKIN,tbase)
    ttip=empty(name+"_thumbt",(tx+mirror*0.045*s,wy-0.035*s,wz+0.13*s),tbase)
    capsule(name+"_thb",(tx+mirror*0.045*s,wy-0.035*s,wz+0.13*s),
            (tx+mirror*0.055*s,wy-0.045*s,wz+0.21*s),0.019*s,0.015*s,SKIN,ttip)
    return {"group":g,"fingers":fingers,"thumb":(tbase,ttip),"s":s}

def set_curl(hand,curl,thumb_curl=None):
    """curl 0=open .. 1=tight grip. Fingers rotate around X (toward camera -Y)."""
    if thumb_curl is None: thumb_curl=curl
    for i,(base,tip) in enumerate(hand["fingers"]):
        stagger=1.0-0.06*i
        base.rotation_euler=(curl*1.85*stagger,0,0)
        tip.rotation_euler=(curl*1.55*stagger,0,0)
    tb,tt=hand["thumb"]
    tb.rotation_euler=(thumb_curl*0.9,0,-thumb_curl*0.55)
    tt.rotation_euler=(thumb_curl*1.1,0,0)

def key_hand(hand,f):
    for base,tip in hand["fingers"]:
        base.keyframe_insert("rotation_euler",frame=f)
        tip.keyframe_insert("rotation_euler",frame=f)
    hand["thumb"][0].keyframe_insert("rotation_euler",frame=f)
    hand["thumb"][1].keyframe_insert("rotation_euler",frame=f)

# ---------- ARM: shoulder -> elbow -> wrist, sleeve volume, clear attach ----------
def make_arm(name, shoulder, parent, coat_m, s=1.0, mirror=1):
    sx,sy,sz=shoulder
    sh=empty(name+"_sh",shoulder,parent)
    # shoulder pad / deltoid in coat fabric - arm visibly grows out of torso
    ellipsoid(name+"_deltoid",(sx,sy,sz+0.02*s),(0.30*s,0.30*s,0.34*s),coat_m,sh)
    elbow_loc=(sx+mirror*0.10*s,sy,sz-0.44*s)
    # upper arm sleeve, tapered, slight outward rest angle
    capsule(name+"_upper",(sx,sy,sz-0.02*s),elbow_loc,0.115*s,0.088*s,coat_m,sh)
    el=empty(name+"_el",elbow_loc,sh)
    joint_ball(name+"_elbowball",elbow_loc,0.088*s,coat_m,el)
    wrist_loc=(elbow_loc[0]+mirror*0.03*s,sy,elbow_loc[2]-0.42*s)
    capsule(name+"_fore",elbow_loc,wrist_loc,0.082*s,0.058*s,coat_m,el)
    # cuff ring at wrist
    torus(name+"_cuff",(wrist_loc[0],sy,wrist_loc[2]+0.045*s),0.066*s,0.028*s,
          smat(name+"_cuffm",(0.92,0.88,0.78),0.8),el,rot=(0,0,0))
    hand=make_hand(name+"_hand",wrist_loc,el,s=s,mirror=mirror)
    return {"sh":sh,"el":el,"hand":hand,"shoulder":shoulder,"L1":0.45*s,"L2":0.43*s,"s":s}

def solve_arm(arm,target,elbow_bend=1.0):
    """2-bone IK in XZ plane (y kept at shoulder depth). target world-ish
    (relative to character root origin at build pose). Sets sh/el rotation Y."""
    sx,sy,sz=arm["shoulder"]; tx,tz=target[0],target[2]
    dx,dz=tx-sx,tz-sz; dist=max(0.12,min(_m.hypot(dx,dz),arm["L1"]+arm["L2"]-0.02))
    # angle of target from straight-down, rotation around Y: +rot swings arm toward +X?
    # arm rest direction is -Z with slight +mirror X; rotation_euler Y positive
    # rotates -Z toward -X... verify: R_y(th) applied to (0,0,-1) = (-sin? ) ->
    # x' = -sin(th)*-1? Use formula x'=-(-1)sin? Blender R_y: x'=x cos+z sin, z'=-x sin+z cos
    # for (0,0,-1): x'=-sin(th), z'=-cos(th). So th = -asin(dx/dist) direction.
    base_ang=_m.atan2(-dx,-dz)  # rotation Y pointing arm at target
    cos_el=(arm["L1"]**2+arm["L2"]**2-dist**2)/(2*arm["L1"]*arm["L2"])
    cos_el=max(-1,min(1,cos_el)); elbow_ang=_m.pi-_m.acos(cos_el)
    cos_sh=(arm["L1"]**2+dist**2-arm["L2"]**2)/(2*arm["L1"]*dist)
    cos_sh=max(-1,min(1,cos_sh)); sh_off=_m.acos(cos_sh)
    arm["sh"].rotation_euler=(0,base_ang+elbow_bend*sh_off,0)
    arm["el"].rotation_euler=(0,-elbow_bend*elbow_ang,0)
    return dist

# ---------- HEAD: 3D bean head, face features, expressions ----------
def make_face(name,center,parent,s,expr,hero=True):
    cx,cy,cz=center; fy=cy-0.255*s
    g=empty(name,center,parent)
    def eye(ex,open_=1.0,wink=False):
        if wink:
            curve_tube(name+"_wink",[(ex-0.055*s,fy,cz+0.07*s),(ex,fy-0.012*s,cz+0.045*s),
                       (ex+0.055*s,fy,cz+0.07*s)],0.016*s,INK,g)
        else:
            ellipsoid(name+"_eye",(ex,fy,cz+0.075*s),(0.085*s,0.045*s,0.115*s*open_),INK,g)
            ellipsoid(name+"_glint",(ex-0.018*s,fy-0.035*s,cz+0.105*s),(0.028*s,0.02*s,0.028*s),WHITE,g)
    def brow(ex,ang):
        capsule(name+"_brow",(ex-0.075*s,fy-0.01*s,cz+0.20*s+ang*s),
                (ex+0.075*s,fy-0.01*s,cz+0.20*s-ang*s),0.020*s,0.016*s,HAIR,g)
    # nose + cheeks + ears shared feel
    ellipsoid(name+"_nose",(cx,fy-0.035*s,cz-0.015*s),(0.075*s,0.09*s,0.11*s),SKIN_SH,g)
    for sgn in (-1,1):
        ellipsoid(name+"_cheek",(cx+sgn*0.24*s,fy+0.015*s,cz-0.06*s),(0.13*s,0.035*s,0.075*s),CHEEK,g)
    if expr=="smirk":
        eye(cx-0.16*s); eye(cx+0.16*s); brow(cx-0.16*s,0.015); brow(cx+0.16*s,-0.03)
        curve_tube(name+"_mouth",[(cx-0.13*s,fy,cz-0.17*s),(cx+0.02*s,fy-0.02*s,cz-0.20*s),
                   (cx+0.17*s,fy,cz-0.13*s)],0.018*s,INK,g)
    elif expr=="grin":
        eye(cx-0.16*s,0.55); eye(cx+0.16*s,0.55); brow(cx-0.16*s,0.03); brow(cx+0.16*s,0.03)
        ellipsoid(name+"_mouth",(cx,fy,cz-0.18*s),(0.24*s,0.05*s,0.15*s),smat(name+"_mo",(0.35,0.08,0.07),0.5),g)
        rbox(name+"_teeth",(cx,fy-0.028*s,cz-0.135*s),(0.19*s,0.03*s,0.055*s),WHITE,g,bev=0.01)
    elif expr=="aim":
        eye(cx-0.16*s,0.4); eye(cx+0.16*s,0.75); brow(cx-0.16*s,-0.05); brow(cx+0.16*s,-0.06)
        curve_tube(name+"_mouth",[(cx-0.11*s,fy,cz-0.19*s),(cx+0.11*s,fy,cz-0.19*s)],0.017*s,INK,g)
    elif expr=="wink":
        eye(cx-0.16*s); eye(cx+0.16*s,wink=True); brow(cx-0.16*s,0.02); brow(cx+0.16*s,0.045)
        curve_tube(name+"_mouth",[(cx-0.14*s,fy,cz-0.15*s),(cx,fy-0.02*s,cz-0.205*s),
                   (cx+0.15*s,fy,cz-0.14*s)],0.018*s,INK,g)
    elif expr=="laugh":
        eye(cx-0.16*s,wink=True); eye(cx+0.16*s,wink=True); brow(cx-0.16*s,0.045); brow(cx+0.16*s,0.045)
        ellipsoid(name+"_mouth",(cx,fy,cz-0.19*s),(0.27*s,0.06*s,0.20*s),smat(name+"_mo",(0.38,0.09,0.08),0.5),g)
        rbox(name+"_teeth",(cx,fy-0.035*s,cz-0.125*s),(0.21*s,0.03*s,0.06*s),WHITE,g,bev=0.01)
        ellipsoid(name+"_tongue",(cx,fy-0.03*s,cz-0.245*s),(0.13*s,0.035*s,0.07*s),
                  smat(name+"_tg",(0.85,0.42,0.45),0.5),g)
    elif expr=="shock":
        eye(cx-0.16*s,1.25); eye(cx+0.16*s,1.25); brow(cx-0.16*s,0.06); brow(cx+0.16*s,0.06)
        ellipsoid(name+"_mouth",(cx,fy,cz-0.20*s),(0.13*s,0.055*s,0.19*s),smat(name+"_mo",(0.35,0.08,0.07),0.5),g)
    elif expr=="angry":
        eye(cx-0.16*s,0.7); eye(cx+0.16*s,0.7); brow(cx-0.16*s,-0.07); brow(cx+0.16*s,-0.07)
        curve_tube(name+"_mouth",[(cx-0.12*s,fy,cz-0.22*s),(cx,fy-0.015*s,cz-0.165*s),
                   (cx+0.12*s,fy,cz-0.22*s)],0.018*s,INK,g)
    elif expr=="dead":
        eye(cx-0.16*s,0.35); eye(cx+0.16*s,0.35); brow(cx-0.16*s,0.0); brow(cx+0.16*s,0.0)
        curve_tube(name+"_mouth",[(cx-0.10*s,fy,cz-0.20*s),(cx+0.10*s,fy,cz-0.20*s)],0.016*s,INK,g)
    return g

def make_hat(name,loc,parent,s=1.0,crown=(0.42,0.25,0.10),band=(0.20,0.10,0.04),hole=False):
    g=empty(name,loc,parent); x,y,z=loc
    cm=smat(name+"_crown",crown,0.8); bm=smat(name+"_band",band,0.7)
    # brim: flattened torus + disc, slight curl via scaled torus
    torus(name+"_brim",(x,y,z),0.40*s,0.085*s,cm,g,scale=(1.18,0.92,0.38))
    bpy.ops.mesh.primitive_cylinder_add(vertices=36,radius=0.46*s,depth=0.035*s,location=(x,y,z+0.01*s))
    br=bpy.context.object; br.name=name+"_brimdisc"; br.scale=(1.18,0.92,1)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    br.data.materials.append(cm); parent_to(br,g)
    # crown tapered with dented top
    bpy.ops.mesh.primitive_cone_add(vertices=36,radius1=0.30*s,radius2=0.255*s,depth=0.34*s,
        location=(x,y,z+0.19*s))
    cr=bpy.context.object; cr.name=name+"_crownmesh"; cr.scale=(1.05,0.9,1)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    bpy.ops.object.shade_smooth(); cr.data.materials.append(cm); parent_to(cr,g)
    ellipsoid(name+"_dent",(x,y,z+0.365*s),(0.34*s,0.28*s,0.07*s),cm,g)
    torus(name+"_bandmesh",(x,y,z+0.075*s),0.305*s,0.038*s,bm,g,scale=(1.05,0.9,0.75))
    if hole:
        ellipsoid(name+"_hole",(x+0.16*s,y-0.20*s,z+0.22*s),(0.09*s,0.05*s,0.09*s),INK,g)
        torus(name+"_holerim",(x+0.16*s,y-0.225*s,z+0.22*s),0.045*s,0.012*s,
              smat(name+"_scorch",(0.08,0.05,0.03),0.9),g,rot=(_m.radians(90),0,0))
    return g

# ---------- BODY: volume torso, clothes detail, legs, boots ----------
STYLES={
 "hero":  dict(coat=(0.40,0.045,0.035),coat2=(0.27,0.03,0.025),shirt=(0.94,0.88,0.72),
               pants=(0.16,0.20,0.34),trim=(0.85,0.62,0.18)),
 "mocker":dict(coat=(0.05,0.22,0.45),coat2=(0.03,0.14,0.32),shirt=(0.92,0.90,0.84),
               pants=(0.30,0.20,0.12),trim=(0.80,0.55,0.16)),
 "teal":  dict(coat=(0.06,0.42,0.40),coat2=(0.04,0.30,0.29),shirt=(0.90,0.86,0.74),
               pants=(0.25,0.18,0.12),trim=(0.75,0.52,0.16)),
 "purple":dict(coat=(0.42,0.20,0.52),coat2=(0.30,0.13,0.40),shirt=(0.92,0.88,0.80),
               pants=(0.20,0.16,0.26),trim=(0.80,0.60,0.20)),
}
def make_char(name,x,y,s,style,exprs,hat=None,beard=False):
    st=STYLES[style]
    coat_m=fabric(name+"_coat",st["coat"],st["coat2"])
    coat2_m=fabric(name+"_coat2",st["coat2"],st["coat"])
    shirt_m=fabric(name+"_shirt",st["shirt"],tuple(c*0.88 for c in st["shirt"]))
    pants_m=fabric(name+"_pants",st["pants"],tuple(c*0.75 for c in st["pants"]))
    trim_m=smat(name+"_trim",st["trim"],0.35,0.55)
    root=empty(name,(x,y,0))
    # legs: trouser thigh+shin volume, boots
    for sgn in (-1,1):
        hip=(x+sgn*0.16*s,y,0.86*s); knee=(x+sgn*0.19*s,y-0.01*s,0.48*s); ank=(x+sgn*0.20*s,y,0.13*s)
        capsule(name+"_thigh",hip,knee,0.135*s,0.105*s,pants_m,root)
        capsule(name+"_shin",knee,ank,0.10*s,0.075*s,pants_m,root)
        joint_ball(name+"_knee",knee,0.10*s,pants_m,root)
        # boot: shaft + foot + toe + heel + sole
        capsule(name+"_bootshaft",(ank[0],y,0.30*s),ank,0.085*s,0.078*s,LEATHER,root)
        rbox(name+"_boot",(ank[0],y-0.09*s,0.055*s),(0.16*s,0.34*s,0.11*s),LEATHER,root,bev=0.04*s)
        ellipsoid(name+"_toe",(ank[0],y-0.25*s,0.055*s),(0.155*s,0.14*s,0.10*s),LEATHER,root)
        rbox(name+"_sole",(ank[0],y-0.10*s,0.012*s),(0.17*s,0.38*s,0.025*s),INK,root,bev=0.01)
    # torso lathe: hips -> belly -> chest -> shoulders -> neck base
    torso_e=empty(name+"_torsoE",(x,y,0.80*s),root)
    profile=[(0.30*s,0.0),(0.345*s,0.14*s),(0.365*s,0.34*s),(0.35*s,0.55*s),
             (0.365*s,0.74*s),(0.34*s,0.88*s),(0.26*s,0.98*s),(0.15*s,1.04*s)]
    lathe(name+"_torso",profile,(x,y,0.80*s),coat_m,torso_e,depth_scale=0.66)
    # coat skirt flare at bottom
    lathe(name+"_skirt",[(0.375*s,0.0),(0.35*s,0.16*s)],(x,y,0.74*s),coat2_m,torso_e,depth_scale=0.66)
    # shirt front V + lapels
    rbox(name+"_shirtfront",(x,y-0.215*s,1.52*s),(0.26*s,0.07*s,0.52*s),shirt_m,torso_e,
         rot=(_m.radians(-6),0,0),bev=0.03*s)
    for sgn in (-1,1):
        rbox(name+"_lapel",(x+sgn*0.17*s,y-0.225*s,1.56*s),(0.15*s,0.055*s,0.46*s),coat2_m,torso_e,
             rot=(_m.radians(-6),0,_m.radians(sgn*14)),bev=0.025*s)
        # coat front panel edge
        capsule(name+"_panel",(x+sgn*0.24*s,y-0.20*s,1.72*s),(x+sgn*0.27*s,y-0.19*s,1.02*s),
                0.035*s,0.04*s,coat2_m,torso_e)
    # buttons down front
    for i in range(4):
        ellipsoid(name+"_btn",(x+0.085*s,y-0.245*s,(1.62-i*0.17)*s),(0.045*s,0.03*s,0.045*s),trim_m,torso_e)
    # pocket + flap
    rbox(name+"_pocket",(x-0.20*s,y-0.205*s,1.18*s),(0.17*s,0.05*s,0.16*s),coat2_m,torso_e,bev=0.02*s)
    rbox(name+"_pocketflap",(x-0.20*s,y-0.22*s,1.28*s),(0.18*s,0.045*s,0.06*s),coat_m,torso_e,bev=0.015*s)
    # belt + buckle
    torus(name+"_belt",(x,y,0.97*s),0.345*s,0.05*s,LEATHER,torso_e,scale=(1,0.66,0.8))
    rbox(name+"_buckle",(x,y-0.245*s,0.97*s),(0.15*s,0.04*s,0.11*s),trim_m,torso_e,bev=0.015*s)
    rbox(name+"_bucklein",(x,y-0.262*s,0.97*s),(0.09*s,0.02*s,0.06*s),LEATHER,torso_e,bev=0.01*s)
    # neck + collar
    capsule(name+"_neck",(x,y,1.78*s),(x,y,1.94*s),0.11*s,0.10*s,SKIN,torso_e)
    torus(name+"_collar",(x,y,1.84*s),0.17*s,0.055*s,coat2_m,torso_e,scale=(1,0.75,0.7))
    # arms from shoulders
    arms={}
    for side,sgn in (("L",-1),("R",1)):
        arms[side]=make_arm(name+f"_arm{side}",(x+sgn*0.335*s,y-0.02*s,1.66*s),root,coat_m,s=s,mirror=sgn)
    # head
    head_e=empty(name+"_headE",(x,y,2.14*s),root)
    ellipsoid(name+"_head",(x,y,2.14*s),(0.84*s,0.58*s,0.86*s),SKIN,head_e)
    # jaw/chin volume
    ellipsoid(name+"_jaw",(x,y-0.06*s,1.86*s),(0.62*s,0.46*s,0.42*s),SKIN,head_e)
    for sgn in (-1,1):
        ellipsoid(name+"_ear",(x+sgn*0.43*s,y,2.12*s),(0.09*s,0.07*s,0.16*s),SKIN,head_e)
    # hair cap + fringe
    ellipsoid(name+"_hair",(x,y+0.05*s,2.42*s),(0.87*s,0.60*s,0.48*s),HAIR,head_e)
    rbox(name+"_fringe",(x,y-0.24*s,2.42*s),(0.72*s,0.10*s,0.16*s),HAIR,head_e,bev=0.05*s)
    if beard:
        ellipsoid(name+"_beard",(x,y-0.10*s,1.76*s),(0.58*s,0.36*s,0.30*s),BEARD,head_e)
        ellipsoid(name+"_moustache",(x,y-0.29*s,1.99*s),(0.28*s,0.07*s,0.065*s),BEARD,head_e)
    faces={}
    for e in exprs:
        faces[e]=make_face(name+f"_face_{e}",(x,y,2.14*s),head_e,s,e)
    hat_o=None
    if hat:
        hat_o=make_hat(name+"_hat",(x,y,2.52*s),head_e,s=s,**hat)
    return {"root":root,"torso":torso_e,"arms":arms,"head_e":head_e,"faces":faces,
            "hat":hat_o,"x":x,"y":y,"s":s}

# ---------- RIFLE: asal detailed, built along +X, origin at trigger grip ----------
def make_rifle(name,loc,parent):
    g=empty(name,loc,parent); x,y,z=loc
    # wooden stock: butt + grip neck + forend (profile boxes/capsules, wood grain)
    rbox(name+"_butt",(x-0.52,y,z-0.10),(0.42,0.085,0.30),STOCK,g,rot=(0,_m.radians(18),0),bev=0.035)
    rbox(name+"_buttplate",(x-0.71,y,z-0.17),(0.05,0.09,0.32),STEEL_D,g,rot=(0,_m.radians(18),0),bev=0.015)
    capsule(name+"_gripneck",(x-0.34,y,z-0.02),(x-0.05,y,z+0.02),0.055,0.05,STOCK,g)
    rbox(name+"_forend",(x+0.42,y,z+0.015),(0.78,0.095,0.13),STOCK,g,bev=0.04)
    for i in range(4):  # grip checkering grooves on forend
        torus(name+"_groove",(x+0.20+i*0.15,y,z+0.015),0.068,0.008,STEEL_D,g,
              rot=(0,_m.radians(90),0),scale=(1,1,0.85))
    # receiver + bolt + magazine
    rbox(name+"_receiver",(x+0.02,y,z+0.085),(0.34,0.085,0.13),STEEL,g,bev=0.025)
    capsule(name+"_bolt",(x-0.02,y-0.05,z+0.10),(x-0.10,y-0.13,z+0.05),0.022,0.02,STEEL,g)
    joint_ball(name+"_boltknob",(x-0.11,y-0.14,z+0.045),0.037,STEEL_D,g)
    rbox(name+"_magazine",(x+0.13,y,z-0.075),(0.16,0.07,0.17),STEEL_D,g,rot=(0,_m.radians(-10),0),bev=0.02)
    # barrel + muzzle + front sight
    capsule(name+"_barrel",(x+0.16,y,z+0.105),(x+1.02,y,z+0.105),0.030,0.026,STEEL,g)
    capsule(name+"_muzzle",(x+1.02,y,z+0.105),(x+1.14,y,z+0.105),0.040,0.040,STEEL_D,g)
    for i in range(3):
        torus(name+"_muzslot",(x+1.045+i*0.04,y,z+0.105),0.041,0.007,INK,g,rot=(0,_m.radians(90),0))
    rbox(name+"_frontsight",(x+0.94,y,z+0.17),(0.035,0.03,0.09),STEEL_D,g,bev=0.008)
    joint_ball(name+"_sightbead",(x+0.94,y,z+0.225),0.018,BRASS,g)
    # scope: tube, bells, mounts, lens
    capsule(name+"_scope",(x-0.16,y,z+0.27),(x+0.30,y,z+0.27),0.042,0.042,STEEL_D,g)
    capsule(name+"_scopebell",(x+0.30,y,z+0.27),(x+0.40,y,z+0.27),0.042,0.062,STEEL_D,g)
    capsule(name+"_scopeeye",(x-0.16,y,z+0.27),(x-0.24,y,z+0.27),0.042,0.052,STEEL_D,g)
    bpy.ops.mesh.primitive_circle_add(vertices=24,radius=0.052,fill_type='NGON',
        location=(x+0.405,y,z+0.27),rotation=(0,_m.radians(90),0))
    lens=bpy.context.object; lens.name=name+"_lens"; lens.data.materials.append(LENS); parent_to(lens,g)
    for mx in (-0.08,0.20):
        rbox(name+"_mount",(x+mx,y,z+0.195),(0.05,0.045,0.09),STEEL_D,g,bev=0.01)
        torus(name+"_ring",(x+mx,y,z+0.27),0.047,0.011,STEEL,g,rot=(0,_m.radians(90),0))
    cyl(name+"_turret",(x+0.05,y,z+0.345),0.035,0.055,STEEL_D,verts=18)
    parent_to(bpy.context.object,g)
    # trigger guard + trigger (finger will sit here)
    torus(name+"_guard",(x-0.015,y,z-0.055),0.075,0.013,STEEL,g,rot=(0,0,0),scale=(1.25,0.55,1))
    capsule(name+"_trigger",(x-0.03,y,z+0.01),(x-0.045,y,z-0.075),0.011,0.009,STEEL_D,g)
    # sling
    curve_tube(name+"_sling",[(x-0.55,y+0.03,z-0.22),(x-0.05,y+0.05,z-0.42),(x+0.62,y+0.03,z-0.10)],
               0.016,LEATHER,g)
    return g

# ---------- CAST ----------
print("CAST hero start",flush=True)
hero=make_char("hero",-0.85,0.0,1.04,"hero",["smirk","grin","aim","wink"],beard=True)
print("CAST mocker start",flush=True)
mocker=make_char("mocker",0.98,0.05,1.0,"mocker",["laugh","shock","angry","dead"],
                 hat=dict(crown=(0.55,0.38,0.16),band=(0.62,0.14,0.10)))
print("CAST crowd start",flush=True)
crowd1=make_char("crowd1",-0.02,1.85,0.80,"teal",["laugh","shock","grin"],
                 hat=dict(crown=(0.78,0.60,0.28),band=(0.65,0.16,0.12)))
crowd2=make_char("crowd2",2.02,2.05,0.76,"purple",["laugh","shock","grin"])
print("CAST rifle start",flush=True)
rifle=make_rifle("rifle",(-0.45,-0.32,1.18),None)
# muzzle flash: emissive core + spikes
flash=empty("flash",(0.62,-0.32,1.63),rifle)
# note: flash empty parented with world loc; children built around rifle-local muzzle
FLASH_M=smat("flashm",(1.0,0.72,0.25),0.4,0,2.2)
ellipsoid("flashcore",(0.70,-0.32,1.63),(0.34,0.20,0.20),FLASH_M,flash)
for i,ang in enumerate((0,55,-55,110,-110)):
    capsule(f"flashspike{i}",(0.66,-0.32,1.63),
            (0.66+0.42*_m.cos(_m.radians(ang)),-0.32,1.63+0.42*_m.sin(_m.radians(ang))),
            0.045,0.004,FLASH_M,flash)
# tossed hat + mocker falling hat (3D)
hero_hat=make_hat("herohat",(-1.25,-0.28,1.15),None,s=1.0,
                  crown=(0.45,0.27,0.11),band=(0.22,0.11,0.05))
hero_hat_hole=make_hat("herohat_hole",(-1.25,-0.28,1.15),None,s=1.0,
                       crown=(0.45,0.27,0.11),band=(0.22,0.11,0.05),hole=True)
mocker_hat_hole=make_hat("mockerhat_hole",(0.98,-0.02,2.52),None,s=1.0,
                         crown=(0.55,0.38,0.16),band=(0.62,0.14,0.10),hole=True)
# bullet / trail / shell / coin / smoke
bullet=ellipsoid("bullet",(0,-0.34,2.0),(0.24,0.070,0.070),BRASS)
cone_tip=capsule("bullettip",(0.07,-0.34,2.0),(0.16,-0.34,2.0),0.026,0.002,BRASS,bullet)
trail_m=smat("trail",(1.0,0.85,0.45),1,0,0.8,alpha=0.20)
trail=capsule("trail",(-0.55,-0.35,2.0),(0,-0.35,2.0),0.008,0.045,trail_m)
shell=cyl("shell",(-0.28,-0.42,1.95),0.030,0.10,BRASS,verts=14)
bpy.ops.mesh.primitive_cylinder_add(vertices=32,radius=0.085,depth=0.022,location=(0.5,-0.45,2.6))
coin=bpy.context.object; coin.name="coin"; coin.rotation_euler=(_m.radians(90),0,0)
coin.data.materials.append(GOLD)
torus("coinrim",(0.5,-0.47,2.6),0.070,0.010,GOLD,coin,rot=(0,0,0))
smoke_m=smat("smoke",(0.92,0.90,0.86),1,0,0,alpha=0.15)
smokes=[ellipsoid(f"smoke{i}",(0.12,-0.4,2.14),(0.2,0.2,0.2),smoke_m) for i in range(3)]

# camera
cam_data=bpy.data.cameras.new("Cam"); cam_data.lens=44
cam=bpy.data.objects.new("Cam",cam_data); sc.collection.objects.link(cam); sc.camera=cam
cam_target=empty("camTarget",(0,0,1.6))
con=cam.constraints.new('TRACK_TO'); con.target=cam_target
con.track_axis='TRACK_NEGATIVE_Z'; con.up_axis='UP_Y'
cam_data.dof.use_dof=True; cam_data.dof.aperture_fstop=6.5
cam_data.dof.focus_object=cam_target

# ---------- motion helpers: anticipation -> action -> settle ----------
def clamp01(v): return max(0.0,min(1.0,v))
def seg(t,a,b): return clamp01((t-a)/(b-a))
def ease(v): return v*v*(3-2*v)
def ease_out(v): return 1-(1-v)**3
def lerp(a,b,v): return a+(b-a)*v
def lerp3(a,b,v): return tuple(lerp(a[i],b[i],v) for i in range(3))
def pulse(t,at,dur):
    v=seg(t,at,at+dur)
    return 0.0 if v<=0 or v>=1 else _m.sin(v*_m.pi)
def track(t,keys):
    """keys: [(time,value)...] smoothstep interpolation, value float or tuple."""
    if t<=keys[0][0]: return keys[0][1]
    for (t0,v0),(t1,v1) in zip(keys,keys[1:]):
        if t<=t1:
            u=ease(seg(t,t0,t1))
            return lerp3(v0,v1,u) if isinstance(v0,tuple) else lerp(v0,v1,u)
    return keys[-1][1]
_hide_cache={}
def hide_key(o,val,f):
    if _hide_cache.get(id(o))!=val:
        _hide_cache[id(o)]=val; o.hide_render=val
        o.keyframe_insert("hide_render",frame=f)
def key(obj,f):
    obj.keyframe_insert("location",frame=f)
    obj.keyframe_insert("rotation_euler",frame=f)
    obj.keyframe_insert("scale",frame=f)
_face_cache={}
def set_face(char,active,f):
    if char.get("_face")==active: return
    char["_face"]=active
    for ename,g in char["faces"].items():
        kids=_face_cache.get(id(g))
        if kids is None:
            kids=list(g.children_recursive); _face_cache[id(g)]=kids
        for o in kids:
            o.hide_render=(ename!=active)
            o.keyframe_insert("hide_render",frame=f)
def rifle_point(loc,ang_deg,local):
    a=_m.radians(ang_deg); lx,ly,lz=local
    return (loc[0]+lx*_m.cos(a)-lz*_m.sin(a), loc[1]+ly,
            loc[2]+lx*_m.sin(a)+lz*_m.cos(a))

# ===== V5 PHYSICS ROUND (Abid 2026-12-16: "physics chahiye, logical sab kuch") =====
# Har trajectory formula/ODE se computed hai, eyeball keyframe nahi.
# World: 1 unit ~ 0.67 m (hero 2.6u ~ 1.75m). Gravity g=9.81 u/s^2 screen-story
# time me; hat halki hai isliye quadratic drag (girte waqt flat = zyada drag),
# bullet slow-mo me screen-acceleration = g*k^2 (k=slow factor), shell/coin
# asal gravity + bounce restitution + friction.
G = 9.81
SHOT1, SHOT2 = 1.75, 7.8
IMPACT2 = 10.35
CATCH_T = 11.15
RIFLE_SCALE = 0.78
rifle.scale = (RIFLE_SCALE,)*3
for _o in flash.children_recursive:
    _o.hide_render = True
# naya flash: rifle-local muzzle par sahi jagah (purana flash galat offset par tha)
flash2 = empty("flash2", (-0.45+1.16*RIFLE_SCALE, -0.32, 1.18+0.105*RIFLE_SCALE), rifle)
ellipsoid("flash2core", (-0.45+1.30*RIFLE_SCALE, -0.32, 1.18+0.105*RIFLE_SCALE),
          (0.42,0.22,0.22), FLASH_M, flash2)
for _i,_ang in enumerate((0,55,-55,115,-115)):
    capsule(f"flash2spike{_i}", (-0.45+1.22*RIFLE_SCALE,-0.32,1.18+0.105*RIFLE_SCALE),
            (-0.45+(1.22+0.55*_m.cos(_m.radians(_ang)))*RIFLE_SCALE, -0.32,
             1.18+(0.105+0.55*_m.sin(_m.radians(_ang)))*RIFLE_SCALE),
            0.05,0.004,FLASH_M,flash2)
shell2 = cyl("shell2", (-0.28,-0.42,1.95), 0.030, 0.10, BRASS, verts=14)
dust_m = smat("dust",(0.78,0.66,0.48),1,0,0,alpha=0.28)
dusts = [ellipsoid(f"dust{i}",(-0.55+i*0.35,-0.25,0.06),(0.22,0.22,0.10),dust_m) for i in range(3)]

def rifle_point2(loc, ang_deg, local):
    a=_m.radians(ang_deg); lx,ly,lz=[c*RIFLE_SCALE for c in local]
    return (loc[0]+lx*_m.cos(a)-lz*_m.sin(a), loc[1]+ly,
            loc[2]+lx*_m.sin(a)+lz*_m.cos(a))
def butt_to_loc(butt, ang_deg):
    """Rifle origin aisi jagah ke buttplate ka contact point butt par baithe."""
    a=_m.radians(ang_deg); lx,lz=-0.71*RIFLE_SCALE,-0.17*RIFLE_SCALE
    return (butt[0]-(lx*_m.cos(a)-lz*_m.sin(a)), butt[1],
            butt[2]-(lx*_m.sin(a)+lz*_m.cos(a)))

# ---- HAT ODE: projectile + quadratic drag (rising k=0.22, flat-fall k=1.05),
#      goli ka impulse, peg par catch, dusri goli se peg se girna + bounce ----
def simulate_hat():
    dt=1.0/240.0; t=1.12
    pos=_V((-1.17,-0.18,2.28)); vel=_V((2.50,0.42,5.15))
    spin=0.4; spin_v=5.2; peg=None; state="fly"; wob=0.0; wob_v=0.0
    out={}
    while t<=25.0:
        if state=="fly" and abs(t-SHOT1)<dt/2:
            vel+=_V((0.30,0.02,0.45)); spin_v+=2.6   # goli ka dhakka
        if state=="peg" and abs(t-IMPACT2)<dt/2:
            state="fall"; vel=_V((0.85,0.10,1.15)); spin_v=6.5  # goli ne peg se udaya
        if state=="fly":
            k=0.22 if vel.z>0 else 1.05
            acc=_V((0,0,-G))-k*vel.length*vel
            vel+=acc*dt; pos+=vel*dt
            spin_v*= (1-0.55*dt); spin+=spin_v*dt
            if peg is None and vel.z<0 and pos.z<=2.42 and t>1.9:
                peg=(pos.x,pos.y,2.42); state="peg"; wob=0.30; wob_v=-1.8
                pos=_V((peg[0],peg[1],2.42))
        elif state=="peg":
            # peg par wobble: damped spring, dheere shaant
            wob_v+=(-26*wob-3.2*wob_v)*dt; wob+=wob_v*dt
            spin+= (0.0-spin)*0.8*dt
            pos=_V((peg[0],peg[1],2.42+abs(wob)*0.05))
        elif state=="fall":
            k=0.55
            acc=_V((0,0,-G))-k*vel.length*vel
            vel+=acc*dt; pos+=vel*dt; spin+=spin_v*dt; spin_v*=(1-0.4*dt)
            if pos.z<0.14:
                pos.z=0.14
                if abs(vel.z)>0.7: vel.z=-vel.z*0.32; vel.x*=0.6; spin_v*=0.5
                else: vel=_V((0,0,0)); spin_v=0
        out[round(t,3)]=(tuple(pos),spin,wob,state)
        t+=dt
    return out,peg
HAT_SIM,PEG_POS=simulate_hat()
print("PHYSICS peg at",PEG_POS,flush=True)
# peg pole wahi jahan topi asal me girti hai (cause -> effect)
cyl("pegpole",(PEG_POS[0],PEG_POS[1]+0.10,1.21),0.045,2.42,beam_m,verts=14)
cone("pegspike",(PEG_POS[0],PEG_POS[1]+0.10,2.50),0.045,0.18,beam_m)
cyl("pegbase",(PEG_POS[0],PEG_POS[1]+0.10,0.05),0.30,0.10,stone_m,verts=20)
def hat_at(t):
    if t<1.12: return None
    kk=min(HAT_SIM.keys(),key=lambda q:abs(q-t))
    return HAT_SIM[kk]

# ---- RECOIL spring-damper ODE (impulse at shot, settle wapas aim par) ----
def simulate_recoil():
    dt=1.0/240.0; t=0.0; x=0.0; v=0.0; ang=0.0; av=0.0; out={}
    while t<=25.0:
        for ts,imp in ((SHOT1,1.0),(SHOT2,1.15)):
            if abs(t-ts)<dt/2: v+=0.55*imp; av+=2.35*imp
        v+=(-95*x-13*v)*dt; x+=v*dt
        av+=(-95*ang-13*av)*dt; ang+=av*dt
        out[round(t,3)]=(x,ang); t+=dt
    return out
RECOIL=simulate_recoil()
def recoil_at(t):
    kk=min(RECOIL.keys(),key=lambda q:abs(q-t)); return RECOIL[kk]

# ---- SHELL ODE: eject velocity, gravity, ground bounce restitution .42,
#      friction, roll settle. Shell2 slow-mo: screen gravity g*k^2, k=0.12,
#      IMPACT2 ke baad asal gravity wapas. ----
def simulate_shell(t0,origin,v0,slow_until=None):
    dt=1.0/240.0; t=t0; pos=_V(origin); vel=_V(v0); rot=0.0; out={}
    while t<=25.0:
        a_z=-G*(0.12**2) if (slow_until and t<slow_until) else -G
        vel.z+=a_z*dt; pos+=vel*dt; rot+=dt*(9 if abs(vel.z)>0.2 else vel.length*6)
        if pos.z<0.035:
            pos.z=0.035
            if abs(vel.z)>0.55: vel.z=-vel.z*0.42; vel.x*=0.68; vel.y*=0.68
            else: vel.z=0; vel.x*=max(0,1-4*dt); vel.y*=max(0,1-4*dt)
        out[round(t,3)]=(tuple(pos),rot); t+=dt
    return out

# ---- COIN ODE: bullet knock se pop, asal gravity, catch point par solve ----
COIN_CATCH=(1.34,-0.40,1.34)
def coin_state(t,hat_pos_impact):
    if t<IMPACT2: return None
    T=CATCH_T-IMPACT2; tau=t-IMPACT2
    p0=_V((hat_pos_impact[0]+0.05,hat_pos_impact[1]-0.10,hat_pos_impact[2]+0.05))
    if tau>=T: return None  # haath me hai, hand follow karega
    v0=_V(((COIN_CATCH[0]-p0.x)/T,(COIN_CATCH[1]-p0.y)/T,
           (COIN_CATCH[2]-p0.z+0.5*G*T*T)/T))
    pos=p0+v0*tau+_V((0,0,-0.5*G*tau*tau))
    return tuple(pos)

SHOTS=[
 (0,3.4,(-0.35,-5.1,2.05),(-0.25,-4.3,2.15),(-0.15,0,1.85),(0.05,0,2.05)),
 (3.4,6.9,(1.05,-4.0,1.90),(1.0,-3.35,1.82),(0.95,0,1.62),(0.95,0,1.58)),
 (6.9,7.8,(-0.75,-3.7,2.15),(-0.65,-3.25,2.20),(-0.40,0,2.0),(-0.20,0,2.15)),
 (7.8,10.6,(-0.15,-4.0,2.55),(0.55,-3.7,2.75),(0.05,0,2.45),(0.50,0,2.55)),
 (10.6,14.9,(1.0,-3.9,2.0),(1.08,-3.35,1.88),(0.95,0,1.80),(1.15,0,1.55)),
 (14.9,19.3,(0.05,-5.1,2.0),(0.05,-4.5,1.92),(0.05,0,1.65),(0.05,0,1.60)),
 (19.3,25.01,(0.72,-4.35,1.95),(0.92,-3.55,1.88),(0.58,0,1.70),(0.95,0,1.64)),
]
# rifle butt contact track: carry (hip) -> lift (sag) -> kandha contact aim
BUTT=[(0,(-1.35,-0.30,0.92)),(0.55,(-1.39,-0.30,0.86)),(1.12,(-1.35,-0.28,0.98)),
 (1.55,(-1.10,-0.14,1.34)),(1.75,(-1.06,-0.04,1.42)),(6.9,(-1.06,-0.04,1.41)),
 (7.8,(-1.06,-0.04,1.42)),(10.6,(-1.05,-0.10,1.44)),(12.5,(-1.17,-0.20,1.15)),
 (15.0,(-1.33,-0.30,0.94)),(25.0,(-1.33,-0.30,0.94))]
RANG=[(0,14),(0.55,9),(1.12,18),(1.55,28),(1.75,33),(6.9,32),(7.8,33),
 (10.6,38),(12.5,24),(15.0,15),(25.0,15)]
# hero yaw: side stance aim ki taraf, payoff par wapas
HYAW=[(0,8),(0.55,-14),(1.12,26),(1.75,38),(10.6,38),(13.0,18),(19.3,10),(25.0,10)]
HERO_X=-0.95
hero["root"].location=(HERO_X,0,0)

def hero_local(world,t,yaw_deg):
    """world target -> hero build-space target (root yaw ke hisab se)."""
    th=_m.radians(yaw_deg)
    dx,dy=world[0]-HERO_X,world[1]-0.0
    lx=dx*_m.cos(th)+dy*_m.sin(th); ly=-dx*_m.sin(th)+dy*_m.cos(th)
    return (lx-0.85,ly,world[2])  # build root x=-0.85 tha

shell1_sim=None; shell2_sim=None; bullet_v=None; muzzle2=None; hat_impact=None
for f in range(1,TOTAL+1,3):
    t=(f-1)/FPS
    rec_x,rec_ang=recoil_at(t)
    # aim sway: saans ke saath, breath-hold me sway band
    hold=max(seg(t,1.45,1.72)*(1-seg(t,1.78,2.2)),seg(t,7.0,7.72)*(1-seg(t,7.85,8.4)))
    sway=_m.sin(t*1.9)*0.85*(1-hold) if 1.2<t<11 else 0.0
    rang=track(t,RANG)+sway+_m.degrees(rec_ang)*0.55
    butt=track(t,BUTT)
    # recoil: rifle barrel axis ke ulta peeche dhakka
    butt=(butt[0]-rec_x*_m.cos(_m.radians(rang)),butt[1],
          butt[2]-rec_x*_m.sin(_m.radians(rang)))
    rloc=butt_to_loc(butt,rang)
    rifle.location=rloc; rifle.rotation_euler=(0,-_m.radians(rang),0)
    key(rifle,f)
    flash_on=(SHOT1<=t<SHOT1+0.08) or (SHOT2<=t<SHOT2+0.08)
    for o in flash2.children_recursive:
        hide_key(o,not flash_on,f)
    muzzle=rifle_point2(rloc,rang,(1.16,0,0.105))
    if shell1_sim is None and t>=SHOT1:
        rec=rifle_point2(rloc,rang,(0.0,-0.06,0.12))
        shell1_sim=simulate_shell(SHOT1,rec,(-0.55,-1.15,1.85))
    if shell2_sim is None and t>=SHOT2:
        rec=rifle_point2(rloc,rang,(0.0,-0.06,0.12))
        shell2_sim=simulate_shell(SHOT2,rec,(-0.07,-0.16,0.30),slow_until=IMPACT2)
        muzzle2=muzzle; hat_impact=hat_at(IMPACT2)[0]
        T=IMPACT2-SHOT2; a_scr=-G*0.12**2
        tgt=_V((hat_impact[0]+0.02,hat_impact[1]-0.05,hat_impact[2]+0.16))
        bullet_v=(tgt-_V(muzzle2)-_V((0,0,0.5*a_scr*T*T)))/T
        print("PHYSICS bullet v",tuple(bullet_v),"muzzle",muzzle2,"target",tuple(tgt))
    # hero body: pair JAMAY (root z=0 hamesha), weight shift torso se
    yaw=track(t,HYAW)
    crouch=pulse(t,0.15,0.8)*0.055
    hero["root"].location=(HERO_X,0,0)
    hero["root"].rotation_euler=(0,0,_m.radians(yaw))
    hero["torso"].location=(-0.85+_m.sin(t*1.1)*0.012-rec_x*0.35,0,
                            0.80*hero["s"]-crouch+_m.sin(t*2.0)*0.008)
    hero["torso"].rotation_euler=(0,-rec_ang*0.45-_m.sin(t*1.1)*0.01,0)
    hero["torso"].scale=(1+_m.sin(t*2.0)*0.016*(1-hold),1,1+_m.sin(t*2.0)*0.02*(1-hold))
    hero["head_e"].rotation_euler=(0,_m.sin(t*1.25)*0.04-rec_ang*0.5,
                                   _m.radians(14) if 1.2<t<11 else 0)
    skirt=bpy.data.objects.get("hero_skirt")
    if skirt: skirt.rotation_euler=(0,rec_ang*0.8+_m.sin(t*2.0-0.7)*0.02,0)
    set_face(hero,"smirk" if t<6.9 else "aim" if t<10.6 else "wink" if t<19.3 else "grin",f)
    # haath: trigger grip + forend grip, dono rifle points par bandhe
    grip_pt=rifle_point2(rloc,rang,(-0.06,0.02,-0.05))
    wrist_r=(grip_pt[0]-0.03,grip_pt[1]-0.06,grip_pt[2]-0.13)
    solve_arm(hero["arms"]["R"],hero_local(wrist_r,t,yaw),elbow_bend=1.0)
    fore_pt=rifle_point2(rloc,rang,(0.30,0.02,-0.02))
    wrist_fore=(fore_pt[0]-0.02,fore_pt[1]-0.06,fore_pt[2]-0.14)
    # left hand: topi pakad (brim) -> wind-up -> release -> forend support
    if t<1.12:
        # wind-up: haath neeche-peeche, phir upar swing, release par haath ki
        # speed topi ki initial velocity se match (release point wahi)
        rel=_V((-1.17,-0.18,2.28))
        wind=track(t,[(0,(-1.55,-0.30,1.30)),(0.55,(-1.71,-0.32,0.98)),
                      (0.88,(-1.59,-0.28,1.62)),(1.12,tuple(rel))])
        wrist_l=(wind[0],wind[1],wind[2]-0.17); curl_l=0.78
        hat_hand_pos=wind
    elif t<1.65:
        u=ease(seg(t,1.12,1.65))
        wrist_l=lerp3((-1.17,-0.18,2.11),wrist_fore,u); curl_l=lerp(0.05,0.92,u)
    else:
        wrist_l=wrist_fore; curl_l=0.92
    solve_arm(hero["arms"]["L"],hero_local(wrist_l,t,yaw),elbow_bend=-1.0)
    for side in ("R","L"):
        arm=hero["arms"][side]
        total_y=arm["sh"].rotation_euler[1]+arm["el"].rotation_euler[1]
        arm["hand"]["group"].rotation_euler=(0,_m.radians(-rang)-total_y,0)
    # trigger ungli: shot se pehle dheere kheenchti hai, rifle hilti nahi
    pull=max(seg(t,1.55,1.74)*(1-seg(t,1.78,2.0)),seg(t,7.45,7.78)*(1-seg(t,7.85,8.2)))
    set_curl(hero["arms"]["R"]["hand"],0.95,0.85)
    fb,ft=hero["arms"]["R"]["hand"]["fingers"][0]
    fb.rotation_euler=(1.15+pull*0.55,0,0); ft.rotation_euler=(1.25+pull*0.5,0,0)
    set_curl(hero["arms"]["L"]["hand"],curl_l,curl_l*0.9)
    # mocker: hasi torso/head se (pair jamay), catch absorb spring
    laughing=2.1<t<10.4
    laugh=abs(_m.sin(t*9)) if laughing else 0
    mocker["root"].location=(0.98,0.15,0)
    mocker["root"].rotation_euler=(0,0,0)
    mocker["torso"].location=(0.98,0.15,0.80*mocker["s"]-laugh*0.035)
    mocker["torso"].rotation_euler=(0,_m.sin(t*9)*0.045*(1 if laughing else 0.1),0)
    mocker["torso"].scale=(1+_m.sin(t*2.3+0.6)*0.018,1,1+_m.sin(t*2.3+0.6)*0.024)
    mocker["head_e"].rotation_euler=(0,_m.sin(t*1.6+1)*0.05-laugh*0.10,0)
    set_face(mocker,"shock" if t<2.1 else "laugh" if t<10.4 else
             "shock" if t<15.0 else "dead" if t<21.4 else "angry",f)
    solve_arm(mocker["arms"]["L"],(0.68+_m.sin(t*9)*0.03*(1 if laughing else 0),0,
              0.98+laugh*0.06),elbow_bend=-1.0)
    # catch: haath pehle se intercept point par, catch par wazan se dip (spring)
    absorb=0.0
    if t>=CATCH_T:
        tau=t-CATCH_T
        absorb=-0.085*_m.exp(-3.2*tau)*_m.sin(9*tau) if tau<1.2 else 0
    if laughing:
        target_r=(1.50,0,2.05+_m.sin(t*9)*0.14); curl_mr=0.25
    elif 10.4<t<CATCH_T:
        u=ease(seg(t,10.4,10.95))
        target_r=lerp3((1.43,0,1.75),(COIN_CATCH[0],0,COIN_CATCH[2]-0.12),u)
        curl_mr=lerp(0.05,0.95,ease(seg(t,CATCH_T-0.12,CATCH_T+0.08)))
    elif t>=CATCH_T:
        target_r=(COIN_CATCH[0],0,COIN_CATCH[2]-0.12+absorb); curl_mr=0.95
    else:
        target_r=(1.40,0,1.05); curl_mr=0.35
    solve_arm(mocker["arms"]["R"],target_r,elbow_bend=1.0)
    for side in ("L","R"):
        arm=mocker["arms"][side]
        total_y=arm["sh"].rotation_euler[1]+arm["el"].rotation_euler[1]
        arm["hand"]["group"].rotation_euler=(0,-total_y,0)
    set_curl(mocker["arms"]["L"]["hand"],0.45)
    set_curl(mocker["arms"]["R"]["hand"],curl_mr)
    if mocker["hat"]:
        for o in mocker["hat"].children_recursive:
            hide_key(o,t>=21.4,f)
        key(mocker["hat"],f)
    # crowd: pair jamay, torso/head hasi
    for ch,ph in ((crowd1,0),(crowd2,1.7)):
        ch["root"].location=(ch["x"],ch["y"],0)
        ch["torso"].location=(ch["x"],ch["y"],0.80*ch["s"]-(abs(_m.sin(t*8.4+ph))*0.04 if laughing else 0))
        ch["head_e"].rotation_euler=(0,_m.sin(t*2+ph)*0.055,0)
        solve_arm(ch["arms"]["L"],(ch["x"]-0.55,0,1.85+(_m.sin(t*7+ph)*0.22 if laughing else -0.75)),
                  elbow_bend=-1.0)
        solve_arm(ch["arms"]["R"],(ch["x"]+0.55,0,1.85+(abs(_m.sin(t*8+ph))*0.28 if laughing else -0.75)),
                  elbow_bend=1.0)
        for side in ("L","R"):
            arm=ch["arms"][side]
            total_y=arm["sh"].rotation_euler[1]+arm["el"].rotation_euler[1]
            arm["hand"]["group"].rotation_euler=(0,-total_y,0)
            set_curl(arm["hand"],0.35)
    set_face(crowd1,"shock" if t<2.1 or t>10.4 else "laugh",f)
    set_face(crowd2,"shock" if t<2.1 else "laugh" if t<14.9 else "grin",f)
    # topi: haath me -> ODE flight -> peg wobble -> girna/bounce
    if t<1.12:
        hp=hat_hand_pos; hspin=track(t,[(0,0.1),(0.55,-0.45),(1.12,0.35)]); hwob=0
    else:
        hp,hspin,hwob,_st=hat_at(t)
    for o,active in ((hero_hat,t<SHOT1),(hero_hat_hole,t>=SHOT1)):
        o.location=hp
        o.rotation_euler=(_m.sin(hspin)*0.38+hwob,0.10*_m.cos(hspin),hspin)
        for ch_ in o.children_recursive:
            hide_key(ch_,not active,f)
        key(o,f)
    # mocker topi payoff: gravity fall + bounce
    if t<21.4:
        mhp=(0.98,-0.02,2.52); mhrot=(0,0,0)
    else:
        tau=t-21.4
        zz=2.52-0.5*G*tau*tau
        if zz<0.14:
            tb=_m.sqrt(2*(2.52-0.14)/G); tau2=tau-tb
            zz=0.14+2.1*tau2-0.5*G*tau2*tau2
            if zz<0.14: zz=0.14
        mhp=(0.98+min(tau,0.9)*0.75,-0.02,zz); mhrot=(tau*1.4,tau*2.2,tau*3.0)
    mocker_hat_hole.location=mhp; mocker_hat_hole.rotation_euler=mhrot
    for o in mocker_hat_hole.children_recursive:
        hide_key(o,t<21.4,f)
    key(mocker_hat_hole,f)
    # bullet: shot1 streak (asal speed, 1 frame line), shot2 slow-mo parabola
    if SHOT1<=t<SHOT1+0.09:
        hp1=hat_at(SHOT1)[0]
        bullet.location=((muzzle[0]+hp1[0])/2,-0.20,(muzzle[2]+hp1[2])/2)
        bullet.rotation_euler=(0,-_m.atan2(hp1[2]-muzzle[2],hp1[0]-muzzle[0]),0)
        bullet.scale=(3.2,0.7,0.7); bullet.hide_render=False
    elif SHOT2<=t<=IMPACT2 and bullet_v is not None:
        tau=t-SHOT2; a_scr=-G*0.12**2
        pos=_V(muzzle2)+bullet_v*tau+_V((0,0,0.5*a_scr*tau*tau))
        vel=bullet_v+_V((0,0,a_scr*tau))
        bullet.location=tuple(pos)
        bullet.rotation_euler=(0,-_m.atan2(vel.z,vel.x),0)
        bullet.scale=(1,1,1); bullet.hide_render=False
        trail.location=(pos.x-vel.normalized().x*0.55,pos.y,pos.z-vel.normalized().z*0.55)
        trail.rotation_euler=(0,-_m.atan2(vel.z,vel.x),0)
        trail.hide_render=False
    else:
        bullet.hide_render=True; trail.hide_render=True
    bullet.keyframe_insert("hide_render",frame=f); key(bullet,f)
    trail.keyframe_insert("hide_render",frame=f); key(trail,f)
    for o in bullet.children_recursive:
        hide_key(o,bullet.hide_render,f)
    # shells
    for sh,sim,t0 in ((shell,shell1_sim,SHOT1),(shell2,shell2_sim,SHOT2)):
        if sim and t>=t0:
            kk=min(sim.keys(),key=lambda q:abs(q-t))
            sp_,srot=sim[kk]
            sh.location=sp_; sh.rotation_euler=(srot,srot*0.7,srot*0.4)
            sh.hide_render=False
        else:
            sh.hide_render=True
        sh.keyframe_insert("hide_render",frame=f); key(sh,f)
    # coin
    cs=coin_state(t,hat_impact) if hat_impact else None
    if t<IMPACT2:
        coin.hide_render=True
    elif cs is not None:
        coin.location=cs; coin.hide_render=False
        coin.rotation_euler=(_m.radians(90),0,(t-IMPACT2)*11)
    else:
        coin.location=(COIN_CATCH[0],COIN_CATCH[1],COIN_CATCH[2]+absorb+0.03)
        coin.rotation_euler=(_m.radians(90),0,1.2); coin.hide_render=False
    coin.keyframe_insert("hide_render",frame=f); key(coin,f)
    for o in coin.children_recursive:
        hide_key(o,coin.hide_render,f)
    # smoke: muzzle se aage velocity, drag se rukta, upar uthta
    smoke_on=(SHOT1<t<SHOT1+1.0) or (SHOT2<t<SHOT2+1.6)
    for i,sm in enumerate(smokes):
        ts=SHOT2 if t>SHOT2 else SHOT1; tau=max(0,t-ts)
        slow=0.35 if ts==SHOT2 and t<IMPACT2 else 1.0
        dist=0.85*(1-_m.exp(-2.2*tau*slow))*(1+i*0.35)
        sm.location=(muzzle[0]+dist*_m.cos(_m.radians(rang)),-0.22,
                     muzzle[2]+dist*_m.sin(_m.radians(rang))+0.22*tau*slow+i*0.07)
        s_=0.30+tau*slow*(0.45+i*0.22); sm.scale=(s_,s_,s_)
        sm.hide_render=not smoke_on
        sm.keyframe_insert("hide_render",frame=f); key(sm,f)
    # pairon ke paas halki dhool recoil par (friction ka saboot)
    dust_p=max(pulse(t,SHOT1,0.7),pulse(t,SHOT2,0.7))
    for i,du in enumerate(dusts):
        du.location=(HERO_X-0.25+i*0.28,-0.28,0.05+dust_p*0.05)
        du.scale=(0.25+dust_p*0.65,)*3
        du.hide_render=dust_p<=0.02
        du.keyframe_insert("hide_render",frame=f); key(du,f)
    # camera: shots + impact kick spring + bullet tracking slow-mo me
    shot=next((s for s in SHOTS if s[0]<=t<s[1]),SHOTS[-1])
    sp2=ease(seg(t,shot[0],shot[1]))
    cam.location=lerp3(shot[2],shot[3],sp2)
    tgt=lerp3(shot[4],shot[5],sp2)
    if SHOT2<t<IMPACT2 and bullet_v is not None:
        tau=t-SHOT2; a_scr=-G*0.12**2
        bp=_V(muzzle2)+bullet_v*tau+_V((0,0,0.5*a_scr*tau*tau))
        tgt=lerp3(tgt,(bp.x,0,bp.z),0.55)
    cam.location=(cam.location[0],cam.location[1],cam.location[2]+rec_ang*0.05)
    cam_target.location=tgt
    cam.keyframe_insert("location",frame=f)
    cam_target.keyframe_insert("location",frame=f)
    for ch in (hero,mocker,crowd1,crowd2):
        key(ch["root"],f); key(ch["torso"],f); key(ch["head_e"],f)
        for side in ("L","R"):
            arm=ch["arms"][side]
            arm["sh"].keyframe_insert("rotation_euler",frame=f)
            arm["el"].keyframe_insert("rotation_euler",frame=f)
            arm["hand"]["group"].keyframe_insert("rotation_euler",frame=f)
            key_hand(arm["hand"],f)
print("V6_HDRI_PHYSICS_BUILT peg",PEG_POS)

# ---------- real grass clumps (Poly Haven grass_medium_01, CC0) ----------
try:
    bpy.ops.import_scene.gltf(filepath=os.path.join(ASSETS,"grass_medium_01","grass_medium_01_1k.gltf"))
    _gobjs=[o for o in bpy.context.selected_objects if o.type=='MESH']
    print("grass model objects",len(_gobjs))
    if _gobjs:
        bpy.ops.object.select_all(action='DESELECT')
        for o in _gobjs: o.select_set(True)
        bpy.context.view_layer.objects.active=_gobjs[0]
        bpy.ops.object.join()
        _gobjs=[bpy.context.object]
        _src=_gobjs[0]
        _bb=[_src.matrix_world @ Vector(c) for c in _src.bound_box]
        _h=max(v.z for v in _bb)-min(v.z for v in _bb) or 1.0
        _base=min(v.z for v in _bb)
        for o in _gobjs[1:]: bpy.data.objects.remove(o,do_unlink=True)
        _src.location=(0,-60,0)
        for i in range(34):
            x=random.uniform(-4.6,4.6); y=random.uniform(-1.1,4.8)
            if abs(x)<1.85 and -0.7<y<1.6: continue
            if abs(x-(0.35+max(0,min(1,(y+2.4)/8.2))*1.15))<0.95: continue
            dup=_src.copy(); sc.collection.objects.link(dup)
            sc_ = random.uniform(0.28,0.44)/_h
            dup.scale=(sc_,sc_,sc_)
            dup.location=(x,y,-_base*sc_)
            dup.rotation_euler=(0,0,random.uniform(0,6.28))
except Exception as e:
    print("grass model failed",e)








print("V6_SCENE_BUILT objects",len(bpy.data.objects))
if os.environ.get("SAVE_BLEND"):
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BASE,"scene_v6.blend"))
    print("SAVED_BLEND_V6")
