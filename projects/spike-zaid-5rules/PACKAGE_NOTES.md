# spike-zaid-5rules — package notes (staged 2026-12-14)

Abid order: "chat final me jo v10 video usme banao lekin character
ye wala, har character iske hisab se iske source se bane ho" —
v10 spike full film (wahi topic/background/scene/cars/camera/
timeline/original voice/captions) lekin har character demo Zaid
ke SOURCE system se, 5 animation rules (w2AM1ltiers) ke saath.
Copy project hai; spike-zaid-v10bg aur chat-final files nahi chhede.
Full film 60.23s, 1807 frames @30fps, native 720x1280.
Plain three.js WEB scene: stock `.github/workflows/render.yml` +
`engine/render.mjs`. NO new workflow. Browser uploads only.
Parent GitHub upload karega — ye package sirf staged hai.
Root render.json staging me NAHI chhua gaya.

## Manifest
`render-spike-zaid-5rules.json` (bundle ke andar; upload time par
parent isko root `render.json` par copy kare, browser editor,
sabse aakhir me):
{"chunks":24,"fps":30,"project":"spike-zaid-5rules","run":"1",
 "title":"Spike Zaid 5 Rules","total_frames":1807}
Audio: `audio/mix.ogg` + `audio/mix.ogg.b64` v10bg wala hi
(original voice + synth SFX, 60.24s, -13.8 LUFS); finish.sh
.b64 decode karke mux, loudnorm -14. Manifest me audio_url khaali.

## Character: demo Zaid SOURCE system (har character)
`web/lib/zaid-source.js` = winklore kit char2 + candidates +
zaid_faces ka verbatim esbuild bundle (three external):
buildCharacter (bean torso, painted clothes texture, ink stroke
limbs, ball hands, hook feet, ink-ring head, camera face layer),
zaidExtras (mohawk strip, chashma maathe par, chaandi chain+
pendant), ZAID_STYLE, ZAID_FACES.
Adapter (index.html `syncSourceChars`): purana rig sirf pose
chalata hai (grip/gait/seat waisa hi), har frame rig joints se
Pose3 padh kar source character banta hai — bilkul demo
(ZaidRules.tsx) ki tarah. Hero = zaidExtras exact. Cast sab isi
system se apna shape/rang/identity: police (safed topi+vest),
chief (moonchh, bhari), gunda (mohawk+chain), taxi driver (cap+
moonchh), passenger, public, kid. Naap D=0.5m, kad ~3.74D.
Purana canvas-face/capsule visual band (inner.visible=false).

## 5 rules (reference w2AM1ltiers)
1. Har frame naya pose moves me (gait/grip/camera pure function),
   motion blur nahi.
2. Snap: `snap5()` ZaidRules.tsx wala exact — move ka 65% pehle
   5 frame, settle 12f. env3 acting envelope ab snap in/out hai.
3. Dead still: khada/baitha character bilkul ruka — saans, sway,
   blink, pendant drift, gaze-ghoomna sab band. Pendant sirf
   expr-snap par hilta hai, hold me frozen.
4. Face step: expr change 1 frame me, 0 transition, blink nahi.
   Shock 1f, sweat +8f.
5. Cut word par: har shot start nearest caption word frame par
   shift kiya (pehle median offset 2.5f/83ms, ab 0f sab 32 shots).
   Shot content/SFX beats absolute frame par waisi hi; sirf cut
   frame badla (max shift 9f, S07 280->271).
Physics locks barkarar: planted feet, grip steering bandha,
spike chest se pehle rukta hai, floating/clipping nahi (proof
frames me eye-check).

## Checks (2026-12-14, local headless proof)
- snap5: f+0..5 = 0/23/42/55/62/65%, f+12 = 100%.
- Dead still: chief+gunda pose hash f790 == f800 (identical);
  moving hero f45 != f46.
