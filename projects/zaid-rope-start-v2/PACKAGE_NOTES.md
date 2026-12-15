# zaid-rope-start-v2 — package notes (staged 2026-12-15)

Abid order: rope-start video ki physics/logic replacement, final output.
51.83s, 1555 frames @30fps, native 540x960. Character sirf Zaid locked
(jeeta face v4), scene v10 real system, S1 voice.
Hook "Battery dead... rassi se start!" ending "Battery dead thi...
dimaag charged tha!" Physics: teesra gear, halki battery light,
ignition ON, clutch, handbrake+gutka, jack+stand, rassi tread par
2.2 wraps, start par clutch+neutral+brake, jack neeche, car chali.
Poora audit: ~/workspace/your_files/zaid-rope-start-2026-12-15/AUDIT-v2.md

Plain three.js WEB scene: stock render.yml + engine/render.mjs
(window.ready, window.renderFrame(f), canvas#c JPEG). NO new workflow.
Browser uploads only (trick line rule); GitHub connector mat use karna.
Parent GitHub upload karega — ye package staged hai.
Local VM render bhi chal raha hai (CPU steal ki wajah se dheema);
jo pehle poora ho wahi final, dusra band karna.

## Manifest
render-zaid-rope-start-v2.json (upload time par root render.json par
copy, browser editor, sabse aakhir me):
{"chunks":24,"fps":30,"project":"zaid-rope-start-v2","run":"1",
 "title":"Zaid Rope Start V2","total_frames":1555}
Audio: audio/mix.ogg + mix.ogg.b64 (S1 voice+SFX, 51.83s);
finish.sh .b64 decode + loudnorm -14 karta hai. audio_url khaali.

## Contents
- web/index.html + web/bundle.js (esbuild bundle, zaid_rope2_standalone)
- web/assets/ (sedan/tree GLB, sky.hdr, PBR textures)
- audio/mix.ogg(.b64), manifest, FILE_LIST.txt

## Finish chain (parent, browser se)
1. projects/zaid-rope-start-v2/ browser web-UI upload.
   UPLOAD COMPLETENESS GATE: repo list FILE_LIST.txt se diff,
   match hue bina dispatch nahi.
2. Manifest root render.json par copy. Push par render.yml:
   24 chunk -> finish (30fps, loudnorm -14) -> release
   render-zaid-rope-start-v2-<run#> me Zaid-Rope-Start-V2.mp4.
3. Run final status usi session me padho. Release ke baad
   loudnorm verify, zaroorat par local re-mux -14, phir file
   ~/workspace/your_files/zaid-rope-start-2026-12-15/zaid-rope-start-v2.mp4
   par rakho, contact-sheet-v2 + AUDIT-v2 pehle se wahi hain.
