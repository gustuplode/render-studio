# Realistic Remake — Fort Device OPENING DEMO (13.9s, frames 0-416 @30fps)
# One deterministic bpy build: 8 shots, hard cuts via camera markers,
# sets segregated in world space, characters = MPFB humans appended from
# the blender-studio library (same asset as the delivered Shot 1 still).
# Modes (argv after --):
#   stills [samples]  -> render 8 gate stills to stills/
#   blend             -> build + save scene.blend next to this script
#   (default)         -> build + save scene.blend
import bpy, sys, os, math, random
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
MODE = argv[0] if len(argv) > 0 else "blend"
SAMPLES = int(argv[1]) if len(argv) > 1 else 32

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__)) if "__file__" in globals() else os.getcwd()
LIB_LOCAL = os.path.join(SCRIPT_DIR, "studio_library.blend")
LIB = LIB_LOCAL if os.path.exists(LIB_LOCAL) else "/home/hatch/workspace/blender-studio/library/studio_library.blend"
FPS = 30
F_END = 416

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = FPS
scene.frame_start = 0
scene.frame_end = F_END
random.seed(7)

# ---------------------------------------------------------------- characters
def append_char(tag):
    before = set(bpy.data.objects)
    with bpy.data.libraries.load(LIB, link=False) as (df, dt):
        dt.collections = ["CHAR"]
    for col in dt.collections:
        if col:
            scene.collection.children.link(col)
    new = [o for o in bpy.data.objects if o not in before]
    root = next(o for o in new if o.name.startswith("HumanRootGen"))
    rig = next(o for o in new if o.type == "ARMATURE")
    # body = largest mesh among new objects (the basemesh)
    body = max((o for o in new if o.type == "MESH"), key=lambda o: len(o.data.vertices))
    suit = next(o for o in new if "casualsuit" in o.name)
    for o in new:
        o.name = tag + "_" + o.name
    return {"tag": tag, "root": root, "rig": rig, "body": body, "suit": suit, "objs": new}

def set_expr(char, **keys):
    sk = char["body"].data.shape_keys.key_blocks
    for k, v in keys.items():
        name = "expr2_" + k
        if name in sk:
            sk[name].value = v

def key_expr(char, key_name, frame, value):
    sk = char["body"].data.shape_keys.key_blocks
    kb = sk["expr2_" + key_name]
    kb.value = value
    kb.keyframe_insert(data_path="value", frame=frame)
    # teeth follow mouth_open
    if key_name == "mouth_open":
        for o in char["objs"]:
            if o.data and getattr(o.data, "shape_keys", None) and "expr2_mouth_open" in o.data.shape_keys.key_blocks:
                if o == char["body"]:
                    continue
                tk = o.data.shape_keys.key_blocks["expr2_mouth_open"]
                tk.value = value
                tk.keyframe_insert(data_path="value", frame=frame)

def tint_suit(char, rgb):
    mat = char["suit"].data.materials[0]
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    bc = bsdf.inputs["Base Color"]
    if bc.is_linked:
        src = bc.links[0].from_socket
        mix = nt.nodes.new("ShaderNodeMixRGB")
        mix.blend_type = "MULTIPLY"; mix.inputs[0].default_value = 1.0
        mix.inputs[2].default_value = (*rgb, 1.0)
        nt.links.new(src, mix.inputs[1]); nt.links.new(mix.outputs[0], bc)
    else:
        bc.default_value = (*rgb, 1.0)

def key_loc(obj, frame, loc):
    obj.location = loc
    obj.keyframe_insert(data_path="location", frame=frame)

def key_rot_e(obj, frame, rot):
    obj.rotation_mode = "XYZ"
    obj.rotation_euler = rot
    obj.keyframe_insert(data_path="rotation_euler", frame=frame)

def park(char, frame, z=-6.0):
    key_loc(char["root"], frame, Vector((char["root"].location.x, char["root"].location.y, z)))

# ---------------------------------------------------------------- materials
def wood_mat(name, base=(0.46, 0.29, 0.15), dark=(0.26, 0.15, 0.07)):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n = m.node_tree.nodes; l = m.node_tree.links
    b = n.get("Principled BSDF")
    tc = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1.0, 6.0, 1.0)
    wv = n.new("ShaderNodeTexWave"); wv.wave_type = "BANDS"; wv.bands_direction = "Y"
    wv.inputs["Scale"].default_value = 3.0; wv.inputs["Distortion"].default_value = 2.2
    wv.inputs["Detail"].default_value = 4.0
    ramp = n.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (*dark, 1); ramp.color_ramp.elements[1].color = (*base, 1)
    nz = n.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 9.0
    bump = n.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.25
    l.new(tc.outputs["Generated"], mp.inputs["Vector"]); l.new(mp.outputs["Vector"], wv.inputs["Vector"])
    l.new(wv.outputs["Fac"], ramp.inputs["Fac"]); l.new(ramp.outputs["Color"], b.inputs["Base Color"])
    l.new(nz.outputs["Fac"], bump.inputs["Height"]); l.new(bump.outputs["Normal"], b.inputs["Normal"])
    b.inputs["Roughness"].default_value = 0.82
    return m

def stone_mat(name, tint):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n = m.node_tree.nodes; l = m.node_tree.links
    b = n.get("Principled BSDF")
    nz = n.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 7.0
    nz.inputs["Detail"].default_value = 6.0
    ramp = n.new("ShaderNodeValToRGB")
    c0 = tuple(max(0.0, c * 0.72) for c in tint)
    ramp.color_ramp.elements[0].color = (*c0, 1); ramp.color_ramp.elements[1].color = (*tint, 1)
    bump = n.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.5
    l.new(nz.outputs["Fac"], ramp.inputs["Fac"]); l.new(ramp.outputs["Color"], b.inputs["Base Color"])
    l.new(nz.outputs["Fac"], bump.inputs["Height"]); l.new(bump.outputs["Normal"], b.inputs["Normal"])
    b.inputs["Roughness"].default_value = 0.95
    return m

