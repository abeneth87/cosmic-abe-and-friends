# CLAUDE.md — integrating the Abe character into "Abe: Prince of Cosmos"

You (Claude) are integrating a ready-made, code-driven 3D character into a browser
game. Read this whole file before editing the game. The goal is a seamless
migration: the old character is replaced, the game's existing logic keeps working,
and Abe plays real skeletal animations.

## 1. What this package is

| Path | What it is |
|---|---|
| `src/abe-character.js` | **Entry point.** `createAbe()` / `AbeCharacter`: builds the body, outfits, cardboard head and props, and plays animations. |
| `src/animations.js` | 16 procedural animations + pose helpers. Pure math, no three.js objects. |
| `src/cardboard-head.js` | Flat cardboard cut-out head (front/back photos, black edge). |
| `assets/` | The two head photos. Loaded by URL relative to `src/` via `import.meta.url`. |
| `examples/index.html` | Working game-style demo: WASD/arrows + Shift + Space, gestures, outfit switch. |

Requirements: three.js **r150 or newer** (written against r160), ES modules, a
browser (it draws two small canvas textures). Imports used: `three` and
`three/addons/...` (`RoundedBoxGeometry`, and `GLTFExporter` only inside `exportGLB`).
These resolve with Vite / webpack / Rollup when `three` is installed, or with an
import map (see the example).

## 2. Why the earlier .glb/.zip "did not animate" — and the rule that follows

The game's old character used **simple object animation**: the whole model is one
node that the game moves, turns or scales. It has no Hips, Spine or other joints.
Abe is a **skeleton** of 27 named joints; his animations rotate those joints. An
animation system that only knows "move this one object" cannot recognise or play
joint tracks. (The studio's old export also wrote node matrices instead of
translation/rotation/scale, which several glTF loaders reject for animated nodes.
That is fixed in `exportGLB()`, but you should not need it for a three.js game.)

**Rule: do not route Abe's animations through the game's existing animation
system.** Abe animates his own joints in code. The game only has to:

1. `scene.add(abe.object)` — `abe.object` is a plain wrapper `Group`. Treat it exactly
   like the old single-object model: position, rotation, scale, parenting, the
   game's existing tweens/"simple animations" all go on `abe.object`.
2. Call `abe.update(dt)` **once per frame** (dt in seconds).
3. Call `abe.play(id)` when the game state changes (idle, walk, run, jump …).

Never write to bones inside `abe.object` from game code, never put the game's
tweens on child nodes, and never run an `AnimationMixer` on Abe at the same time as
`update()`.

## 3. Coordinate conventions

* Units metres, **+Y up, +Z forward** (Abe faces +Z). Height ≈ 1.55 m. Feet rest at
  y = 0 at the wrapper's origin.
* If the old model faced another axis (e.g. −Z or +X), rotate a *parent* group or
  add a constant to `abe.object.rotation.y` — don't change the module.
* If the old model was a different size, set `abe.object.scale.setScalar(k)` and
  multiply movement speeds by `k`.
* Bone names (Mixamo style, no prefix): `Hips Spine Spine1 Neck Head`,
  `Left/Right Arm ForeArm Hand`, `Left/Right UpLeg Leg Foot`, fingers
  `LeftHandIndex1 … RightHandThumb1`. Body parts are rigid meshes parented to
  bones (no skinning), so no skinned-mesh support is needed.

## 4. API

```js
import { createAbe, ANIMATIONS } from './abe-character/src/abe-character.js';

const abe = createAbe({
  outfit: 'regular',        // 'regular' (baseball jersey + jeans) | 'space' (white spacesuit + glass bowl helmet)
  headHeight: 0,            // metres, + moves the cardboard head up (same as the studio's "Head height")
  colors: {},               // optional: { skin, jersey, trim, under, jeans, shoes, sole }
  shadows: true,
  animation: 'idle',
});
scene.add(abe.object);

abe.play('walk', { fade: 0.25, speed: 1, intensity: 1, armSpace: 0, mirror: false, inPlace: true });
abe.play('jump', { next: 'idle' });   // one-shot, then cross-fades to idle
abe.set({ speed: 1.3 });              // tweak the playing animation without restarting
abe.update(dt);                       // every frame

abe.on('finished', id => {});         // one-shots (and loops played with loop:false)
abe.on('loop', id => {});  abe.on('start', id => {});   // each returns an unsubscribe fn
abe.current;                          // id playing now
abe.animations;                       // [{ id, name, category, duration, loop, metersPerSecond, description }]
abe.pause(); abe.resume(); abe.seek(seconds);
abe.setOutfit('space'); abe.setHeadHeight(0.01); abe.setColors({ jersey: '#fff' }); abe.setShadows(false);
abe.bakeClip('walk') / abe.bakeClips([...])   // THREE.AnimationClip(s) targeting abe's bones (for AnimationMixer)
await abe.exportGLB({ animations: ['idle','walk'] })  // ArrayBuffer .glb, TRS nodes, current outfit
abe.dispose();
```

`play()` with the id that is already playing does **not** restart it (safe to call
every frame from a state machine). Pass `{ restart: true }` to force a restart.

## 5. Animations

