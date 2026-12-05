# Fort Cart Film — "How One Cart Stopped an Entire Army" — GitHub render, staged (NOT yet dispatched)

Prepared 2026-12-06. Full 66.84s film (2006 frames @30fps, 1080×1920 native).
Nothing has been uploaded or pushed. Dispatch is the parent agent's browser
session (this line is BROWSER WEB-UI UPLOAD ONLY — no GitHub connector,
no push-files).

## What it is
- The approved master-proof world (semi-realistic fort/hill/terrain) with ALL
  characters in the single L15/kit toon style (charparts port: goldman =
  inventor, cop = commander with lip-sync on his line 10.50–12.36s, man =
  captain, youngman/rancher/magee/preacher = soldiers with ink-style
  helmet/spear/shield).
- Feet ground-lock: every character's ankle is planted at terrain height each
  frame (plantAnkle/standOn/gaitPose); verified in zoomed foot crops locally.
- Captions are drawn INTO the WebGL canvas (camera-attached plane, kit style:
  white + black stroke, spoken word amber #ffd23a) — the engine captures only
  the canvas, so DOM captions would be lost. Verified in canvas captures.
- Audio: `audio/mix.ogg.b64` = voice (Abid's M4A, unsped/unpitched) + proven
  SFX track at 0.55 gain, 66.85s Opus mono. NO loudnorm baked in — finish.sh
  applies its single-pass loudnorm (I=-14:TP=-1.5:LRA=7). After download,
  measure the MP4's loudness; if off −14 LUFS by >0.5, fix locally with
  `-c:v copy` + two-pass loudnorm (package2.sh flow).

## Files staged (verify the list before dispatch — upload completeness gate)
- `projects/fort-cart-film/web/index.html` (139,452 B — film.html with the
  importmap pointed at ./lib/three.module.js; only that line differs)
- `projects/fort-cart-film/web/lib/three.module.js` (1,314,681 B, three r170,
  self-contained)
- `projects/fort-cart-film/audio/mix.ogg.b64` (1,153,032 B; decodes to
  66.8505s Opus 48kHz mono — verified)
- `projects/fort-cart-film/smoke.mjs` (grass-pond CDP pattern; frames from
  argv, e.g. `node smoke.mjs "340,1170,1995"`, writes /tmp/fcf-smoke/)
- `render-fort-cart-film.json` (repo root) — per-project manifest; the shared
  `render.json` was NOT touched.

## Manifest
{"chunks": 12, "fps": 30, "project": "fort-cart-film", "run": "1",
 "title": "How One Cart Stopped an Entire Army", "total_frames": 2006}

## Local verification (engine-identical route, canvas captures)
- Packaged copy smoke (standalone, served from the package folder):
  frames 340 / 1170 / 1995 rendered, `window.ready` in 3.1s, no page error;
  f1170 is byte-identical to the dev-copy render (sha256 e92f7b96…).
- Dev-copy smoke: 30+ frames across all 19 shots eye-checked (see the parent
  report for the shot-by-shot verdicts and the honest weakness list).

## Dispatch (browser route — parent agent)
1. Check the Actions queues on gustuplode / samid909090 / blackffgamercu2-star
   and pick the emptiest. VERIFY the account from the avatar menu — the
   profile labels are swapped (label 'blackffgamercu2-star' is really
   samid909090 and vice versa).
2. Upload `projects/fort-cart-film/**` via the web UI FIRST. WARNING: pushes
   touching `projects/**` trigger the workflow with the OLD shared
   render.json — watch Actions and cancel any stray wrong-project run
   (this happened on the grass-pond dispatch, runs #621–624).
3. SMOKE FIRST: set root `render.json` to
   {"chunks": 3, "fps": 30, "project": "fort-cart-film", "run": "smoke",
    "title": "Fort Cart Film SMOKE", "total_frames": 90}
   → renders frames 0–89 (drill + grip + captions). Eye-check the release
   mini-film / qa_sheet.jpg (goldman style, fist on crank grip, feet on
   ground, caption present) before the full run.
4. Completeness gate: re-open the repo's `projects/fort-cart-film/` folder
   and diff its file list against this local folder — exact match required
   before the full dispatch.
5. FULL RUN: copy `render-fort-cart-film.json` content into root
   `render.json` LAST (single trigger). Read the run's FINAL status back in
   the same session — no detached watchers.
6. Download the release asset (tag `render-fort-cart-film-<run#>`), verify:
   ffprobe (2006 frames / 66.84s / 1080×1920), full decode, measured
   loudness; then the full QC gate on the FINAL film (fist-on-grip grounding
   in a visible crank phase, zoomed foot crops — goldman mid-dip + 3 army
   frames on the slope, beat stills at frames 622/771/1130/1457/1490/1562/
   1810, commander lip-sync frames 315–370, hook board readable at the end).
7. Deliver to ~/workspace/your_files/fort-cart-fullfilm-2026-12-06/
   How_One_Cart_Stopped_an_Entire_Army_FULL.mp4 (native 1080×1920; any
   2160 version must be labelled upscale) + QC stills/crops alongside.
