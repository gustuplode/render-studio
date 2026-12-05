# BEAT SYNC — 11_mudboy_v5

Method: identity timeline (staging clock = voice clock); every action is keyed to ABSOLUTE voice
time `t` from the real word timings in `timeline.ts`. Word frame = round(word start × 30).
"Impact frame" = the frame the action reaches its peak/impact value. **All 39 impact frames are
identical to V3/V4 (diff 0)** — what V5 adds is the **wind-up** column (anticipation that starts
5–8 frames before the word, built with the `bp` / `snapRamp` / `dip` envelopes in `set.tsx`) and a
**follow-through** of 6–10 frames after each impact (bp decay / overshoot), per Abid's verdict that
locked peaks alone did not read as beat-matched. Full clause score: `MOTION_SCORE.md`.

| # | Beat | Word (start s) | Wind-up starts (frame) | Impact frame | Diff | How it is keyed in V5 |
|---|------|----------------|-----------:|-----------:|-----:|------------------------|
| 1 | Fire kid points (hook) | "fire," 2.70 | 74 | 81 | 0 | Sam arm `bp(2.70, atk 0.22)` — attack IS the wind-up, from "bends" |
| 2 | Water kid shrugs (hook) | "water," 4.10 | 116 | 123 | 0 | Maya arm `bp(4.10, atk 0.22)` |
| 3 | "300 years" emphasis | "300" 5.66 | 164 | 170 | 0 | Camera kick 5.66 + hero nod `bp(5.66, atk 0.20, dec 0.35)` |
| 4 | Fingertip flame flare + hand fully raised | "fingertips." 9.02 | 262 (dip; build from 235) | 271 | 0 | Toast rise to 55% from "toast", anticipation DIP f262–266, SNAP (snapRamp) f266–271; flare `bp(9.02, atk 0.10)`; overshoot bounce settles f279 |
| 5 | River boil surge | "boils" 10.60 | 313 | 318 | 0 | Bubble surge `bp(10.60, atk 0.18, dec 0.50)` + echo bp on "half" (328) |
| 6 | NEVER MIX sign emphasis | "never" 13.58 | 403 (pre-glow from 384) | 407 | 0 | Sign scale + glow `bp(13.58, atk 0.16)`; pre-glow `0.45*bp(12.80)` on "rule," |
| 7 | Mom gestures | "mom" 15.86 | 470 | 476 | 0 | Mom arm `bp(15.86, atk 0.20, dec 0.42)` + nod bp; hero's look settles on her by 476 |
| 8 | Dad gestures | "dad" 17.00 | 504 | 510 | 0 | Dad arm `bp(17.00, atk 0.20, dec 0.42)` + nod bp; hero's look settles on him by 510 |
| 9 | Hero turns worried | "broke" 18.12 | 544 | 544 | 0 | Expression threshold 18.12 (kept) + NEW head-shake 544–561 carries the turn; sad + slump from "worst" (585) |
| 10 | Mud disc appears | "Munch." 21.16 | 632 | 635 | 0 | Disc ramp starts 21.16 (kept) + hero hand-flick `bp(21.16, atk 0.08)` + NEW kick 21.16 + slump release completes 635 |
| 11 | Hero hand wave starts | "wave" 21.52 | 646 | 646 | 0 | Held wave wiggle starts 21.52 (kept); the FLICK winds up from 683 (see #12) |
| 12 | Splat — puddle reaches full size | "splat." 23.04 | 683 | 691 | 0 | Wave `bp(23.04, atk 0.30, dec 0.38)` — rise = wind-up, peak = flick ON the word; disc growth (22.82→23.04) completes 691 (kept) + kick 23.04; puddle ripple follow-through to ~699 |
| 13 | "Mudboy" name beat — kids point & laugh | "mudball." 25.04 | 740 | 751 | 0 | Both kids' point arms `bp(25.04, atk 0.38)` — attack starts exactly on "call" (740); hero slump completes 751 |
| 14 | First fireball launches | "Fush!" 25.90 | (cycle) | 777 | 0 | Launch list starts 25.90 + kick 25.90 (kept); army throw cycle phase-locked, waveform sharpened (same phase) |
| 15 | Volley launch | "Fireballs" 26.72 | (cycle) | 802 | 0 | Launch list: 25.90 + 0.82 = 26.72 exactly (kept) |
| 16 | Wave crash kick | "Crash!" 28.54 | — | 856 | 0 | Camera kick 28.54 (kept) |
| 17 | Wave peaks, fireballs fall | "smashing" 29.90 | 864 | 897 | 0 | WaveWall height ramp (28.80→29.90) now easeOut, still completes 897; splash overshoot after; fireballs fall from 897 (kept); fire army flinches to scared 897–904 (NEW reaction) |
| 18 | Volcano wakes — flinch + rumble | "woke" 32.60 | 974 | 978 | 0 | NEW flinch: `bp(32.60, atk 0.12)` spike under the rumble build ramp (32.60→33.16, kept); crater glow follows |
| 19 | BOOM kick + flinch | "Boom!" 33.36 | 999 | 1001 | 0 | Camera kick 33.36 (kept) + NEW flinch spike `bp(33.36, atk 0.06)` in rumbleK |
| 20 | Volcano top starts flying | "blew" 33.96 | 1010 | 1019 | 0 | Cone rumble-shake from the erupt shot start (wind-up); fly ramp now easeOut over the same window (starts 1019, fully off by ~1034) |
| 21 | Lava starts pouring | "pouring" 35.84 | — | 1075 | 0 | Lava front + branch ramps start 35.84, front held at −40 before (kept) |
| 22 | Fire army throws | "threw" 38.86 | 1161 | 1166 | 0 | Fire-army arm `bp(38.86, atk 0.16, dec 0.34)` — attack from just after "army" |
| 23 | Fireballs launch at lava | "fire" 39.06 | — | 1172 | 0 | Lava-mode launch list starts 39.06 (kept) |
| 24 | Water army throws | "threw" 40.54 | 1211 | 1216 | 0 | Water-army arm `bp(40.54, atk 0.16, dec 0.34)` |
| 25 | Wave launches | "waves" 40.76 | 1223 | 1223 | 0 | WaveWall advance (40.76→41.30) now easeOut, reaches lava ON "at it." (1239) |
| 26 | Steam burst fully bloomed | "Boom!" 41.58 | 1239 | 1247 | 0 | SteamBurst growth (41.30→41.58) now easeOut, completes 1247 (kept) + kick 41.58 |
| 27 | SLAM — hands contact the ground | "slammed" 42.10 | 1256 | 1263 | 0 | **NEW wind-up**: hands RISE (snapRamp) f1256–1262, body leans back; STRIKE: hands mix UP→DOWN f1261–1263, sit/lean complete 1263 (kept) + kick 42.10; follow-through sit overshoot + splat-ball arc settles ~f1273 |
| 28 | Pull pose starts | "pulled," 44.04 | 1316 | 1321 | 0 | NEW anticipation crouch-dip f1316–1321; hands crossfade DOWN→UP continuously (snapRamp 1321–1333) — V4's k-to-0 pop is gone |
| 29 | Pulled puddle appears | "splat," 44.70 | 1341 | 1341 | 0 | Puddle growth starts 44.70 + kick 44.70 (kept); V5 easeOut growth: ~90% by f1348, full f1352 (V4 crept to full at the word END, f1358 — part of the "late" feel) |
| 30 | Pull-harder strain peak | "harder." 46.54 | 1390 | 1396 | 0 | Strain `bp(46.54, atk 0.20, dec 0.30)` (was a slow triangle pulse); ground bulge starts 1396 (kept) |
| 31 | Wall starts rising | "rose" 47.34 | 1415 | 1420 | 0 | Hero's hands snapRamp 47.16–47.34 (wind-up from just before the word); wall heave (pow-1.6 accelerating ease) starts 1420; mud blobs from 1420 (kept) |
| 32 | Wall at FULL height | "taller" 48.82 | 1455 | 1465 | 0 | Final segment snapRamp (48.50→48.82) completes at 10.0 exactly on 1465 (kept); NEW kick on "wall" (1457); follow-through overshoot +0.35 settles ~f1479 |
| 33 | Lava HITS the wall | "hit" 50.44 | 1455 (front approach) | 1513 | 0 | Lava front ramp completes at the wall face at 50.44 (kept); spark burst + glow `bp(50.44, atk 0.08, dec 0.35)`; hero flinch-nod bp under it |
| 34 | Cooling starts | "cooled" 51.06 | 1532 | 1532 | 0 | Stone fraction ramp starts 51.06 (kept); kids' lean-in wind-up also starts 1532 |
| 35 | Lava is stone; kids reach to the wall | "stone." 52.36 | 1561 (lean from 1532) | 1571 | 0 | Reach pose snapRamp (52.02→52.36) completes 1571 (kept frame, snappier shape); stone 0.90 at 1571 (kept). (World-IK palm version still avoided — see V4 note.) |
| 36 | Lava stopped — glow dies | "stopped." 53.56 | 1602 | 1607 | 0 | Stone ≈0.99 at 53.56 → glow off (kept); hero arm gesture `bp(53.56, atk 0.15)` + armies nod bp (NEW) |
| 37 | Bridge reveal — kids start crossing | "bridge." 54.80 | 1644 | 1644 | 0 | Walk ramp starts 54.80 (kept); Leo's wave now snapRamp (54.80→55.00) + nod bp (NEW) |
| 38 | Final expression — hero grins | "wants" 56.38 | — | 1691 | 0 | Expression threshold 56.38 (kept) + NEW kick 56.38 + group cheer/nod bp peaks (see #39) |
| 39 | Final wave peak | "mudball." 56.96 | 1681 | 1709 | 0 | Wave now BUILDS from "everybody" (snapRamp 56.04→56.38), amplitude `bp(56.96, atk 0.20, dec 0.46)` peaks the wave at 1709; bystanders turn (from 1681) / cheer (1691) / bounce (1709) — all NEW |

**Beats: 39 keyed, max |diff| = 0 frames — same peaks as V3/V4, now with wind-ups and follow-throughs.**
Kicks: 12 (V4's 9 + NEW 21.16 "Munch.", 48.58 "wall", 56.38 "wants" — added from the measured
energy map, see MOTION_SCORE.md). Everything else in takes.ts (framing, pushes) is V4's, untouched.
Graphics/materials/lighting: V4's, untouched — the set.tsx diff vs 10_mudboy_v4 is motion envelopes,
gesture/look/nod additions and comments only.