| id | name | category | length | default | root speed | prop |
|---|---|---|---|---|---|---|
| `tpose` | T-Pose | Reference | 2 s | loop | – | – |
| `idle` | Breathing Idle | Idle | 4 s | loop | – | – |
| `happy` | Happy Idle | Idle | 2 s | loop | – | – |
| `wave` | Waving | Gesture | 1.4 s | loop | – | – |
| `walk` | Walking | Locomotion | 1.1 s | loop | 0.77 m/s | – |
| `run` | Running | Locomotion | 0.68 s | loop | 2.28 m/s | – |
| `jump` | Jump | Locomotion | 1.6 s | once | – | – |
| `jacks` | Jumping Jacks | Sports | 0.9 s | loop | – | – |
| `dance` | Hip Hop Bounce | Dance | 1 s | loop | – | – |
| `cheer` | Cheering | Gesture | 1.2 s | loop | – | – |
| `clap` | Clapping | Gesture | 0.55 s | loop | – | – |
| `look` | Looking Around | Idle | 5 s | loop | – | – |
| `pitch` | Baseball Pitch | Sports | 2.4 s | once | – | ball |
| `swing` | Baseball Swing | Sports | 2.2 s | once | – | bat |
| `sit` | Sitting Idle | Idle | 4 s | loop | – | – |
| `bow` | Bow | Gesture | 3 s | once | – | – |

* **Locomotion speed:** `walk` and `run` are authored for `metersPerSecond`
  (0.77 and 2.28). With `inPlace: true` (default) the game moves `abe.object`
  forward at `metersPerSecond × speed` so the feet don't slide. Use
  `inPlace: false` only for cut-scenes where the Hips should travel by themselves.
* **One-shots** (`jump`, `pitch`, `swing`, `bow`) hold their last frame and emit
  `finished`; pass `next: 'idle'` to return automatically. Any looping animation can
  be played once with `{ loop: false, next: 'idle' }`.
* `pitch` shows a baseball in the right hand until release; `swing` shows a bat.
  `mirror: true` swaps sides (props follow).
* `tpose` is a reference pose, not for gameplay.

## 6. Migration recipe (do these in order)

1. **Find the old character.** Search the game for where the player model is loaded
   or created and added to the scene, where it is moved each frame, and where its
   "animations" are triggered (state changes, tweens, sprite flips, etc.). Note its
   facing axis and size.
2. **Copy this folder** into the game (e.g. `src/vendor/abe-character/` or
   `public/abe-character/` for plain ESM). Keep `src/` and `assets/` together.
   Make sure `three` and `three/addons/` resolve (bundler: `npm i three`; no bundler:
   add the import-map entries from `examples/index.html`, matching the game's
   three.js version).
3. **Replace the model.** Where the old model was created, create Abe instead and
   assign `abe.object` to the same variable/field the game already uses for the
   player object. Keep the old parent, position and any facing fix.
4. **Keep the game's own movement and simple animations** pointing at that same
   object (now `abe.object`). They keep working unchanged.
5. **Map game states to Abe animations** in the place where the old animations
   were triggered:
   idle → `idle`, moving → `walk`, fast → `run`, jumping → `jump` (`next: 'idle'`),
   celebrating → `cheer`, greeting → `wave`, emote → `dance` / `clap`,
   sitting → `sit`. If the game had its own names, add a small lookup table.
   Set movement speed from `metersPerSecond` (scaled if you scaled the model).
6. **Add `abe.update(dt)`** to the game's main loop, once per frame, after the
   game's movement for that frame. If the loop works in milliseconds, divide by 1000.
7. **Remove** the old model's animation calls (old mixer/tween calls targeting the
   player's internals), but not tweens that move the whole object.
8. **Spacesuit:** call `abe.setOutfit('space')` wherever the game decides (e.g. on
   entering a space level). No reload is needed.
9. **Test** with the game running: idle on spawn, walk/run while moving with feet
   not sliding, jump returns to idle, outfit switch works, no console errors.

## 7. If the game is not three.js

Use `exportGLB()` (run once in a browser, e.g. a small page that imports this module
and saves the result) to get a .glb with TRS nodes and one clip per animation.
The animations target the 27 joints, so the engine must play **node (transform)
animations on child nodes**: Unity (glTFast / UnityGLTF, as a legacy or generic
Animation), Godot 4 (AnimationPlayer from the glTF import), Babylon.js
(`SceneLoader` + `AnimationGroup`), Blender. An engine that can only animate one
object cannot play these; keep the character in three.js for that case.

## 8. Adding or editing animations

Animations live in `src/animations.js` as `{ id, name, cat, dur, fn(pose, phase, s), dist?, prop? }`.
`fn` fills a pose for `phase ∈ [0,1)`; the header comment lists the pose format and
the sign of each rotation. Use the helpers: `armsRest`, `crouch(p, dy)`,
`plant(p, dx, roll)`, `keyed(p, phase, [[t,{joint:[x,y,z], crouch, root}],…], base)`.
Make looping animations return to their start pose at phase 1. Then set `loop`
(the list near the bottom of the file) and, for locomotion, `dist` = metres per cycle.

## 9. Troubleshooting

* **Character frozen in a pose** → `abe.update(dt)` is not being called, or a mixer
  is overriding it.
* **Animation restarts every frame** → you passed `restart: true`, or you create a
  new Abe each frame.
* **Feet slide** → movement speed ≠ `metersPerSecond × speed × scale`.
* **Head photos missing / black** → `assets/` not served next to `src/`, or the page
  was opened from `file://` (serve over http).
* **Head too high/low against the collar** → `setHeadHeight()` (the studio's
  "Head height" slider shows the value).
* **Glass helmet looks wrong** → it is a transparent material; keep `depthWrite`
  off and let three.js sort transparent objects (don't force renderOrder on Abe).
* **Colours look washed out** → the game should use `renderer.outputColorSpace =
  SRGBColorSpace` (default since r152). The head photos ignore tone mapping on purpose.