def plain_mat(name, color, rough=0.85, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes.get("Principled BSDF")
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    return m

WOOD = wood_mat("WoodBoard")
WOOD_DARK = wood_mat("WoodDark", (0.32, 0.19, 0.09), (0.17, 0.10, 0.04))
IRON = plain_mat("Iron", (0.16, 0.15, 0.16), 0.45, 0.85)
STEEL = plain_mat("Steel", (0.55, 0.57, 0.60), 0.30, 0.95)
GOLD = plain_mat("GoldTrim", (0.83, 0.62, 0.18), 0.35, 0.9)
ARMOR_BLUE = plain_mat("ArmorBlue", (0.10, 0.20, 0.45), 0.38, 0.75)
HOLE_M = plain_mat("HoleDark", (0.02, 0.015, 0.01), 1.0)
CLOTH_W = plain_mat("HeadbandWhite", (0.92, 0.90, 0.86), 0.95)
RED = plain_mat("PlumeRed", (0.62, 0.08, 0.08), 0.9)
UMB_M = plain_mat("UmbrellaDark", (0.16, 0.03, 0.04), 0.9)
YELLOW = plain_mat("BannerYellow", (0.92, 0.72, 0.10), 0.9)
GREEN = plain_mat("ValleyGreen", (0.24, 0.42, 0.16), 1.0)
DIRT = plain_mat("RoadDirt", (0.45, 0.36, 0.24), 1.0)

def box(name, loc, dims, mat, rot=(0, 0, 0), bevel=0.0, parent=None):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.active_object; o.name = name; o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if mat: o.data.materials.append(mat)
    if bevel > 0:
        mod = o.modifiers.new("bev", "BEVEL"); mod.width = bevel; mod.segments = 2
    if parent:
        o.parent = parent
        o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o

def cyl(name, loc, r, depth, mat, rot=(0, 0, 0), verts=24, parent=None):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    o = bpy.context.active_object; o.name = name
    if mat: o.data.materials.append(mat)
    if parent:
        o.parent = parent
        o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o

def seg(name, a, b, r, mat, parent=None):
    mid = (a + b) / 2; d = b - a
    o = cyl(name, tuple(mid), r, d.length, mat)
    o.rotation_mode = "QUATERNION"
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    if parent:
        o.parent = parent
        o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o

def empty_at(name, pos, parent=None):
    e = bpy.data.objects.new(name, None); e.empty_display_size = 0.05
    e.location = pos; scene.collection.objects.link(e)
    if parent:
        e.parent = parent
        e.matrix_parent_inverse = parent.matrix_world.inverted()
    return e

# ================================================================ COURTYARD SET (origin)
# ground + fort wall (from Shot 1 build)
mortar = plain_mat("Mortar", (0.23, 0.21, 0.19), 1.0)
box("WallBack", (0, 1.55, 2.0), (7.5, 0.25, 4.2), mortar)
for row in range(9):
    z = 0.24 + row * 0.30
    off = 0.29 if row % 2 else 0.0
    for i in range(7):
        x = -2.05 + i * 0.62 + off
        tint = 0.42 + random.uniform(-0.05, 0.06)
        box(f"Stone{row}_{i}", (x, 1.40, z), (0.56, 0.22, 0.26),
            stone_mat(f"Stone{row}_{i}", (tint, tint * 0.97, tint * 0.90)), bevel=0.02)
for i in range(6):
    x = -1.95 + i * 0.78
    box(f"Merlon{i}", (x, 1.40, 3.12), (0.44, 0.24, 0.42),
        stone_mat(f"Merlon{i}", (0.44, 0.43, 0.40)), bevel=0.02)
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0))
g = bpy.context.active_object; g.name = "CourtGround"
g.data.materials.append(stone_mat("GroundStone", (0.36, 0.32, 0.27)))

# bench + perforated board (board parented so it can move to the cart in shot 8)
box("BenchTop", (0.02, -0.52, 0.90), (1.20, 0.68, 0.05), WOOD_DARK, bevel=0.008)
for lx in (-0.50, 0.54):
    for ly in (-0.78, -0.26):
        box("BenchLeg", (lx, ly, 0.44), (0.07, 0.07, 0.88), WOOD_DARK)
board = box("Board", (0.05, -0.52, 0.955), (0.85, 0.55, 0.05), WOOD, bevel=0.005)
DRILL_PT = Vector((0.10, -0.47, 0.982))
for lx in (-0.25, -0.10, 0.05, 0.20, 0.35):
    for ly in (-0.68, -0.52, -0.36):
        p = Vector((lx, ly, 0.958))
        if (p - DRILL_PT).length < 0.03:
            continue
        cyl("Hole", tuple(p), 0.017, 0.056, HOLE_M, verts=16, parent=board)

# bit-brace, parented to a spin empty at the drill point (crank animation)
brace_spin = empty_at("BraceSpin", DRILL_PT + Vector((0, 0, 0.14)))
T = DRILL_PT
seg("Bit", T, T + Vector((0, 0, 0.05)), 0.008, STEEL, parent=brace_spin)
seg("Chuck", T + Vector((0, 0, 0.05)), T + Vector((0, 0, 0.10)), 0.020, IRON, parent=brace_spin)
seg("Shaft", T + Vector((0, 0, 0.10)), T + Vector((0, 0, 0.14)), 0.011, STEEL, parent=brace_spin)
top = T + Vector((0, 0, 0.14))
seg("CrankArmA", top, top + Vector((-0.13, 0, 0)), 0.010, IRON, parent=brace_spin)
grip_a = top + Vector((-0.13, 0, 0)); grip_b = grip_a + Vector((0, 0, 0.095))
seg("CrankGrip", grip_a, grip_b, 0.017, WOOD_DARK, parent=brace_spin)
seg("CrankArmB", grip_b, grip_b + Vector((0.13, 0, 0)), 0.010, IRON, parent=brace_spin)
stem_a = grip_b + Vector((0.13, 0, 0)); stem_b = stem_a + Vector((0, 0, 0.04))
seg("PadStem", stem_a, stem_b, 0.011, STEEL, parent=brace_spin)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.042, location=tuple(stem_b + Vector((0, 0, 0.018))))
pad = bpy.context.active_object; pad.name = "TopPad"; pad.scale = (1.05, 1.05, 0.72)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
pad.data.materials.append(WOOD_DARK)
pad.parent = brace_spin; pad.matrix_parent_inverse = brace_spin.matrix_world.inverted()
GRIP_R0 = (grip_a + grip_b) / 2 + Vector((0.01, 0.01, 0))
PAD_T = stem_b + Vector((0, 0.015, 0.04))
# crank rotation: grip orbits the Z axis through DRILL_PT at radius 0.13
# IK_R target follows: pos = centre + R*(cos,sin) in the XY plane at grip height
CRANK_C = DRILL_PT + Vector((0, 0, 0.14 + 0.0475))

# handcart (shot 8), right side of courtyard
cart = empty_at("Cart", Vector((1.55, -0.45, 0)))
box("CartBed", (1.55, -0.45, 0.62), (0.95, 0.62, 0.06), WOOD_DARK, bevel=0.008, parent=cart)
for sx in (-0.40, 0.40):
    cyl("CartWheel", (1.55 + sx, -0.45, 0.34), 0.34, 0.05, WOOD_DARK, rot=(0, math.pi / 2, 0), verts=20, parent=cart)
    seg("CartSpoke", Vector((1.55 + sx, -0.45, 0.34)) + Vector((0, -0.05 if sx < 0 else 0.05, -0.30)),
        Vector((1.55 + sx, -0.45, 0.34)) + Vector((0, -0.05 if sx < 0 else 0.05, 0.30)), 0.02, WOOD, parent=cart)
seg("CartHandleL", Vector((1.20, -0.85, 0.60)), Vector((1.05, -1.25, 0.45)), 0.025, WOOD_DARK, parent=cart)
seg("CartHandleR", Vector((1.90, -0.85, 0.60)), Vector((2.05, -1.25, 0.45)), 0.025, WOOD_DARK, parent=cart)
box("CartLeg", (1.30, -0.95, 0.28), (0.06, 0.06, 0.56), WOOD_DARK, parent=cart)
box("CartLeg2", (1.80, -0.95, 0.28), (0.06, 0.06, 0.56), WOOD_DARK, parent=cart)