- Cut-vs-word: 32/32 shots offset 0 frame.
- Grep purana character system: 0 (sirf "cartoon" shabd path me).
- Har file <25MB; kul 41 files, ~92MB.
- Proof frames: f45 interior, f240 checkpoint, f300 taxi/buckle,
  f700 spike, f760 police, f785 office, f850 crowd, f1000 counter,
  f1240 airbag, f1500 taxi driver, f1700 phone.
  Strip: your_files/spike-zaid-5rules-2026-12-14/proof-strip.jpg
- Local frame ~10-20s (SwiftShader, source character har frame
  banta hai); GitHub 24 chunk parallel me hoga.

## Director fix (2026-12-15, Abid order: steering direction sahi karo)
Root cause: spikeGrp origin car origin (0,0,0) par tha, children
absolute coords par — shot 12 scale 1.18 spike ko hub se upar
utha deta tha (f700 flange wheel ke upar). Fix:
- spikeGrp origin = asal GLB hub centre WC (0.408, 0.887, 0.580);
  children axis-relative; scale ab hub se grow karta hai, kabhi
  displace nahi. Reveal scale 1.18 hataya.
- WHEEL_AXIS = asal column direction (0, 0.443, -0.897)
  (column node -> hub naap); rim radius 0.170 (GLB bbox).
  Spike len 0.34, base flange chhota (r 0.055) hub par.
- Grip baahen cross thi (armR->gripL) — uncross; source haath
  seedha rim point par bandha (sync override), fist sprite band.
- Seat squash y0.80 khatm: uniform scale 0.76 + neeche seat
  (hips 0.36), turn -0.12 (chest spike line par). Mohawk roof
  ke neeche. Shot 2 camera frontal/neeche — roof line upar.
- Glasses lens 0.34x0.22 -> 0.24x0.15 (kaala bar nahi).
- Police/taxi cap peak: mota tilted peak (aage-neeche), patti nahi.
- Back-of-head: baal/cap-back mass har character + hero par.
- Office: chief/desk align, headW 0.96->0.90, camera paas;
  asal wajah parked car x8.7 z6.5 chief ke peeche thi — z17.5
  par hatayi; traffic office shot me hide.
Checks (window.__directorChecks, local proof 2026-12-15):
- spike axis vs column axis angle = 0.00 deg; base offset hub
  se = 0.000 m (har driver shot, ek hi construction).
- tip-to-chest (car-local chest centre) = 0.275 m gap, positive.
- grip hand-to-rim error: f45 = 0.009 m, f1240 = 0.000 m.
- character top Y f45 = 1.361 m, roof bahari ~1.43 m,
  clearance ~+0.07 m (mohawk roof ke neeche).
- Proof: your_files/spike-zaid-5rules-2026-12-14/fixed/
  f0045 f0240 f0700 f0760 f0785 f0850 f1240 f1500 +
  proof-strip-fixed.jpg. Har frame eye-check kiya.
- FILE_LIST match (41 files), har file <25MB, root render.json
  untouched (2026-12-05 wala hi).

## Kamzori (sach, director fix ke baad)
- Peeche/side se face oval ab bhi safed padhta hai (source
  face-layer camera-bias); baal/mohawk/cap rim identity deta
  hai par poora back-head nahi banta. Camera-cover wala tareeka
  aazmaya — 3/4 view me face dhak deta tha, isliye hataya.
- Taxi/police moonchh closeup me halki padhti hai.
- Spike tip upper-chest/neck junction ki taraf padhta hai
  (column axis asal hai; cartoon chest hub se neeche hai) —
  gap saaf hai, penetration nahi, line hub->tip->chest ek hai.
- Baitha character uniform 0.76 scale par hai (squash nahi,
  par khade character se chhota padhta hai car ke andar).

## Finish chain (parent, browser se)
1. `projects/spike-zaid-5rules/` browser web-UI upload.
   UPLOAD COMPLETENESS GATE: repo list FILE_LIST.txt se diff.
2. Manifest root `render.json` par copy (sabse aakhir me).
   Push par render.yml: 24 chunk -> finish -> release
   `render-spike-zaid-5rules-<run#>` me `Spike-Zaid-5-Rules.mp4`.
