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
sc.view_settings.exposure = 0.72
w = bpy.data.worlds.new("Sky"); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes["Background"]
_env = w.node_tree.nodes.new("ShaderNodeTexEnvironment")
bg.inputs["Color"].default_value = (0.35, 0.55, 0.85, 1)
bg.inputs["Strength"].default_value = 2.7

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
        bev = o.modifiers.new("bev", "BEVEL"); bev.width = min(bevel, min(dims)*0.2); bev.segments = 2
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

# ---------- sky backdrop + sun glow + clouds + birds ----------
bpy.ops.mesh.primitive_plane_add(size=1, location=(0,36,10), rotation=(math.radians(90),0,0))
_bd = bpy.context.object; _bd.dimensions = (110,34,0)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
_bm = bpy.data.materials.new("skyback"); _bm.use_nodes = True; _nt = _bm.node_tree
_nt.nodes.remove(_nt.nodes["Principled BSDF"])
_em = _nt.nodes.new("ShaderNodeEmission"); _em.inputs["Strength"].default_value = 1.25
_tc = _nt.nodes.new("ShaderNodeTexCoord"); _sep = _nt.nodes.new("ShaderNodeSeparateXYZ")
_rp = _nt.nodes.new("ShaderNodeValToRGB")
_rp.color_ramp.elements[0].position = 0.16; _rp.color_ramp.elements[0].color = (0.95,0.76,0.48,1)
mid = _rp.color_ramp.elements.new(0.34); mid.color = (0.42,0.62,0.95,1)
_rp.color_ramp.elements[1].position = 0.62; _rp.color_ramp.elements[1].color = (0.06,0.28,0.88,1)
_nt.links.new(_tc.outputs["Generated"], _sep.inputs["Vector"])
_nt.links.new(_sep.outputs["Y"], _rp.inputs["Fac"])
_nt.links.new(_rp.outputs["Color"], _em.inputs["Color"])
_nt.links.new(_em.outputs[0], _nt.nodes["Material Output"].inputs["Surface"])
_bd.data.materials.append(_bm)
# sun glow disc top-left
bpy.ops.mesh.primitive_circle_add(vertices=40, radius=2.6, fill_type='NGON', location=(-13,35,15.5),
                                  rotation=(math.radians(90),0,0))
_sg = bpy.context.object
_sm = bpy.data.materials.new("sunglow"); _sm.use_nodes = True; _snt = _sm.node_tree
_snt.nodes.remove(_snt.nodes["Principled BSDF"])
_se = _snt.nodes.new("ShaderNodeEmission"); _se.inputs["Color"].default_value = (1.0,0.82,0.5,1)
_se.inputs["Strength"].default_value = 2.2
_snt.links.new(_se.outputs[0], _snt.nodes["Material Output"].inputs["Surface"])
_sg.data.materials.append(_sm)

def cloud(x,y,z,s):
    for dx,dz,ds in [(-1.5,-0.08,0.72),(-0.7,0.16,0.95),(0.15,0.30,1.1),(1.0,0.14,0.92),(1.7,-0.06,0.66)]:
        ball("cloud", (x+dx*s, y, z+dz*s), (2.3*s*ds, 1.1*s*ds, 1.05*s*ds), cloud_m, jitter=0.03*s)
    for dx,ds in [(-0.8,0.9),(0.5,1.0)]:
        ball("cloudsh", (x+dx*s, y+0.15, z-0.34*s), (2.2*s*ds, 1.0*s*ds, 0.55*s*ds), cloudsh_m)
cloud(-4.6, 24, 7.3, 1.05); cloud(4.2, 26, 8.2, 1.25); cloud(-0.4, 29, 10.2, 0.95)
# birds: little dark chevrons
for bx,bz,bs in [(-2.4,6.4,0.17),(-1.7,6.9,0.14),(2.2,7.2,0.16),(2.9,6.7,0.12)]:
    for sgn in (-1,1):
        box("bird", (bx+sgn*bs*0.85, 20, bz+bs*0.35), (bs*1.9, 0.02, bs*0.32), dark_m,
            rot=(0, math.radians(sgn*24), 0), bevel=0)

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