# ================================================================ GRINDSTONE SET (courtyard left, x=-3.4)
gs = empty_at("GrindSet", Vector((-3.4, -0.4, 0)))
box("GSFrameL", (-3.75, -0.40, 0.45), (0.08, 0.10, 0.90), WOOD_DARK, parent=gs)
box("GSFrameR", (-3.05, -0.40, 0.45), (0.08, 0.10, 0.90), WOOD_DARK, parent=gs)
box("GSBeam", (-3.40, -0.26, 0.80), (0.85, 0.10, 0.08), WOOD_DARK, parent=gs)
wheel = cyl("GrindWheel", (-3.40, -0.40, 0.62), 0.30, 0.07,
            stone_mat("GrindStone", (0.45, 0.44, 0.42)), rot=(math.pi / 2, 0, 0), verts=28, parent=gs)
seg("GSAxle", Vector((-3.40, -0.52, 0.62)), Vector((-3.40, -0.28, 0.62)), 0.022, IRON, parent=gs)
seg("GSCrankArm", Vector((-3.40, -0.24, 0.62)), Vector((-3.40, -0.24, 0.44)), 0.014, IRON, parent=gs)
seg("GSCrankGrip", Vector((-3.40, -0.24, 0.44)), Vector((-3.40, -0.10, 0.44)), 0.016, WOOD_DARK, parent=gs)
# sword: blade resting on wheel top edge, angled; handle toward Soldier A (+x side)
sword = empty_at("Sword", Vector((-3.13, -0.40, 0.90)), parent=gs)
box("SwordBlade", (-3.28, -0.40, 0.945), (0.34, 0.012, 0.055), STEEL, rot=(0, 0.10, 0), bevel=0.003, parent=sword)
box("SwordGuard", (-3.06, -0.40, 0.965), (0.03, 0.10, 0.02), GOLD, parent=sword)
seg("SwordGrip", Vector((-3.03, -0.40, 0.97)), Vector((-2.93, -0.40, 0.99)), 0.016, WOOD_DARK, parent=sword)

# ================================================================ FORT EXTERIOR SET (shot 2, x=100)
ex = empty_at("FortExt", Vector((100, 0, 0)))
bpy.ops.mesh.primitive_plane_add(size=120, location=(100, 25, -0.05))
vp = bpy.context.active_object; vp.name = "Valley"; vp.data.materials.append(GREEN); vp.parent = ex
vp.matrix_parent_inverse = ex.matrix_world.inverted()
box("Road", (100, 18, 0.0), (3.2, 34, 0.04), DIRT, parent=ex)
# curtain wall + pagoda tower
box("ExtWall", (100, 2.0, 3.0), (16, 1.2, 6.0), stone_mat("ExtStone", (0.36, 0.35, 0.33)), bevel=0.03, parent=ex)
for i in range(9):
    box(f"ExtMerlon{i}", (93.0 + i * 1.75, 2.0, 6.35), (0.9, 1.1, 0.7), stone_mat(f"ExtM{i}", (0.44, 0.43, 0.40)), parent=ex)
for lvl, (w, z0) in enumerate(((3.4, 6.0), (2.7, 8.3), (2.0, 10.4))):
    box(f"Tower{lvl}", (103.8, 2.0, z0 + w * 0.28), (w, w * 0.8, w * 0.56), stone_mat(f"Twr{lvl}", (0.38, 0.37, 0.34)), bevel=0.03, parent=ex)
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=w * 0.85, radius2=0.15, depth=1.1,
                                    location=(103.8, 2.0, z0 + w * 0.56 + 0.55), rotation=(0, 0, math.pi / 4))
    roof = bpy.context.active_object; roof.name = f"TowerRoof{lvl}"
    roof.data.materials.append(plain_mat(f"Roof{lvl}", (0.16, 0.28, 0.38), 0.7))
    roof.parent = ex; roof.matrix_parent_inverse = ex.matrix_world.inverted()
# distant army: small dark ranks on the road (readable as formation at wide)
army_far = empty_at("ArmyFar", Vector((100, 25, 0)), parent=ex)
ARMY_M = plain_mat("ArmyFarMat", (0.20, 0.20, 0.24), 0.8, 0.3)
for r_ in range(4):
    for c_ in range(7):
        box(f"FarSoldier{r_}_{c_}", (98.55 + c_ * 0.47, 25 + r_ * 1.2, 0.72), (0.36, 0.24, 1.45), ARMY_M, parent=army_far)
        cyl(f"FarSpear{r_}_{c_}", (98.55 + c_ * 0.47 + 0.14, 25 + r_ * 1.2, 1.50), 0.018, 1.7, IRON, parent=army_far)
box("FarBanner", (101.8, 25.5, 1.75), (0.95, 0.04, 0.70), YELLOW, parent=army_far)
seg("FarBannerPole", Vector((101.8, 25.5, 0.2)), Vector((101.8, 25.5, 2.4)), 0.028, WOOD_DARK, parent=army_far)

# ================================================================ ARMY FIELD SET (shot 3, x=200)
fd = empty_at("ArmyField", Vector((200, 0, 0)))
bpy.ops.mesh.primitive_plane_add(size=140, location=(200, 10, -0.05))
fp = bpy.context.active_object; fp.name = "Field"; fp.data.materials.append(GREEN)
fp.parent = fd; fp.matrix_parent_inverse = fd.matrix_world.inverted()
box("FieldRoad", (200, 8, 0.0), (7.0, 60, 0.04), DIRT, parent=fd)
# fort silhouette far behind camera-side direction of travel (army marches toward -Y, fort at -Y)
box("FarFort", (200, -38, 5.0), (22, 2.0, 10.0), stone_mat("FarFortStone", (0.42, 0.41, 0.39)), parent=fd)
box("FarFortTower", (200, -38, 12.5), (4.5, 3.5, 5.0), stone_mat("FarFortTwr", (0.44, 0.43, 0.40)), parent=fd)

ranks = empty_at("Ranks", Vector((200, 14, 0)), parent=fd)
SOLD_M = plain_mat("SoldierGrey", (0.32, 0.34, 0.38), 0.6, 0.5)
SOLD_M2 = plain_mat("SoldierTan", (0.45, 0.38, 0.26), 0.85)
def low_soldier(parent, x, y, mat):
    cyl("LSBody", (x, y, 0.62), 0.16, 0.85, mat, verts=10, parent=parent)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.13, location=(x, y, 1.22))
    h = bpy.context.active_object; h.name = "LSHead"; h.data.materials.append(plain_mat("SkinLow", (0.76, 0.58, 0.44), 0.8))
    h.parent = parent; h.matrix_parent_inverse = parent.matrix_world.inverted()
    cyl("LSHelm", (x, y, 1.33), 0.14, 0.09, IRON, verts=10, parent=parent)
    seg("LSSpear", Vector((x + 0.22, y, 0.35)), Vector((x + 0.22, y, 1.95)), 0.014, WOOD_DARK, parent=parent)
    box("LSShield", (x - 0.24, y - 0.05, 0.72), (0.07, 0.42, 0.62), WOOD_DARK, bevel=0.01, parent=parent)