3. Run final status usi session me padho; loudnorm verify karo.
Abid verdict pending — pass nahi mana gaya.

## Fix Round 2 (2026-12-15, Abid verdict: dressing + physics)
Skills padhe/applied: physics_penetration_audit_gate, character-body-movement,
animation-principles (installed custom skills; skill-ecosystem lists me motion
skills maujood, local installed wale hi asal kaam ke the).
- Traffic police ASAL uniform: safed shirt, reflective vest + silver patti,
  kaala belt + sunehra buckle, kandhe epaulette, gale seeti, safed dastane,
  safed topi + navy band + peak + badge.
- Chief officer: cream shirt, medal panel + ribbon, sunehri epaulette/button,
  grey moonchh, jhurriyaan, bhari pet, chhota kad.
- Har character alag face-cut (headW/headH/jaw/square), aankh/bhaunh/naak/kaan,
  skin tone, hair (mohawk/flatcap/ulti topi/lambe baal/ponytail), body
  (chest/waist/belly/leg/arm), dressing (taxi check-shirt, gunda khuli vest +
  sunehri chain + dadhi, passenger dress + lashes/blush, public stripe/panel/plain).
- Kad (sheet naap, topY-0.14): Zaid 2.146m SABSE LAMBA, gunda 1.886,
  passenger 1.745, police 1.684, taxi 1.624, chief 1.565, public 1.463, kid 0.963.
- Back-of-head: baal mass bada (r0.56, offset -0.20) sab par + Zaid par bhi;
  f850 me peeche ka sar kaala baal padhta hai, safed anda nahi.
- Motion physics: walker torso lean + head lag (follow-through), counter-swing
  barkarar; dead-still hold waisa hi. window.__physicsAudit(frames) hook joda:
  visible character bbox se ground penetration + character-character overlap.
  Local proof VM load/OOM ki wajah se poora audit run complete nahi huwa —
  parent final film par contact sheet se dobara check kare. Steering fix,
  5 rules, timeline/voice/captions barkarar.
- Manifest run "2". FILE_LIST match, har file <25MB.
- Proof: your_files/spike-zaid-5rules-2026-12-14/fixed2/
  character-sheet.jpg (pehli staging, camera sudhara gaya hai code me),
  f0760 police, f0850 crowd/gunda, proof-strip-fixed2.jpg,
  audit/every1s.jpg (final film har second audit sheet).

## Animation Round 3 (2026-12-15, Abid order: zinda outline/body, bolna, chaal tone)
Skills padhe/applied: character-body-movement, bellman-body-motion,
animation-principles, locked_identity_fix_gate (installed custom).
- LIFE ENGINE (lifeParams, syncSourceChars): outline ek shape me jami nahi —
  headW/headH/chestR/bellyR har frame liquid deform (quantized 0.01, shape
  cache bandha), bolte waqt chamdi khinchne jaisa sx/sy ulta-phulta, sar
  upar-neeche bob+tilt, body rubber lean aage/peeche/side (lag ke saath),
  haath/pendant secondary lag (grip bandha ho to haath rim par hi rehta hai),
  shaant hold me halki saans (dead-still se upar Abid ki nayi baat).
- Reaction shape: gussa chauda squash + aage jhuka + kadak bob; hairan lamba
  stretch; hasi bounce+tilt; thaka/dukhi gira lean; pareshan side sway.
- BOLNA: speaking beats par munh phase-wise (8 mouth shapes, har 5 frame,
  expr ki aankh/bhaunh barkarar) — cop checkpoint, cop drive, chief office/
  balcony/counter, gunda+crowd, hero shades/phone-gussa/outro, taxi gussa.
- Chaal tone: poseWalk mood — gussa amp x1.35, kadam lambe, pair uncha, torso
  0.22 aage, baahen tez swing; thaka amp x0.45, hips neeche, pair ghisat-ta
  (lift x0.35), kandhe gire lean, baahen dheemi. Shot 10 night cop ab thaka
  chaal me wheel utha ke. Kuch shots close reaction camera (10/14/16/24).