# ================= ANIMATED CHARACTERS + STORY (appended) =================
import math as _math
PARTS = os.path.join(BASE, "parts")
FPS = 24; TOTAL = 600
sc.render.fps = FPS; sc.frame_start = 1; sc.frame_end = TOTAL
sc.render.resolution_x = int(os.environ.get("RESX", "640"))
sc.render.resolution_y = int(os.environ.get("RESX", "640")) * 16 // 9
sc.cycles.samples = int(os.environ.get("SAMPLES", "12"))
sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.08
sc.render.use_persistent_data = True
sc.render.image_settings.file_format = 'PNG'

def part_mat(png):
    m = bpy.data.materials.new(os.path.basename(png)); m.use_nodes = True
    nt = m.node_tree; bs = nt.nodes["Principled BSDF"]; bs.inputs["Roughness"].default_value = 0.72
    tex = nt.nodes.new("ShaderNodeTexImage"); tex.image = bpy.data.images.load(png)
    transp = nt.nodes.new("ShaderNodeBsdfTransparent"); mixs = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(tex.outputs["Color"], bs.inputs["Base Color"])
    nt.links.new(tex.outputs["Color"], bs.inputs["Emission Color"])
    bs.inputs["Emission Strength"].default_value = 0.38
    nt.links.new(tex.outputs["Alpha"], mixs.inputs["Fac"])
    nt.links.new(transp.outputs[0], mixs.inputs[1]); nt.links.new(bs.outputs[0], mixs.inputs[2])
    nt.links.new(mixs.outputs[0], nt.nodes["Material Output"].inputs["Surface"])
    return m

def empty(name, loc, parent=None):
    o = bpy.data.objects.new(name, None); sc.collection.objects.link(o)
    o.location = loc
    if parent:
        bpy.context.view_layer.update()
        o.parent = parent
        o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o

def part(name, png, w, h, loc, parent=None):
    bpy.ops.mesh.primitive_plane_add(location=loc)
    o = bpy.context.object; o.name = name
    o.dimensions = (w, h, 0); o.rotation_euler = (_math.radians(90), 0, 0)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(part_mat(os.path.join(PARTS, png)))
    if parent:
        bpy.context.view_layer.update()
        o.parent = parent
        o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o

def make_char(name, x, y, s, style, heads, hat_png=None):
    root = empty(name, (x, y, 0))
    legs = part(name+"_legs", "legs.png", 0.64*s, 0.80*s, (x, y, 0.40*s), root)
    torso_e = empty(name+"_torsoE", (x, y-0.01, 0.78*s), root)
    part(name+"_torso", f"torso_{style}.png", 0.80*s, 0.93*s, (x, y-0.01, 1.20*s), torso_e)
    arms = {}
    for side, sx in (("L", -0.37), ("R", 0.37)):
        ae = empty(name+f"_arm{side}E", (x+sx*s, y-0.03, 1.50*s), root)
        part(name+f"_arm{side}", f"arm_{style}.png", 0.23*s, 0.78*s,
             (x+sx*s, y-0.03, 1.16*s), ae)
        arms[side] = ae
    head_e = empty(name+"_headE", (x, y-0.02, 1.98*s), root)
    head_objs = {}
    for hname in heads:
        head_objs[hname] = part(name+f"_head_{hname}", hname, 0.86*s, 0.86*s,
                                (x, y-0.02, 1.98*s), head_e)
    hat_o = None
    if hat_png:
        hat_o = part(name+"_hat", hat_png, 1.02*s, 0.52*s, (x, y-0.04, 2.38*s), head_e)
    return {"root": root, "torso": torso_e, "arms": arms, "head_e": head_e,
            "heads": head_objs, "hat": hat_o, "x": x, "y": y, "s": s}

hero = make_char("hero", -0.85, 0.0, 1.04, "hero",
                 ["hero_head_smirk.png","hero_head_grin.png","hero_head_aim.png","hero_head_wink.png"])