for r_ in range(4):
    if r_ == 0:
        continue  # front rank = real MPFB humans (added in CHARACTERS section, v2 fix)
    for c_ in range(6):
        low_soldier(ranks, 197.2 + c_ * 1.05 + (0.4 if r_ % 2 else 0), 14 + r_ * 1.5, SOLD_M if (r_ + c_) % 3 else SOLD_M2)
# leader platform (centre-front of ranks)
plat = empty_at("Platform", Vector((200, 11.8, 0)), parent=fd)
box("PlatDeck", (200, 11.8, 0.95), (1.7, 1.5, 0.10), WOOD_DARK, bevel=0.01, parent=plat)
for wx in (199.35, 200.65):
    for wy in (11.25, 12.35):
        cyl("PlatWheel", (wx, wy, 0.42), 0.42, 0.07, WOOD_DARK, rot=(0, math.pi / 2, 0), verts=18, parent=plat)
seg("PlatShaftL", Vector((199.5, 11.2, 0.55)), Vector((199.2, 9.6, 0.45)), 0.03, WOOD_DARK, parent=plat)
seg("PlatShaftR", Vector((200.5, 11.2, 0.55)), Vector((200.8, 9.6, 0.45)), 0.03, WOOD_DARK, parent=plat)
# leader figure = real MPFB human (added in CHARACTERS section, v2 fix — the
# primitive cylinder+ball leader read as toy blocks in the v1 render)
# ceremonial umbrella over leader (deep dark red, muted — v2 fix)
seg("UmbPole", Vector((199.55, 12.25, 1.0)), Vector((199.55, 12.25, 3.02)), 0.022, WOOD_DARK, parent=plat)
bpy.ops.mesh.primitive_cone_add(vertices=18, radius1=0.85, radius2=0.05, depth=0.35, location=(199.55, 12.25, 3.07))
umb = bpy.context.active_object; umb.name = "Umbrella"; umb.data.materials.append(UMB_M)
umb.parent = plat; umb.matrix_parent_inverse = plat.matrix_world.inverted()
# yellow banner at ranks' right
seg("BannerPole", Vector((201.9, 14.5, 0)), Vector((201.9, 14.5, 2.6)), 0.028, WOOD_DARK, parent=ranks)
banner = box("Banner", (201.9, 14.5, 2.25), (0.04, 0.95, 0.62), YELLOW, parent=ranks)

# ================================================================ CHARACTERS
def add_ik(char, tgt_r, tgt_l, pole_r_pos, pole_l_pos):
    pb = char["rig"].pose.bones
    pr = empty_at(char["tag"] + "_PoleR", pole_r_pos); pl = empty_at(char["tag"] + "_PoleL", pole_l_pos)
    for bone_name, tgt, pole in (("lowerarm_r", tgt_r, pr), ("lowerarm_l", tgt_l, pl)):
        con = pb[bone_name].constraints.new("IK")
        con.target = tgt; con.chain_count = 2; con.pole_target = pole
    return pr, pl

def curl_fingers(char, amount=0.85, sides=("_l", "_r")):
    pb = char["rig"].pose.bones
    for side in sides:
        for f in ("index", "middle", "ring", "pinky"):
            for j in ("01", "02", "03"):
                b = pb[f"{f}_{j}{side}"]; b.rotation_mode = "XYZ"
                b.rotation_euler.x = amount if j != "03" else amount * 0.7
        for j in ("01", "02", "03"):
            b = pb[f"thumb_{j}{side}"]; b.rotation_mode = "XYZ"
            b.rotation_euler.x = 0.45; b.rotation_euler.z = -0.35 if side == "_r" else 0.35

def key_bone(char, bone, frame, rot):
    b = char["rig"].pose.bones[bone]
    b.rotation_mode = "XYZ"; b.rotation_euler = rot
    b.keyframe_insert(data_path="rotation_euler", frame=frame)

def key_sk(char, name, frame, value):
    kb = char["body"].data.shape_keys.key_blocks["expr2_" + name]
    kb.value = value
    kb.keyframe_insert(data_path="value", frame=frame)

# ---- inventor (append 1) ----
inv = append_char("INV")
tint_suit(inv, (0.58, 0.24, 0.14))
set_expr(inv, brow_lower=0.75, eye_squint=0.32, mouth_tight=0.55, nose_scrunch=0.15)
curl_fingers(inv)
ik_r = empty_at("IK_R", GRIP_R0); ik_l = empty_at("IK_L", PAD_T)
add_ik(inv, ik_r, ik_l, Vector((-0.60, 0.15, 0.92)), Vector((0.60, 0.15, 0.95)))
DRILL_FRAMES = [0, 50, 224, 282, 283, 371, 413]
for f in DRILL_FRAMES:
    key_bone(inv, "spine_02", f, (0.14, 0, 0)); key_bone(inv, "spine_03", f, (0.16, 0, 0))
    key_bone(inv, "neck_01", f, (0.08, 0, 0)); key_bone(inv, "head", f, (0.22, 0, -0.05))
for f in (414, 416):
    key_bone(inv, "spine_02", f, (0.30, 0, 0)); key_bone(inv, "spine_03", f, (0.34, 0, 0))
    key_bone(inv, "neck_01", f, (0.10, 0, 0)); key_bone(inv, "head", f, (0.30, 0, -0.05))
# crank: brace spin + IK_R circling, shots 1 (0-50) and 5 (224-282); frozen in shot 6
def crank_keys(f0, f1):
    f = f0
    while f <= f1:
        th = f * 0.12
        brace_spin.rotation_euler = (0, 0, th)
        brace_spin.keyframe_insert(data_path="rotation_euler", frame=f)
        ik_r.location = CRANK_C + Vector((-0.13 * math.cos(th), -0.13 * math.sin(th), 0)) + Vector((0.01, 0.01, 0))
        ik_r.keyframe_insert(data_path="location", frame=f)
        f += 5
crank_keys(0, 50); crank_keys(224, 282)
th6 = 282 * 0.12
grip6 = CRANK_C + Vector((-0.13 * math.cos(th6), -0.13 * math.sin(th6), 0)) + Vector((0.01, 0.01, 0))
for f in (283, 371, 413):
    brace_spin.rotation_euler = (0, 0, th6); brace_spin.keyframe_insert(data_path="rotation_euler", frame=f)
    ik_r.location = grip6; ik_r.keyframe_insert(data_path="location", frame=f)
# IK_L: on pad; shot-5 adjust beat (lift ~f250, back ~f268); shot 8 to board-on-cart
for f in (0, 224, 244):
    ik_l.location = PAD_T; ik_l.keyframe_insert(data_path="location", frame=f)
for f in (252, 260):
    ik_l.location = Vector((0.32, -0.28, 1.18)); ik_l.keyframe_insert(data_path="location", frame=f)