- Face tone/colour SABKA SAME #fff6ec (round 2 ke alag skin tones hataye).
- Body/umar kamar se: chief buddha bhari kamar/pet, police fit patli kamar,
  passenger young patli kamar, taxi adhed pet, public kamar/pet chaar type.
  Zaid sabse lamba barkarar. Clothing: chief laal tie, police name plate.
- Proof staging fix: sheet/proof yaw 2.05 (chehra camera ore), framing fit.
- Manifest run "3". FILE_LIST match, har file <25MB.
- Proof: your_files/spike-zaid-5rules-2026-12-14/fixed3/
  character-sheet.jpg, reaction-strip.jpg, reaction-strip2.jpg,
  walk-tone.jpg, f0850-crowd.jpg, f0760-police.jpg, f0045-hero.jpg, checks.json.
- Checks R3 (local headless 360x640, checks.json): kad Zaid 2.148m sabse
  lamba, gunda 1.884, passenger 1.743, police 1.685, taxi 1.619, chief
  1.554, public 1.458, kid 0.959. Bolta Zaid outline sx +3.1% (f856) ->
  -1.9% (f862), sy ulta -3.5% -> +2.6%: liquid saboot. Director: spike
  angle 0deg, base offset 0, tip-chest 0.275m, grip f45 0.009m f1240 0.
  Physics audit f45/760/850/1240: character overlap 0; f850 gunda minY
  -0.006 tha, baseY 0.035 karke fix. f700 grip number hero hidden shot ka
  hai (check artifact, asal grip shots f45/f1240 sahi).

## R4 DIRECTOR AUDIT + HUMAN-EYE QC (2026-12-15, Abid order)
Eye-QC final3: 1805f, cuts sirf 778/801 bade, 39 glitch candidate,
63 rough jerk. Vision verdict: glitch/jerk zyada-tar asal shot-cut
frames par hain (cut sahi hai), asal galat: (1) counter shot 19
~965-1134 camera park/board hi board, (2) blinds shot 15 moti
pattiyaan frame band karti, (3) crowd sab ek phase/expr/gesture,
(4) quantized 0.01 deform + munh 5-frame step = smooth nahi,
(5) kai shot camera static (8/13/15/22/24/28), hook kamzor.
Fix ek round me:
- Smooth: deform quantize 0.01 -> 0.0005, munh shape continuous
  interpolate, bolne ki freq dheemi, khade character halki saans
  har ek apni phase.
- Camera har shot hold->fast push->hold->push (camBeat, hook shot
  tez), V10 shots me bhi; counter shot 3 angle (board->chief
  close->board punch); blinds patli+upar.
- Crowd desync: har ek apna expr/role (uchhal/haath/dekh/ishara),
  hop speed/amp alag, acting ghadi phase-offset.
- Role: gunda akad dono haath, passenger dari haath upar.
- Manifest run "4".
- Eye-QC retest (web headless frames 801-845, eye.py --frames):
  pehle median_diff 2.27 (camera park/crowd sync), baad 5.12
  (camera hold-push + crowd desync = zinda harkat). Glitch/jerk
  sirf asal shot-cut f835 par (2/2, cut sahi hai), shot ke andar
  glitch 0, jerk 0. Frozen span 0 dono me.

## R5 DIRECTOR FIX (2026-12-15 18:22 Abid verdict final4)
Defect: (1) ek scene ek shot, camera glitch feel; (2) sab character ek
jaisa harkat (phase who.length se, sabki sine freq ek 0.38/2.1);
(3) bolte waqt body part alag (deform differential + joint overlap
guarantee nahi).
Fix ek round me:
- CONTINUOUS MULTI-SHOT camera (camSet + V10): har scene ~55-70f cycle
  closeup hold (subject bada, look chehre ore) -> move out -> side
  angle push, smooth ghul kar. Ek scene ek static shot band.
