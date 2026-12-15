# spike-zaid-toon-demo5 — package notes (staged 2026-12-15)

Abid order: Zaid original motion/body language + Toon style layer,
5 second demo GitHub render. Source:
~/workspace/spike-zaid-toon-motion-2026-12-15/web/index.html
(report: your_files/spike-abid-style-2026-12-11/
REPORT_zaid_toon_motion_2026-12-15.md).
Plain three.js WEB scene: stock `.github/workflows/render.yml` +
`engine/render.mjs`. NO new workflow. Browser uploads only
(trick line rule); GitHub connector mat use karna.
Parent upload karega — ye package sirf staged hai.

## Manifest
`render-spike-zaid-toon-demo5.json` (upload time par parent isko
root `render.json` par copy kare, browser editor, sabse aakhir me):
{"chunks":6,"fps":30,"project":"spike-zaid-toon-demo5","run":"1",
 "title":"Spike Zaid Toon Demo 5s","total_frames":150}
Root render.json staging me NAHI chhua gaya.
150 frames @30fps = 5.000s, 6 chunks x 25 frames.
Audio: `audio/mix.ogg` + `.b64` — original mix ke pehle 5.0s
(voice+SFX), finish.sh .b64 decode + loudnorm -14 mux karta hai.
Manifest me audio_url khaali rakho.
Note: acting clock voice beats se sync nahi hai; audio sirf
demo ke saath original awaaz hai.

## Demo default (zaroori patch)
GitHub engine index.html bina query chalata hai, isliye package
wali copy me renderFrame default demo hai:
`proof=alive || demo=alive || !full` -> stageAlive(f),
renderV10(272) checkpoint scene par. `?full` dene par purani
full-film raah. Acting clock 150f: walk-in 10.6f/step planted
pair f0-28, grin 1f f28, point in4/hold12/back6 f30-52,
laugh f54/60/66, run 8f/step f78-94, shock 1f f94 + sweat
+8f f102 skid crouch, wink f126-140. Toon layer: bolne par
outline pulse, jabda/gaal flex, gardan beat-nod 1f lag,
emotion snap ke 2f baad badan react, mudne par rubber squash.
Identity Zaid original hi, naap/rang/face nahi badla.

## Contents
- `web/index.html` — scene (renderFrame 0..149 demo default,
  window.ready, chunk-safe pure function).
- `web/lib/` three + addons, `web/assets/` sedan/sky/trees/
  shrubs/tex2k (v10bg wala hi set, asal files, symlink nahi).
- `audio/mix.ogg(.b64)`, manifest, PACKAGE_NOTES, FILE_LIST.
Har file <25MB (sabse badi generic_sedan.glb ~16MB).

## Finish chain (parent, browser se)
1. `projects/spike-zaid-toon-demo5/` browser web-UI upload.
   UPLOAD COMPLETENESS GATE: repo file list FILE_LIST.txt se
   diff, match bina dispatch nahi. Upload commits par [skip ci]
   lagao taaki purana manifest duplicate render na chalaye.
2. Manifest root `render.json` par copy (sabse aakhir).
   Release `render-spike-zaid-toon-demo5-<run#>` me
   `Spike-Zaid-Toon-Demo-5s.mp4`.
3. Run final status usi session me padho; release ke baad
   duration/loudnorm verify (finish kabhi -15.5 tak jaata hai).