for f in (268, 282, 283, 371, 413):
    ik_l.location = PAD_T; ik_l.keyframe_insert(data_path="location", frame=f)
ik_l.location = Vector((1.38, -0.30, 1.06)); ik_l.keyframe_insert(data_path="location", frame=414)
ik_l.location = Vector((1.38, -0.30, 1.06)); ik_l.keyframe_insert(data_path="location", frame=416)
ik_r.location = Vector((1.50, -0.52, 1.12)); ik_r.keyframe_insert(data_path="location", frame=414)
ik_r.location = Vector((1.50, -0.52, 1.12)); ik_r.keyframe_insert(data_path="location", frame=416)
# inventor root: bench 0-382, parked shot 7, at cart shot 8 (rotated to face +X)
key_loc(inv["root"], 0, Vector((0, 0, 0))); key_loc(inv["root"], 382, Vector((0, 0, 0)))
key_loc(inv["root"], 383, Vector((0, 0, -6))); key_loc(inv["root"], 413, Vector((0, 0, -6)))
key_loc(inv["root"], 414, Vector((0.80, 0.10, 0))); key_loc(inv["root"], 416, Vector((0.80, 0.10, 0)))
key_rot_e(inv["root"], 413, (0, 0, 0)); key_rot_e(inv["root"], 414, (0, 0, math.pi / 2)); key_rot_e(inv["root"], 416, (0, 0, math.pi / 2))
# board: on bench until 413, leaning on cart at 414
key_loc(board, 0, Vector((0.05, -0.52, 0.955))); key_loc(board, 413, Vector((0.05, -0.52, 0.955)))
key_loc(board, 414, Vector((1.55, -0.30, 0.80))); key_loc(board, 416, Vector((1.55, -0.30, 0.80)))
key_rot_e(board, 413, (0, 0, 0)); key_rot_e(board, 414, (0.80, 0, 0)); key_rot_e(board, 416, (0.80, 0, 0))
# brace parked in shot 8
brace0 = brace_spin.location.copy()
key_loc(brace_spin, 413, brace0); key_loc(brace_spin, 414, brace0 + Vector((0, 0, -6)))
# wrench appears in inventor's right hand area only in shot 8
wrench = seg("Wrench", Vector((1.44, -0.54, 1.06)), Vector((1.58, -0.63, 1.16)), 0.014, STEEL)
bolt1 = cyl("Bolt1", (1.50, -0.565, 1.10), 0.020, 0.025, IRON, rot=(math.pi / 2, 0, 0), verts=6)
_wr = wrench.location.copy()
key_loc(wrench, 0, _wr + Vector((0, 0, -6))); key_loc(wrench, 413, _wr + Vector((0, 0, -6)))
key_loc(wrench, 414, _wr); key_loc(wrench, 416, _wr)
_b1 = bolt1.location.copy()
key_loc(bolt1, 0, _b1 + Vector((0, 0, -6))); key_loc(bolt1, 413, _b1 + Vector((0, 0, -6)))
key_loc(bolt1, 414, _b1); key_loc(bolt1, 416, _b1)

# ---- commander (append 2) ----
cmd = append_char("CMD")
tint_suit(cmd, (0.30, 0.42, 0.95))
set_expr(cmd, brow_raise=0.35, mouth_frown=0.25, eye_squint=0.10)
curl_fingers(cmd, amount=0.35)
CMD_F = Vector((-0.95, -0.10, 0)); CMD_IN = Vector((-2.30, -0.10, 0))
key_loc(cmd["root"], 0, CMD_IN + Vector((0, 0, -6))); key_loc(cmd["root"], 282, CMD_IN + Vector((0, 0, -6)))
key_loc(cmd["root"], 283, CMD_IN); key_loc(cmd["root"], 302, CMD_F); key_loc(cmd["root"], 416, CMD_F)
cmd_ik_r = empty_at("CMD_IK_R", Vector((0.02, -0.58, 1.02)))   # gesturing toward the holes
cmd_ik_l = empty_at("CMD_IK_L", Vector((-1.28, -0.02, 0.86)))  # left hand at side
add_ik(cmd, cmd_ik_r, cmd_ik_l, Vector((-0.30, 0.35, 1.0)), Vector((-1.65, 0.30, 0.95)))
for f in (283, 330, 371, 383, 413):
    key_bone(cmd, "spine_02", f, (0.05, 0, 0)); key_bone(cmd, "spine_03", f, (0.06, 0, 0))
    key_bone(cmd, "head", f, (0.06, 0, 0.10))
# mouth: ONLY during his line 283-371 (lip flap), closed elsewhere
key_expr(cmd, "mouth_open", 283, 0.0)
f = 290
while f <= 364:
    key_expr(cmd, "mouth_open", f, 0.45)
    key_expr(cmd, "mouth_open", f + 2, 0.12)
    f += 4
key_expr(cmd, "mouth_open", 371, 0.0); key_expr(cmd, "mouth_open", 383, 0.0); key_expr(cmd, "mouth_open", 413, 0.0)
# expression change at shot 7: skeptic -> doubtful judging
key_sk(cmd, "brow_raise", 371, 0.35); key_sk(cmd, "brow_raise", 383, 0.05); key_sk(cmd, "brow_raise", 413, 0.05)
key_sk(cmd, "brow_lower", 371, 0.0); key_sk(cmd, "brow_lower", 383, 0.40); key_sk(cmd, "brow_lower", 413, 0.40)
key_sk(cmd, "mouth_frown", 371, 0.25); key_sk(cmd, "mouth_frown", 383, 0.30); key_sk(cmd, "mouth_frown", 413, 0.30)
key_sk(cmd, "eye_squint", 371, 0.10); key_sk(cmd, "eye_squint", 383, 0.20); key_sk(cmd, "eye_squint", 413, 0.20)
# commander armour + helmet (placed after pose eval at f330, parented to root)
scene.frame_set(330); bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get(); ev = cmd["rig"].evaluated_get(dg)
head_wp = cmd["rig"].matrix_world @ ev.pose.bones["head"].head
def cmd_part(obj):
    obj.parent = cmd["root"]; obj.matrix_parent_inverse = cmd["root"].matrix_world.inverted()
    return obj
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.21, location=tuple(CMD_F + Vector((0, -0.055, 1.22))))
bp = bpy.context.active_object; bp.name = "CmdChest"; bp.scale = (0.95, 0.48, 1.15)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
bp.data.materials.append(ARMOR_BLUE); cmd_part(bp)
cmd_part(box("CmdBelt", tuple(CMD_F + Vector((0, -0.125, 0.99))), (0.38, 0.06, 0.04), GOLD))
for sx in (-0.25, 0.25):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.070, location=tuple(CMD_F + Vector((sx * 0.9, -0.03, 1.45))))
    sh = bpy.context.active_object; sh.name = "CmdPauldron"; sh.scale = (1.1, 0.95, 0.65)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    sh.data.materials.append(ARMOR_BLUE); cmd_part(sh)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.105, location=tuple(head_wp + Vector((0, 0.01, 0.09))))
