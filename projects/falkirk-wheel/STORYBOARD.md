Style: real
Language: hi

# Falkirk Wheel — Ghoomti Naav-Lift (animated film storyboard)

Subject full width: **38 m** (A-frame feet x −14.2…+14.2 plus gondola sweep; wheel
diameter 27.5 m pivot-to-pivot, gondola trough 17 m long, upper canal water 28.55 m,
lower basin water 1.05 m — 27.5 m lift, script says 24 metre). Cameras ~2.2–2.5×
subject width for whole shots per 9:16 rule, fov 40, sun azimuth 38° behind camera.

Timing: asal S1 voice `voice/timing.json` (avocado_v2:casper, speed 118), total
40.758 s + 0.5 s tail = END 41.258 s = **1238 frames @ 30 fps**. `TIMING` array in
film.js carries these numbers and auto-overrides from `voice/timing.json` if reachable.
One clause = one shot, hard cuts on clause word onset, max shot 2.31 s, close-ups
4/26, punch-ins 3 (shots 3, 14, 23), tags 7, all outside 64–78% band, composited
into canvas (no DOM). GESTURE_LEAD 4 frames: gate shut / half-turn complete /
boat docked all finish 4 frames before their stressed word.

Machine state (continuous, pure function of frame): red boat approaches lower canal
(L1–L3) → enters bottom gondola, hinged gate shuts (L4–L5) → wheel half-turns
180° L5→L8 "barabar", both gondolas always level, pivot gears counter-rotate,
water horizontal → gates hinge open end of L9 → red exits upper canal, green exits
lower canal (L10). Ghost incline ramp + tilted ghost boat only in L3 (problem visual).

| # | Line/clause | Start | Camera (drift) | Action | Tag |
|---|---|---|---|---|---|
| 1 | L1 "Naav ko pahad chadhana tha" | f0 0.00s | whole 3/4 (31,20,74)→(28,19,70) look hub | whole wheel+basin+aqueduct, red boat in lower canal approaching | PAHIYA |
| 2 | L1 "isliye unhone poori nahar ko" | f54 1.81s | left 3/4 (−30,17,66)→(−26,16,62) | boat nears basin mouth | — |
| 3 | L1 "pahiye par ghuma diya" | f109 3.62s | punch-in (17,29,50)→(15,28,46) look top gondola | upper gondola + aqueduct gate | — |
| 4 | L2 "Upar wali nahar" | f156 5.19s | aqueduct top (14,34,0)→(12,33,4) look down channel | upper canal into depth, waiting boat far | NAHAR |
| 5 | L2 "neeche wali se" | f190 6.34s | low basin (−16,4,44)→(−14,5,40) tilt up | height contrast, red boat foreground | — |
| 6 | L2 "chaubees metre unchi thi" | f225 7.49s | high 3/4 (44,27,50)→(41,26,46) | both canal levels in one frame | 24 METRE |
| 7 | L3 "Seedhi chadhai hoti" | f275 9.15s | left wide (−35,16,58)→(−32,15,54) | ghost incline ramp fades in | — |
| 8 | L3 "toh naav palat jati" | f314 10.47s | ramp 3/4 (−34,17,50)→(−32,17,46) | ghost boat pitched steeply on ramp | — |
| 9 | L4 "Toh unhone do bade bartan banaye" | f370 12.34s | whole-ish (24,20,72)→(21,19,68) | both gondolas, red entering bottom, ramp fades | GONDOLA |
| 10 | L4 "dono me paani" | f438 14.60s | tracking side, red boat + (32,9,8)→(29,8,6) | hull/deck/water gap read as boat docks | — |
| 11 | L4 "aur ek-ek naav" | f472 15.73s | above top trough (−20,37,42)→(−17,36,38) | green boat afloat in top gondola | — |
| 12 | L5 "Lekin bartan ghumega" | f509 16.98s | basin gate (15,6,36)→(13,5.5,32) | hinged gate swings shut, wheel starts | — |
| 13 | L5 "toh paani gir jayega" | f549 18.31s | tracking gondola B + (16,7,25)→(14,6,22) | trough tilts with wheel? No — stays level, water horizontal | — |
| 14 | L6 "Isliye gear" | f606 20.20s | punch-in gear B + (9,5.5,20)→(8,5,18) | pivot gear counter-rotates | GEAR |
| 15 | L6 "har bartan ko hamesha" | f630 20.99s | hub 3/4 + (19,9,45)→(17,8,42) look hub→gondola | idler gear train along arm | — |
| 16 | L6 "seedha rakhte hain" | f677 22.56s | left wide (−29,23,58)→(−26,22,54) | both gondolas level mid-rise/fall | — |
| 17 | L7 "Ab pahiya aadha ghoomta hai" | f716 23.86s | front wide (10,18,82)→(7,17,78) | gondolas pass at sides, symmetric | — |
| 18 | L7 "ek naav upar, dusri neeche" | f782 26.06s | tracking gondola B + (−25,9,47)→(−22,8,43) | red rising, green sinking opposite | — |
| 19 | L8 "Aur sabse kamaal ki baat" | f851 28.37s | symmetric front (1,16,88)→(0,15.5,84) | balance framing, turn completing | WAZAN BARABAR |
| 20 | L8 "dono taraf wazan" | f906 30.18s | top align (23,35,42)→(20,34,38) | red gondola aligns aqueduct gate | — |
| 21 | L8 "bilkul barabar rehta hai" | f938 31.27s | basin (−21,8,50)→(−19,7,46) | green settles into basin, wheel stops | — |
| 22 | L9 "Isliye itni badi machine" | f985 32.84s | motor house (34,9,17)→(31,8,13) | small building vs machine | 8 KETTLE |
| 23 | L9 "sirf aath kettle jitni" | f1032 34.39s | punch-in drive motor + (9,4,19)→(8,3.5,17) | gearbox + finned motor on front tower | — |
| 24 | L9 "bijli khaati hai" | f1078 35.94s | whole left (−27,26,78)→(−24,25,74) | both exit gates hinge open | — |
| 25 | L10 "Naav pahad par chadh gayi" | f1117 37.22s | payoff whole (27,32,68)→(24,31,64) | red exits upper canal, green exits lower | — |
| 26 | L10 "bina pump, bina seedhi ke" | f1170 38.99s | final whole (20,22,84)→(18,21,80) | boats away both levels, wheel vertical swapped | — |

## Bundle / render notes for coordinator
- `film.html` importmap: `three` → `./lib/three.module.js`, `three/addons/` →
  `./lib/addons/`. Bundle MUST also include `lib/three.core.js` (three.module.js
  imports it relatively — missing file = blank page, proven locally) plus addons:
  objects/Water.js, postprocessing/{EffectComposer,RenderPass,GTAOPass,UnrealBloomPass,
  OutputPass,ShaderPass,Pass,MaskPass}.js, shaders/{CopyShader,GTAOShader,
  PoissonDenoiseShader,LuminosityHighPassShader,OutputShader}.js,
  math/SimplexNoise.js, utils/BufferGeometryUtils.js. Local `lib/` is symlinks into
  jahaz-ki-naak/node_modules — replace with real copies in bundle.
- Engine contract: canvas id `c` = renderer.domElement, preserveDrawingBuffer,
  `window.ready`, `window.renderFrame(frame)` pure, `window.TOTAL_FRAMES` = 1238.
  Tags are drawn into the canvas via overlay shader pass (capture-safe).
- `node render-film.mjs <outdir> <w> [startFrame endFrame]` — one session, canvas
  toDataURL jpeg per frame, same capture path as render-studio.