- DESYNC asal: har character who-hash seed se apni phase, freq
  (0.72-1.37x), amplitude, bolne/munh ghadi, acting ghadi, talkPulse
  beat apni freq — koi shared sine nahi. Crowd gesture/talk delay alag.
- JOINT BANDHA: neck bridge + shoulder balls har frame, sar/body
  deform differential kam (chest 0.88/belly 0.95), haath bob ke saath.
- Manifest run "5".
Eye-QC web retest frames 801-845: glitch 0, rough jerk 0, frozen 0,
median_diff 21.59 (multi-shot camera zinda; R4 park-jaisa 5.12 tha).
Proof fixed5/proof-strip-fixed5.jpg (crowd wide->close, counter,
chief bolta closeup joint bandha, taxi closeup).
Kamzori: proof 160x284 chhota; retest ek scene sample, poori film
eye-QC final render ke baad parent kare.

## R6 PREMIUM CAMERA REDESIGN (2026-12-15 19:13 Abid verdict final5)
"Ek baar bhi sahi shot nahi liya, baar baar push-hold lagatar — shot ke
hisab se sab ho, smooth feel, ek ek shot samajh me aye. Camera angle
Zack D / Ricks level, unse bhi premium. Version change."
ROOT LESSON: mechanical push-hold cycle (camBeat + R5 close/out cycle)
GALAT tha — hata diya (grep camBeat/HOOK_SHOTS = 0). Camera har shot ki
WAJAH se, ek harkat poore shot par smootherstep (velocity dono sire 0,
jerk nahi, beech me saans). Zack D: subject bada close eye-level, cut
word par, impact kick sirf takkar pal. Ricks: framing beat par badle,
rest wajah ke saath. Premium: har shot ek saaf tasveer, subject kata nahi.
CAMERA TABLE (shot: kya dikhana / angle / harkat kyun):
S1 hook dive: gaadi+sheher, upar se neeche aata reveal (motion frame-0).
S2 spike close: Zaid chehra+spike ek line, eye-level close, saans drift.
S3 side track: gaadi ke saath behna. S4 takkar: neeche level, impact
kick f98 sirf. S5 crane reveal sheher. S6 checkpoint keyframe: cop bada,
brake pal level, settle. S7 buckle close acting drift.
S8 push tension cop. S9 track taxi gag. S10 track thaka cop ke saath.
S11 push drill nok. S12 push spike reveal ek baar. S13 drift cop acting.
S14 push chief hukum. S15 pull crowd reveal eye-level bada.
S16 push gussa close. S17 crane balcony chief. S18 pull board+jagah.
S19 drift counter board poora frame (kata nahi, padhna hai).
S20 push number badla. S21 pull shukriya bheed. S22 drift airbag acting.
S23 track tez gaadi. S24 drift taxi gussa. S25 track orange.
S26 push near-miss. S27 drift bridge. S28 push spike chest.
S29 pull doori aerial (wajah: gap dikhana). S30 push peeli batti.
S31 drift phone acting. S32 pull outro alvida.
Base framing premium: S8/S15/S18/S19/S29/S30 camera paas eye-level,
subject bada, board kata nahi. Locks barkarar sab.
Manifest run "6".
Eye-QC retest R6 (web frames 801-815, eye.py --frames): glitch 0,
rough jerk 0, frozen 0, median_diff 5.03 (R5 machine-cycle sample
21.59 tha — ab harkat wajah se hai, cycle se nahi; shaant pull).
Proof fixed6/proof-strip-fixed6.jpg (f45 hero bada, f240 checkpoint,
f700 spike hub line, f850 crowd, f1000 counter board poora, f1240
airbag, f1500 taxi, f1790 outro) eye-check kiya. Syntax OK,
FILE_LIST match 41, koi file 25MB se badi nahi.
Kamzori: proof 180x320 chhota (local ~38s/frame load me); retest ek
scene sample; f850 crowd kinare wala character halka kata padhta hai.