helm = bpy.context.active_object; helm.name = "CmdHelm"; helm.scale = (1.13, 1.13, 0.92)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
helm.data.materials.append(ARMOR_BLUE); cmd_part(helm)
cmd_part(cyl("CmdHelmBrim", tuple(head_wp + Vector((0, 0, 0.085))), 0.118, 0.016, GOLD, verts=24))
cmd_part(box("CmdPlume", tuple(head_wp + Vector((0, 0.045, 0.155))), (0.018, 0.14, 0.09), RED, rot=(-0.30, 0, 0), bevel=0.006))

# ---- grindstone soldiers (appends 3-4) ----
solA = append_char("SA"); tint_suit(solA, (0.45, 0.48, 0.52)); set_expr(solA, brow_lower=0.4, mouth_tight=0.3)
solB = append_char("SB"); tint_suit(solB, (0.52, 0.44, 0.34)); set_expr(solB, brow_lower=0.4, mouth_tight=0.3)
curl_fingers(solA); curl_fingers(solB)
SA_POS = Vector((-2.92, -0.40, 0)); SB_POS = Vector((-4.05, -0.30, 0))
key_rot_e(solA["root"], 0, (0, 0, -math.pi / 2))
key_rot_e(solB["root"], 0, (0, 0, math.pi / 2))
for fr, pos in ((0, SA_POS + Vector((0, 0, -6))), (163, SA_POS + Vector((0, 0, -6))), (164, SA_POS), (223, SA_POS), (224, SA_POS + Vector((0, 0, -6))), (416, SA_POS + Vector((0, 0, -6)))):
    key_loc(solA["root"], fr, pos)
for fr, pos in ((0, SB_POS + Vector((0, 0, -6))), (163, SB_POS + Vector((0, 0, -6))), (164, SB_POS), (223, SB_POS), (224, SB_POS + Vector((0, 0, -6))), (416, SB_POS + Vector((0, 0, -6)))):
    key_loc(solB["root"], fr, pos)
sa_ik_r = empty_at("SA_IK_R", Vector((-3.00, -0.36, 0.99))); sa_ik_l = empty_at("SA_IK_L", Vector((-3.10, -0.45, 0.97)))
add_ik(solA, sa_ik_r, sa_ik_l, Vector((-2.55, 0.30, 0.9)), Vector((-3.30, 0.30, 0.9)))
sb_ik_r = empty_at("SB_IK_R", Vector((-3.60, -0.45, 0.82))); sb_ik_l = empty_at("SB_IK_L", Vector((-4.25, -0.15, 0.85)))
add_ik(solB, sb_ik_r, sb_ik_l, Vector((-3.55, 0.35, 0.9)), Vector((-4.50, 0.30, 0.9)))
for ch, sp in ((solA, (0.32, 0.34)), (solB, (0.34, 0.36))):
    for f in (164, 223):
        key_bone(ch, "spine_02", f, (sp[0], 0, 0)); key_bone(ch, "spine_03", f, (sp[1], 0, 0))
        key_bone(ch, "head", f, (0.26, 0, 0))
# grindstone wheel spin during shot 4
for f in (164, 183, 203, 223):
    wheel.rotation_euler = (math.pi / 2, (f - 164) * 0.22, 0)
    wheel.keyframe_insert(data_path="rotation_euler", frame=f)

# ---- army leader + front rank: REAL MPFB humans (v2 fix) ----
# v1's primitive cylinder+ball leader and block front rank read as toy blocks
# in shot 3's frontal medium-wide. Leader + all 6 front-rank soldiers are now
# the same MPFB human as the hero characters.
LEAD_ARMOR = plain_mat("LeaderArmor", (0.13, 0.13, 0.16), 0.4, 0.8)
def root_part(obj, root):
    obj.parent = root
    obj.matrix_parent_inverse = root.matrix_world.inverted()
    return obj

# leader: stands on the platform deck (top z=1.0), marches with it y 11.9 -> 8.5
ld = append_char("LD"); tint_suit(ld, (0.20, 0.20, 0.24))
set_expr(ld, brow_lower=0.5, mouth_tight=0.4)
curl_fingers(ld, amount=0.5)
ld["root"].location = Vector((200, 11.9, 1.0))
key_loc(ld["root"], 0, Vector((200, 11.9, -6))); key_loc(ld["root"], 80, Vector((200, 11.9, -6)))
key_loc(ld["root"], 81, Vector((200, 11.9, 1.0)))
_f = 86
while _f <= 163:
    key_loc(ld["root"], _f, Vector((200, 11.9 - (_f - 81) * (3.4 / 82), 1.0)))
    _f += 5
key_loc(ld["root"], 163, Vector((200, 8.5, 1.0))); key_loc(ld["root"], 164, Vector((200, 8.5, -6)))
# IK arms: right at side, POINTS toward the fort (-Y) from f158; left at side
ld_ik_r = empty_at("LD_IK_R", Vector((200.30, 11.72, 1.98)))
ld_ik_l = empty_at("LD_IK_L", Vector((199.70, 11.85, 1.95)))
ld_pr, ld_pl = add_ik(ld, ld_ik_r, ld_ik_l, Vector((200.85, 12.6, 2.2)), Vector((199.15, 12.6, 2.2)))
for fr, p in ((81, (200.30, 11.72, 1.98)), (148, (200.30, 8.94, 1.98)),
              (158, (200.32, 7.85, 2.55)), (163, (200.32, 7.64, 2.55))):
    key_loc(ld_ik_r, fr, Vector(p))
for fr, p in ((81, (199.70, 11.85, 1.95)), (163, (199.70, 8.45, 1.95))):
    key_loc(ld_ik_l, fr, Vector(p))
for fr, p in ((81, (200.85, 12.6, 2.2)), (163, (200.85, 9.2, 2.2))):
    key_loc(ld_pr, fr, Vector(p))
for fr, p in ((81, (199.15, 12.6, 2.2)), (163, (199.15, 9.2, 2.2))):
    key_loc(ld_pl, fr, Vector(p))
# leader helmet / chest / cape from the evaluated pose at f120 (commander pattern)
scene.frame_set(120); bpy.context.view_layer.update()
_dg = bpy.context.evaluated_depsgraph_get(); _ev = ld["rig"].evaluated_get(_dg)
ld_head = ld["rig"].matrix_world @ _ev.pose.bones["head"].head
ld_pos = ld["root"].matrix_world.translation.copy()
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.105, location=tuple(ld_head + Vector((0, 0.01, 0.09))))
helm2 = bpy.context.active_object; helm2.name = "LdHelm"; helm2.scale = (1.13, 1.13, 0.92)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
helm2.data.materials.append(LEAD_ARMOR); root_part(helm2, ld["root"])
root_part(cyl("LdHelmBrim", tuple(ld_head + Vector((0, 0, 0.085))), 0.118, 0.016, IRON, verts=24), ld["root"])
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.21, location=tuple(ld_pos + Vector((0, -0.055, 1.22))))
ch2 = bpy.context.active_object; ch2.name = "LdChest"; ch2.scale = (0.95, 0.48, 1.15)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
ch2.data.materials.append(LEAD_ARMOR); root_part(ch2, ld["root"])
root_part(box("LdCape", tuple(ld_pos + Vector((0, 0.24, 0.95))), (0.42, 0.05, 0.85),
              plain_mat("LdCapeMat", (0.30, 0.06, 0.08), 0.9)), ld["root"])
