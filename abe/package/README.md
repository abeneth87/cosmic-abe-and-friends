# Abe character for "Abe: Prince of Cosmos"

A playable three.js character: cartoon body, cardboard photo head, two outfits
(baseball jersey or white spacesuit with a glass bowl helmet) and 16 animations,
all driven in code.

## Quick start

```js
import { createAbe } from './abe-character/src/abe-character.js';
const abe = createAbe({ outfit: 'regular' });
scene.add(abe.object);
abe.play('walk');
// in your game loop:
abe.update(deltaSeconds);
```

Move, turn and scale `abe.object` exactly like your old single-object model.
Abe animates his own joints inside it, so your game's animation system doesn't
need to understand skeletons.

## Try it

Serve this folder over http and open `examples/`:

```
npx serve .        # or: python -m http.server
```

## Migrating with Claude

Open your game project with Claude (Claude Code) and copy this folder into it.
Claude reads `CLAUDE.md` automatically when it sits at the project root; if you
put the folder somewhere else, ask Claude: "Read abe-character/CLAUDE.md and
replace the player character with Abe."

## Contents

* `src/abe-character.js`: the character and its controller (entry point)
* `src/animations.js`: the 16 animations (procedural)
* `src/cardboard-head.js`: the cardboard head
* `assets/`: head photos
* `examples/index.html`: game-style demo
* `CLAUDE.md`: full integration manual
