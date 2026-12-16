# Jahaz Ki Naak — GitHub render package

Premium frame Abid PASS 2026-12-16. Poori film S1 voice ke saath.

## Upload (browser, render-studio repo)
Repo me ye files inhi paths par upload karo:
1. `projects/jahaz-ki-naak/web/index.html`
2. `projects/jahaz-ki-naak/web/film.js` (1.3MB bundled scene — three.js andar hai, alag lib nahi chahiye)
3. `projects/jahaz-ki-naak/audio/mix.ogg.b64` (voice+SFX+music mix, finish.sh decode karega)
4. `projects/jahaz-ki-naak/PACKAGE_NOTES.md` (ye file)
Phir `render-jahaz-ki-naak.json` ka content repo ke `render.json` me daalo
(project jahaz-ki-naak, total_frames 2183, chunks 12, fps 30) — push par
render.yml chalega. Upload ke baad repo folder ki file list local list se
milao (completeness gate), phir hi dispatch.

## Engine contract
- web/index.html -> film.js; window.ready, window.renderFrame(f), canvas#c
  (caption canvas ke andar 3D overlay se aata hai).
- Audio: mix.ogg.b64 -> finish.sh loudnorm -14 LUFS, fps manifest se.
- Local smoke: har shot still render + eye-check ho chuka (contact sheet
  your_files/jahaz-ki-naak-2026-12-16/shot-contact-sheet.jpg).
- Local swiftshader par ~35-55s/frame (1.5 CPU VM); GitHub runner par chunk
  (182 frame) isse tez hona chahiye, par pehla run smoke ki tarah dekho.

## Voice
S1 locked: Muse TTS avocado_v2:casper (Confident Trumpet), Hindi, speed 118,
line-by-line, pauses tight 0.12s. Kul film 72.76s.

## Zaroori technical note (rebuild ke liye)
film.js bundle me R3F ka ek chhota patch hai: root.render() ka pending.then
microtask hata kar configured hone par synchronous updateContainer + R3F
flushSync — warna har frame ek frame peeche capture hota tha (caption/camera
lag, chunk ke pehle frame par hook flash). Source dobara bundle karo to
node_modules/@react-three/fiber/dist/events-*.esm.js me wahi patch lagana.
Local speed (1.5 CPU VM, swiftshader): drydock ~20-25s/frame, underwater/sea
~7-10s/frame. GitHub runner (4 vCPU) par chunk ~182 frame — pehle run ko
smoke ki tarah dekho, final status usi session me padho.

## Fix round 2026-12-16 (parent eye-check defect)
Underwater shots (3, 8, 11) me bulb hull se alag tairta tha — fix: bulb upar+andar,
rear hull ke andar, fairing neck + weld ring judav, stem plate; camera neeche se
junction par. Leher dotted ki jagah foam ribbon, seabed ret texture/dune/ghaas
clump/gehrai. Shot 11 camera: orbit -> bulb push-in -> surface crane (voice/
captions unchanged). R3F synchronous patch bundle me laga hai (node_modules
events-*.esm.js me JAHAAZ PATCH comment). Contact sheet dobara bani.