scene.frame_set(0); bpy.context.view_layer.update()
# leader sword (contract: sword in raised right hand on the point beat) —
# grip placed on the MEASURED hand_r position at f158 (200.074, 8.261, 2.476;
# probed from the evaluated rig — the first estimate floated 0.4 m off),
# parked below ground until the point beat, tracking the hand's -0.216 y drift
swd = seg("LdSword", Vector((200.07, 8.26, 2.48)), Vector((200.10, 7.55, 2.58)), 0.016, STEEL)
_sw = swd.location.copy()
key_loc(swd, 81, _sw + Vector((0, 0, -6))); key_loc(swd, 148, _sw + Vector((0, 0, -6)))
key_loc(swd, 158, _sw); key_loc(swd, 163, _sw + Vector((0, -0.216, 0)))

# front rank: 6 MPFB soldiers with spear + shield + helmet, marching with the ranks
for i in range(6):
    fx = 197.2 + i * 1.05
    fs = append_char(f"F{i}")
    tint_suit(fs, (0.32, 0.34, 0.40) if i % 3 else (0.48, 0.40, 0.28))
    set_expr(fs, brow_lower=0.4, mouth_tight=0.3)
    curl_fingers(fs, amount=0.6)
    fs["root"].location = Vector((fx, 14, 0))
    bpy.context.view_layer.update()
    seg("FSSpear", Vector((fx + 0.24, 14, 0.30)), Vector((fx + 0.24, 14, 2.00)), 0.014, WOOD_DARK, parent=fs["root"])
    box("FSShield", (fx - 0.27, 13.94, 0.75), (0.07, 0.44, 0.64), WOOD_DARK, bevel=0.01, parent=fs["root"])
    cyl("FSHelm", (fx, 14, 1.74), 0.115, 0.10, IRON, verts=14, parent=fs["root"])
    key_loc(fs["root"], 0, Vector((fx, 14, -6))); key_loc(fs["root"], 80, Vector((fx, 14, -6)))
    _f = 81
    while _f <= 163:
        key_loc(fs["root"], _f, Vector((fx, 14 - (_f - 81) * (3.4 / 82), 0.045 if (_f // 5) % 2 else 0.0)))
        _f += 5
    key_loc(fs["root"], 164, Vector((fx, 10.6, -6)))

# ---- army animation (shot 3, frames 81-163) ----
key_loc(ranks, 81, Vector((200, 14, 0))); key_loc(ranks, 163, Vector((200, 10.6, 0)))
key_loc(plat, 81, Vector((200, 11.8, 0))); key_loc(plat, 163, Vector((200, 8.4, 0)))
f = 81
while f <= 163:
    ranks.location = Vector((200, 14 - (f - 81) * (3.4 / 82), 0.045 if (f // 5) % 2 else 0.0))
    ranks.keyframe_insert(data_path="location", frame=f)
    banner.rotation_euler = (0, 0.09 if (f // 6) % 2 else -0.09, 0)
    banner.keyframe_insert(data_path="rotation_euler", frame=f)
    f += 5
# distant army drift (shot 2)
key_loc(army_far, 51, Vector((100, 25, 0))); key_loc(army_far, 80, Vector((100, 24.2, 0)))

# ---- inventor headband (eval at f0, parented to inventor root) ----
scene.frame_set(0); bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get(); ev = inv["rig"].evaluated_get(dg)
hpb = ev.pose.bones["head"]
head_wp_i = inv["rig"].matrix_world @ hpb.head
bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.100, depth=0.075, location=(0, 0, -10))
band = bpy.context.active_object; band.name = "Headband"; band.data.materials.append(CLOTH_W)
band_center = head_wp_i + Vector((0, -0.035, 0.105))
band.matrix_world = Matrix.Translation(band_center) @ Matrix.Rotation(math.radians(18), 4, "X")
band.parent = inv["root"]; band.matrix_parent_inverse = inv["root"].matrix_world.inverted()
band.keyframe_insert(data_path="location", frame=0)
band.keyframe_insert(data_path="rotation_euler", frame=0)
# shot 8: head bends (spine keys change) - re-seat the band on the bent head
scene.frame_set(414); bpy.context.view_layer.update()
dg8 = bpy.context.evaluated_depsgraph_get(); ev8 = inv["rig"].evaluated_get(dg8)
head8 = inv["rig"].matrix_world @ ev8.pose.bones["head"].head
band.matrix_world = Matrix.Translation(head8 + Vector((0.035, 0.0, 0.105))) @ Matrix.Rotation(math.radians(43), 4, "Y")
band.keyframe_insert(data_path="location", frame=414)
band.keyframe_insert(data_path="rotation_euler", frame=414)
band.keyframe_insert(data_path="location", frame=416)
band.keyframe_insert(data_path="rotation_euler", frame=416)
scene.frame_set(0); bpy.context.view_layer.update()

# ================================================================ LIGHTS / WORLD
world = bpy.data.worlds.new("W"); scene.world = world; world.use_nodes = True
bg = world.node_tree.nodes.get("Background")
bg.inputs[0].default_value = (0.52, 0.62, 0.74, 1); bg.inputs[1].default_value = 0.55
ld = bpy.data.lights.new("SunKey", "SUN"); ld.energy = 3.4; ld.angle = 5.0; ld.color = (1.0, 0.95, 0.88)
so = bpy.data.objects.new("SunKey", ld); so.location = (0, 0, 5)
so.rotation_euler = (math.radians(48), math.radians(14), math.radians(-38))
scene.collection.objects.link(so)
def add_fill(name, loc, rot, energy=300):
    ad = bpy.data.lights.new(name, "AREA"); ad.energy = energy; ad.shape = "DISK"; ad.size = 2.5
    ao = bpy.data.objects.new(name, ad); ao.location = loc; ao.rotation_euler = rot
    scene.collection.objects.link(ao); return ao
add_fill("FillCourt", (1.2, -2.4, 1.7), (math.radians(65), 0, math.radians(18)))
add_fill("FillExt", (100, -6, 9), (math.radians(60), 0, 0), 500)
add_fill("FillField", (200, -2, 6), (math.radians(60), 0, 0), 500)

# ================================================================ CAMERAS + MARKERS
def make_cam(name, lens=50):
    cd = bpy.data.cameras.new(name); cd.lens = lens
    co = bpy.data.objects.new(name, cd); scene.collection.objects.link(co)
    return co
def cam_key(cam, frame, loc, target):
    cam.location = loc
    cam.keyframe_insert(data_path="location", frame=frame)
    cam.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    cam.keyframe_insert(data_path="rotation_euler", frame=frame)

cam1 = make_cam("Cam1", 55)
cam_key(cam1, 0, (0.88, -1.98, 1.60), (0.0, -0.30, 1.05))
cam_key(cam1, 50, (0.78, -1.82, 1.57), (0.0, -0.30, 1.05))
cam_key(cam1, 224, (0.88, -1.98, 1.60), (0.0, -0.30, 1.05))
cam_key(cam1, 282, (0.78, -1.82, 1.57), (0.0, -0.30, 1.05))
cam2 = make_cam("Cam2", 35)
# v2 fix: crane-up OVER the wall (top z=6, merlons 6.7) with a ~23 deg downward
# tilt — v1 was ~55% empty sky; a lower camera (iter 1) hid the army behind
# the wall, so the camera rises 5.5 -> 13 while tilting down at the valley.
cam_key(cam2, 51, (97, -5.0, 5.5), (99.5, 10.0, 0.5))
cam_key(cam2, 80, (96.5, -11.0, 13.0), (100.0, 27.0, -4.0))
cam3 = make_cam("Cam3", 40)
cam_key(cam3, 81, (200, 5.2, 1.7), (200, 11.6, 1.35))
cam_key(cam3, 163, (200, 2.4, 1.7), (200, 8.2, 1.35))
cam4 = make_cam("Cam4", 38)
cam_key(cam4, 164, (-3.35, -2.95, 1.58), (-3.36, -0.40, 0.78))
cam_key(cam4, 223, (-3.36, -2.85, 1.57), (-3.36, -0.40, 0.78))
cam6 = make_cam("Cam6", 42)
cam_key(cam6, 283, (-0.30, -3.15, 1.64), (-0.40, -0.30, 1.12))
cam_key(cam6, 382, (-0.28, -3.00, 1.62), (-0.40, -0.30, 1.12))
cam7 = make_cam("Cam7", 60)
cmd_head = CMD_F + Vector((0, -0.02, 1.62))
cam_key(cam7, 383, tuple(cmd_head + Vector((0.10, -1.32, 0.10))), tuple(cmd_head))
cam_key(cam7, 413, tuple(cmd_head + Vector((0.09, -1.22, 0.09))), tuple(cmd_head))
cam8 = make_cam("Cam8", 42)
cam_key(cam8, 414, (1.35, -3.00, 1.70), (1.30, -0.30, 0.85))
cam_key(cam8, 416, (1.36, -2.94, 1.69), (1.30, -0.30, 0.85))
for frame, cam in ((0, cam1), (51, cam2), (81, cam3), (164, cam4), (224, cam1), (283, cam6), (383, cam7), (414, cam8)):
    m = scene.timeline_markers.new(cam.name + "_bind", frame=frame)
    m.camera = cam
scene.camera = cam1

# ================================================================ RENDER SETTINGS (studio locked)
r = scene.render
r.engine = "CYCLES"
r.resolution_x = 640; r.resolution_y = 1138; r.resolution_percentage = 100
r.image_settings.file_format = "PNG"
r.use_motion_blur = True; r.motion_blur_shutter = 0.5
scene.cycles.samples = SAMPLES
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.02; scene.cycles.adaptive_min_samples = 8
scene.cycles.use_denoising = True; scene.cycles.denoiser = "OPENIMAGEDENOISE"
scene.cycles.max_bounces = 6; scene.cycles.diffuse_bounces = 3
scene.cycles.glossy_bounces = 3; scene.cycles.transmission_bounces = 4
scene.view_settings.view_transform = "AgX"
scene.view_settings.exposure = 0.15
r.filepath = os.path.join(SCRIPT_DIR, "frames", "f_")
os.makedirs(os.path.join(SCRIPT_DIR, "frames"), exist_ok=True)

# ---- SELF-CONTAINED TEXTURES (v2 fix) ----
# Root cause of the v1 magenta render: the MPFB library's images point at
# //../../../.config/blender/... (the local MPFB install) — those files do not
# exist on the GitHub runner. Fix: every image is repointed at the copy in
# this project's own textures/ folder (uploaded with the project) and PACKED
# into the saved .blend, so the runner needs nothing outside the repo.
def fix_textures():
    texdir = os.path.join(SCRIPT_DIR, "textures")
    # 1) repoint every image at the project's own textures/ copy + reload
    for img in list(bpy.data.images):
        if img.source != "FILE":
            continue
        base = os.path.basename(img.filepath) if img.filepath else img.name
        local = os.path.join(texdir, base)
        if os.path.exists(local):
            img.filepath = local
            try:
                img.reload()
            except Exception:
                pass
    # 2) dedupe: each character append brought its own copy of the same 13
    #    images (.001, .002, ...) — remap all material texture nodes to ONE
    #    canonical copy per file, or the packed .blend balloons ~11x.
    groups = {}
    for img in list(bpy.data.images):
        if img.source == "FILE":
            groups.setdefault(os.path.basename(img.filepath), []).append(img)
    for base, imgs in groups.items():
        if len(imgs) < 2:
            continue
        canon = next((i for i in imgs if i.name == base), imgs[0])
        # scan material trees AND shared node groups (the MPFB skin material
        # keeps its diffuse + SSS images inside a node group)
        trees = [m.node_tree for m in bpy.data.materials if m.use_nodes]
        trees += list(bpy.data.node_groups)
        for dup in imgs:
            if dup is canon:
                continue
            for tree in trees:
                for n in tree.nodes:
                    if n.type == "TEX_IMAGE" and n.image is dup:
                        n.image = canon
            if dup.users == 0:
                bpy.data.images.remove(dup)
    # 3) pack what remains (one copy of each file)
    missing = []
    for img in list(bpy.data.images):
        if img.source != "FILE":
            continue
        base = os.path.basename(img.filepath) if img.filepath else img.name
        local = os.path.join(texdir, base)
        if os.path.exists(local):
            img.filepath = local
            try:
                img.pack()
            except Exception as e:
                print("PACK FAIL", base, e)
        else:
            missing.append(base)
    print("TEXTURES repointed+deduped+packed; MISSING:", missing)
    for img in bpy.data.images:
        if img.source == "FILE":
            print("IMG", img.name, "| packed:", bool(img.packed_file), "| path:", img.filepath)
fix_textures()

blend_path = os.path.join(SCRIPT_DIR, "scene.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)
print("SAVED", blend_path)

if MODE == "stills":
    stills = [(1, 25, cam1), (2, 70, cam2), (3, 120, cam3), (4, 195, cam4),
              (5, 255, cam1), (6, 330, cam6), (7, 398, cam7), (8, 415, cam8)]
    if len(argv) > 2 and argv[2]:
        want = {int(x) for x in argv[2].split(",")}
        stills = [t for t in stills if t[0] in want]
    outdir = os.path.join(SCRIPT_DIR, "stills")
    os.makedirs(outdir, exist_ok=True)
    for n, fr, cam in stills:
        scene.frame_set(fr)
        scene.camera = cam
        r.filepath = os.path.join(outdir, f"shot{n}_f{fr:03d}.png")
        bpy.ops.render.render(write_still=True)
        print("STILL", n, fr, r.filepath)
    print("STILLS DONE")