mocker = make_char("mocker", 0.98, 0.05, 1.0, "mocker",
                   ["mocker_head_laugh.png","mocker_head_shock.png","mocker_head_angry.png","mocker_head_dead.png"],
                   hat_png="hat_mocker.png")
crowd1 = make_char("crowd1", -0.05, 1.75, 0.82, "teal",
                   ["crowd_head_laugh.png","crowd_head_shock.png","crowd_head_grin.png"],
                   hat_png="hat_straw.png")
crowd2 = make_char("crowd2", 2.05, 1.95, 0.78, "purple",
                   ["crowd_head_laugh.png","crowd_head_shock.png","crowd_head_grin.png"])

# rifle + flash gripped by hero
rifle_e = empty("rifleE", (-0.57, -0.16, 1.34), hero["root"])
rifle_o = part("rifle", "rifle.png", 1.62, 0.40, (-0.39, -0.16, 1.34), rifle_e)
flash_o = part("flash", "flash.png", 0.85, 0.85, (0.55, -0.18, 1.40), rifle_e)
# tossed hero hat (two variants)
hat_o = part("herohat", "hat_hero.png", 0.92, 0.47, (-0.85, -0.12, 2.44))
hathole_o = part("herohat_hole", "hat_hero_hole.png", 0.92, 0.47, (-0.85, -0.12, 2.44))
# mocker falling hat with hole
mhat_o = part("mockerhat_hole", "hat_mocker_hole.png", 1.02, 0.52, (0.98, -0.30, 2.42))

# bullet / shell / coin / smoke (real 3D props)
def simple_mat(name, color, metal=0.0, rough=0.4, emit=None, alpha=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    bs = m.node_tree.nodes["Principled BSDF"]
    bs.inputs["Base Color"].default_value = (*color, 1)
    bs.inputs["Metallic"].default_value = metal; bs.inputs["Roughness"].default_value = rough
    bs.inputs["Alpha"].default_value = alpha
    if emit:
        bs.inputs["Emission Color"].default_value = (*emit, 1)
        bs.inputs["Emission Strength"].default_value = 0.8
    if alpha < 1: m.surface_render_method = 'DITHERED'
    return m
gold_m = simple_mat("gold", (0.95, 0.62, 0.10), 0.9, 0.22, (0.45, 0.28, 0.03))
bpy.ops.mesh.primitive_uv_sphere_add(segments=18, ring_count=10, location=(0, -0.34, 2.0))
bullet = bpy.context.object; bullet.name = "bullet"; bullet.dimensions = (0.17, 0.048, 0.048)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
bullet.data.materials.append(gold_m)
trail_m = simple_mat("trail", (1.0, 0.85, 0.45), 0, 1, (1.0, 0.8, 0.4), alpha=0.22)
bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=0.026, radius2=0.0, depth=0.45, location=(0, -0.35, 2.0))
trail = bpy.context.object; trail.name = "trail"; trail.data.materials.append(trail_m)
cyl("shell", (-0.28, -0.42, 1.95), 0.028, 0.09, gold_m, verts=12)
shell = bpy.context.object
bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=0.115, depth=0.028, location=(0.5, -0.45, 2.6))
coin = bpy.context.object; coin.name = "coin"; coin.rotation_euler = (_math.radians(90), 0, 0)
coin.data.materials.append(gold_m)
smoke_m = simple_mat("smoke", (0.9, 0.88, 0.84), 0, 1, None, alpha=0.16)
smokes = []
for i in range(3):
    smokes.append(ball(f"smoke{i}", (0.12, -0.4, 2.14), (0.2, 0.2, 0.2), smoke_m))

# camera + target
cam_data2 = bpy.data.cameras.new("Cam2"); cam_data2.lens = 46
cam2 = bpy.data.objects.new("Cam2", cam_data2); sc.collection.objects.link(cam2); sc.camera = cam2
cam_target = empty("camTarget", (0, 0, 1.6))
con = cam2.constraints.new('TRACK_TO'); con.target = cam_target
con.track_axis = 'TRACK_NEGATIVE_Z'; con.up_axis = 'UP_Y'
cam_data2.dof.use_dof = True; cam_data2.dof.aperture_fstop = 7.0
cam_data2.dof.focus_object = cam_target

