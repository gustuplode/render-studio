# MOTION SCORE — 11_mudboy_v5 (voice-first)

**Why V5 exists.** V3/V4 locked 39 peak frames to the voice (diff 0) and Abid still rejected them:
*"tum beat ke hisab, voice ke hisab se nahi bana rahe ho."* He was right about the *feel*: the peaks
were reached by symmetric triangle pulses and long smoothstep eases, so actions drifted into their
peaks; whole clauses had a frozen focus character (V4's hero stands still for most of the hero shot;
V4's four bystanders in the final shot never move at all); and the slam had **no wind-up** — neutral
at f1255, fully crouched at f1263. V5 keeps every V4 peak (BEAT_SYNC.md, diff 0) and rebuilds the
motion *between* the peaks from the voice itself.

## Method

1. **Word map.** All 194 words of the cut voice with start/end times and frames — `timeline.ts`
   (identity timeline: staging clock = voice clock), cross-checked against
   `projects/fire-water-mudboy/hearing/segments.json` + `cut_list.json`.
2. **Energy map.** Per-word RMS measured from `voice_cut.wav` (python `wave` + numpy; short windows
   padded to ≥0.10 s centred so 1-frame words can't fake loudness). Motion size follows it:
   **XL** ≥ 0.28 · **L** 0.25–0.28 · **M** 0.21–0.25 · **S** < 0.21 (small + quick).
3. **New envelopes** (in `set.tsx`): `bp(t, c, atk, dec)` — fast easeOut attack, peak **exactly** at
   the word time `c`, short settle; `snapRamp` — easeOut ramp completing on the word; `dip` —
   anticipation (wind-up) easing into the impact; `win` — word-keyed look/pose windows. The old
   symmetric `pulse` survives only as a visibility gate for one steam burst.
4. **Anticipation + impact + follow-through** on every key action: wind-up starts 5–8 frames before
   the word, impact lands ON the word frame, follow-through settles 6–10 frames after.
5. **No idle gap > ~12 frames** for the focus character/object of any clause (the kit rig's breathing
   idle is the floor; every clause below adds word-keyed motion on top of it).
6. **Reactions are word-keyed too** — they start on their clause's first word.
7. **Camera**: unchanged from V4 (each take starts on a clause boundary; its push runs the clause and
   settles at the clause end). Three kicks added where the energy map demanded them (see below).

## Top-10 energy words (measured, padded RMS) → assigned motion size

| # | Word | Time | Frame | RMS | Size | What it drives |
|---|------|------|------:|----:|------|----------------|
| 1 | "Boom!" | 33.36 | 1001 | 0.362 | XL | Biggest kick (a=13, kept) + armies' flinch spike + crater-glow jump |
| 2 | "wall" | 48.58 | 1457 | 0.331 | XL | NEW kick a=7; wall's final snap + overshoot settle is staged around it |
| 3 | "rule," | 18.50 | 555 | 0.318 | L | Hero's head-shake through "broke the rule," + worried turn |
| 4 | "world," | 0.32 | 10 | 0.312 | M | Opening hero nod build (peaks "kingdoms." f54 area via bp at 1.44) |
| 5 | "The river" | 9.56 | 287 | 0.309/0.306 | L | Rule shot opens on the boil system; surge peaks "boils" (318) |
| 6 | "lava" | 50.18 | 1505 | 0.304 | L | Hero's flinch-nod under the coming "hit" (1513) |
| 7 | "A" (wall) | 48.50 | 1455 | 0.302 | L | Final wall segment starts — snapRamp to full height |
| 8 | "lava" | 35.34 | 1060 | 0.301 | L | Pour front accelerates (piecewise front ramps, kept from V4) |
| 9 | "water" (army) | 40.00 | 1200 | 0.298 | L | Water-army throw wind-up into "threw" (1216) |
| 10 | "Munch." | 21.16 | 635 | 0.297 | L | NEW kick a=4 + hero's slump-release + hand flick + mud disc drops in |

Also honoured from the brief's named set: **"Fush!"** (777, 0.294, XL kick a=9 kept), **"Crash!"**
(856, 0.295, XL kick a=10 kept), **"slammed"** (1263, 0.237 — mid by RMS but the story's biggest
physical action: XL *staging* — full wind-up/strike/follow-through + kick a=8 kept), and the closing
clause **"everybody wants to be mudball."** (clause RMS 0.208 but it is the payoff: group reaction +
NEW kick a=5 on "wants", wave peak on "mudball."). Quiet words get small, fast motion by design:
"fingertips." (0.172) = a 5-frame snap, not a swell; "splat." (0.191) / "splat," (0.174) = quick
flicks; "stopped." (0.184) = a small nod + arm gesture.

## Clause-by-clause score (all 194 words mapped)

Frames are word-start frames on the identity timeline. "Focus" = who/what the voice is about.

| # | Frames | Clause (words) | Shot | Focus motion (wind-up → impact → follow-through) |
|---|--------|----------------|------|---------------------------------------------------|
| 1 | 0–54 | In this world, there are two kingdoms. | hook | Hero: small nod builds on "world," peaks ON "kingdoms." (bp 1.44); wow face; talk lip-sync throughout |
| 2 | 68–200 | One bends fire, one bends water, and they've been at war for 300 years. | hook | Hero head turns to fire side (settles just before "fire," 81) as Sam's point SNAPS up (bp peak 81); hero turns to water side (settles before "water," 123) as Maya's shrug peaks (bp 123); both kids nod ON "war" (157); hero nod + camera kick ON "300" (170) |
| 3 | 206–280 | You see, fire kids toast marshmallows on their fingertips. | firekid | Kid nods ON "kids" (227), head-tilts ON "marshmallows" (245); hand holds a gentle toast rise from "toast" (235), DIPS 8.72–8.86 (wind-up), SNAPS to full raise ON "fingertips." (271) with flame flare bp; overshoot bounce settles by 279 |
| 4 | 287–351 | The river between the kingdom's boils half the year, | rule | River bubbles SURGE (bp) ON "boils" (318), smaller echo ON "half" (328); flow/glint/wisps continuous |
| 5 | 359–427 | and there's only one rule, never mix. | rule | Sign pre-glow builds ON "rule," (384), main scale+glow SNAPS ON "never" (407), settles after "mix." |
| 6 | 438–530 | My name is Sense, my mom is fire, my dad is water. | hero | Hero looks at Mom (settled by "mom", 476) — Mom gestures back (bp peak 476) + nods; hero looks at Dad (settled by "dad", 510) — Dad gestures (bp peak 510) + nods; hero micro-nods on "fire," (488) and "water." (523) |
| 7 | 541–620 | They broke the rule, and I got the worst power in the world. | hero | Hero head-shakes through "broke the rule," (544–561), worried from 544; SLUMP builds 19.50–19.76 (nod+lean) ON "worst power", held to the shot tail |
| 8 | 635–640 | Munch. | hero | Slump releases (head lifts 21.02–21.16), hero hand-flick bp + NEW camera kick + mud disc drops in — all ON "Munch." (635) |
| 9 | 644–706 | I wave my hand and a puddle goes splat. | mud | Held wave wiggle from "wave" (646); arm WINDS UP 22.74–23.04 and FLICKS so the wave + head-dip peak ON "splat." (691) with the puddle (growth completes 691); puddle ripple-bounces after (follow-through to ~699) |
| 10 | 716–764 | Kids on both sides call me mudball. | tease | Kids laugh-bob from "Kids" (716); point arms WIND UP from "call" (740) and jab ON "mudball." (751); hero SLUMPS deeper over the same words (nod+lean complete 751) |
| 11 | 777–787 | Fush! | fush | First fireball launches ON "Fush!" (777) + XL kick; army throw cycle phase-locked to the launch list |
| 12 | 802–843 | Fireballs the size of houses. | fush | Volley launch ON "Fireballs" (802); cycle continues; balls arc with trails + travelling glow |
| 13 | 856–864 | Crash! | crash | XL kick ON "Crash!" (856); wave wall starts rising (easeOut) from "Tidal" (864) |
| 14 | 864–935 | Tidal waves smashing them out of the sky. | crash | Wave reaches full height ON "smashing" (897) + splash overshoot after; fireballs fall from 897; FIRE army reacts: arms snap to scared (builds 897–904) while water army keeps throwing |
| 15 | 944–995 | Then, the volcano woke up. | woke | Armies' scared arms FLINCH (bp spike) ON "woke" (978) under the rumble build to "up." (995); crater glow follows the same envelope |
| 16 | 1001–1005 | Boom! | woke | Second flinch spike + biggest kick — ON "Boom!" (1001) |
| 17 | 1010–1036 | The top blew off. | erupt | Cone shake (wind-up) from 1010; top LAUNCHES (easeOut) starting ON "blew" (1019), fully off by "off." (1036); lava bombs arc |
| 18 | 1043–1133 | And a river of lava came pouring down straight toward both kingdoms. | erupt | Lava front + branches start ON "pouring" (1075), front advances on the clause's own ramps toward "both kingdoms." (1123); armies hold scared + tremble |
| 19 | 1147–1191 | The fire army threw fire at it. | firefail | Fire-army arms WIND UP from "army" (1157) and throw-peak ON "threw" (1166); fireballs launch ON "fire" (1172); faces turn worried at "it." (1191) |
| 20 | 1196–1243 | The water army threw waves at it. | waterfail | Water-army throw peaks ON "threw" (1216); wave wall advances (easeOut) from "waves" (1223), reaches the lava ON "at it." (1239) |
| 21 | 1247–1252 | Boom! | waterfail | Steam burst blooms (easeOut) completing ON "Boom!" (1247) + kick |
| 22 | 1261–1304 | I slammed my hands into the ground. | slam | WIND-UP: hands RISE 41.87–42.05 (from just after "I", 7 frames before the word), body leans back; STRIKE 42.03–42.10: hands drive down, sit/lean complete ON "slammed" (1263) + kick; FOLLOW-THROUGH: sit overshoot dip + mud splat balls arc out and settle (to ~1273) |
| 23 | 1316–1382 | And I pulled, splat, a puddle. | slam | Anticipation crouch-dip into "pulled," (1321); hands crossfade DOWN→UP (continuous, no k-gap) settling by 1333; pulled puddle APPEARS ON "splat," (1341) + kick, ~90% by 1348, full 1352 |
| 24 | 1388–1406 | I pulled harder. | harder | Strain envelope (bp) peaks ON "harder." (1396): trembling hands lift highest, ground bulge starts 1396 |
| 25 | 1411–1451 | The earth rose up in front of me. | wallrise | Hero's hands snap UP by "rose" (1420); wall HEAVES (accelerating ease) from 1420; mud blobs arc from 1420 |
| 26 | 1455–1496 | A wall taller than the castle. | walltall | Final segment SNAPS (snapRamp) to full height ON "taller" (1465) — staged from "wall" (1457, NEW kick); overshoot +0.35 settles by ~1479; hero throws a small celebrate-gesture ON "castle." (1488) |
| 27 | 1503–1525 | The lava hit it. | walltall | Lava front touches the wall face ON "hit" (1513); spark burst + glow pulse (bp, fast attack) peak 1513 + kick; hero flinch-nod under it |
| 28 | 1529–1583 | It cooled the lava into stone. | cool | Cooling starts ON "cooled" (1532); kids LEAN IN from 1532 (wind-up) and their reach pose SNAPS complete ON "stone." (1571); hero nods ON "stone." |
| 29 | 1597–1615 | The lava stopped. | cool | Stone ≈ full, lava glow dies ON "stopped." (1607); armies nod, hero raises an arm (bp) — small + quick (quiet word, 0.184) |
| 30 | 1624–1650 | Now, it's a bridge. | bridge | Kids start crossing ON "bridge." (1644); Leo's wave snaps up + nod ON "bridge." |
| 31 | 1660–1723 | Because now, everybody wants to be mudball. | final | All four bystanders' heads TURN to the hero from "everybody" (1681); hero's wave builds 1681→1691; Sam/Maya cheer + Mom/Dad nod ON "wants" (1691) + NEW kick; hero grin from 1691; group bounce + wave peak ON "mudball." (1709) |

## Idle-gap audit

Focus character/object per shot was sampled in within-shot frame pairs (see the report for the
rendered pairs): hook (hero look/nod state), firekid (hand height), hero shot (look/slump), tease
(kids' bob / hero slump), erupt (volcano fly state), cool (reach/stone state), final (wave/looks).
In every pair the focus pose differs — no sampled focus character sits in the identical neutral
pose across a clause. The longest intentional holds are the armies' scared tremble (continuous
sin tremble + flinch spikes) and the bridge walk (continuous gait).

## Mouth check

Hero lip-sync is `heroTalk(t)` = the MOUTH array (per-frame voice loudness) — unchanged from V4.
Verified in stills at three mid-word speech frames (see report): f0050 ("kingdoms."), f0650
("wave"), f1695 ("wants") — mouth open/moving mid-word, not closed.

## Camera

Takes/framing byte-identical to V4 except KICKS: +{21.16, a4}, +{48.58, a7}, +{56.38, a5}.
Kick amplitudes now track the energy map: Boom 13 > hit 11 > Crash 10 > Fush 9 > steam-Boom 9 >
slam 8 > wall 7 > splats 6 > wants 5 > 300-years 5 > Munch 4.
