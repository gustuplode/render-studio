# spike-zaid-framefix-demo5 — package notes (staged 2026-12-15 raat)

Abid order: "Bana" — pichla demo static tha, character kinare kata,
animation dikh nahi raha tha. Camera character beech me bada,
harkat saaf dikhe.

## Asal bug (janch se mila)
GitHub engine index.html bina query chalata hai. renderFrame default
demo me renderV10(272) bulata tha, par renderV10 ke andar stageAlive
sirf `proof=alive`/`demo=alive` query par chalta tha. Bina query ke
har frame ek hi static shot-6 frame (f272) repeat huwa — isliye
video me ek hi frame, Zaid gayab, police kinare kata.
FIX: stageAlive condition me `|| !_Q.has('full')` joda.

## Camera/framing fix (stageAlive)
- Camera ab Zaid ko track karta hai: doori 3.35→2.95 push-in,
  halka orbit, lookAt seedha Zaid (zx, 0.96, zz), fov 46→43.
  Character frame ke beech me bada (~60% height), sar+pair dono andar.
- Police Zaid ke peeche chhupa tha → Zaid ke left-peeche
  (zx-1.15, zz+0.95), frame ke andar poora dikhta hai.
- Harkat badi: walk/run bob 0.0225→0.038, laugh par badan uchhal +
  torso sway, point/shock baahen zyada phaili.
- Animation wahi: walk-in 10.6f/step, grin f28, point in4/hold12/
  back6, laugh f54/60/66, run 8f/step f78-94, shock f94 + sweat
  f102 skid crouch, wink f126-140, Toon layer. Identity Zaid
  original hi, naap/rang/face nahi badla. Kapda fit/vest fix pichle
  package wala barkarar.

## Manifest
`render-spike-zaid-framefix-demo5.json` (parent root `render.json`
par copy kare, sabse aakhir me; `root-manifest/render.json` wahi
copy hai, project ke 40 files se alag):
{"chunks":6,"fps":30,"project":"spike-zaid-framefix-demo5","run":"1",
 "title":"Spike Zaid Framefix Demo 5s","total_frames":150}
150 frames @30fps = 5.000s, 6 chunks x 25 frames.
Audio: original mix pehle 5.0s, acting clock voice se sync nahi.

## Contents
40 project files FILE_LIST.txt me (web/index.html, lib, assets,
audio, manifest, notes, list). Har file <25MB.

## Finish chain (parent, browser se)
1. `projects/spike-zaid-framefix-demo5/` browser web-UI upload,
   [skip ci] commits, completeness gate FILE_LIST se diff 40/40.
2. Root render.json sabse aakhir, bina [skip ci].
3. Run final status padho; release
   `Spike-Zaid-Framefix-Demo-5s.mp4` duration/loudnorm verify,
   aur frame strip nikaal kar animation eye-check karo
   (static repeat na ho — yahi pichli dikkat thi).