# ---------- story math (same timeline as v2) ----------
def clamp01(v): return max(0.0, min(1.0, v))
def seg(t, a, b): return clamp01((t - a) / (b - a))
def ease(v): return v * v * (3 - 2 * v)
def lerp(a, b, v): return a + (b - a) * v
def pulse(t, at, dur):
    v = seg(t, at, at + dur)
    return 0.0 if v <= 0 or v >= 1 else _math.sin(v * _math.pi)

SHOTS = [
    (0, 3.4, (-0.55, -4.35, 1.85), (-0.42, -3.65, 1.95), (-0.35, 0, 1.75), (-0.10, 0, 2.0)),
    (3.4, 6.9, (1.05, -3.55, 1.80), (0.98, -2.95, 1.72), (0.95, 0, 1.55), (0.95, 0, 1.50)),
    (6.9, 7.8, (-0.75, -3.30, 1.95), (-0.68, -2.90, 2.0), (-0.55, 0, 1.80), (-0.40, 0, 1.95)),
    (7.8, 10.6, (-0.35, -3.55, 2.25), (0.45, -3.35, 2.60), (-0.05, 0, 2.20), (0.40, 0, 2.75)),
    (10.6, 14.9, (0.95, -3.50, 1.95), (1.05, -3.0, 1.80), (0.90, 0, 1.90), (1.15, 0, 1.45)),
    (14.9, 19.3, (0.05, -4.60, 1.85), (0.05, -4.05, 1.80), (0.05, 0, 1.55), (0.05, 0, 1.50)),
    (19.3, 25.01, (0.75, -3.90, 1.85), (0.92, -3.15, 1.78), (0.60, 0, 1.60), (0.95, 0, 1.55)),
]

def key(obj, frame):
    obj.keyframe_insert("location", frame=frame)
    obj.keyframe_insert("rotation_euler", frame=frame)
    obj.keyframe_insert("scale", frame=frame)

def set_head(char, active, frame):
    for hname, o in char["heads"].items():
        o.hide_render = (hname != active)
        o.keyframe_insert("hide_render", frame=frame)

