Style: real
Language: hi

# Ram Pump — Bina Bijli Paani Pahad Par (animated film storyboard)

Subject full width: **~24 m** (feed well x -13.5 … tank x 10, tank top y ~22.5,
pump pit y 0.35; working fall 3 m feed-water 4.85 → waste valve ~1.85, tank
~21 m above pump, script says 24 metre). Whole shots camera ~52 m (proof-frame
angle, Abid-passed), fov 40, sun azimuth 30° behind camera. Semi-realistic PBR,
no character/toon/caption; tag pills composited into canvas, anchor-projected
(placeTag method), outside 64–78% band.

Timing: asal S1 voice `voice/timing.json` (avocado_v2:casper "Confident
Trumpet", Hindi, speed 118, 0.12 s pauses), voice 44.860 s + 0.5 s tail =
END 45.360 s = **1361 frames @ 30 fps**. One clause = one shot, hard cuts on
clause word onset, max shot 2.47 s, close-ups 4/28, tags 8/28. GESTURE_LEAD
4 frames: hero valve slam completes 4 frames before the word "dhak" (L4),
sight-glass full 4 frames before "gayi" (L9).

Machine state (continuous, pure function of frame): dhak cycle 1.0 s =
60/minute asal speed, slams at t ≡ 0.236 (mod 1). Waste valve disc+stem+
weight stack lifts open, drive-pipe flow rings accelerate, water jets from
the seat rim, disc slams shut (spray burst, gravity arc), pressure pulse ring
climbs the delivery pipe (aadhi moti), sight-glass level rises all film and
is full at payoff, waste water flows down the drain channel to the stream.
Stream/feed/drain water normals scroll, leaf cards + grass tufts sway.

| # | Line/clause | Start word | Camera | Action | Tag |
|---|---|---|---|---|---|
| 1 | L1 "Bina bijli, bina motor" | L1 w0 | whole proof 3/4 | whole subject: feed→pump→pipe→tank+house, dhak running | PUMP |
| 2 | L1 "ye chhoti si machine" | L1 w4 | pump 3/4 medium | pump big, valve cycling, spray | — |
| 3 | L1 "paani ko chaubees metre" | L1 w8 | low at pump, tilt up pipe | delivery pulse climbs toward tank | 24 METRE |
| 4 | L1 "upar chadha deti hai" | L1 w12 | tank+house 3/4 | tank big, sight level rising | — |
| 5 | L2 "Upar wale ghar ki tanki tak" | L2 w0 | house+tank other side | ghar + tanki | TANKI |
| 6 | L2 "paani pahunchana tha" | L2 w6 | sight-glass close-up | level low, creeping up | — |
| 7 | L2 "lekin bijli thi hi nahi" | L2 w9 | whole wide left | no wires/motor anywhere, machine alone | — |
| 8 | L3 "Toh teen metre unche tank se" | L3 w0 | feed well 3/4 | dhaka eent tank, paani satah | 3 METRE |
| 9 | L3 "paani ek seedhi lohe ki pipe" | L3 w6 | along drive pipe | seedhi rigid pipe, flow rings tez | — |
| 10 | L3 "se tez neeche aaya" | L3 w12 | pump inlet low | inlet flange, flow rings fastest | — |
| 11 | L4 "Paani tez hote hi" | L4 w0 | waste valve medium | valve khula, paani seat se uchhalta | — |
| 12 | L4 "ek valve achanak band ho jata hai" | L4 w4 | valve close-up | disc+weights DHAAK band, spray burst | VALVE |
| 13 | L4 "dhak" | L4 w11 | pump wider | burst settle, pulse vessel me | — |
| 14 | L5 "Ruka huwa paani" | L5 w0 | drive pipe + body | jhatka pulse wapas pipe me | — |
| 15 | L5 "itna zor ka jhatka deta hai" | L5 w3 | air vessel medium | dome vessel, pulse andar | HAWA |
| 16 | L5 "ke kuch paani hawa wale bartan me" | L5 w9 | vessel close-up | vessel halka phoolta, check valve | — |
| 17 | L5 "ghus jata hai" | L5 w15 | delivery outlet | non-return valve se pulse bahar | — |
| 18 | L6 "Dabi huwi hawa" | L6 w0 | vessel top 3/4 | dome + outlet pipe | — |
| 19 | L6 "use patli pipe se" | L6 w3 | delivery pipe lower | aadhi moti pipe, pulse chadhta | — |
| 20 | L6 "seedha pahad upar dhakel deti hai" | L6 w7 | pipe climbing hill wide | pulse pahad upar tanki tak | — |
| 21 | L7 "Ye dhak-dhak" | L7 w0 | pump medium other side | dhak cycle baar-baar | — |
| 22 | L7 "ek minute me saath baar hoti hai" | L7 w2 | valve close-up | 60/min cycle saaf dikhe | 60 BAAR/MIN |
| 23 | L7 "khud-ba-khud" | L7 w9 | pump+feed whole-ish | bina haath lage chalta rahe | — |
| 24 | L8 "Sau litre paani me" | L8 w0 | feed+drive wide | zyada paani drive pipe me | — |
| 25 | L8 "saat-aath litre upar jata hai" | L8 w4 | delivery to tank | patli dhaar upar | 7-8 LITRE |
| 26 | L8 "baaki wapas nadi me beh jata hai" | L8 w9 | drain channel to stream | waste paani nadi me wapas | — |
| 27 | L9 "Aur tanki bhar gayi" | L9 w0 | payoff whole | whole subject, sight-glass full | TANKI |
| 28 | L9 "bina ek unit bijli kharch kiye" | L9 w4 | final whole proof angle | machine dhak-dhak, tanki bhari | — |

## Bundle / render notes for coordinator
- `film.html` importmap: `three` → `./lib/three.module.js`, `three/addons/` →
  `./lib/addons/`. Bundle includes `lib/three.core.js` (three.module.js
  imports it relatively) plus addons actually imported by film.js:
  postprocessing/{EffectComposer,RenderPass,GTAOPass,UnrealBloomPass,
  OutputPass,ShaderPass,Pass,MaskPass}.js, shaders/{CopyShader,GTAOShader,
  PoissonDenoiseShader,LuminosityHighPassShader,OutputShader}.js,
  math/SimplexNoise.js, utils/BufferGeometryUtils.js. (Water.js addon NOT
  needed: asal scene uses normal-map physical water, no planar Water import.)
- Engine contract: canvas id `c` = renderer.domElement, preserveDrawingBuffer,
  `window.ready`, `window.renderFrame(frame)` pure function of frame,
  `window.TOTAL_FRAMES` = 1361. Tags drawn into canvas via overlay shader
  pass (capture-safe). Default render 1080x1920 (ss=1, composer MSAA 2);
  `?ss=1.5&w=1080` = 1.5x supersample still route (zoom gate).
- Audio: `audio/mix.ogg.b64` = voice + dhak thud har cycle slam frame par +
  paani/spray + halka music bed, -14 LUFS verified.