for f in range(1, TOTAL + 1, 2):
    t = (f - 1) / FPS
    shot1, shot2 = 2.0, 7.8
    toss = ease(seg(t, 0.7, 2.0))
    recoil = pulse(t, shot1, 0.45) + pulse(t, shot2, 0.45)
    hat_fall = seg(t, 2.0, 10.4)
    hat_x = lerp(-0.85, 0.55, toss) + (_math.sin(t * 1.7) * 0.05 if t > 2 else 0)
    hat_z = lerp(2.44, 3.55, toss) if t < 2.0 else 3.55 - ease(hat_fall) * 0.85 + _math.sin(t * 2.3) * 0.04
    hat_spin = t * 2.6 if t < 2 else 5.2 + (t - 2) * 0.45
    # hero
    hero["root"].location = (-0.85, 0, _math.sin(t * 2.1) * 0.012)
    hero["root"].rotation_euler = (0, -recoil * 0.05, 0)
    hero["torso"].scale = (1 + _math.sin(t * 2.1) * 0.02, 1, 1 + _math.sin(t * 2.1) * 0.03)
    hero["arms"]["L"].rotation_euler = (0, 0.25 if t < 0.7 else (2.25 if t < 2.0 else 0.95), 0)
    hero["arms"]["R"].rotation_euler = (0, -1.58 + recoil * 0.16, 0)
    hero["head_e"].rotation_euler = (0, _math.sin(t * 1.3) * 0.04 - recoil * 0.06, 0)
    set_head(hero, "hero_head_smirk.png" if t < 6.9 else
             "hero_head_aim.png" if t < 10.6 else
             "hero_head_wink.png" if t < 19.3 else "hero_head_grin.png", f)
    rifle_e.rotation_euler = (0, -(0.60 + recoil * 0.14), 0)
    rifle_e.location = (-0.57, -0.16, 1.34 + recoil * 0.03)
    flash_o.hide_render = not ((shot1 <= t < shot1 + 0.14) or (shot2 <= t < shot2 + 0.14))
    flash_o.keyframe_insert("hide_render", frame=f)
    # mocker
    laughing = 3.4 < t < 10.4
    laugh = abs(_math.sin(t * 9)) * 0.045 if laughing else 0
    mocker["root"].location = (0.98, 0.05, laugh)
    mocker["root"].rotation_euler = (0, _math.sin(t * 9) * (0.035 if laughing else 0.004), 0)
    mocker["torso"].scale = (1 + _math.sin(t * 2.3 + 0.6) * 0.02, 1, 1 + _math.sin(t * 2.3 + 0.6) * 0.03)
    mocker["arms"]["L"].rotation_euler = (0, 0.45 + laugh * 6, 0)
    mocker["arms"]["R"].rotation_euler = (0, -2.35 if 10.4 < t < 15 else
        (-2.5 + _math.sin(t * 9) * 0.35 if laughing else -0.45), 0)
    mocker["head_e"].rotation_euler = (0, _math.sin(t * 1.6 + 1) * 0.05 + (laugh * 1.2), 0)
    set_head(mocker, "mocker_head_shock.png" if t < 2.1 else
             "mocker_head_laugh.png" if t < 10.4 else
             "mocker_head_shock.png" if t < 15.0 else
             "mocker_head_dead.png" if t < 21.4 else "mocker_head_angry.png", f)
    if mocker["hat"]:
        mocker["hat"].hide_render = t >= 21.4
        mocker["hat"].keyframe_insert("hide_render", frame=f)
        mocker["hat"].rotation_euler = (_math.radians(90), 0, seg(t, 19.3, 21.4) * 0.38 if t > 19.3 else 0)
        mocker["hat"].keyframe_insert("rotation_euler", frame=f)
    # crowd
    for ch, ph in ((crowd1, 0), (crowd2, 1.7)):
        ch["root"].location = (ch["x"], ch["y"], abs(_math.sin(t * 8.4 + ph)) * 0.05 if laughing else 0)
        ch["arms"]["L"].rotation_euler = (0, 0.55 + (_math.sin(t * 7 + ph) * 0.5 if laughing else 0.08), 0)
        ch["arms"]["R"].rotation_euler = (0, -0.55 - (abs(_math.sin(t * 8 + ph)) * 0.7 if laughing else 0), 0)
        ch["head_e"].rotation_euler = (0, _math.sin(t * 2 + ph) * 0.05, 0)
    set_head(crowd1, "crowd_head_shock.png" if t < 2.1 or t > 10.4 else "crowd_head_laugh.png", f)
    set_head(crowd2, "crowd_head_shock.png" if t < 2.1 else
             "crowd_head_laugh.png" if t < 14.9 else "crowd_head_grin.png", f)
    # tossed hat
    for o, active in ((hat_o, t < shot1), (hathole_o, shot1 <= t <= 13.5)):
        o.location = (hat_x, -0.12, hat_z)
        o.rotation_euler = (_math.radians(90), 0, hat_spin)
        o.hide_render = not active
        o.keyframe_insert("hide_render", frame=f); key(o, f)
    # mocker falling hat
    mf = ease(seg(t, 21.4, 23.2))
    mhat_o.location = (0.98 + mf * 0.85, -0.30, 2.42 - mf * mf * 2.05)
    mhat_o.rotation_euler = (_math.radians(90), 0, mf * 2.4)
    mhat_o.hide_render = t < 21.4
    mhat_o.keyframe_insert("hide_render", frame=f); key(mhat_o, f)
    # bullet + trail
    bp = ease(seg(t, shot2, 10.35))
    bx = lerp(-0.02, hat_x - 0.05, bp)
    bz = lerp(2.02, hat_z - 0.05, bp) + _math.sin(bp * _math.pi) * 0.06
    bang = _math.atan2(hat_z - 2.02, hat_x + 0.02)
    bullet.location = (bx, -0.34, bz); bullet.rotation_euler = (0, -bang, 0)
    bullet.hide_render = not (shot2 <= t <= 10.45)
    bullet.keyframe_insert("hide_render", frame=f); key(bullet, f)
    trail.location = (bx - _math.cos(bang) * 0.5, -0.35, bz - _math.sin(bang) * 0.5)
    trail.rotation_euler = (0, _math.radians(90) - bang, 0)
    trail.hide_render = bullet.hide_render
    trail.keyframe_insert("hide_render", frame=f); key(trail, f)
    # shell
    sp_ = seg(t, shot2, 10.2)
    shell.location = (-0.28 + sp_ * 0.55, -0.42, 1.95 + _math.sin(sp_ * _math.pi) * 0.55 - sp_ * sp_ * 0.9)
    shell.rotation_euler = (sp_ * 9, sp_ * 6, 0)
    shell.hide_render = not (shot2 <= t <= 10.3)
    shell.keyframe_insert("hide_render", frame=f); key(shell, f)
    # coin
    cp = seg(t, 10.35, 13.2)
    coin.location = (lerp(hat_x, 1.42, ease(cp)), -0.45,
                     lerp(hat_z - 0.25, 1.28, cp * cp) if t < 13.2 else 1.28 + _math.sin(t * 3) * 0.012)
    coin.rotation_euler = (_math.radians(90), 0, t * (7 if t < 13.2 else 1.2))
    coin.hide_render = t < 10.35
    coin.keyframe_insert("hide_render", frame=f); key(coin, f)
    # smoke
    smoke_p = max(seg(t, shot1, shot1 + 1.6), seg(t, shot2, shot2 + 2.2))
    smoke_on = (shot1 < t < shot1 + 1.6) or (shot2 < t < shot2 + 2.2)
    for i, sm in enumerate(smokes):
        sm.location = (0.12 + smoke_p * (0.5 + i * 0.22), -0.40, 2.14 + smoke_p * (0.35 + i * 0.14))
        s_ = 0.16 + smoke_p * (0.34 + i * 0.14); sm.scale = (s_, s_, s_)
        sm.hide_render = not smoke_on
        sm.keyframe_insert("hide_render", frame=f); key(sm, f)
    # camera
    shot = next((s for s in SHOTS if s[0] <= t < s[1]), SHOTS[-1])
    sp2 = ease(seg(t, shot[0], shot[1]))
    kick = pulse(t, shot1, 0.3) * 0.05 + pulse(t, shot2, 0.3) * 0.05
    cam2.location = tuple(lerp(shot[2][i], shot[3][i], sp2) for i in range(3))
    cam2.location = (cam2.location[0], cam2.location[1], cam2.location[2] + kick * 0.35)
    cam_target.location = tuple(lerp(shot[4][i], shot[5][i], sp2) for i in range(3))
    cam2.keyframe_insert("location", frame=f)
    cam_target.keyframe_insert("location", frame=f)
    for ch in (hero, mocker, crowd1, crowd2):
        key(ch["root"], f); key(ch["torso"], f); key(ch["head_e"], f)
        key(ch["arms"]["L"], f); key(ch["arms"]["R"], f)
    key(rifle_e, f)

# linear-ish interpolation for story keys (no overshoot)
for ob in bpy.data.objects:
    if ob.animation_data and ob.animation_data.action:
        for fc in ob.animation_data.action.fcurves:
            for kp in fc.keyframe_points:
                kp.interpolation = 'BEZIER'
                kp.handle_left_type = kp.handle_right_type = 'AUTO_CLAMPED'

if os.environ.get("SAVE_BLEND"):
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BASE, "scene.blend"))
    print("SAVED_BLEND")
print("SCENE_BUILT objects", len(bpy.data.objects), "frames", TOTAL)
