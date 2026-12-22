/* =====================================================================
   Abe: Prince of Cosmos — a mini game inside Cosmic Abe & Friends
   Low-poly 3D platformer. Level 1 (Kuiper Shadow) is playable; the level
   map lists all 12 levels from the game design document.
   Uses the shared toolkit window.CA from index.html (THREE, characters, music…).
   ===================================================================== */
(function(){
if (!window.CA) return;
const {THREE} = CA;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

/* ---------------- the 12 levels (from the design document) ---------------- */
// craft: the spacecraft relic hidden in that level; friend: how the rescued friend looks as a silhouette
const LEVELS = [
  {n: 1, sector: 'Kuiper Shadow', warden: 'Rogue Sub-Brown Dwarf', rescue: 'Pluto', power: 'Barycenter Slingshot', craft: 'New Horizons', craftKind: 'nh', friend: {r: .9, moon: .45}, build: () => buildKuiper()},
  {n: 2, sector: 'The Brine Crag', warden: 'Rogue Ice-Planetoid', rescue: 'Ceres', power: 'Cryo-Geyser Launch', craft: 'Dawn', craftKind: 'wings', friend: {r: .85}, build: () => buildBrine()},
  {n: 3, sector: 'Iron Bastion', warden: 'Rogue Metallic Core', rescue: 'Vesta', power: 'Magnetic Wall-Anchor', craft: 'Psyche', craftKind: 'psyche', friend: {r: .75, lumpy: true}, shardName: 'Metal sample', shardText: 'Found! A shiny iron-nickel nugget, like asteroid Psyche.', build: () => buildIron()},
  {n: 4, sector: 'Grooved Sky', warden: 'Rogue Dust-Lurker', rescue: 'Phobos', power: 'Tidal Dash', craft: 'Mars Express', craftKind: 'mex', friend: {r: .6, lumpy: true}, shardName: 'Phobos rock sample', shardText: 'Found! A dark, dusty rock from the little moon Phobos.', build: () => buildGroove()},
  {n: 5, sector: 'Abyssal Ice', warden: 'Rogue Frost-Giant', rescue: 'Europa', power: 'Tidal Ice-Bridge', craft: 'Europa Clipper', craftKind: 'wings', friend: {r: .85}},
  {n: 6, sector: 'Great Red Tempest', warden: 'Rogue Super-Jupiter', rescue: 'Jupiter', power: 'Equatorial Jet-Stream', craft: 'Juno', craftKind: 'tri', friend: {r: 1.25, flat: .9}},
  {n: 7, sector: 'Amber Haze', warden: 'Rogue Smog-World', rescue: 'Titan', power: 'Dense-Air Glide', craft: 'Huygens', craftKind: 'probe', friend: {r: .9}},
  {n: 8, sector: 'Shattered Halo', warden: 'Rogue Ring-Breaker', rescue: 'Saturn', power: 'Orbital Ring-Rail', craft: 'Cassini', craftKind: 'dish', friend: {r: 1.05, ring: 'flat'}},
  {n: 9, sector: 'Tilted Spire', warden: 'Rogue Oblique Giant', rescue: 'Uranus', power: '98° Axis Flip', craft: 'Voyager 2', craftKind: 'dish', friend: {r: .95, ring: 'tall'}},
  {n: 10, sector: 'Supersonic Blue', warden: 'Rogue Storm-Nomad', rescue: 'Neptune', power: 'Diamond-Hail Boost', craft: 'Voyager 2 at Neptune', craftKind: 'dish', friend: {r: .95}},
  {n: 11, sector: 'The Accretion Veil', warden: 'Twin Rogue Sentinels', rescue: 'Sagittarius A*', power: 'Gravitational Lensing', craft: 'Event Horizon Telescope', craftKind: 'array', friend: {r: .7, hole: true}},
  {n: 12, sector: 'The Galactic Core', warden: 'The Rogue Council', rescue: 'The Black Hole Cluster', power: 'Harmonic Flywheel', craft: 'James Webb Space Telescope', craftKind: 'jwst', friend: {r: .7, hole: true, many: true}}
];
LEVELS.forEach(l => { l.shards = 1; l.relics = 1; });
const save = {
  get(n){ try { return JSON.parse(CA.store.get('game.l' + n) || '{}'); } catch(e){ return {}; } },
  set(n, v){ CA.store.set('game.l' + n, JSON.stringify(v)); }
};

/* ---------------- styles and on-screen parts ---------------- */
const css = document.createElement('style');
css.textContent = `
body.gaming .tools,body.gaming #tMenu,body.gaming #tGrown,body.gaming #storyBar,body.gaming #xbar,body.gaming .bub,body.gaming #scope{display:none!important}
#gHud{position:fixed;inset:0;z-index:18;pointer-events:none;display:none;font-family:Fredoka,sans-serif;color:#eaf6ff}
body.gaming #gHud{display:block}
#gHud .orbs{position:absolute;top:62px;left:max(2vw,12px);display:flex;gap:8px}
#gHud .orb{width:42px;height:42px;border-radius:50%;border:2px solid #2bf5a0aa;background:#0b0e14cc;display:grid;place-items:center;font:600 11px/1 Fredoka,sans-serif;color:#9fe;box-shadow:0 0 12px #2bf5a033 inset}
#gHud .orb.empty{border-style:dashed;border-color:#ffffff33;color:#fff5;box-shadow:none}
#gHud .orb i{width:22px;height:22px;border-radius:50%;display:block}
#gHud .count{position:absolute;top:62px;right:max(2vw,12px);display:flex;flex-direction:column;gap:6px;align-items:flex-end}
#gHud .count span{background:#0b0e14cc;border:2px solid #ffffff22;border-radius:999px;padding:5px 12px;font:600 14px/1.1 Fredoka,sans-serif}
#gHud .count b{color:#7df9ff}
#gHud .count i{font-style:normal}
#gHud .hint{position:absolute;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#0b0e14d9;border:2px solid #2bf5a0;border-radius:999px;padding:8px 16px;font:600 15px/1.2 Fredoka,sans-serif;opacity:0;transition:opacity .25s;white-space:nowrap}
#gHud .hint.on{opacity:1}
#gTouch{position:fixed;inset:auto 0 0 0;height:56vh;z-index:19;display:none;touch-action:none}
body.gaming.touch #gTouch{display:block}
/* thumb controls: 50% bigger than before, centred 3/4 of the way down the screen and 1/6 of the width in from each side */
#gTouch{--st:198px;--jb:117px;--pb:96px;--rb:90px;--cy:25vh;--cx:16.667vw}
#gStick{position:absolute;left:max(var(--cx), calc(var(--st) / 2 + 10px));bottom:var(--cy);transform:translate(-50%,50%);width:var(--st);height:var(--st);border-radius:50%;background:#ffffff14;border:2px solid #ffffff40}
#gStick i{position:absolute;left:50%;top:50%;width:44%;height:44%;transform-origin:center;translate:-50% -50%;border-radius:50%;background:#2bf5a055;border:2px solid #2bf5a0}
.gbtn{position:absolute;width:var(--jb);height:var(--jb);border-radius:50%;border:3px solid #2bf5a0;background:#0b0e14cc;color:#eaf6ff;font:700 20px/1 Fredoka,sans-serif;display:grid;place-items:center;transform:translate(50%,50%)}
#gJump{right:var(--cx);bottom:var(--cy)}
/* Power sits to the left of Jump, Run above it, both within easy reach of the right thumb */
#gPow{right:calc(var(--cx) + var(--jb) / 2 + var(--pb) / 2 + 14px);bottom:calc(var(--cy) - 18px);width:var(--pb);height:var(--pb);border-color:#ffb86b;opacity:.45}
#gPow.ready{opacity:1}
#gRun{right:calc(var(--cx) - 10px);bottom:calc(var(--cy) + var(--jb) / 2 + var(--rb) / 2 + 12px);width:var(--rb);height:var(--rb);font-size:17px}
#gRun[aria-pressed=true]{background:#2bf5a0;color:#06261b}
#gHome{position:fixed;top:10px;right:max(2vw,10px);z-index:21;display:none}
body.gaming #gHome{display:inline-flex}
.gcard{position:fixed;inset:0;z-index:40;display:none;place-items:center;background:#05070ce6;padding:16px;overflow:auto}
.gcard.on{display:grid}
.gcard.panel{background:none;place-items:end center;pointer-events:none;padding:0 12px calc(16px + env(safe-area-inset-bottom))}
.gcard.panel .box{pointer-events:auto;width:min(560px,96vw);max-height:58vh;overflow:auto;background:#0b0e14f0;padding:12px 16px;border-radius:18px}
.gcard.panel h2{font-size:22px}.gcard.panel p{font-size:15px;margin:4px 0 8px}.gcard.panel .grow{margin-top:8px}.gcard.panel .gb{height:40px;font-size:15px}
.gcard.panel .codex{grid-template-columns:150px minmax(0,1fr);gap:12px;align-items:start}
.gcard.panel .hot button{padding:7px 10px;font-size:14px}
body.touch .gcard.panel{padding-bottom:calc(46vh + 8px)}
.gcard .box{width:min(960px,100%);background:#0b0e14;border:2px solid #2bf5a066;border-radius:22px;padding:22px clamp(14px,3vw,30px);color:#eaf6ff;box-shadow:0 20px 60px #000a}
.gcard h2{margin:0 0 4px;font:700 clamp(24px,4vw,36px)/1.1 Fredoka,sans-serif;color:#7df9ff}
.gcard h2 b{color:#ffd166}
.gcard p{margin:6px 0 14px;color:#b9c7d8;font:500 16px/1.4 Fredoka,sans-serif}
.lgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}
.lvl.bonus{grid-column:1/-1;border-color:#ffd23f;background:linear-gradient(120deg,#1d2a5a,#121826 70%);min-height:84px}
.lvl.bonus .k{color:#ffd23f}
#gLab{display:none;position:absolute;top:104px;left:max(2vw,12px);background:#0b0e14cc;border:2px solid #2bd5ff55;border-radius:14px;padding:8px 12px;font-size:14px;max-width:250px}
#gLabShot{display:none;position:absolute;right:max(2vw,14px);top:80px;background:#fff;padding:8px 8px 4px;border-radius:6px;transform:rotate(3deg);box-shadow:0 10px 30px #000a;width:min(260px,40vw)}#gLabShot.on{display:block}#gLabShot canvas{width:100%;display:block}#gLabShot b{display:block;color:#0b0e14;text-align:center;font-size:15px;padding:4px 0}
#gBench{display:none;position:absolute;right:max(2vw,12px);top:104px;max-width:min(300px,46vw);background:#0b0e14e0;border:2px solid #ffd23f88;border-radius:14px;padding:8px 10px;pointer-events:auto}body.labmode #gBench.on{display:block}body.cine #gBench{display:none!important}#gBench b{display:block;color:#ffd23f;font-size:14px;margin-bottom:6px}#gBench .bl{display:flex;flex-wrap:wrap;gap:6px}#gBench button{min-height:38px;padding:0 12px;border-radius:999px;border:2px solid #9fe8ff88;background:#13203a;color:#eaf6ff;font:600 14px/1 Fredoka,sans-serif;cursor:pointer}#gBench button:active{background:#1d3a60}
@media (max-width:700px),(max-height:520px){#gBench{top:56px;padding:6px 8px}#gBench b{font-size:12px}#gBench button{min-height:34px;font-size:13px;padding:0 10px}}
#gMag{display:none;position:absolute;right:max(2vw,12px);top:104px;padding:6px 14px 6px 10px;border-radius:999px;background:#0b0e14d0;border:2px solid currentColor;font:700 15px/1.2 Fredoka,sans-serif;color:#5fb3ff}#gMag.on{display:block}body.cine #gMag{display:none!important}#gMag b{color:#eaf6ff;margin-left:4px}

body.labmode #gLab{display:block}body.labmode #gHud .count,body.labmode #gHud .orbs{display:none}body.cine #gLab{display:none}
#gLab b{display:block;color:#ffd23f;font-size:15px}#gLab .cur{display:none}#gLab ol{list-style:none;margin:4px 0 0;padding:0}#gLab li{opacity:.55;line-height:1.5}#gLab li.ok{opacity:.9;color:#2bf5a0}#gLab li.now{opacity:1;color:#fff;font-weight:700}
@media (max-width:700px),(max-height:520px){#gLab{top:56px;padding:5px 10px;font-size:13px}#gLab b{display:none}#gLab ol{display:none}#gLab .cur{display:block;color:#fff}}
.lvl{border:2px solid #ffffff1f;border-radius:16px;background:#121826;padding:10px 12px;text-align:left;color:#eaf6ff;cursor:pointer;min-height:96px;display:flex;flex-direction:column;gap:3px;font-family:Fredoka,sans-serif}
.lvl:hover:not(:disabled){border-color:#2bf5a0}
.lvl:disabled{opacity:.55;cursor:default}
.lvl .k{font:600 12px/1 Fredoka,sans-serif;color:#ffd166}
.lvl .t{font:700 16px/1.15 Fredoka,sans-serif}
.lvl .r{font:500 12.5px/1.25 Fredoka,sans-serif;color:#9fb0c6}
.lvl .s{margin-top:auto;font:600 12.5px/1 Fredoka,sans-serif;color:#2bf5a0}
.grow{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.gb{height:46px;padding:0 18px;border-radius:999px;border:2px solid #2bf5a0;background:#0e1f1a;color:#eaf6ff;font:700 16px/1 Fredoka,sans-serif;cursor:pointer}
.gb.alt{border-color:#ffffff33;background:#121826}
.codex{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:18px;align-items:center}
@media (max-width:640px){.codex{grid-template-columns:1fr}}
.codex canvas{width:100%;aspect-ratio:1;border-radius:18px;background:radial-gradient(#1a2440,#0b0e14)}
.hot{display:flex;flex-direction:column;gap:8px}
.hot button{text-align:left;border:2px solid #ffffff22;border-radius:14px;background:#121826;color:#eaf6ff;padding:10px 12px;font:600 15px/1.3 Fredoka,sans-serif;cursor:pointer}
.hot button[aria-expanded=true]{border-color:#7df9ff}
.hot button span{display:none;font-weight:500;color:#c9d6e6;margin-top:6px}
.hot button[aria-expanded=true] span{display:block}
.modes{display:flex;gap:8px;justify-content:center;margin:4px 0 12px}
.modes button{height:44px;padding:0 18px;border-radius:999px;border:2px solid #2b3a85;background:#141d52e6;color:#fff;font:700 16px/1 Fredoka,sans-serif;cursor:pointer}
.modes button[aria-pressed=true]{background:#ffd166;border-color:#ffd166;color:#1b1400}
#bootGame{display:none}
.peek{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.peek .it{border:2px solid #ffffff1f;border-radius:16px;background:#121826;padding:8px;text-align:center;font:600 13px/1.25 Fredoka,sans-serif;color:#c9d6e6}
.peek .it canvas{width:100%;aspect-ratio:1;border-radius:12px;background:radial-gradient(#1c2746,#0b0e14);display:block;margin-bottom:6px}
.peek .it b{display:block;color:#eaf6ff;font-size:14px}
.peek .it.got{border-color:#2bf5a0}
.peek.next .it{opacity:.92}
.gchar .box{width:min(1040px,100%)}
.gchar .cwrap{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:18px;align-items:start}
.gchar .view{position:relative;border-radius:18px;overflow:hidden;background:radial-gradient(circle at 50% 40%,#1c2746,#070910 75%);border:2px solid #ffffff1a;touch-action:none;cursor:grab}
.gchar .view:active{cursor:grabbing}
.gchar .view canvas{display:block;width:100%;aspect-ratio:1/1}
.gchar .view .hint{position:absolute;left:0;right:0;bottom:8px;text-align:center;font:600 12px Fredoka,sans-serif;color:#9fb3c8;pointer-events:none}
.gchar .role{display:inline-block;font:700 12px/1 Fredoka,sans-serif;letter-spacing:.4px;text-transform:uppercase;padding:5px 10px;border-radius:999px;background:#7df9ff22;color:#7df9ff;margin-bottom:6px}
.gchar .role.villain{background:#ff6b8122;color:#ff9fb0}
.gchar h3{margin:0 0 4px;font:700 clamp(22px,3vw,30px)/1.1 Fredoka,sans-serif;color:#fff}
.gchar ul{margin:6px 0 10px;padding-left:1.1em;color:#d6e2ee;font:500 15px/1.4 Fredoka,sans-serif}
.gchar .pw{font:600 14px Fredoka,sans-serif;color:#ffd166;margin:4px 0 8px}
.gchar .list{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px}
.gchar .list button{all:unset;cursor:pointer;padding:7px 12px;border-radius:999px;border:2px solid #ffffff26;font:600 14px Fredoka,sans-serif;color:#d6e2ee;background:#121826}
.gchar .list button.on{border-color:#7df9ff;color:#7df9ff}
.gchar .list button.villain.on{border-color:#ff6b81;color:#ff9fb0}
.gchar .list button:focus-visible{outline:3px solid #ffd166}
@media (max-width:720px){.gchar .cwrap{grid-template-columns:1fr}}
.peek .it[data-char]{cursor:pointer}.peek .it[data-char]:hover{border-color:#7df9ff}
.peek .it.hero{border-color:#7df9ff55}.peek .it.villain{border-color:#ff6b8155}.peek .it.villain b{color:#ffb0bd}.peek .it.tease{border-style:dashed;border-color:#ff6b8166}.peek .it.tease b{color:#ff9fb0}
#gSnd{position:fixed;top:10px;right:calc(max(2vw,10px) + 104px);z-index:21;display:none}
body.gaming #gSnd{display:inline-flex}
#gFull{position:fixed;top:10px;right:calc(max(2vw,10px) + 210px);z-index:21;display:none}
body.gaming #gFull{display:inline-flex}
#gSkip{position:fixed;right:max(2vw,12px);bottom:calc(20px + env(safe-area-inset-bottom));z-index:22;display:none}
body.cine #gSkip{display:inline-flex}
body.cine #gTouch,body.cine #gHud .hint{display:none!important}
#gHud .count .s{display:none}
#gDrop{position:fixed;top:58px;right:10px;z-index:23;display:none;flex-direction:column;gap:6px;background:#0b0e14f2;border:2px solid #2bf5a066;border-radius:16px;padding:8px}
#gDrop.on{display:flex}
#gDrop button{height:42px;justify-content:flex-start}
@media (max-width:760px),(max-height:500px){
  #gHud .orbs{top:56px;left:8px;gap:4px}
  #gHud .orb{width:28px;height:28px}#gHud .orb i{width:15px;height:15px}
  #gHud .count{top:56px;right:8px;flex-direction:row;gap:4px}
  #gHud .count span{font-size:12px;padding:3px 8px;border-width:1px}
  #gHud .count .l{display:none}#gHud .count .s{display:inline}
  body.gaming #gSnd,body.gaming #gFull{display:none}
  body.gaming #gHome .lbl{display:none}
  body.gaming #cap{top:92px;max-width:94vw;font-size:14px;padding:6px 12px}
  #gTouch{--st:168px;--jb:96px;--pb:81px;--rb:75px;height:52vh}.gbtn{font-size:18px}#gRun{font-size:15px}
  body.touch .gcard.panel{padding-bottom:calc(40vh + 4px)}
}
@media (max-height:500px){#gTouch{height:72vh;--cy:max(25vh, calc(var(--st) / 2 + 10px))}body.touch .gcard.panel{padding-bottom:8px;place-items:start center;padding-top:86px}.gcard.panel .box{max-height:52vh}}
#bootGame .lgrid{max-width:820px;margin:0 auto}
`;
document.head.appendChild(css);

const hud = document.createElement('div'); hud.id = 'gHud';
hud.innerHTML = `<div class="orbs" aria-label="Companions"></div>
<div class="count"><span title="Stardust"><i class="l">Stardust </i><i class="s">✦ </i><b id="gDust">0</b></span><span title="Comet shard" id="gShardBox"><i class="l" id="gShardL">Comet shard </i><i class="s">◆ </i><b id="gShard">0/1</b></span><span title="Spacecraft relic"><i class="l">Spacecraft relic </i><i class="s">🛰 </i><b id="gRelic">0/1</b></span></div>
<div class="hint" id="gHint" role="status"></div><div id="gLab" aria-live="polite"></div><div id="gMag" aria-live="polite"></div><div id="gLabShot"><canvas width="320" height="200"></canvas><b></b></div><div id="gBench"></div>`;
document.body.appendChild(hud);
const touch = document.createElement('div'); touch.id = 'gTouch';
touch.innerHTML = `<div id="gStick" aria-label="Move"><i></i></div><button class="gbtn" id="gJump" aria-label="Jump">Jump</button><button class="gbtn" id="gPow" aria-label="Use power">Power</button><button class="gbtn" id="gRun" aria-pressed="false" aria-label="Run">Run</button>`;
document.body.appendChild(touch);
const homeBtn = document.createElement('button'); homeBtn.className = 'ibtn'; homeBtn.id = 'gHome'; homeBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9H3z"/></svg><span class="lbl">Menu</span>';
document.body.appendChild(homeBtn);
const sndBtn = document.createElement('button'); sndBtn.className = 'ibtn'; sndBtn.id = 'gSnd'; sndBtn.setAttribute('aria-label', 'Music and sounds on or off');
sndBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg><span class="lbl">Sound</span>';
document.body.appendChild(sndBtn);
const fullBtn = document.createElement('button'); fullBtn.className = 'ibtn'; fullBtn.id = 'gFull'; fullBtn.setAttribute('aria-label', 'Full screen');
fullBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
document.body.appendChild(fullBtn);
fullBtn.onclick = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); } catch(e){} };
// if something else (like the 3D canvas) goes full screen, the game's panels would be hidden: switch to the whole page instead
document.addEventListener('fullscreenchange', () => { const f = document.fullscreenElement; if (G.on && f && f !== document.documentElement){ document.exitFullscreen().then(() => document.documentElement.requestFullscreen()).catch(() => {}); } });
const skipBtn = document.createElement('button'); skipBtn.className = 'gb'; skipBtn.id = 'gSkip'; skipBtn.textContent = 'Skip ›'; document.body.appendChild(skipBtn);

function card(id, html){ const c = document.createElement('div'); c.className = 'gcard'; c.id = id; c.setAttribute('role', 'dialog'); c.innerHTML = '<div class="box">' + html + '</div>'; document.body.appendChild(c); return c; }
function panel(c){ c.classList.add('panel'); c.removeAttribute('aria-modal'); return c; }
const mapCard = card('gMap', `<h2>Abe: <b>Prince of Cosmos</b></h2><p>A Rogue Planet has trapped Pluto in a Dark Energy tether. Run, jump and team up with your friends to set the worlds free. Each level rescues a new friend with a new power.</p><div class="lgrid" id="gLevels"></div>
<div class="grow"><button class="gb alt" id="gToStory">Back to the story</button><button class="gb alt" id="gSupport">Support Abe</button><button class="gb alt" id="gHelp">How to play</button><button class="gb alt" id="gMapClose">Close</button></div><p style="margin:12px 0 0;font-size:12px;color:#8193a8">© 2026 Abe · All rights reserved · <a href="LICENSE.txt" target="_blank" rel="noopener" style="color:#9fb3c8">Licence</a></p>`);
const charCard = card('gChar', `<h2>Characters</h2><div class="cwrap"><div class="view" id="gCharView"><canvas id="gCharCv" width="640" height="640" aria-label="3D model: drag to turn it, scroll or pinch to zoom"></canvas><div class="hint">Drag to turn · scroll or pinch to zoom</div></div><div><span class="role" id="gCharRole"></span><h3 id="gCharName"></h3><p id="gCharBio"></p><div class="pw" id="gCharPow"></div><ul id="gCharFacts"></ul><div class="grow" id="gCharBtns"></div></div></div><div class="list" id="gCharList" role="tablist" aria-label="Characters"></div><div class="grow"><button class="gb" id="gCharClose">Back to the game</button></div>`);
charCard.classList.add('gchar');
const helpCard = card('gHelpCard', `<h2>How to play</h2><p><b>Move:</b> W A S D or the arrow keys (on a phone, the stick on the left).<br><b>Run:</b> hold Shift (or the Run button).<br><b>Jump:</b> Space. Press it again in the air and Moon gives you a <b>Lunar Double-Jump</b>.<br><b>Power and use:</b> E (or the Power button) when a glowing sign shows up.<br><b>Tidal Dash</b> (from Level 4)<b>:</b> E when no sign is showing: any time on the ground, once in each jump.<br><b>Bent Strip:</b> run off a platform onto a curvy glowing strip and keep running to the end. Jump to leap off.<br><b>Look around:</b> drag the screen.<br><br>Falling is never game over: Moon's <b>Gravity Catch</b> brings you back.</p><div class="grow"><button class="gb" id="gHelpOk">Got it</button></div>`);
const codexCard = card('gCodex', `<div class="codex"><canvas id="gCodexCv" width="300" height="300" aria-label="Pluto and Charon going round each other"></canvas><div><h2 id="gCodexT">Pluto is free!</h2><p id="gCodexP"></p><div class="hot" id="gHot"></div><div class="grow"><button class="gb" id="gCodexOk">Keep going (E)</button></div></div></div>`);
const doneCard = card('gDone', `<h2 id="gDoneT">Level complete!</h2><p id="gDoneP"></p><div class="grow"><button class="gb" id="gDoneMore" style="display:none">Go back and find the rest</button><button class="gb" id="gDonePeek">Peek at treasures and what's next</button><button class="gb" id="gDoneNext" style="display:none">Next level</button><button class="gb alt" id="gDoneMap">Level map</button><button class="gb alt" id="gDoneAgain">Play again</button></div>`);
const peekCard = card('gPeek', `<h2 id="gPeekT">Treasures</h2><p id="gPeekP"></p><div class="peek" id="gPeekNow"></div><h2 style="font-size:24px;margin-top:18px">Characters</h2><p>The heroes, the friends you rescued, and the Rogues you have met. Someone new is watching from the dark…</p><div class="peek cast" id="gPeekCast"></div><h2 style="font-size:24px;margin-top:18px">Coming next</h2><p>Silhouettes of the friends and spacecraft waiting in the next levels.</p><div class="peek next" id="gPeekNext"></div><div class="grow"><button class="gb" id="gPeekBack">Back</button></div>`);
const postCard = card('gPost', `<h2 id="gPostT"></h2><p id="gPostP"></p><div class="grow"><button class="gb" id="gPostOk">Nice! (E)</button><button class="gb alt" id="gPost3d">See it in 3D</button></div>`);
panel(codexCard); panel(postCard);
const pauseCard = card('gPause', `<h2>Paused</h2><p>Take a breather. Your friend can wait a minute.</p><div class="grow"><button class="gb" id="gResume">Keep playing</button><button class="gb alt" id="gRestart">Restart level</button><button class="gb alt" id="gQuit">Level map</button></div>`);

/* ---------------- sound: a mild synth loop and little effects, all made in the browser ---------------- */
const snd = {master: null, sfx: null, timer: 0, playing: false};
function actx(){ const m = CA.music; if (!m.on) return null; if (!m.ctx) CA.startMusic(); return m.ctx || null; }
const midiF = n => 440 * Math.pow(2, (n - 69) / 12);
function gameMusic(on){
  const ctx = actx();
  if (!on || !ctx){ if (snd.master && CA.music.ctx){ snd.master.gain.setTargetAtTime(0, CA.music.ctx.currentTime, .3); } clearInterval(snd.timer); snd.playing = false; return; }
  ctx.resume();
  if (CA.music.master) CA.music.master.gain.setTargetAtTime(0, ctx.currentTime, .4);     // quiet the story music
  if (!snd.master){
    snd.master = ctx.createGain(); snd.master.gain.value = 0; snd.master.connect(ctx.destination);
    snd.sfx = ctx.createGain(); snd.sfx.gain.value = .5; snd.sfx.connect(ctx.destination);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; lp.connect(snd.master); snd.lp = lp;
    const d = ctx.createDelay(1), fb = ctx.createGain(), wet = ctx.createGain(); d.delayTime.value = .47; fb.gain.value = .3; wet.gain.value = .35; d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(snd.master); snd.delay = d;
  }
  snd.master.gain.cancelScheduledValues(ctx.currentTime); snd.master.gain.setTargetAtTime(.42, ctx.currentTime, 1);
  if (snd.playing) return; snd.playing = true;
  // A minor at 92 beats a minute: Am – F – C – G, two bars each; soft arpeggio, warm pad, round bass
  const beat = 60 / 92, CH = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]], ARP = [0, 1, 2, 3, 2, 1, 2, 3];
  let t0 = ctx.currentTime + .2, step = 0;
  const tone = (f, t, dur, type, vol, dest, att = .01) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + .05); return o; };
  const plan = () => {
    if (!snd.playing) return;
    const now = ctx.currentTime;
    while (t0 < now + .6){
      const bar = Math.floor(step / 8), c = CH[Math.floor(bar / 2) % 4], i = step % 8;
      tone(midiF(c[ARP[i]] + 12), t0, beat * .9, 'triangle', .05, snd.lp); tone(midiF(c[ARP[i]] + 12), t0, beat * .6, 'square', .008, snd.delay);
      if (i % 2 === 0) tone(midiF(c[0] - 12), t0, beat * 1.6, 'sine', .11, snd.lp, .02);
      if (step % 16 === 0) for (const n of c){ for (const det of [-6, 6]){ const o = tone(midiF(n), t0, beat * 15.5, 'sawtooth', .012, snd.lp, beat * 3); o.detune.value = det; } }
      t0 += beat / 2; step++;
    }
  };
  plan(); snd.timer = setInterval(plan, 150);
}
function sfx(kind){
  const ctx = actx(); if (!ctx || !snd.sfx) return; ctx.resume();
  const t = ctx.currentTime, out = snd.sfx;
  const tone = (f, at, dur, type = 'sine', vol = .2, f2) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + at + dur); g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(vol, t + at + .01); g.gain.exponentialRampToValueAtTime(.0001, t + at + dur); o.connect(g); g.connect(out); o.start(t + at); o.stop(t + at + dur + .05); };
  const noise = (at, dur, vol, freq) => { const b = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2); const n = ctx.createBufferSource(); n.buffer = b; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = .8; const g = ctx.createGain(); g.gain.value = vol; n.connect(f); f.connect(g); g.connect(out); n.start(t + at); };
  if (kind === 'dust'){ tone(1320, 0, .12, 'triangle', .12); tone(1760, .05, .16, 'triangle', .1); }
  else if (kind === 'jump') tone(320, 0, .16, 'sine', .08, 520);
  else if (kind === 'dj'){ tone(660, 0, .2, 'sine', .1, 1320); tone(990, .04, .25, 'triangle', .05, 1980); }
  else if (kind === 'land') noise(0, .08, .15, 500);
  else if (kind === 'break'){ noise(0, .35, .5, 1800); tone(220, 0, .3, 'square', .06, 90); [880, 1175, 1568].forEach((f, i) => tone(f, .05 + i * .05, .35, 'triangle', .06)); }
  else if (kind === 'shard'){ [988, 1319, 1568, 1976].forEach((f, i) => tone(f, i * .07, .5, 'sine', .1)); }
  else if (kind === 'open'){ [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .06, .6, 'triangle', .08)); }
  else if (kind === 'free'){ noise(0, .6, .4, 900); [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, .1 + i * .09, .8, 'triangle', .09)); }
  else if (kind === 'swing'){ noise(0, .9, .35, 700); tone(300, 0, .9, 'sine', .07, 900); }
  else if (kind === 'catch'){ tone(1200, 0, .7, 'sine', .08, 400); tone(600, .3, .6, 'triangle', .05, 1100); }
  else if (kind === 'pulse') tone(90, 0, .7, 'sawtooth', .05, 55);
  else if (kind === 'bump'){ noise(0, .2, .4, 300); tone(150, 0, .25, 'square', .05, 70); }
  else if (kind === 'crack'){ noise(0, .25, .35, 2600); tone(1800, 0, .15, 'square', .03, 900); }
  else if (kind === 'wall') noise(0, .45, .2, 1200);
  else if (kind === 'dash'){ noise(0, .3, .35, 2400); tone(500, 0, .25, 'sawtooth', .05, 1400); }
  else if (kind === 'dustpop'){ noise(0, .55, .55, 700); noise(.05, .4, .3, 2600); tone(260, 0, .3, 'triangle', .06, 120); }
  else if (kind === 'geyser'){ noise(0, 1.1, .55, 900); noise(0, .6, .3, 3000); tone(200, 0, .8, 'sine', .08, 700); }
  else if (kind === 'valve'){ tone(140, 0, .5, 'sawtooth', .05, 260); noise(.3, .8, .35, 1500); [523, 659, 784].forEach((f, i) => tone(f, .5 + i * .08, .5, 'triangle', .07)); }
  else if (kind === 'icefall'){ noise(0, .5, .5, 2200); tone(900, 0, .4, 'triangle', .05, 300); }
  else if (kind === 'finish'){ [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .12, .9, 'triangle', .1)); }
}
sndBtn.onclick = () => { const m = CA.music; m.on = !m.on; CA.store.set('music', m.on ? '1' : '0'); sndBtn.setAttribute('aria-pressed', m.on); gameMusic(m.on); if (!m.on && m.ctx) m.ctx.suspend(); };

/* ---------------- state ---------------- */
const G = {on: false, paused: false, group: null, lvl: null, t: 0};
window.GAME = G;
// handles for automated play-testing
G.debug = () => ({skipCine(){ endCine(); }, P, ui, L, camS, stick, keys, jump(){ wantJump = .15; }, pow(){ wantPow = true; }});
const keys = {};
const stick = {x: 0, y: 0, id: null};
let runToggle = false, camDrag = null, wantJump = 0, wantPow = false;
const camS = {yaw: 0, pitch: .32, dist: 7.6, lastDrag: -9};

/* ---------------- shared building blocks ---------------- */
function outline(mesh, s = 1.035){
  const o = new THREE.Mesh(mesh.geometry, new THREE.MeshBasicMaterial({color: '#05070c', side: THREE.BackSide}));
  o.scale.setScalar(s); mesh.add(o); return o;
}
// Rough up a round shape (cylinder or cone) without tearing it: three.js keeps separate copies of the
// vertices where the caps meet the sides and where the side wraps round, so every copy of a corner
// must get the same nudge. We key the nudge on the corner's position, not on the vertex number.
function roughen(geo, R, test, amount){
  const pa = geo.attributes.position, seen = new Map();
  for (let i = 0; i < pa.count; i++){
    const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
    if (Math.hypot(x, z) < 1e-4 || !test(y)) continue;
    let a = Math.atan2(z, x); if (a < 0) a += Math.PI * 2;
    const key = (Math.round(a * 200) % Math.round(Math.PI * 400)) + '|' + y.toFixed(3);
    let k = seen.get(key);
    if (k == null){ k = 1 - amount / 2 + R() * amount; seen.set(key, k); }
    pa.setX(i, x * k); pa.setZ(i, z * k);
  }
  pa.needsUpdate = true; geo.computeVertexNormals();
}
function platformMesh(r, kind, seed){
  const R = CA.rng(seed), g = new THREE.Group();
  const top = kind === 'phobos' ? '#8a7e72' : kind === 'iron' ? '#7c818b' : kind === 'ice' ? '#cfe3f0' : kind === 'dark' ? '#3b3550' : kind === 'salt' ? '#77746f' : kind === 'brine' ? '#a9d8ee' : '#8d96a3';
  const side = kind === 'phobos' ? '#4e463e' : kind === 'iron' ? '#3b3f47' : kind === 'ice' ? '#8fb2c8' : kind === 'dark' ? '#251f36' : kind === 'salt' ? '#4a4642' : kind === 'brine' ? '#5f97b4' : '#5f6874';
  const seg = 9 + (r > 4 ? 5 : 0);
  const slab = new THREE.CylinderGeometry(r, r * .9, .9, seg, 1);
  const pa = slab.attributes.position;
  roughen(slab, R, y => y < 0, .14);
  const m = new THREE.Mesh(slab, [new THREE.MeshStandardMaterial({color: side, flatShading: true, roughness: .8, metalness: .25}), new THREE.MeshStandardMaterial({color: top, flatShading: true, roughness: .55, metalness: .35}), new THREE.MeshStandardMaterial({color: side, flatShading: true})]);
  m.position.y = -.45; g.add(m); outline(m);
  const cone = new THREE.ConeGeometry(r * .85, r * 1.1 + 1, seg, 2);
  const cp = cone.attributes.position;
  roughen(cone, R, y => y > -r * .5 && y < r * .5, .3);
  const under = new THREE.Mesh(cone, new THREE.MeshStandardMaterial({color: side, flatShading: true, roughness: .9}));
  under.rotation.x = Math.PI; under.position.y = -.9 - (r * 1.1 + 1) / 2; g.add(under); outline(under, 1.03);
  const edge = new THREE.Mesh(new THREE.TorusGeometry(r * .985, .045, 4, seg * 2), new THREE.MeshBasicMaterial({color: kind === 'dark' ? '#b06bff' : kind === 'iron' ? '#5fb3ff' : kind === 'phobos' ? '#ff9a5c' : '#2bf5a0'}));
  edge.rotation.x = Math.PI / 2; edge.position.y = .01; g.add(edge);
  if (kind === 'phobos'){ const gm = new THREE.MeshBasicMaterial({color: '#3a332c'}), ang = R() * 3; for (let i = -2; i <= 2; i++){ const len = Math.sqrt(Math.max(0, r * r - (i * r * .3) ** 2)) * 1.8; if (len < .5) continue; const gr = new THREE.Mesh(new THREE.BoxGeometry(len, .02, .14), gm); gr.rotation.y = ang; gr.position.set(Math.sin(ang) * i * r * .3, .015, Math.cos(ang) * i * r * .3); g.add(gr); } }   // Phobos grooves
  if (kind === 'salt') for (let i = 0; i < 2 + Math.round(r); i++){ const a = R() * 6.3, d = R() * r * .65, pr = .25 + R() * r * .22; const sp = new THREE.Mesh(new THREE.CircleGeometry(pr, 9), new THREE.MeshBasicMaterial({color: '#f4f7fb'})); sp.rotation.x = -Math.PI / 2; sp.position.set(Math.cos(a) * d, .012, Math.sin(a) * d); g.add(sp); }
  return g;
}
function glowSprite(color, size){ const s = new THREE.Sprite(new THREE.SpriteMaterial({map: CA.glowTex(color, 'rgba(0,0,0,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); s.scale.setScalar(size); return s; }
// a pool of soft sprites; spawn(p) sets a new particle's start, step(p, dt) moves it, life in seconds
function particles(parent, n, opts){
  const tex = CA.glowTex('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), list = [];
  for (let i = 0; i < n; i++){
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: tex, color: opts.color, transparent: true, depthWrite: false, blending: opts.add ? THREE.AdditiveBlending : THREE.NormalBlending}));
    sp.userData = {age: Math.random() * opts.life, life: opts.life * (.7 + Math.random() * .6), v: V3()}; opts.spawn(sp); sp.userData.age = Math.random() * sp.userData.life;
    parent.add(sp); list.push(sp);
  }
  return {list, setColor(c){ list.forEach(sp => sp.material.color.set(c)); }, update(dt){
    for (const sp of list){
      const u = sp.userData; u.age += dt;
      if (u.age > u.life){ u.age = 0; u.life = opts.life * (.7 + Math.random() * .6); opts.spawn(sp); }
      const k = u.age / u.life; sp.position.addScaledVector(u.v, dt);
      const sz = opts.size * (opts.grow ? .5 + k * 1.3 : 1); sp.scale.setScalar(sz);
      sp.material.opacity = (opts.alpha || 1) * Math.sin(Math.PI * Math.min(1, k)) ;
    }
  }};
}
function gameChar(key){
  const keep = CA.characters[key]; const c = CA.makeChar(key); CA.characters[key] = keep;
  if (c.real){ c.real.visible = false; c.inner.visible = true; }
  if (c.hit) c.hit.visible = false;
  return c;
}
function labelSprite(text, color = '#ffd166'){
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96; const g = cv.getContext('2d');
  let fs = 54; g.font = `700 ${fs}px Fredoka, sans-serif`; while (fs > 20 && g.measureText(text).width > 480){ fs -= 2; g.font = `700 ${fs}px Fredoka, sans-serif`; }   // shrink long labels so they never get clipped
  g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = '#05070c'; g.strokeText(text, 256, 66); g.fillStyle = color; g.fillText(text, 256, 66);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({map: t, transparent: true, depthWrite: false})); s.scale.set(3.2, .6, 1); return s;
}

// moving platforms: sway = back and forth, orbit = round a centre; spin turns the rock (and carries Abe round)
// anything that moves is never a 'safe spot' for Moon's catch: Abe is always put back on a fixed platform
function sway(s, base, amp, w, ph){ s.noSafe = true; return {s, base, amp, w, ph, at: t => base.clone().addScaledVector(amp, Math.sin(t * w + ph))}; }
function orbitMover(s, c, r, w, ph, spin = 0){ s.noSafe = true; return {s, base: c, spin, at: t => V3(c.x + Math.cos(t * w + ph) * r, c.y, c.z + Math.sin(t * w + ph) * r)}; }

/* ---------------- level 1: Kuiper Shadow ---------------- */
function buildKuiper(){
  const L = {solids: [], movers: [], dust: [], zones: [], anchors: [], swings: [], secrets: [], startPos: V3(0, 0, 1.5), deathY: -7};
  const g = new THREE.Group(); L.group = g;
  // light: a far, small Sun and soft starlight
  const key = new THREE.DirectionalLight('#fff1dc', 1.5); key.position.set(30, 40, 20); g.add(key);
  const rim = new THREE.DirectionalLight('#7f9cff', .55); rim.position.set(-30, 10, -40); g.add(rim);
  const sun = glowSprite('rgba(255,236,190,1)', 6); sun.position.set(60, 55, 80); g.add(sun);
  // the Dark Energy rift far below
  const rift = CA.canvasTex(512, 512, (c, W, H) => {
    const gr = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W / 2); gr.addColorStop(0, 'rgba(120,40,200,.85)'); gr.addColorStop(.6, 'rgba(50,10,90,.6)'); gr.addColorStop(1, 'rgba(10,5,20,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(200,140,255,.35)'; c.lineWidth = 3;
    for (let i = 0; i < 9; i++){ c.beginPath(); for (let a = 0; a < 14; a += .1){ const r = 8 + a * 16 + i * 4; c.lineTo(W / 2 + Math.cos(a + i * .7) * r, H / 2 + Math.sin(a + i * .7) * r); } c.stroke(); }
  });
  const riftM = new THREE.Mesh(new THREE.CircleGeometry(160, 48), new THREE.MeshBasicMaterial({map: rift, transparent: true, depthWrite: false}));
  riftM.rotation.x = -Math.PI / 2; riftM.position.set(0, -14, -48); g.add(riftM); L.rift = riftM;
  // far rocks and icy bits of the Kuiper Belt
  // they circle the belt's centre very slowly, each on its own gently breathing (spiralling) orbit
  const R = CA.rng(7), N = 420;
  const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({color: '#9aa7b8', flatShading: true, roughness: .8}), N);
  rocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage); rocks.frustumCulled = false;
  const cc = new THREE.Color(), belt = rockArrays(N, R), ka = [], kd = [], kph = [], kw = [], ky = [], kyp = [];
  for (let i = 0; i < N; i++){
    ka.push(R() * Math.PI * 2); kd.push(60 + R() * 80); kph.push(R() * 6.3); kw.push((.004 + R() * .007) * (i % 3 ? 1 : -1));
    ky.push((R() - .5) * 60); kyp.push(R() * 6.3); belt.s.push(.3 + Math.pow(R(), 3) * 4);
    rocks.setColorAt(i, cc.set(R() < .5 ? '#cfe3f0' : '#8a8f99'));
  }
  const homeOf = (i, t, out) => { const d = kd[i] * (1 + .04 * Math.sin(t * .04 + kph[i])), a = ka[i] + t * kw[i]; return out.set(Math.cos(a) * d, ky[i] + Math.sin(t * .15 + kyp[i]) * .9, -48 + Math.sin(a) * d); };
  belt.tick = rockField(rocks, belt, homeOf); belt.tick(0, 0);
  g.add(rocks); L.rocks = rocks; L.belt = belt;
  L.spin = [[riftM, 'z', .006]];

  // ---- platforms: [x, topY, z, r, kind]
  const PL = (x, y, z, r, kind = 'rock', seed = 1) => {
    const m = platformMesh(r, kind, seed + Math.round(x * 7 + z * 3)); m.position.set(x, y, z); g.add(m);
    const s = {type: 'cyl', x, y, z, r, mesh: m}; L.solids.push(s); return s;
  };
  PL(0, 0, 0, 5, 'rock', 1);
  PL(0, .5, -10, 2.2, 'rock', 2);
  PL(2.4, 1, -16, 2, 'ice', 3);
  PL(-.6, 1.6, -21.5, 2, 'rock', 4);
  PL(1, 2.2, -28, 2.6, 'ice', 5);
  PL(0, 3, -39, 3.4, 'rock', 6);
  const m1 = PL(0, 3, -46, 1.8, 'ice', 7), m2 = PL(0, 3.4, -52, 1.8, 'ice', 8);
  L.movers.push(sway(m1, V3(0, 3, -46), V3(3.2, 0, 0), .75, 0), sway(m2, V3(0, 3.1, -52), V3(0, .7, 0), .9, 0));   // one drifts side to side, one bobs up and down
  const hidden = PL(-8.4, 5.6, -49, 1.3, 'ice', 9);
  const arena = PL(0, 3.6, -65, 9, 'ice', 10);
  const exitP = PL(0, 5, -96, 4.2, 'rock', 11);
  const relicP = PL(16, 6.2, -84, 2.2, 'rock', 12);

  // starting Starlight Beacon (already lit) and the goal beacon
  const beacon = (x, y, z, lit) => {
    const b = new THREE.Group(); b.position.set(x, y, z);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(.16, .26, 2.4, 6), new THREE.MeshStandardMaterial({color: '#c9d2dc', metalness: .6, roughness: .35, flatShading: true})); post.position.y = 1.2; b.add(post); outline(post, 1.08);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.42, 0), new THREE.MeshStandardMaterial({color: lit ? '#7df9ff' : '#4a5160', emissive: lit ? '#2bd5ff' : '#000', emissiveIntensity: 1.2, flatShading: true})); gem.position.y = 2.75; b.add(gem);
    const gl = glowSprite('rgba(125,249,255,.9)', 3.2); gl.position.y = 2.75; gl.visible = lit; b.add(gl);
    // little sparks floating up around the orb, in the orb's colour
    const fx = particles(b, 26, {color: lit ? '#7df9ff' : '#8a93a3', life: 2.6, size: .16, alpha: lit ? .95 : .5, add: true, spawn: sp => { const a = Math.random() * Math.PI * 2, r = .35 + Math.random() * .75; sp.position.set(Math.cos(a) * r, 1.6 + Math.random() * 1.4, Math.sin(a) * r); sp.userData.v.set(-Math.sin(a) * .25, .45 + Math.random() * .4, Math.cos(a) * .25); }});
    g.add(b); const bc = {b, gem, gl, fx}; (L.beacons = L.beacons || []).push(bc); return bc;
  };
  beacon(-2.6, 0, 1.2, true);
  L.goal = beacon(0, 5, -97.5, false); L.goalPos = V3(0, 5, -97.5);

  // stardust along the path
  const dustGeo = new THREE.OctahedronGeometry(.17, 0), dustMat = new THREE.MeshBasicMaterial({color: '#7df9ff'});
  const addDust = (x, y, z) => { const d = new THREE.Mesh(dustGeo, dustMat); d.position.set(x, y + .9, z); g.add(d); const gl = glowSprite('rgba(125,249,255,.55)', .9); d.add(gl); L.dust.push({m: d, got: false}); };
  const arc = (a, b, n, h) => { for (let i = 1; i <= n; i++){ const k = i / (n + 1); addDust(CA.lerp(a.x, b.x, k), CA.lerp(a.y, b.y, k) + Math.sin(k * Math.PI) * h, CA.lerp(a.z, b.z, k)); } };
  arc(V3(0, 0, -2), V3(0, .5, -10), 3, 1.2); arc(V3(0, .5, -10), V3(2.4, 1, -16), 3, 1.4); arc(V3(2.4, 1, -16), V3(-.6, 1.6, -21.5), 3, 1.4);
  arc(V3(-.6, 1.6, -21.5), V3(1, 2.2, -28), 3, 1.4); arc(V3(1, 2.2, -28), V3(0, 3, -39), 5, 3.2); arc(V3(0, 3, -39), V3(0, 3.4, -52), 4, 1.5);
  for (let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2 + .3; addDust(Math.cos(a) * 6.5, 3.6, -65 + Math.sin(a) * 6.5); }
  addDust(-8.4, 5.6, -49); addDust(15.2, 6.2, -83); addDust(16.8, 6.2, -85);
  L.dustTotal = L.dust.length;

  // a comet shard on the hidden ledge (needs Moon's double jump from the drifting platform)
  const shard = new THREE.Mesh(new THREE.OctahedronGeometry(.38, 0), new THREE.MeshStandardMaterial({color: '#bff7ff', emissive: '#58e6ff', emissiveIntensity: .9, flatShading: true, transparent: true, opacity: .9}));
  shard.scale.set(.7, 1.5, .7); shard.position.set(-8.4, 6.9, -49); shard.add(glowSprite('rgba(160,240,255,.8)', 2.2)); g.add(shard);
  L.secrets.push({kind: 'shard', m: shard, r: 1.4, got: false});
  // New Horizons, hidden on the far island (needs Pluto's slingshot)
  const nh = newHorizons(); nh.position.set(16, 7.2, -84.6); nh.rotation.y = -.6; g.add(nh);
  L.secrets.push({kind: 'relic', m: nh, r: 2.2, got: false, title: 'New Horizons', text: 'In July 2015 the New Horizons spacecraft flew past Pluto. It sent back the first close-up pictures, including Pluto\'s giant heart-shaped plain of ice. It took more than nine years to get there!'});

  // the arena: Pluto in a Dark Energy cage, three anchor crystals, and the Rogue warden above
  const pluto = gameChar('pluto'); pluto.root.position.set(0, 3.6, -65); pluto.root.scale.setScalar(1.6); g.add(pluto.root); L.captive = pluto;
  const cage = new THREE.Group(); cage.position.set(0, 3.6, -65); g.add(cage); L.cage = cage;
  const cageM = new THREE.MeshStandardMaterial({color: '#7a2cff', emissive: '#a35bff', emissiveIntensity: 1.1, flatShading: true});
  for (let i = 0; i < 9; i++){ const a = i / 9 * Math.PI * 2; const bar = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 2.6, 5), cageM); bar.position.set(Math.cos(a) * 1.25, 1.3, Math.sin(a) * 1.25); cage.add(bar); }
  for (const y of [.05, 2.6]){ const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, .1, 5, 18), cageM); ring.rotation.x = Math.PI / 2; ring.position.y = y; cage.add(ring); }
  { const gl = glowSprite('rgba(170,90,255,.55)', 5); gl.position.set(0, 1.3, 0); cage.add(gl); }
  L.cageSolid = {type: 'cyl', x: 0, y: 6.2, z: -65, r: 1.4, bottom: 3.6}; L.solids.push(L.cageSolid);
  const beamM = new THREE.MeshBasicMaterial({color: '#b06bff', transparent: true, opacity: .75});
  for (const [x, z] of [[-6.2, -61], [6.2, -61], [0, -72.4]]){
    const pil = {type: 'cyl', x, y: 5, z, r: 1.05, bottom: 3.6}; L.solids.push(pil);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 1.4, 7), [new THREE.MeshStandardMaterial({color: '#2e2742', flatShading: true, roughness: .7}), new THREE.MeshStandardMaterial({color: '#4a4166', flatShading: true}), new THREE.MeshStandardMaterial({color: '#2e2742'})]);
    col.position.set(x, 4.3, z); g.add(col); outline(col, 1.04);
    const ed = new THREE.Mesh(new THREE.TorusGeometry(1.03, .045, 4, 14), new THREE.MeshBasicMaterial({color: '#b06bff'})); ed.rotation.x = Math.PI / 2; ed.position.set(x, 5.01, z); g.add(ed);
    const cr = new THREE.Mesh(new THREE.OctahedronGeometry(.5, 0), new THREE.MeshStandardMaterial({color: '#9b4dff', emissive: '#7a2cff', emissiveIntensity: 1.3, flatShading: true}));
    cr.position.set(x, 6.1, z); cr.scale.set(.8, 1.4, .8); g.add(cr); cr.add(glowSprite('rgba(176,107,255,.9)', 2.4));
    const from = V3(x, 6.1, z), to = V3(0, 5.2, -65), len = from.distanceTo(to);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, len, 5, 1, true), beamM);
    beam.position.copy(from).add(to).multiplyScalar(.5); beam.quaternion.setFromUnitVectors(V3(0, 1, 0), to.clone().sub(from).normalize()); g.add(beam);
    L.anchors.push({cr, beam, pos: from, broken: false, pil});
  }
  L.warden = rogueWarden(); L.warden.position.set(0, 11.5, -80); g.add(L.warden);
  L.pulses = []; L.pulseT = 2.5;
  // swing points: a tiny Pluto and Charon going round each other (they wake up once Pluto is free)
  const swing = (x, y, z, to) => {
    const s = new THREE.Group(); s.position.set(x, y, z); g.add(s);
    const p = new THREE.Mesh(new THREE.SphereGeometry(.36, 10, 8), new THREE.MeshStandardMaterial({color: '#d9b48f', flatShading: true, emissive: '#3a2a1a'}));
    const c = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), new THREE.MeshStandardMaterial({color: '#a9a4a0', flatShading: true, emissive: '#222'}));
    s.add(p, c); const gl = glowSprite('rgba(255,184,107,.8)', 2.6); s.add(gl); gl.visible = false;
    const lab = labelSprite('Slingshot point', '#ffb86b'); lab.position.y = 1.2; lab.visible = false; s.add(lab);
    L.swings.push({s, p, c, gl, lab, pos: V3(x, y, z), to, ang: Math.random() * 6});
  };
  swing(0, 5.6, -74.8, V3(0, 5, -94.5));
  swing(8.4, 5.6, -69.5, V3(15.2, 6.2, -82.6));
  swing(14.6, 7.4, -86.4, V3(1.6, 5, -94.2));     // the way back from the relic island

  // story moments: trigger when Abe gets near a point
  const zone = (z, lines, test) => L.zones.push({z, lines, test, done: false});
  // the opening fly-over: up from Abe, out over the rift to Pluto's cage and the Rogue, round them, and back
  // the opening fly-over, one camera shot per line: out over the rift, down to Pluto's cage, a close-up of the Rogue, and back to Abe
  const W = o => () => L.warden.position.clone().add(V3(...o));
  L.cine = {shots: [
      {dur: 3.4, pos: [12, 12, -22], tgt: [0, 6, -45], line: ['moon', 'Abe! A Rogue Planet dragged Pluto into the Kuiper Belt!']},
      {dur: 3.2, pos: [5, 6.8, -56.5], tgt: [0, 4.6, -65], line: ['pluto', 'Help! Abe! Moon! I\'m stuck in this cage!']},
      {dur: 4.4, pos: W([3, -1.2, 11]), tgt: W([0, -.3, 0]), line: ['rogue', 'Pluto belongs to the dark now. The Galactic Core calls all lost worlds home!']},
      {dur: 3.2, pos: 'game', tgt: 'game', line: ['moon', 'Not if we can help it. Let\'s go get him back!']}],
    after: [['', 'Level 1: Kuiper Shadow: rescue Pluto from the Rogue Sub-Brown Dwarf.'], ['moon', 'Move with W A S D or the arrow keys. Space to jump. I\'ll stay right beside you.']]};
  L.freeCine = {shots: [
      {dur: 4, pos: W([-3, -1.2, 11]), tgt: W([0, -.3, 0]), line: ['rogue', 'You may free one little world, boy. But the voice in the Galactic Core calls all Rogue Planets home!']},
      {dur: 2.6, pos: 'game', tgt: 'game', line: ['pluto', 'Thank you, Abe! Thank you, Moon!']}], after: []};
  zone(-24, [['moon', 'See that wide gap? Jump, then jump again in the air. I\'ll give you a boost: the Lunar Double-Jump!']]);
  zone(-36, [['moon', 'Out here, more than 40 times farther from the Sun than Earth, sunlight is faint and everything is frozen.']]);
  zone(-43, [['moon', 'These icy rocks drift about. Wait for one to come close, then jump!']]);
  zone(-57, [['pluto', 'Abe! Moon! Over here! The Rogue has tied me down with Dark Energy!'], ['moon', 'Break the three purple anchor crystals to cut his tether. Jump onto each pillar!'], ['', 'Watch out for the Rogue\'s dark pulses rolling across the ice. Jump over them!']]);
  L.speak = {abe: 'Abe', moon: 'Moon', pluto: 'Pluto', rogue: 'Rogue Sub-Brown Dwarf'};
  L.intro = 'Level 1: Kuiper Shadow';
  L.tips = ['Tip: the comet shard sits on a high icy ledge beside the drifting rocks, so use Moon\'s double jump.', 'Tip: once Pluto is free, a second slingshot point at the side of the arena leads to the spacecraft.'];
  L.startPals = [];
  // level 1 rules: three anchor crystals hold Pluto's cage; the Rogue's dark pulses roll over the arena
  L.anim = dt => { L.cage.rotation.y += dt * .6; for (const a of L.anchors){ a.cr.rotation.y += dt * 2; a.beam.material.opacity = .55 + Math.sin(G.t * 9) * .2; } };
  L.tick = (dt, t) => {
    L.anim(dt);
    if (!ui.freed){
      let left = 0;
      for (const a of L.anchors){
        if (a.broken) continue; left++;
        if (a.pos.distanceTo(P.pos.clone().setY(P.pos.y + .8)) < 1.5){ a.broken = true; a.cr.visible = false; a.beam.visible = false; burst(a.pos, '#b06bff'); sfx('break'); left--; say([['moon', left ? 'One anchor down! ' + left + ' to go.' : 'That was the last one. The tether is breaking!']]); }
      }
      if (left === 0) freeFriend();
      L.pulseT -= dt;
      if (L.pulseT <= 0 && P.pos.z < -55){ L.pulseT = 3.6; pulse(); }
    } else if (L.warden.visible){ L.warden.position.y += dt * 6; L.warden.position.z -= dt * 8; if (L.warden.position.y > 60) L.warden.visible = false; }
    if (!ui.freed) L.warden.position.x = Math.sin(t * .4) * 3;
    for (let i = L.pulses.length - 1; i >= 0; i--){
      const p = L.pulses[i]; p.r += dt * 4.2; p.m.scale.setScalar(p.r); p.m.material.opacity = Math.max(0, .9 - p.r / 11);
      const d = Math.hypot(P.pos.x - 0, P.pos.z + 65);
      if (!p.hit && Math.abs(d - p.r) < .55 && P.pos.y < 3.6 + .55 && P.grounded){ p.hit = true; const nx = P.pos.x / (d || 1), nz = (P.pos.z + 65) / (d || 1); P.vel.set(nx * 7, 6.5, nz * 7); P.grounded = null; P.knock = .45; abe.jump = 1; sfx('bump'); }
      if (p.r > 9.5){ L.group.remove(p.m); L.pulses.splice(i, 1); }
    }
  };
  L.onFree = () => {
    L.cageSolid.off = true; burst(V3(0, 5, -65), '#d9b0ff');
    CA.tween(.8, e => { L.cage.scale.setScalar(Math.max(.01, 1 - e)); }, () => { L.cage.visible = false; });
    L.captive.jump = 1;
    for (const p of L.pulses) L.group.remove(p.m); L.pulses.length = 0;
  };
  L.rescue = {key: 'pluto', name: 'Pluto', power: 'Barycenter Slingshot', how: 'Find a glowing slingshot point and press E to swing across wide gaps.',
    join: [['pluto', 'Charon and I spin round a point between us. Use it! Stand near the glowing sign at the edge and press E.'], ['moon', 'The Starlight Beacon is across the rift. Let\'s go home!']],
    draw: drawPlutoCharon, facts: [
    ['Pluto and Charon dance together', 'Pluto and its moon Charon both circle a point in the empty space between them, called the barycenter. That is why they look like they are spinning round each other.'],
    ['Pluto is tiny', 'Pluto is about 2,377 km across, smaller than Earth\'s Moon. Charon is about half as wide as Pluto.'],
    ['Pluto has a heart', 'Pluto has a huge heart-shaped plain of frozen nitrogen ice. The New Horizons spacecraft photographed it in 2015.']
  ]};
  return L;
}
const BROWN = {name: 'Rogue Sub-Brown Dwarf', skin: ['#3a2414', '#6b4224', 'rgba(%r,%g,35,.35)', 120, 70], crack: '#ff7a2a', emissive: '#ff8a3a', rim: '#a0521f', spike: '#2a170c', spikeE: '#3a1606', tip: '#ff7a2a', rock: '#3a2a1e', rockE: '#2a1206', fire: ['#8a4a1e', '#ff7a2a', '#ffb36b'], label: '#ffb07a', eye: '#ffd23a'};
const ICY = {name: 'Rogue Ice-Planetoid', skin: ['#1d3a52', '#4f86a8', 'rgba(%r,%g,240,.3)', 150, 210], crack: '#9ff3ff', emissive: '#7fe8ff', rim: '#5fd0ff', spike: '#cfefff', spikeE: '#2a6a8a', tip: '#ffffff', rock: '#a8cde0', rockE: '#123a50', fire: ['#bfe6ff', '#7fe0ff', '#ffffff'], label: '#9fe8ff', eye: '#ff3b5c', frost: true};
/* ---- every level's background rocks drift: a shared rule for the whole game ----
   Each rock follows its own slow "home" path (an orbit, a spiral, a lazy wander) given by homeOf(i, t, out),
   tumbles gently, and softly nudges any rock it touches. belt holds per-rock arrays: s (size), off, vel, rot, spin.
   Returns tick(dt, t), which the game calls every frame (also during scenes) for L.belt. */
function rockField(rocks, belt, homeOf){
  const N = belt.s.length;
  const P0 = [], cell = 10, grid = new Map();
  for (let i = 0; i < N; i++) P0.push(V3());
  return (dt, t) => {
    dt = Math.min(dt, .05);
    for (let i = 0; i < N; i++){
      // drift home under a soft spring, with a little damping so bumps settle down
      const off = belt.off[i], v = belt.vel[i];
      v.addScaledVector(off, -.25 * dt).multiplyScalar(1 - .35 * dt);
      off.addScaledVector(v, dt);
      homeOf(i, t, P0[i]).add(off);
    }
    // gentle bumps: rocks that overlap ease apart and pick up a bit of spin
    grid.clear();
    for (let i = 0; i < N; i++){ const p = P0[i], k = ((Math.floor(p.x / cell) + 64) * 128 + Math.floor(p.y / cell) + 64) * 128 + Math.floor(p.z / cell) + 64; let c = grid.get(k); if (!c) grid.set(k, c = []); c.push(i); }
    const dd = V3();
    for (let i = 0; i < N; i++){
      const p = P0[i], cx = Math.floor(p.x / cell), cy = Math.floor(p.y / cell), cz = Math.floor(p.z / cell);
      for (let ax = -1; ax <= 1; ax++) for (let ay = -1; ay <= 1; ay++) for (let az = -1; az <= 1; az++){
        const c = grid.get(((cx + ax + 64) * 128 + cy + ay + 64) * 128 + cz + az + 64); if (!c) continue;
        for (const j of c){
          if (j <= i) continue;
          dd.subVectors(P0[j], p); const dist = dd.length(), min = (belt.s[i] + belt.s[j]) * .9;
          if (dist >= min || dist < 1e-4) continue;
          dd.multiplyScalar(1 / dist); const push = Math.min(.6, (min - dist)) * 1.6 * dt, mi = belt.s[j] / (belt.s[i] + belt.s[j]), mj = 1 - mi;
          belt.vel[i].addScaledVector(dd, -push * mi); belt.vel[j].addScaledVector(dd, push * mj);
          belt.spin[i].x += (Math.random() - .5) * .05 * mi; belt.spin[j].z += (Math.random() - .5) * .05 * mj;
        }
      }
    }
    for (let i = 0; i < N; i++){
      const sp = belt.spin[i], r = belt.rot[i]; sp.multiplyScalar(1 - .05 * dt);
      r.x += sp.x * dt; r.y += sp.y * dt; r.z += sp.z * dt;
      belt.o.position.copy(P0[i]); belt.o.rotation.copy(r); belt.o.scale.setScalar(belt.s[i]); belt.o.updateMatrix();
      rocks.setMatrixAt(i, belt.o.matrix);
    }
    rocks.instanceMatrix.needsUpdate = true;
  };
}
function rockArrays(N, R){
  const b = {s: [], off: [], vel: [], rot: [], spin: [], o: new THREE.Object3D()};
  for (let i = 0; i < N; i++){ b.off.push(V3()); b.vel.push(V3()); b.rot.push(new THREE.Euler(R() * 6, R() * 6, R() * 6)); b.spin.push(V3((R() - .5) * .3, (R() - .5) * .3, (R() - .5) * .3)); }
  return b;
}
/* ---------------- level 2: The Brine Crag (Ceres) ---------------- */
function buildBrine(){
  const L = {solids: [], movers: [], dust: [], zones: [], anchors: [], swings: [], secrets: [], walls: [], vents: [], startPos: V3(0, 0, 1.5), deathY: -8};
  const g = new THREE.Group(); L.group = g;
  // light: the Sun is much closer here than in the Kuiper Belt
  const key = new THREE.DirectionalLight('#fff4e0', 1.9); key.position.set(40, 50, 30); g.add(key);
  const rim = new THREE.DirectionalLight('#8fb4ff', .5); rim.position.set(-30, 10, -50); g.add(rim);
  const sun = glowSprite('rgba(255,236,190,1)', 16); sun.position.set(80, 70, 90); g.add(sun);
  // Jupiter and Mars far away, so you know where the belt is
  const jtex = CA.canvasTex(256, 128, (c, W, H) => { for (let y = 0; y < H; y += 8){ c.fillStyle = ['#c99a6b', '#e8d2b0', '#b87e50', '#f0e0c8'][(y / 8) % 4]; c.fillRect(0, y, W, 8); } c.fillStyle = '#c0583a'; c.beginPath(); c.ellipse(170, 84, 18, 9, 0, 0, 7); c.fill(); });
  const jup = new THREE.Mesh(new THREE.SphereGeometry(30, 40, 24), new THREE.MeshStandardMaterial({map: jtex, roughness: .9})); jup.position.set(-120, 40, -260); g.add(jup);
  const mars = new THREE.Mesh(new THREE.SphereGeometry(5, 24, 16), new THREE.MeshStandardMaterial({color: '#c1502e', roughness: .9})); mars.position.set(110, 18, 120); g.add(mars);
  // a faint Dark Energy rift below: the Rogues are cutting the belt's orbits
  const rift = CA.canvasTex(512, 512, (c, W, H) => { const gr = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W / 2); gr.addColorStop(0, 'rgba(90,40,170,.65)'); gr.addColorStop(.7, 'rgba(30,10,60,.4)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, H); });
  const riftM = new THREE.Mesh(new THREE.CircleGeometry(170, 48), new THREE.MeshBasicMaterial({map: rift, transparent: true, depthWrite: false})); riftM.rotation.x = -Math.PI / 2; riftM.position.set(0, -16, -60); g.add(riftM); L.rift = riftM;
  // the asteroid belt all around: lots of grey-brown rocks in a wide band
  const R = CA.rng(11), N = 700;
  const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({color: '#8a8178', flatShading: true, roughness: .9}), N);
  rocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const cc = new THREE.Color();
  // The belt drifts in two slow whirlpools, one each side of the play area, so rocks never cross Abe's path.
  // Each rock follows a gently breathing (spiralling) orbit, tumbles, and softly nudges any rock it touches.
  const belt = {o: new THREE.Object3D(), n: N, rocks, side: [], a: [], d: [], dPh: [], w: [], y: [], yPh: [], s: [], off: [], vel: [], rot: [], spin: []};
  for (let i = 0; i < N; i++){
    belt.side.push(i % 2 ? 1 : -1);
    belt.a.push(R() * Math.PI * 2); belt.d.push(8 + Math.sqrt(R()) * 42); belt.dPh.push(R() * 6.3);
    belt.w.push((.012 + R() * .02) * (R() < .5 ? 1 : 1.15));
    belt.y.push((R() - .5) * 28 + 8); belt.yPh.push(R() * 6.3);
    belt.s.push(.3 + Math.pow(R(), 3) * 4.6);
    belt.off.push(V3()); belt.vel.push(V3());
    belt.rot.push(new THREE.Euler(R() * 6, R() * 6, R() * 6));
    belt.spin.push(V3((R() - .5) * .3, (R() - .5) * .3, (R() - .5) * .3));
    rocks.setColorAt(i, cc.set(['#8a8178', '#6f6a66', '#a39a8e', '#5c5753'][i % 4]));
  }
  const homeOf = (i, t, out) => {
    // a whirlpool centred 92 m to the side: x radius d, z radius 2d; the radius slowly breathes in and out (a spiral)
    const d = belt.d[i] * (1 + .12 * Math.sin(t * .05 + belt.dPh[i])), a = belt.a[i] + t * belt.w[i] * belt.side[i];
    return out.set(belt.side[i] * 92 + Math.cos(a) * d, belt.y[i] + Math.sin(t * .2 + belt.yPh[i]) * .8, -60 + Math.sin(a) * d * 2);
  };
  belt.tick = rockField(rocks, belt, homeOf);
  belt.tick(0, 0);
  rocks.frustumCulled = false;
  g.add(rocks); L.belt = belt;
  L.spin = [[riftM, 'z', .006], [jup, 'y', .02], [mars, 'y', .03]];

  const PL = (x, y, z, r, kind = 'salt', seed = 1) => { const m = platformMesh(r, kind, seed + Math.round(x * 7 + z * 3)); m.position.set(x, y, z); g.add(m); const s = {type: 'cyl', x, y, z, r, mesh: m}; L.solids.push(s); return s; };
  const crumble = s => { s.crumble = {state: 'ok', t: 0}; s.noSafe = true; return s; };
  const wall = (cx, cz, dirx, dirz, half, y0, y1, th = .6, run = true) => {
    const d = V3(dirx, 0, dirz).normalize(), n = V3(d.z, 0, -d.x), w = {c: V3(cx, 0, cz), dir: d, n, half, y0, y1, th, run};
    const m = new THREE.Mesh(new THREE.BoxGeometry(half * 2, y1 - y0, th), [0, 1, 2, 3, 4, 5].map(i => new THREE.MeshStandardMaterial({color: i === 4 || i === 5 ? '#6d655d' : '#4f4943', flatShading: true, roughness: .85})));
    m.position.set(cx, (y0 + y1) / 2, cz); m.rotation.y = Math.atan2(-d.z, d.x); g.add(m); outline(m, 1.02);
    // glowing run-lines so kids can tell this wall is for wall-running
    for (const sd of [-1, 1]){ const st = new THREE.Mesh(new THREE.BoxGeometry(half * 1.9, .07, .02), new THREE.MeshBasicMaterial({color: '#2bf5a0'})); st.position.set(0, 0, sd * (th / 2 + .012)); m.add(st); const st2 = st.clone(); st2.position.y = .6; m.add(st2); }
    L.walls.push(w); return w;
  };
  const vent = (x, y, z, aim) => {
    // a raised salt mound (a tiny ice volcano) with a glowing cap: clearly different from the flat ground
    const H = .65, v = new THREE.Group(); v.position.set(x, y, z); g.add(v);
    const mound = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.45, H, 10, 1), new THREE.MeshStandardMaterial({color: '#eef3f7', flatShading: true, roughness: .7})); mound.position.y = H / 2; v.add(mound); outline(mound, 1.05);
    const baseRing = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.75, 28), new THREE.MeshBasicMaterial({color: '#7df9ff', transparent: true, opacity: .7, side: THREE.DoubleSide})); baseRing.rotation.x = -Math.PI / 2; baseRing.position.y = .03; v.add(baseRing);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(.8, 20), new THREE.MeshBasicMaterial({color: '#3a6f8c'})); cap.rotation.x = -Math.PI / 2; cap.position.y = H + .02; v.add(cap);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(.85, .1, 6, 20), new THREE.MeshBasicMaterial({color: '#7df9ff'})); lip.rotation.x = Math.PI / 2; lip.position.y = H + .03; v.add(lip);
    // a tall light column shows where to stand once the vent is awake
    const colTex = CA.canvasTex(32, 128, (c, W, Hh) => { const gr = c.createLinearGradient(0, Hh, 0, 0); gr.addColorStop(0, 'rgba(160,240,255,.9)'); gr.addColorStop(1, 'rgba(160,240,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, Hh); });
    const column = new THREE.Mesh(new THREE.CylinderGeometry(.7, .8, 6, 16, 1, true), new THREE.MeshBasicMaterial({map: colTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending}));
    column.position.y = H + 3; v.add(column); column.visible = false;
    const lab = labelSprite('Cryo-geyser', '#9fe8ff'); lab.position.y = H + 2.2; v.add(lab); lab.visible = false; baseRing.visible = false;
    const gl = glowSprite('rgba(150,220,255,.6)', 2.4); gl.position.y = H + .4; v.add(gl);
    L.solids.push({type: 'cyl', x, y: y + H, z, r: 1.05, bottom: y - .2});
    L.vents.push({pos: V3(x, y + H, z), aim, m: v, gl, cap, lip, column, lab, baseRing, puffT: Math.random() * 2}); return v;
  };

  // ---- the belt crossing
  PL(0, 0, 0, 5, 'salt', 1);
  PL(0, .5, -10, 2.4, 'salt', 2);
  const s1 = PL(2.5, 1, -16.8, 2.6, 'salt', 3); L.movers.push(orbitMover(s1, V3(2.5, 1, -16.8), 0, 0, 0, .55));
  crumble(PL(-1, 1.6, -22.5, 1.4, 'ice', 4)); crumble(PL(1.4, 2.2, -26.8, 1.4, 'ice', 5)); crumble(PL(-.4, 2.8, -31, 1.4, 'ice', 6));
  PL(0, 3, -37, 3, 'salt', 7);
  // flex strip across the first big gap: it twists from a steep slope to an overhang
  const S1 = makeStrip(L, [V3(-.6, 3.03, -39.9), V3(-.8, 3.05, -41.1), V3(-1.8, 3.8, -43.2), V3(-3.2, 5.2, -45.5), V3(-2.6, 5.7, -47.6), V3(-1.2, 4.3, -49.5), V3(-.5, 3.56, -50.7), V3(-.3, 3.53, -51.7)], {roll: twist(-2.7), exitK: .55});
  PL(0, 3.5, -54, 3, 'salt', 8);
  const r4 = PL(0, 5, -74, 3.5, 'salt', 9);
  for (let k = 0; k < 3; k++){ const c = PL(0, 5.6, -85.5, 1.9, 'brine', 20 + k); L.movers.push(orbitMover(c, V3(0, 5.6, -85.5), 5.5, .4, k * 2.094, .8)); }
  // ---- the Brine Crag spire
  const C = V3(0, 0, -104.5);
  PL(0, 6.2, -97, 3.6, 'salt', 10);
  // the spire stops just under the summit slab, so its top never pokes through the floor
  const SPH = 24.2 - .5 - 5, spireGeo = new THREE.CylinderGeometry(2.4, 3.3, SPH, 9, 4), Rs = CA.rng(31);
  roughen(spireGeo, Rs, () => true, .2);
  const spire = new THREE.Mesh(spireGeo, new THREE.MeshStandardMaterial({color: '#8a857f', flatShading: true, roughness: .9, map: CA.canvasTex(256, 256, (c, W, H) => { c.fillStyle = '#6e6964'; c.fillRect(0, 0, W, H); const r = CA.rng(77); for (let i = 0; i < 26; i++){ c.fillStyle = r() < .6 ? '#f4f7fb' : '#a8a29b'; c.beginPath(); c.ellipse(r() * W, r() * H, 6 + r() * 16, 4 + r() * 9, r() * 3, 0, 7); c.fill(); } })})); spire.position.set(C.x, 5 + SPH / 2, C.z); g.add(spire); outline(spire, 1.02);
  // (salt patches on the spire are painted onto the rock instead of floating decals)
  L.solids.push({type: 'cyl', x: C.x, y: 24.2, z: C.z, r: 3.1, bottom: 5});
  const ledge = [], A0 = Math.PI / 2, STEP = .75, RL = 5.2;
  const at = k => ({x: C.x + Math.cos(A0 + STEP * (k + 1)) * RL, z: C.z + Math.sin(A0 + STEP * (k + 1)) * RL, y: 6.2 + 1.4 * (k + 1)});
  const valveK = [3, 7, 11], crumbleK = [2, 9];
  for (let k = 0; k < 12; k++){
    if (k === 6) { ledge.push(null); continue; }                   // this gap is crossed by wall-running
    const q = at(k), big = valveK.includes(k);
    const s = PL(q.x, q.y, q.z, big ? 2.1 : 1.5, crumbleK.includes(k) ? 'ice' : big ? 'brine' : 'salt', 40 + k);
    if (crumbleK.includes(k)) crumble(s);
    ledge.push(s);
  }
  { // a flex strip that wraps round the outside of the spire and climbs from ledge 5 to ledge 7;
    // it leaves ledge 5 flat, twists over in the middle and lands flat on ledge 7
    const ang5 = A0 + STEP * 6, ang7 = A0 + STEP * 8, y5 = at(5).y + .03, y7 = at(7).y + .03;
    const p = (an, rad, y) => V3(C.x + Math.cos(an) * rad, y, C.z + Math.sin(an) * rad);
    const a0 = ang5 + 1.45 / RL, a1 = ang7 - 1.7 / RL, pts = [p(a0, RL, y5), p(a0 + .12, RL + .05, y5 + .02)];
    for (let k = 1; k <= 4; k++){ const u = k / 5, an = a0 + .12 + (a1 - .12 - a0 - .12) * u; pts.push(p(an, RL + 1.5 * Math.sin(Math.PI * u), y5 + (y7 - y5) * u + .7 * Math.sin(Math.PI * u))); }
    pts.push(p(a1 - .12, RL + .05, y7 - .02), p(a1 + .05, RL, y7));
    makeStrip(L, pts, {roll: twist(-2.0), exitK: .45, w: 1.3, color: '#9cc3d8'}); }
  const summit = PL(C.x, 24.2, C.z, 3.4, 'salt', 60);
  // ---- after the rescue: geysers to the goal and to the hidden spacecraft
  // each geyser is aimed: it carries Abe in a gentle arc onto its target, so no tricky steering is needed
  vent(C.x + .2, 24.2, C.z - 2.25, V3(0, 31.5, -114.5));          // up to the Starlight Beacon
  vent(C.x - 2.25, 24.2, C.z + .3, V3(-6.6, 28.6, -102.6));       // up and over to the spacecraft island
  PL(0, 31.5, -114.5, 4, 'salt', 61);
  const dawnIsle = PL(-6.6, 28.6, -102.6, 2.6, 'salt', 62);
  // the side trip for the comet shard: wall-run east from the big rock, slingshot back
  makeStrip(L, [V3(3.2, 5.03, -75.4), V3(4.3, 5.05, -75.6), V3(6.5, 6.3, -76.6), V3(9.5, 7.4, -77.3), V3(12, 6.7, -76.5), V3(13.2, 6.25, -75.7), V3(14.3, 6.23, -75.4)], {roll: twist(-2.2), exitK: .45});
  PL(15, 6.2, -75.4, 1.8, 'ice', 63);

  // beacons
  const beacon = (x, y, z, lit) => {
    const b = new THREE.Group(); b.position.set(x, y, z);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(.16, .26, 2.4, 6), new THREE.MeshStandardMaterial({color: '#c9d2dc', metalness: .6, roughness: .35, flatShading: true})); post.position.y = 1.2; b.add(post); outline(post, 1.08);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.42, 0), new THREE.MeshStandardMaterial({color: lit ? '#7df9ff' : '#4a5160', emissive: lit ? '#2bd5ff' : '#000', emissiveIntensity: 1.2, flatShading: true})); gem.position.y = 2.75; b.add(gem);
    const gl = glowSprite('rgba(125,249,255,.9)', 3.2); gl.position.y = 2.75; gl.visible = lit; b.add(gl);
    const fx = particles(b, 26, {color: lit ? '#7df9ff' : '#8a93a3', life: 2.6, size: .16, alpha: lit ? .95 : .5, add: true, spawn: sp => { const a = Math.random() * Math.PI * 2, r = .35 + Math.random() * .75; sp.position.set(Math.cos(a) * r, 1.6 + Math.random() * 1.4, Math.sin(a) * r); sp.userData.v.set(-Math.sin(a) * .25, .45 + Math.random() * .4, Math.cos(a) * .25); }});
    g.add(b); const bc = {b, gem, gl, fx}; (L.beacons = L.beacons || []).push(bc); return bc;
  };
  beacon(-2.6, 0, 1.2, true);
  L.goal = beacon(0, 31.5, -116, false); L.goalPos = V3(0, 31.5, -116);

  // stardust
  const dustGeo = new THREE.OctahedronGeometry(.17, 0), dustMat = new THREE.MeshBasicMaterial({color: '#7df9ff'});
  const addDust = (x, y, z) => { const d = new THREE.Mesh(dustGeo, dustMat); d.position.set(x, y + .9, z); g.add(d); d.add(glowSprite('rgba(125,249,255,.55)', .9)); L.dust.push({m: d, got: false}); };
  const arc = (a, b, n, h) => { for (let i = 1; i <= n; i++){ const k = i / (n + 1); addDust(CA.lerp(a.x, b.x, k), CA.lerp(a.y, b.y, k) + Math.sin(k * Math.PI) * h, CA.lerp(a.z, b.z, k)); } };
  arc(V3(0, 0, -2), V3(0, .5, -10), 3, 1.2); arc(V3(0, .5, -10), V3(2.5, 1, -16.8), 2, 1.4);
  arc(V3(2.5, 1, -16.8), V3(-1, 1.6, -22.5), 2, 1.3); arc(V3(-1, 1.6, -22.5), V3(-.4, 2.8, -31), 3, 1.2); arc(V3(-.4, 2.8, -31), V3(0, 3, -37), 2, 1);
  for (let k = 1; k <= 5; k++){ const q = S1.P[Math.round(k / 6 * S1.N)].clone().addScaledVector(S1.Nn[Math.round(k / 6 * S1.N)], .3); addDust(q.x, q.y - .9, q.z); }   // along the flex strip
  arc(V3(0, 3.5, -56), V3(0, 5, -72.5), 4, 6);                                                     // along the slingshot arc
  for (let k = 0; k < 12; k++){ if (k === 6) continue; const q = at(k); addDust(q.x, q.y, q.z); }  // up the spire
  addDust(15, 6.2, -75.4); addDust(-6.6, 28.6, -102.6);
  L.dustTotal = L.dust.length;

  // secrets
  const shard = new THREE.Mesh(new THREE.OctahedronGeometry(.38, 0), new THREE.MeshStandardMaterial({color: '#bff7ff', emissive: '#58e6ff', emissiveIntensity: .9, flatShading: true, transparent: true, opacity: .9}));
  shard.scale.set(.7, 1.5, .7); shard.position.set(15, 7.6, -75.4); shard.add(glowSprite('rgba(160,240,255,.8)', 2.2)); g.add(shard);
  L.secrets.push({kind: 'shard', m: shard, r: 1.4, got: false});
  const dawn = spacecraftModel('wings'); dawn.scale.setScalar(.75); dawn.position.set(-7.4, 30, -102.1); dawn.rotation.y = .5; g.add(dawn);
  { const gl = glowSprite('rgba(255,214,120,.55)', 3); dawn.add(gl); }
  L.secrets.push({kind: 'relic', m: dawn, r: 2.2, got: false, title: 'Dawn', text: 'Dawn was the first spacecraft to orbit two different worlds: the giant asteroid Vesta, and then Ceres, which it studied from 2015 to 2018. It used ion engines that push very gently with a glowing blue beam.'});

  // swing points (Pluto is already on the team)
  const swing = (x, y, z, to) => {
    const sw = new THREE.Group(); sw.position.set(x, y, z); g.add(sw);
    const p = new THREE.Mesh(new THREE.SphereGeometry(.36, 10, 8), new THREE.MeshStandardMaterial({color: '#d9b48f', flatShading: true, emissive: '#3a2a1a'}));
    const c = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), new THREE.MeshStandardMaterial({color: '#a9a4a0', flatShading: true, emissive: '#222'}));
    sw.add(p, c); const gl = glowSprite('rgba(255,184,107,.8)', 2.6); sw.add(gl);
    const lab = labelSprite('Slingshot point', '#ffb86b'); lab.position.y = 1.2; sw.add(lab);
    L.swings.push({s: sw, p, c, gl, lab, pos: V3(x, y, z), to, ang: Math.random() * 6});
  };
  swing(0, 4.6, -56.6, V3(0, 5, -72.4));
  swing(16.4, 6.8, -75, V3(1.5, 5, -73));                      // back from the shard rock
  swing(-5.4, 29.2, -104.4, V3(-1.5, 31.5, -113));              // from the spacecraft island to the goal

  // Ceres frozen in ice on the summit, three brine valves round the spire, and the Rogue Ice-Planetoid
  const ceres = gameChar('ceres'); ceres.root.position.set(C.x, 24.2, C.z); ceres.root.scale.setScalar(4.5); g.add(ceres.root); L.captive = ceres;
  const ice = new THREE.Mesh(new THREE.IcosahedronGeometry(1.9, 0), new THREE.MeshStandardMaterial({color: '#bfe9ff', transparent: true, opacity: .55, roughness: .1, metalness: .1, flatShading: true, emissive: '#3aa0d0', emissiveIntensity: .25}));
  ice.scale.set(1, 1.25, 1); ice.position.set(C.x, 26, C.z); g.add(ice); outline(ice, 1.03); L.ice = ice;
  L.iceSolid = {type: 'cyl', x: C.x, y: 28.2, z: C.z, r: 1.9, bottom: 24.2}; L.solids.push(L.iceSolid);
  L.valves = valveK.map((k, i) => {
    const q = at(k), a = A0 + STEP * (k + 1), dir = V3(Math.cos(a), 0, Math.sin(a));
    const v = new THREE.Group(); v.position.set(C.x + dir.x * 3.6, q.y + 1.1, C.z + dir.z * 3.6); v.lookAt(C.x + dir.x * 9, q.y + 1.1, C.z + dir.z * 9); g.add(v);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 1.4, 8), new THREE.MeshStandardMaterial({color: '#9aa7b4', metalness: .6, roughness: .4})); pipe.rotation.x = Math.PI / 2; pipe.position.z = -.4; v.add(pipe);
    const wheel = new THREE.Group(); wheel.position.z = .35; v.add(wheel);
    const rimW = new THREE.Mesh(new THREE.TorusGeometry(.5, .08, 6, 18), new THREE.MeshStandardMaterial({color: '#e8473a', roughness: .5})); wheel.add(rimW);
    for (let sp2 = 0; sp2 < 3; sp2++){ const bar = new THREE.Mesh(new THREE.BoxGeometry(1, .08, .08), rimW.material); bar.rotation.z = sp2 * Math.PI / 3; wheel.add(bar); }
    const gl = glowSprite('rgba(120,210,255,.7)', 2); v.add(gl);
    return {pos: V3(q.x, q.y, q.z), wpos: v.position.clone(), wheel, gl, done: false, k};
  });
  L.warden = rogueWarden(ICY); L.warden.position.set(21, 22, -117); g.add(L.warden);
  L.shards = []; L.shardT = 3;

  const W = o => () => L.warden.position.clone().add(V3(...o));
  L.cine = {shots: [
      {dur: 3.4, pos: [10, 10, -18], tgt: [0, 4, -45], line: ['moon', 'Welcome to the asteroid belt, between Mars and Jupiter!']},
      {dur: 3.2, pos: [9, 27, -94], tgt: [0, 25.5, -104.5], line: ['ceres', 'Brrr! Abe! Moon! I\'m frozen in ice!']},
      {dur: 4.4, pos: W([-3, -1.2, 11]), tgt: W([0, -.3, 0]), line: ['rogue', 'Your warm, salty water is mine now, Ceres. Freeze!']},
      {dur: 3.2, pos: 'game', tgt: 'game', line: ['moon', 'Hold on, Ceres! We\'re coming up that spire!']}],
    after: [['', 'Level 2: The Brine Crag: rescue Ceres from the Rogue Ice-Planetoid.']]};
  L.freeCine = {shots: [
      {dur: 4, pos: W([-3, -1.2, 11]), tgt: W([0, -.3, 0]), line: ['rogue', 'Melted, by salty water? The Core will hear of this!']},
      {dur: 2.6, pos: 'game', tgt: 'game', line: ['ceres', 'I\'m free! Thank you, Abe and Moon!']}], after: []};

  const zone = (z, lines, test) => L.zones.push({z, lines, test, done: false});
  zone(-13, [['moon', 'That big rock is spinning. Ride it round, then jump off!']]);
  zone(-20, [['moon', 'Careful! These icy ledges crack when you land. Keep moving!']]);
  zone(-34, [['moon', 'What an interesting curved shape! Hope you can run along it!']]);
  zone(-52, [['pluto', 'My turn! Stand by the slingshot sign and press E.']]);
  zone(-77, [['moon', 'Those rocks orbit round and round. Hop on when one comes close!']]);
  zone(-95, [['moon', 'Climb the spire! Turn the three red brine valves to melt Ceres\' ice.'], ['ceres', 'Watch out! The Rogue is throwing ice!']]);
  L.speak = {abe: 'Abe', moon: 'Moon', pluto: 'Pluto', ceres: 'Ceres', rogue: 'Rogue Ice-Planetoid'};
  L.intro = 'Level 2: The Brine Crag';
  L.tips = ['Tip: the comet shard is on a small rock to the east of the big rock before the orbiting asteroids. Run along the Bent Strip, then use the slingshot to get back.', 'Tip: once Ceres is free, the geyser on the west side of the summit can launch you towards the spacecraft.'];
  L.startPals = ['pluto'];
  L.camOrbit = () => { const dx = P.pos.x - C.x, dz = P.pos.z - C.z; if (P.pos.z > -97.8 || P.pos.y < 6.9 || P.pos.y > 24 || Math.hypot(dx, dz) > 9.5) return null; const a = Math.atan2(dz, dx) - .5; return Math.atan2(Math.cos(a), Math.sin(a)); };

  L.ventLook = () => { const on = hasPower('geyser'); for (const v of L.vents){ v.column.visible = v.lab.visible = v.baseRing.visible = on; v.cap.material.color.set(on ? '#bff6ff' : '#3a6f8c'); v.lip.material.color.set(on ? '#7df9ff' : '#5d7f93'); if (on){ v.column.material.opacity = .55 + .25 * Math.sin(G.t * 4); v.column.rotation.y += .02; v.baseRing.material.opacity = .45 + .35 * Math.sin(G.t * 5); } } };
  L.anim = dt => { L.ventLook(); L.ice.rotation.y += dt * .2; for (const v of L.valves) if (!v.done) v.gl.material.opacity = .6 + Math.sin(G.t * 5) * .3; };
  L.interact = () => {
    if (ui.freed) return null;
    for (const v of L.valves){
      if (v.done || v.turning) continue;
      if (P.grounded && P.pos.distanceTo(v.pos) < 2.6) return {hint: 'Press E to turn the brine valve', go: () => turnValve(v)};
    }
    return null;
  };
  const turnValve = v => {
    v.turning = true; sfx('valve');
    CA.tween(1.2, e => { v.wheel.rotation.z = -e * Math.PI * 3; }, () => {
      v.done = true; v.gl.visible = false;
      // warm brine rushes up the spire to the ice
      const fx = new THREE.Group(); L.group.add(fx); const mm = new THREE.SpriteMaterial({map: CA.glowTex('rgba(120,210,255,1)', 'rgba(120,210,255,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending});
      const bits = []; for (let i = 0; i < 40; i++){ const b = new THREE.Sprite(mm); b.scale.setScalar(.6); fx.add(b); bits.push(i / 40); }
      CA.tween(2.2, e => { fx.children.forEach((b, i) => { const k = Math.min(1, Math.max(0, e * 1.6 - bits[i] * .6)), a = Math.atan2(v.wpos.z - C.z, v.wpos.x - C.x) + k * 3; b.position.set(C.x + Math.cos(a) * 3.2, CA.lerp(v.wpos.y, 25.5, k), C.z + Math.sin(a) * 3.2); }); mm.opacity = e < .8 ? 1 : (1 - e) * 5; }, () => L && L.group.remove(fx));
      const left = L.valves.filter(q => !q.done).length;
      CA.tween(.8, e => L.ice.scale.set(1, 1.25, 1).multiplyScalar(1 - (3 - left - 1 + e) * .2));
      burst(V3(C.x, 26, C.z), '#bfe9ff');
      say([['moon', left ? 'The ice is melting! ' + left + ' more valve' + (left > 1 ? 's' : '') + ' to go.' : 'That\'s the last one! The ice is cracking!']]);
      if (!left) L.freeAt = G.t + .9;
    });
  };
  // the Rogue drops ice shards on Abe while he climbs; a glowing ring shows where each will land
  const dropShard = () => {
    const base = P.grounded ? V3(P.grounded.x, P.grounded.y, P.grounded.z) : P.pos.clone();
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.35, 24), new THREE.MeshBasicMaterial({color: '#ff3b5c', transparent: true, side: THREE.DoubleSide, depthWrite: false}));
    ring.rotation.x = -Math.PI / 2; ring.position.copy(base).setY(base.y + .05); L.group.add(ring);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.45, 1.8, 5), new THREE.MeshStandardMaterial({color: '#d8f3ff', emissive: '#5fd0ff', emissiveIntensity: .4, flatShading: true})); cone.rotation.x = Math.PI; cone.visible = false; L.group.add(cone); outline(cone, 1.08);
    L.shards.push({ring, cone, base, t: 0});
  };
  L.tick = (dt, t) => {
    L.anim(dt); L.ventLook();
    L.warden.position.y = 22 + Math.sin(t * .7) * 1.5;
    if (ui.freed && L.warden.visible){ L.warden.position.y += (G.t - ui.freedAt) * 7; L.warden.position.x += dt * 6; if (L.warden.position.y > 70) L.warden.visible = false; }
    if (L.freeAt && G.t > L.freeAt && !ui.freed){ L.freeAt = 0; freeFriend(); }
    if (!ui.freed){
      L.shardT -= dt;
      if (L.shardT <= 0 && P.pos.z < -96 && P.pos.y > 7.5 && P.grounded){ L.shardT = 4.6; dropShard(); }
    }
    for (let i = L.shards.length - 1; i >= 0; i--){
      const sh = L.shards[i]; sh.t += dt;
      sh.ring.material.opacity = .5 + Math.sin(sh.t * 18) * .4; sh.ring.scale.setScalar(1.2 - Math.min(1, sh.t / 1.3) * .3);
      if (sh.t > 1.3){ sh.cone.visible = true; const k = Math.min(1, (sh.t - 1.3) / .4); sh.cone.position.copy(sh.base).setY(sh.base.y + .9 + (1 - k) * 12); }
      if (sh.t > 1.7 && !sh.hit){
        sh.hit = true; burst(sh.base.clone().setY(sh.base.y + .4), '#d8f3ff'); sfx('icefall');
        if (Math.hypot(P.pos.x - sh.base.x, P.pos.z - sh.base.z) < 1.5 && Math.abs(P.pos.y - sh.base.y) < 1.6){
          const away = V3(P.pos.x - C.x, 0, P.pos.z - C.z).normalize(); P.vel.set(away.x * 2.6, 5.5, away.z * 2.6); P.grounded = null; P.knock = .35; abe.jump = 1; sfx('bump');
        }
      }
      if (sh.t > 2){ L.group.remove(sh.ring); L.group.remove(sh.cone); L.shards.splice(i, 1); }
    }
  };
  L.onFree = () => {
    ui.freedAt = G.t;
    L.iceSolid.off = true; burst(V3(C.x, 26, C.z), '#e8f8ff'); burst(V3(C.x, 25, C.z), '#9fe8ff');
    CA.tween(.8, e => L.ice.scale.setScalar(Math.max(.01, (1 - e) * .5)), () => { L.ice.visible = false; });
    L.captive.jump = 1;
    for (const sh of L.shards){ L.group.remove(sh.ring); L.group.remove(sh.cone); } L.shards.length = 0;
  };
  L.rescue = {key: 'ceres', name: 'Ceres', power: 'Cryo-Geyser Launch', how: 'Stand on a salty white vent and press E to blast high into the air.',
    join: [['ceres', 'Deep under my crust there\'s salty water. Stand on a white vent and press E, and up you go!'], ['moon', 'The Starlight Beacon is on that high rock behind the summit. Let\'s fly!']],
    draw: drawCeres, facts: [
      ['The biggest thing in the asteroid belt', 'Ceres is about 940 km wide. It is the only dwarf planet in the inner solar system, between Mars and Jupiter.'],
      ['Bright salt spots', 'The bright spots in Occator crater are salt. Salty water came up from deep inside Ceres, dried out and left the salt behind.'],
      ['An ice volcano', 'Ahuna Mons is a mountain about 4 km tall. It was made by an ice volcano that oozed out salty, icy mud instead of hot lava.']
    ]};
  return L;
}

/* ---------------- level 3: Iron Bastion (Vesta) ----------------
   One iron asteroid field in four parts, each teaching one Magnetic Wall-Anchor skill:
   1 Rust Drift: magnet boots (jump at a blue iron wall and stick to it; run along it as it climbs)
   2 Pillar Run: magnet swing (press E when the next drifting pillar lines up)
   3 Scrap Bridge: magnet pull (press E to pull floating iron blocks into a bridge)
   4 Core Chamber: attract / repel (catch the Rogue's iron shards and fire them back at its shield)
   Pluto's slingshot and Ceres' geyser come back for the side trips. */
const METAL = {name: 'Rogue Metallic Core', skin: ['#23272e', '#4d535d', 'rgba(%r,%g,200,.28)', 110, 120], crack: '#ff8a2a', emissive: '#ff7a1a', rim: '#7fb8ff', spike: '#3a3f48', spikeE: '#141820', tip: '#bfe6ff', rock: '#6b707a', rockE: '#1b2230', fire: ['#3d434d', '#7fb8ff', '#ffd28a'], label: '#bfe6ff', eye: '#ff3b30', metal: true};
function buildIron(){
  const L = {solids: [], movers: [], dust: [], zones: [], anchors: [], swings: [], secrets: [], walls: [], vents: [], startPos: V3(0, 0, 1.5), deathY: -8, iron: true};
  const g = new THREE.Group(); L.group = g;
  const key = new THREE.DirectionalLight('#fff4e0', 1.8); key.position.set(40, 50, 30); g.add(key);
  const rim = new THREE.DirectionalLight('#7fb8ff', .7); rim.position.set(-30, 10, -60); g.add(rim);
  const sun = glowSprite('rgba(255,236,190,1)', 15); sun.position.set(90, 70, 80); g.add(sun);
  // far away: Mars on one side, Jupiter on the other (we are in the asteroid belt again)
  const jtex = CA.canvasTex(256, 128, (c, W, H) => { for (let y = 0; y < H; y += 8){ c.fillStyle = ['#c99a6b', '#e8d2b0', '#b87e50', '#f0e0c8'][(y / 8) % 4]; c.fillRect(0, y, W, 8); } });
  const jup = new THREE.Mesh(new THREE.SphereGeometry(28, 40, 24), new THREE.MeshStandardMaterial({map: jtex, roughness: .9})); jup.position.set(140, 50, -280); g.add(jup);
  const mars = new THREE.Mesh(new THREE.SphereGeometry(5, 24, 16), new THREE.MeshStandardMaterial({color: '#c1502e', roughness: .9})); mars.position.set(-120, 20, 90); g.add(mars);
  // a magnetic storm below: blue-violet swirls where the Rogue pulls the rocks in
  const rift = CA.canvasTex(512, 512, (c, W, H) => { const gr = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W / 2); gr.addColorStop(0, 'rgba(80,120,230,.6)'); gr.addColorStop(.6, 'rgba(40,30,110,.4)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(140,190,255,.35)'; c.lineWidth = 3; for (let i = 0; i < 8; i++){ c.beginPath(); for (let a = 0; a < 12; a += .1){ const r = 10 + a * 18 + i * 5; c.lineTo(W / 2 + Math.cos(a + i * .8) * r, H / 2 + Math.sin(a + i * .8) * r); } c.stroke(); } });
  const riftM = new THREE.Mesh(new THREE.CircleGeometry(180, 48), new THREE.MeshBasicMaterial({map: rift, transparent: true, depthWrite: false})); riftM.rotation.x = -Math.PI / 2; riftM.position.set(0, -14, -75); g.add(riftM); L.rift = riftM;
  // iron asteroids all round, drifting in a slow whirl round the Rogue's fortress (they never cross the path)
  const R = CA.rng(23), N = 620;
  const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({color: '#8a8f99', flatShading: true, roughness: .45, metalness: .65}), N);
  rocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage); rocks.frustumCulled = false;
  const cc = new THREE.Color(), belt = rockArrays(N, R), ba = [], bd = [], bph = [], bw = [], by = [], byp = [], side = [];
  for (let i = 0; i < N; i++){
    side.push(i % 2 ? 1 : -1); ba.push(R() * Math.PI * 2); bd.push(10 + Math.sqrt(R()) * 46); bph.push(R() * 6.3); bw.push(.012 + R() * .018);
    by.push((R() - .5) * 34 + 8); byp.push(R() * 6.3); belt.s.push(.3 + Math.pow(R(), 3) * 4.2);
    rocks.setColorAt(i, cc.set(['#8a8f99', '#6b6f78', '#a8acb4', '#7a6a5c', '#5a5e66'][i % 5]));
  }
  const homeOf = (i, t, out) => { const d = bd[i] * (1 + .1 * Math.sin(t * .05 + bph[i])), a = ba[i] + t * bw[i] * side[i]; return out.set(side[i] * 95 + Math.cos(a) * d, by[i] + Math.sin(t * .2 + byp[i]) * .8, -75 + Math.sin(a) * d * 2); };
  belt.tick = rockField(rocks, belt, homeOf); belt.tick(0, 0);
  g.add(rocks); L.belt = belt;
  L.spin = [[riftM, 'z', .007], [jup, 'y', .02], [mars, 'y', .03]];

  const PL = (x, y, z, r, kind = 'iron', seed = 1) => { const m = platformMesh(r, kind, seed + Math.round(x * 7 + z * 3)); m.position.set(x, y, z); g.add(m); const s = {type: 'cyl', x, y, z, r, mesh: m}; L.solids.push(s); return s; };
  const ironM = new THREE.MeshStandardMaterial({color: '#4a4f58', flatShading: true, roughness: .45, metalness: .6}), blueM = new THREE.MeshBasicMaterial({color: '#5fb3ff'});
  // a magnet wall: dark iron with glowing blue bands; Abe's boots stick to it and it carries him up a slope
  const magWall = (cx, cz, dirx, dirz, half, y0, y1, slope) => {
    const d = V3(dirx, 0, dirz).normalize(), n = V3(d.z, 0, -d.x), w = {c: V3(cx, 0, cz), dir: d, n, half, y0, y1, th: .7, run: true, magnet: true, slope};
    const m = new THREE.Mesh(new THREE.BoxGeometry(half * 2, y1 - y0, .7), ironM); m.position.set(cx, (y0 + y1) / 2, cz); m.rotation.y = Math.atan2(-d.z, d.x); g.add(m); outline(m, 1.02);
    // slanted blue bands show the way up
    for (const sd of [-1, 1]) for (let k = 0; k < 3; k++){
      const band = new THREE.Mesh(new THREE.BoxGeometry(half * 2.05, .1, .02), blueM); band.rotation.z = Math.atan(slope); band.position.set(0, -.6 + k * .9 - (y1 - y0) / 2 + 1.4, sd * .362); m.add(band);
    }
    const lab = labelSprite('Magnet wall', '#9fd0ff'); lab.position.set(cx, y1 + .7, cz); lab.scale.set(2.4, .45, 1); g.add(lab);
    L.walls.push(w); return w;
  };
  // ---- 1 · The Rust Drift
  PL(0, 0, 0, 5, 'iron', 1);
  PL(0, .6, -10, 2.4, 'iron', 2);
  magWall(-2.3, -19.3, 0, -1, 6.8, -.5, 7.5, .32);
  PL(0, 4, -27.5, 2.8, 'iron', 3);
  const A = PL(0, 5, -42, 3.2, 'iron', 4);
  magWall(2.3, -51, 0, -1, 6.5, 3.5, 11, .34);
  magWall(-6.3, -40.4, -1, 0, 3.6, 4, 10.5, .45);            // side trip: up to the metal sample ledge
  PL(-12, 8.6, -40.4, 1.8, 'iron', 5);
  // ---- 2 · Pillar Run: drifting iron pillars; swing across when the next one lines up with you
  const P0 = PL(0, 8, -60.5, 3.4, 'iron', 6);
  L.chain = [P0];
  const pillarDeco = (s) => { const post = new THREE.Mesh(new THREE.CylinderGeometry(.22, .3, 3.2, 8), ironM); post.position.set(1.2, 1.6, 0); s.mesh.add(post); const top = new THREE.Mesh(new THREE.TorusGeometry(.42, .1, 6, 16), new THREE.MeshBasicMaterial({color: '#5fb3ff'})); top.rotation.x = Math.PI / 2; top.position.set(1.2, 3.25, 0); s.mesh.add(top); s.ring = top; return s; };
  [[-70.5, 8.6, 0], [-80.5, 9.2, 2.1], [-90.5, 9.6, 4.2]].forEach(([z, y, ph], i) => {
    const s = pillarDeco(PL(0, y, z, 1.8, 'iron', 10 + i));
    const mv = sway(s, V3(0, y, z), V3(3.6, 0, 0), .55 + i * .08, ph); L.movers.push(mv); s.mv = mv; L.chain.push(s);
  });
  const P4 = PL(0, 9.6, -100.5, 3.6, 'iron', 14); L.chain.push(P4);
  // ---- 3 · The Scrap Bridge: pull floating iron blocks into the gap
  L.slots = [-106.5, -112, -117.5].map((z, i) => {
    const blk = new THREE.Group(), box = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1, 2.7), ironM); box.position.y = -.5; blk.add(box); outline(box, 1.03);
    for (const [x, zz, w2, d2] of [[0, 1.36, 2.72, .06], [0, -1.36, 2.72, .06], [1.36, 0, .06, 2.72], [-1.36, 0, .06, 2.72]]){ const e = new THREE.Mesh(new THREE.BoxGeometry(w2, .06, d2), blueM); e.position.set(x, .01, zz); blk.add(e); }
    const home = V3((i % 2 ? 1 : -1) * (7.5 + i), 10.5 + i * .8, z + 1.5); blk.position.copy(home); g.add(blk);
    return {z, pos: V3(0, 9.6, z), blk, home, placed: false, ph: i * 1.7};
  });
  const E0 = PL(0, 9.6, -124.5, 3.4, 'iron', 15);
  // ---- 4 · The Core Chamber
  const ARENA = V3(0, 9.6, -137);
  PL(ARENA.x, ARENA.y, ARENA.z, 9, 'iron', 16);
  // side trip: Ceres' geyser up to the spacecraft ledge, and Pluto's slingshot down to the chamber
  const vent = (x, y, z, aim) => {
    const H = .65, v = new THREE.Group(); v.position.set(x, y, z); g.add(v);
    const mound = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.45, H, 10, 1), new THREE.MeshStandardMaterial({color: '#eef3f7', flatShading: true, roughness: .7})); mound.position.y = H / 2; v.add(mound); outline(mound, 1.05);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(.8, 20), new THREE.MeshBasicMaterial({color: '#bff6ff'})); cap.rotation.x = -Math.PI / 2; cap.position.y = H + .02; v.add(cap);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(.85, .1, 6, 20), new THREE.MeshBasicMaterial({color: '#7df9ff'})); lip.rotation.x = Math.PI / 2; lip.position.y = H + .03; v.add(lip);
    const lab = labelSprite('Cryo-geyser', '#9fe8ff'); lab.position.y = H + 2.2; lab.scale.set(2.4, .45, 1); v.add(lab);
    { const gl = glowSprite('rgba(150,220,255,.6)', 2.4); gl.position.y = H + .4; v.add(gl); }
    L.solids.push({type: 'cyl', x, y: y + H, z, r: 1.05, bottom: y - .2});
    L.vents.push({pos: V3(x, y + H, z), aim, m: v, puffT: Math.random() * 2});
  };
  vent(-2.1, 9.6, -99, V3(-9, 17.4, -108));
  PL(-9, 17.4, -108, 2.4, 'iron', 17);
  const swing = (x, y, z, to) => {
    const sw = new THREE.Group(); sw.position.set(x, y, z); g.add(sw);
    const p = new THREE.Mesh(new THREE.SphereGeometry(.36, 10, 8), new THREE.MeshStandardMaterial({color: '#d9b48f', flatShading: true, emissive: '#3a2a1a'}));
    const c = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), new THREE.MeshStandardMaterial({color: '#a9a4a0', flatShading: true, emissive: '#222'}));
    sw.add(p, c); const gl = glowSprite('rgba(255,184,107,.8)', 2.6); sw.add(gl);
    const lab = labelSprite('Slingshot point', '#ffb86b'); lab.position.y = 1.2; sw.add(lab);
    L.swings.push({s: sw, p, c, gl, lab, pos: V3(x, y, z), to, ang: Math.random() * 6});
  };
  swing(0, 4.6, -30.6, V3(-1, 5, -43.3));                       // Pluto: across the wide gap in the Rust Drift
  swing(1.6, 5.6, -40.4, V3(0, 4, -28));                        // ...and back again, for treasure hunters
  swing(-7.8, 18.2, -109.7, V3(0, 9.6, -123));                 // from the spacecraft ledge to the chamber door

  // beacons
  const beacon = (x, y, z, lit) => {
    const b = new THREE.Group(); b.position.set(x, y, z);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(.16, .26, 2.4, 6), new THREE.MeshStandardMaterial({color: '#c9d2dc', metalness: .6, roughness: .35, flatShading: true})); post.position.y = 1.2; b.add(post); outline(post, 1.08);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.42, 0), new THREE.MeshStandardMaterial({color: lit ? '#7df9ff' : '#4a5160', emissive: lit ? '#2bd5ff' : '#000', emissiveIntensity: 1.2, flatShading: true})); gem.position.y = 2.75; b.add(gem);
    const gl = glowSprite('rgba(125,249,255,.9)', 3.2); gl.position.y = 2.75; gl.visible = lit; b.add(gl);
    const fx = particles(b, 26, {color: lit ? '#7df9ff' : '#8a93a3', life: 2.6, size: .16, alpha: lit ? .95 : .5, add: true, spawn: sp => { const a = Math.random() * Math.PI * 2, r = .35 + Math.random() * .75; sp.position.set(Math.cos(a) * r, 1.6 + Math.random() * 1.4, Math.sin(a) * r); sp.userData.v.set(-Math.sin(a) * .25, .45 + Math.random() * .4, Math.cos(a) * .25); }});
    g.add(b); const bc = {b, gem, gl, fx}; (L.beacons = L.beacons || []).push(bc); return bc;
  };
  beacon(-2.6, 0, 1.2, true);
  L.goal = beacon(0, 9.6, -144.5, false); L.goalPos = V3(0, 9.6, -144.5);

  // stardust
  const dustGeo = new THREE.OctahedronGeometry(.17, 0), dustMat = new THREE.MeshBasicMaterial({color: '#7df9ff'});
  const addDust = (x, y, z) => { const d = new THREE.Mesh(dustGeo, dustMat); d.position.set(x, y + .9, z); g.add(d); d.add(glowSprite('rgba(125,249,255,.55)', .9)); L.dust.push({m: d, got: false}); };
  const arc = (a, b, n, h) => { for (let i = 1; i <= n; i++){ const k = i / (n + 1); addDust(CA.lerp(a.x, b.x, k), CA.lerp(a.y, b.y, k) + Math.sin(k * Math.PI) * h, CA.lerp(a.z, b.z, k)); } };
  arc(V3(0, 0, -2), V3(0, .6, -10), 3, 1.2);
  for (let k = 0; k < 5; k++) addDust(-1.6, .9 + k * .75, -14 - k * 2.4);                 // up the first magnet wall
  arc(V3(0, 4, -30), V3(0, 5, -40), 4, 5);                                                 // the slingshot arc
  for (let k = 0; k < 5; k++) addDust(1.6, 4.6 + k * .75, -46 - k * 2.3);                  // up the second magnet wall
  arc(V3(0, 8, -62), V3(0, 9.6, -99), 6, 2.5);                                             // over the pillars
  for (const s of L.slots) addDust(0, 9.6, s.z);                                           // on the bridge
  for (let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2 + .4; addDust(ARENA.x + Math.cos(a) * 6.6, ARENA.y, ARENA.z + Math.sin(a) * 6.6); }
  addDust(-12, 8.6, -40.4); addDust(-9, 17.4, -108);
  L.dustTotal = L.dust.length;

  // secrets: a Psyche-like metal sample on the high ledge, and the Psyche spacecraft on the geyser ledge
  const sample = new THREE.Mesh(new THREE.DodecahedronGeometry(.42, 0), new THREE.MeshStandardMaterial({color: '#d8dde4', metalness: .95, roughness: .18, emissive: '#3a4a5a', emissiveIntensity: .5, flatShading: true}));
  sample.position.set(-12, 9.9, -40.4); sample.add(glowSprite('rgba(200,225,255,.8)', 2.2)); g.add(sample);
  L.secrets.push({kind: 'shard', m: sample, r: 1.4, got: false});
  L.shardLine = ['moon', 'A shiny metal sample, like the iron and nickel of asteroid Psyche! Psyche may be part of the core of a baby planet.'];
  const psy = spacecraftModel('psyche'); psy.scale.setScalar(.7); psy.position.set(-10.3, 18.8, -106.6); psy.rotation.y = .6; g.add(psy);
  psy.add(glowSprite('rgba(255,214,120,.55)', 3));
  L.secrets.push({kind: 'relic', m: psy, r: 2.2, got: false, title: 'Psyche', text: 'NASA\'s Psyche spacecraft launched in October 2023 and flew past Mars in 2026 for a gravity boost. It should reach the metal-rich asteroid Psyche in 2029. Its gentle ion thrusters glow blue.'});
  // two memories to find (they don't count as treasures, they just tell a story)
  L.memories = [];
  const memory = (x, y, z, obj, line) => { obj.position.set(x, y + 1, z); g.add(obj); obj.add(glowSprite('rgba(255,210,150,.6)', 1.8)); L.memories.push({m: obj, line, got: false}); };
  const met = new THREE.Mesh(new THREE.DodecahedronGeometry(.32, 1), new THREE.MeshStandardMaterial({color: '#3a3430', roughness: .9, flatShading: true})); met.add(new THREE.Mesh(new THREE.DodecahedronGeometry(.2, 0), new THREE.MeshStandardMaterial({color: '#c2b49c', flatShading: true})));
  memory(2.4, 9.6, -101.5, met, ['moon', 'A Vesta meteorite! Pieces of Vesta have landed on Earth. About 6 out of every 100 meteorites found on Earth came from Vesta.']);
  const holo = spacecraftModel('wings'); holo.scale.setScalar(.45); holo.traverse(o => { if (o.isMesh){ o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .6; o.material.emissive = new THREE.Color('#2b6aff'); } });
  memory(2.4, 9.6, -125, holo, ['ceres', 'A Dawn memory! The Dawn spacecraft circled Vesta in 2011 and 2012, then came to visit me.']);

  // Vesta, held by a magnetic cage in the middle of the chamber; the Rogue floats behind its shield
  const vesta = gameChar('vesta'); vesta.root.position.copy(ARENA); vesta.root.scale.setScalar(4.5); g.add(vesta.root); L.captive = vesta;
  const cage = new THREE.Group(); cage.position.copy(ARENA); g.add(cage); L.cage = cage;
  const cageM = new THREE.MeshStandardMaterial({color: '#ff7a1a', emissive: '#ff5a00', emissiveIntensity: .9, metalness: .6, roughness: .3, flatShading: true});
  for (let i = 0; i < 3; i++){ const ring = new THREE.Mesh(new THREE.TorusGeometry(1.7, .1, 6, 28), cageM); ring.rotation.set(Math.PI / 2 + i * .9, i * 1.1, 0); ring.position.y = 1.5; cage.add(ring); }
  { const gl = glowSprite('rgba(255,140,60,.5)', 5); gl.position.y = 1.5; cage.add(gl); }
  L.cageSolid = {type: 'cyl', x: ARENA.x, y: ARENA.y + 3.2, z: ARENA.z, r: 1.8, bottom: ARENA.y}; L.solids.push(L.cageSolid);
  L.warden = rogueWarden(METAL); L.warden.position.set(0, 15.5, -153); g.add(L.warden);
  const shield = new THREE.Mesh(new THREE.IcosahedronGeometry(6.2, 1), new THREE.MeshBasicMaterial({color: '#7fb8ff', wireframe: true, transparent: true, opacity: .55}));
  L.warden.add(shield); L.shield = shield; L.hits = 0;
  const shieldGlow = new THREE.Mesh(new THREE.SphereGeometry(6.1, 32, 20), new THREE.MeshBasicMaterial({color: '#3a7bff', transparent: true, opacity: .12, depthWrite: false, side: THREE.BackSide})); L.warden.add(shieldGlow); L.shieldGlow = shieldGlow;
  L.bolts = []; L.boltT = 2.5; L.held = null;
  L.palFlank = () => P.pos.z < -126.5 && !ui.freed;

  const Wd = o => () => L.warden.position.clone().add(V3(...o));
  L.cine = {shots: [
      {dur: 3.4, pos: [12, 12, -22], tgt: [0, 6, -55], line: ['ceres', 'Abe! The Rogue Metallic Core has pulled iron rocks into a fortress!']},
      {dur: 3.2, pos: [7, 15, -126], tgt: [0, 11.5, -137], line: ['vesta', 'Help! I\'m Vesta, and I\'m stuck in this magnetic cage!']},
      {dur: 4.4, pos: Wd([3, -1.2, 13]), tgt: Wd([0, -.3, 0]), line: ['rogue', 'Your iron heart belongs to me, Vesta. Metal calls to metal!']},
      {dur: 3.2, pos: 'game', tgt: 'game', line: ['moon', 'Vesta sent us her Magnetic Wall-Anchor before the Rogue caught her. Your boots are magnetic now!']}],
    after: [['', 'Level 3: Iron Bastion: rescue Vesta from the Rogue Metallic Core.']]};
  L.freeCine = {shots: [
      {dur: 4, pos: Wd([-3, -1.2, 13]), tgt: Wd([0, -.3, 0]), line: ['rogue', 'My shield! Beaten by my own iron? The Council will hear of this!']},
      {dur: 2.6, pos: 'game', tgt: 'game', line: ['vesta', 'I\'m free! Thank you, Abe and Moon!']}], after: []};
  const zone = (z, lines) => L.zones.push({z, lines, done: false});
  zone(-6, [['moon', 'See the blue iron wall? Run and jump at it. Your magnet boots will stick!'], ['moon', 'Keep running along it to climb. Jump to let go.']]);
  zone(-25, [['pluto', 'That gap is too wide! Stand by my slingshot sign and press E.']]);
  zone(-44, [['moon', 'Iron is magnetic. Deep inside, Vesta has an iron core, just like Earth.']]);
  zone(-58, [['moon', 'Magnet Swing! Wait until the next pillar lines up with you and glows, then press E.']]);
  zone(-97, [['moon', 'Too far to jump! Press E to pull those floating iron blocks into a bridge.'], ['ceres', 'Vesta and I are the two biggest things in the asteroid belt!']]);
  zone(-122, [['moon', 'The Rogue throws iron at us. When a shard comes close, press E to attract it…'], ['moon', '…then press E again to push it back at his shield!']]);
  L.speak = {abe: 'Abe', moon: 'Moon', pluto: 'Pluto', ceres: 'Ceres', vesta: 'Vesta', rogue: 'Rogue Metallic Core'};
  L.intro = 'Level 3: Iron Bastion';
  L.tips = ['Tip: the metal sample is on a ledge to the left of the second magnet wall. Run up the short wall that points left.', 'Tip: Ceres\' geyser beside the last pillar shoots you up to the hidden spacecraft. Pluto\'s slingshot brings you back.'];
  L.startPals = ['pluto', 'ceres'];

  // which magnet skill is in use right now (shown in the little badge by the Power button)
  L.magMode = () => {
    const z = P.pos.z;
    if (ui.freed) return ['Magnet boots', '#5fb3ff'];
    if (z < -126) return L.held ? ['Repel', '#ff6b5c'] : ['Attract', '#5fb3ff'];
    if (z < -101) return ['Magnet pull', '#5fb3ff'];
    if (z < -59) return ['Magnet swing', '#5fb3ff'];
    return ['Magnet boots', '#5fb3ff'];
  };
  // magnet swing from pillar to pillar
  const chainIdx = () => P.grounded ? L.chain.indexOf(P.grounded) : -1;
  const lined = (a, b) => Math.abs(b.x - a.x) < 1.7;
  const magSwing = (from, to) => {
    const dur = 1.5, at = to.mv ? to.mv.at(G.t + dur) : V3(to.x, to.y, to.z);
    const a = P.pos.clone(), b = V3(at.x, at.y + .3, at.z), c = a.clone().add(b).multiplyScalar(.5).add(V3(0, 4.5, 0));
    P.swing = {a, b, c, t: 0, dur}; sfx('swing');
    const line = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1, 5, 1, true), new THREE.MeshBasicMaterial({color: '#5fb3ff', transparent: true, opacity: .9})); L.group.add(line);
    CA.tween(dur, e => { const top = (to.mesh.position.clone()).add(V3(1.2, 3.25, 0)), bot = P.pos.clone().add(V3(0, 1.4, 0)); line.position.copy(top).add(bot).multiplyScalar(.5); line.scale.set(1, Math.max(.1, top.distanceTo(bot)), 1); line.quaternion.setFromUnitVectors(V3(0, 1, 0), bot.clone().sub(top).normalize()); line.material.opacity = .9 * (1 - e * e); }, () => L && L.group.remove(line));
  };
  const pullBlock = sl => {
    sl.placed = 'moving'; sfx('wall');
    const from = sl.blk.position.clone();
    CA.tween(1, e => { const k = e * e * (3 - 2 * e); sl.blk.position.lerpVectors(from, sl.pos, k); sl.blk.position.y += Math.sin(e * Math.PI) * 1.5; sl.blk.rotation.y = (1 - k) * 2; }, () => {
      sl.placed = true; sl.blk.position.copy(sl.pos); sl.blk.rotation.y = 0; burst(sl.pos.clone().add(V3(0, .3, 0)), '#5fb3ff');
      L.solids.push({type: 'cyl', x: sl.pos.x, y: sl.pos.y, z: sl.pos.z, r: 1.45, bottom: sl.pos.y - 1});
      const left = L.slots.filter(q => q.placed !== true).length;
      if (!left) say([['moon', 'The bridge is done! On to the Core Chamber.']]);
    });
  };
  L.interact = () => {
    // attract and repel in the chamber
    if (!ui.freed && P.pos.z < -126){
      if (L.held) return {hint: 'Press E to REPEL the shard at the Rogue\'s shield!', go: () => { const h = L.held; L.held = null; h.state = 'back'; h.v = L.warden.position.clone().sub(h.m.position).normalize().multiplyScalar(22); sfx('swing'); }};
      const b = L.bolts.find(q => q.state === 'fly' && q.m.position.distanceTo(P.pos) < 5.5);
      if (b) return {hint: 'Press E to ATTRACT the iron shard!', go: () => { b.state = 'held'; L.held = b; sfx('wall'); burst(b.m.position.clone(), '#5fb3ff'); }};
      return null;
    }
    if (P.swing || !P.grounded) return null;
    // the pillars
    const i = chainIdx();
    if (i >= 0){
      // swing forwards or backwards: pick the neighbour on the side Abe is facing (or the only one there is)
      const fwd = L.chain[i + 1], back = L.chain[i - 1], facingBack = Math.cos(P.face) > .2;
      const want = facingBack ? back : fwd;   // only the way Abe is facing, so the bridge and the rocks still work at either end
      if (want && lined(P.pos, want)) return {hint: 'Press E for the Magnet Swing', go: () => magSwing(L.chain[i], want)};
      if (want && want.mv) return {hint: (facingBack ? 'Wait for the pillar behind you' : 'Wait for the next pillar') + ' to line up and glow…', go(){}};
    }
    // the bridge blocks
    // works from either end: Abe pulls the empty gap right next to the rock or block he is standing on
    if (Math.abs(P.pos.x) < 3.5 && P.pos.z < -99 && P.pos.z > -126){
      const gnd = P.grounded, ok = gnd && Math.abs(gnd.x) < .2 && (Math.abs(gnd.z - P4.z) < .2 || Math.abs(gnd.z - E0.z) < .2 || L.slots.some(q => q.placed === true && Math.abs(q.z - gnd.z) < .2)), stand = ok ? gnd.z : 0;
      const near = ok && L.slots.filter(q => !q.placed && Math.abs(q.z - stand) < 7.5 && Math.abs(q.z - stand) > 1).sort((a, b) => Math.abs(a.z - P.pos.z) - Math.abs(b.z - P.pos.z))[0];
      if (ok && near) return {hint: 'Press E to pull an iron block into the gap', go: () => pullBlock(near)};
    }
    return null;
  };
  // the Rogue throws iron shards at Abe; catch one and throw it back at the shield
  const throwBolt = () => {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(.45, 0), new THREE.MeshStandardMaterial({color: '#8a8f99', metalness: .8, roughness: .3, emissive: '#ff5a00', emissiveIntensity: .45, flatShading: true}));
    m.scale.set(.8, 1.6, .8); m.add(glowSprite('rgba(255,140,60,.7)', 1.8)); m.position.copy(L.warden.position).add(V3(0, -2, 4)); L.group.add(m);
    const aim = P.pos.clone().add(V3(0, 1.2, 0)), v = aim.sub(m.position).normalize().multiplyScalar(8.5);
    L.bolts.push({m, v, state: 'fly', t: 0}); sfx('pulse');
  };
  L.tick = (dt, t) => {
    // the pillars glow when they line up with Abe
    const i = chainIdx();
    L.chain.forEach((s, k) => { if (!s.ring) return; const on = i >= 0 && k === i + (Math.cos(P.face) > .2 ? -1 : 1) && lined(P.pos, s); s.ring.material.color.set(on ? '#bfe6ff' : '#2a5a8a'); s.ring.scale.setScalar(on ? 1.25 + Math.sin(t * 10) * .1 : 1); });
    // the bridge blocks bob until they're pulled in
    for (const sl of L.slots) if (!sl.placed){ sl.blk.position.set(sl.home.x + Math.sin(t * .5 + sl.ph) * 1.2, sl.home.y + Math.sin(t * .9 + sl.ph) * .4, sl.home.z); sl.blk.rotation.y = Math.sin(t * .3 + sl.ph) * .4; }
    // memories
    for (const mm of L.memories){ if (mm.got) continue; mm.m.rotation.y += dt; if (mm.m.position.distanceTo(P.pos.clone().setY(P.pos.y + 1)) < 1.4){ mm.got = true; mm.m.visible = false; burst(mm.m.position.clone(), '#ffd28a'); sfx('dust'); say([mm.line]); } }
    // the cage spins; the Rogue floats and turns to watch Abe
    L.cage.rotation.y += dt * .7; L.cage.children.forEach((r, k) => { if (r.isMesh) r.rotation.z += dt * (.5 + k * .3); });
    if (!ui.freed){
      L.warden.position.set(Math.sin(t * .35) * 4, 15.5 + Math.sin(t * .8) * 1.2, -153);
      L.shield.rotation.y += dt * .3; L.shield.rotation.x += dt * .1;
      L.shield.material.opacity = .4 + .15 * Math.sin(t * 3) + (L.flash > 0 ? .5 : 0); L.flash = Math.max(0, (L.flash || 0) - dt);
      L.boltT -= dt;
      if (L.boltT <= 0 && P.pos.z < -127 && !L.held && L.bolts.filter(b => b.state === 'fly').length < 2){ L.boltT = 3.3 - L.hits * .4; throwBolt(); }
    } else if (L.warden.visible){ L.warden.position.y += dt * 7; L.warden.position.z -= dt * 9; if (L.warden.position.y > 70) L.warden.visible = false; }
    for (let k = L.bolts.length - 1; k >= 0; k--){
      const b = L.bolts[k]; b.t += dt; b.m.rotation.x += dt * 4; b.m.rotation.z += dt * 3;
      if (b.state === 'fly'){
        b.m.position.addScaledVector(b.v, dt);
        if (b.m.position.distanceTo(P.pos.clone().add(V3(0, 1, 0))) < 1.1){
          // hit: Abe is knocked back towards the chamber door
          P.vel.set(0, 6, 6); P.grounded = null; P.knock = .45; abe.jump = 1; sfx('bump'); burst(b.m.position.clone(), '#ff8a2a');
          L.group.remove(b.m); L.bolts.splice(k, 1); continue;
        }
        if (b.t > 4.5){ L.group.remove(b.m); L.bolts.splice(k, 1); continue; }
      } else if (b.state === 'held'){
        // it circles Abe's hand, pulled by the magnet
        b.m.position.lerp(P.pos.clone().add(V3(Math.cos(t * 6) * .9, 2.4, Math.sin(t * 6) * .9)), 1 - Math.exp(-dt * 10));
      } else if (b.state === 'back'){
        b.v.lerp(L.warden.position.clone().sub(b.m.position).normalize().multiplyScalar(22), 1 - Math.exp(-dt * 4));
        b.m.position.addScaledVector(b.v, dt);
        if (b.m.position.distanceTo(L.warden.position) < 6.4){
          L.hits++; L.flash = .4; burst(b.m.position.clone(), '#7fb8ff'); burst(b.m.position.clone(), '#ffd28a'); sfx('break');
          L.group.remove(b.m); L.bolts.splice(k, 1);
          L.shield.material.color.set(['#7fb8ff', '#b0a0ff', '#ff8a8a', '#ff4a4a'][L.hits]);
          if (L.hits >= 3) freeFriend();
          else say([['moon', L.hits === 1 ? 'Direct hit! Two more!' : 'His shield is cracking! One more!']]);
        }
      }
    }
  };
  L.onFree = () => {
    ui.freedAt = G.t;
    L.cageSolid.off = true; burst(ARENA.clone().add(V3(0, 1.5, 0)), '#ffb36b');
    CA.tween(.8, e => L.cage.scale.setScalar(Math.max(.01, 1 - e)), () => { L.cage.visible = false; });
    CA.tween(.6, e => { L.shield.scale.setScalar(1 + e * .6); L.shield.material.opacity = .9 * (1 - e); L.shieldGlow.material.opacity = .12 * (1 - e); }, () => { L.shield.visible = false; L.shieldGlow.visible = false; });
    L.captive.jump = 1;
    for (const b of L.bolts) L.group.remove(b.m); L.bolts.length = 0; L.held = null;
  };
  L.rescue = {key: 'vesta', name: 'Vesta', power: 'Magnetic Wall-Anchor', how: 'Jump at a blue iron wall to stick to it, and press E to swing, pull and push iron.',
    join: [['vesta', 'My iron core makes me a little bit magnetic. Keep the boots, Abe!'], ['moon', 'The Starlight Beacon is at the back of the chamber. Let\'s go home!']],
    draw: drawVesta, facts: [
      ['Number two in the belt', 'Vesta is the second most massive thing in the asteroid belt, after Ceres. It is more than 500 km wide.'],
      ['A giant mountain', 'Vesta\'s huge Rheasilvia crater has a mountain in the middle that rises about 20 to 25 km. It is one of the tallest mountains in the solar system.'],
      ['Pieces of Vesta on Earth', 'About 6 out of every 100 meteorites found on Earth came from Vesta, knocked off by giant crashes long ago.']
    ]};
  return L;
}
// Vesta cut open: an iron core, a rocky mantle, a basalt crust and the giant Rheasilvia crater with its central peak
function drawVesta(g, t){
  const cx = 260, cy = 270, R = 170;
  g.save(); g.beginPath(); g.ellipse(cx, cy, R, R * .9, 0, 0, Math.PI * 2); g.clip();
  ball2d(g, cx, cy, R, '#b4a68f', '#5f5446');
  // the crater at the bottom with its mountain
  g.fillStyle = 'rgba(60,50,40,.55)'; g.beginPath(); g.ellipse(cx, cy + R * .78, R * .7, R * .22, 0, 0, 7); g.fill();
  g.fillStyle = '#8a7c66'; g.beginPath(); g.moveTo(cx - 30, cy + R * .78); g.lineTo(cx, cy + R * .6); g.lineTo(cx + 30, cy + R * .78); g.closePath(); g.fill();
  g.restore();
  // cut-away wedge
  g.save(); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, -1.2, -.2); g.closePath(); g.clip();
  g.fillStyle = '#7a6a55'; g.fillRect(0, 0, 520, 520);                                     // crust
  g.fillStyle = '#5c4f43'; g.beginPath(); g.arc(cx, cy, R * .82, 0, 7); g.fill();            // mantle
  const core = g.createRadialGradient(cx, cy, 5, cx, cy, R * .45); core.addColorStop(0, '#ffd28a'); core.addColorStop(.5, '#c9c9cf'); core.addColorStop(1, '#6b707a');
  g.fillStyle = core; g.beginPath(); g.arc(cx, cy, R * (.44 + .01 * Math.sin(t * 3)), 0, 7); g.fill();  // iron core
  g.restore();
  g.font = '600 19px Fredoka, sans-serif'; g.textAlign = 'center';
  g.fillStyle = '#ffd28a'; g.fillText('iron core', cx + 60, cy - 30);
  g.fillStyle = '#e8c9a0'; g.fillText('rocky crust', cx + 150, cy - 140);
  g.fillStyle = '#eaf6ff'; g.fillText('giant crater + mountain', cx, cy + R * .95 + 26);
}

// ---------------- Level 4 · Grooved Sky: rescue Phobos from the Rogue Dust-Lurker ----------------
const DUSTY = {name: 'Rogue Dust-Lurker', skin: ['#4a2418', '#8a4a2a', 'rgba(%r,%g,60,.3)', 170, 90], crack: '#ffb36b', emissive: '#ff8a4a', rim: '#ff9a5c', spike: '#3a1a10', spikeE: '#2a0e06', tip: '#ffcf9a', rock: '#8a5a3a', rockE: '#2a1206', fire: ['#6a3420', '#ff9a5c', '#ffd28a'], label: '#ffcf9a', eye: '#ffd23b'};
function buildGroove(){
  const L = {solids: [], movers: [], dust: [], zones: [], anchors: [], swings: [], secrets: [], walls: [], vents: [], startPos: V3(0, 0, 1.5), deathY: -9, groove: true, dash: true};
  const g = new THREE.Group(); L.group = g;
  const key = new THREE.DirectionalLight('#fff0dc', 1.8); key.position.set(40, 50, 30); g.add(key);
  const rim = new THREE.DirectionalLight('#ff9a6a', .8); rim.position.set(-40, 6, -60); g.add(rim);
  const sun = glowSprite('rgba(255,236,190,1)', 15); sun.position.set(90, 70, 80); g.add(sun);
  // Mars fills a big part of the sky from Phobos
  const mtex = CA.canvasTex(512, 256, (c, W, H) => {
    c.fillStyle = '#c1502e'; c.fillRect(0, 0, W, H);
    const R2 = CA.rng(7);
    for (let i = 0; i < 70; i++){ c.fillStyle = ['rgba(120,40,20,.35)', 'rgba(220,120,70,.3)', 'rgba(90,30,15,.3)'][i % 3]; c.beginPath(); c.ellipse(R2() * W, R2() * H, 10 + R2() * 50, 5 + R2() * 18, R2() * 3, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(70,20,10,.6)'; c.lineWidth = 5; c.beginPath(); c.moveTo(W * .3, H * .52); c.bezierCurveTo(W * .4, H * .5, W * .5, H * .56, W * .62, H * .53); c.stroke();   // Valles Marineris
    c.fillStyle = 'rgba(255,250,245,.85)'; c.fillRect(0, 0, W, 10); c.fillRect(0, H - 12, W, 12);   // polar caps
  });
  const mars = new THREE.Mesh(new THREE.SphereGeometry(70, 48, 32), new THREE.MeshStandardMaterial({map: mtex, roughness: .95})); mars.position.set(-150, -30, -170); g.add(mars);
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(72.5, 48, 32), new THREE.MeshBasicMaterial({color: '#ff9a6a', transparent: true, opacity: .14, side: THREE.BackSide, depthWrite: false})); atmo.position.copy(mars.position); g.add(atmo);
  const deimos = new THREE.Mesh(new THREE.DodecahedronGeometry(3, 1), new THREE.MeshStandardMaterial({color: '#b9a892', flatShading: true})); deimos.scale.set(1.3, .9, 1); deimos.position.set(140, 45, -300); g.add(deimos);
  // a red dust storm swirling far below
  const storm = CA.canvasTex(512, 512, (c, W, H) => { const gr = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W / 2); gr.addColorStop(0, 'rgba(230,120,70,.55)'); gr.addColorStop(.6, 'rgba(140,50,25,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(255,180,120,.3)'; c.lineWidth = 4; for (let i = 0; i < 9; i++){ c.beginPath(); for (let a = 0; a < 9; a += .1){ const r = 20 + a * 26 + i * 4; c.lineTo(W / 2 + Math.cos(a + i * .7) * r, H / 2 + Math.sin(a + i * .7) * r); } c.stroke(); } });
  const stormM = new THREE.Mesh(new THREE.CircleGeometry(190, 48), new THREE.MeshBasicMaterial({map: storm, transparent: true, depthWrite: false})); stormM.rotation.x = -Math.PI / 2; stormM.position.set(0, -24, -95); g.add(stormM); L.rift = stormM;
  // dusty rocks drifting round the path (never across it)
  const R = CA.rng(31), N = 520;
  const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({color: '#8a6a58', flatShading: true, roughness: .9}), N);
  rocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage); rocks.frustumCulled = false;
  const cc = new THREE.Color(), belt = rockArrays(N, R), ba = [], bd = [], bph = [], bw = [], by = [], byp = [], side = [];
  for (let i = 0; i < N; i++){
    side.push(i % 2 ? 1 : -1); ba.push(R() * Math.PI * 2); bd.push(12 + Math.sqrt(R()) * 44); bph.push(R() * 6.3); bw.push(.01 + R() * .016);
    by.push((R() - .5) * 30 + 4); byp.push(R() * 6.3); belt.s.push(.3 + Math.pow(R(), 3) * 3.6);
    rocks.setColorAt(i, cc.set(['#8a6a58', '#6b5446', '#a88a74', '#5a4438', '#9a7a62'][i % 5]));
  }
  const homeOf = (i, t, out) => { const d = bd[i] * (1 + .1 * Math.sin(t * .05 + bph[i])), a = ba[i] + t * bw[i] * side[i]; return out.set(side[i] * 105 + Math.cos(a) * d, by[i] + Math.sin(t * .2 + byp[i]) * .8, -95 + Math.sin(a) * d * 2.2); };
  belt.tick = rockField(rocks, belt, homeOf); belt.tick(0, 0);
  g.add(rocks); L.belt = belt;
  L.spin = [[mars, 'y', .01], [deimos, 'y', .05]];

  const PL = (x, y, z, r, seed = 1) => { const m = platformMesh(r, 'phobos', seed + Math.round(x * 7 + z * 3)); m.position.set(x, y, z); g.add(m); const s = {type: 'cyl', x, y, z, r, mesh: m}; L.solids.push(s); return s; };
  // ---- dust walls: crumbly red dust that only a Tidal Dash can smash
  const dustTex = CA.canvasTex(128, 128, (c, W, H) => { c.fillStyle = '#b4542e'; c.fillRect(0, 0, W, H); const R3 = CA.rng(5); for (let i = 0; i < 260; i++){ c.fillStyle = ['rgba(90,30,15,.5)', 'rgba(230,140,90,.45)', 'rgba(60,20,10,.4)'][i % 3]; c.fillRect(R3() * W, R3() * H, 2 + R3() * 6, 2 + R3() * 6); } c.strokeStyle = 'rgba(50,15,5,.55)'; c.lineWidth = 2; for (let i = 0; i < 6; i++){ c.beginPath(); let x = R3() * W, y = 0; c.moveTo(x, y); while (y < H){ x += (R3() - .5) * 20; y += 10 + R3() * 14; c.lineTo(x, y); } c.stroke(); } });
  dustTex.wrapS = dustTex.wrapT = THREE.RepeatWrapping;
  L.dustWalls = [];
  const dustWall = (cx, cz, nx, nz, half, y0, y1, label = true) => {
    const n = V3(nx, 0, nz).normalize(), t = V3(-n.z, 0, n.x), th = 1.1;
    const tex = dustTex.clone(); tex.needsUpdate = true; tex.repeat.set(half / 1.6, (y1 - y0) / 3.2);
    const grp = new THREE.Group(); grp.position.set(cx, (y0 + y1) / 2, cz); grp.rotation.y = Math.atan2(t.x, t.z) - Math.PI / 2; g.add(grp);
    const mat = new THREE.MeshStandardMaterial({map: tex, color: '#ffffff', roughness: 1, flatShading: true, emissive: '#3a1206', emissiveIntensity: .5, transparent: true, opacity: .96});
    const box = new THREE.Mesh(new THREE.BoxGeometry(half * 2, y1 - y0, th), mat); grp.add(box); outline(box, 1.02);
    const RR = CA.rng(Math.round(cx * 13 + cz * 7));
    for (let i = 0; i < 7; i++){ const b = new THREE.Mesh(new THREE.DodecahedronGeometry(.35 + RR() * .45, 0), mat); b.position.set((RR() - .5) * half * 1.8, (RR() - .5) * (y1 - y0) * .9, (RR() > .5 ? 1 : -1) * th * .45); grp.add(b); }
    const puffs = []; for (let i = 0; i < 6; i++){ const p = glowSprite('rgba(220,120,70,.35)', 2.2 + RR() * 1.5); p.position.set((RR() - .5) * half * 1.6, (RR() - .5) * (y1 - y0) * .8, 0); grp.add(p); puffs.push(p); }
    let lab = null; if (label){ lab = labelSprite('Dust wall', '#ffcf9a'); lab.position.set(cx, y1 + .6, cz); lab.scale.set(2.2, .42, 1); g.add(lab); }
    const w = {c: V3(cx, 0, cz), n, t, half, y0, y1, th, grp, lab, puffs, alive: true}; L.dustWalls.push(w); return w;
  };
  const smash = w => {
    w.alive = false; sfx('dustpop'); sfx('break');
    const at = w.c.clone().setY((w.y0 + w.y1) / 2);
    for (let i = -1; i <= 1; i++) burst(at.clone().addScaledVector(w.t, i * w.half * .6), ['#ff9a5c', '#ffcf9a', '#b4542e'][i + 1]);
    if (w.lab) w.lab.visible = false;
    CA.tween(.5, e => { w.grp.scale.set(1 + e * .4, 1 - e * .9, 1 + e * 1.5); w.grp.children.forEach(o => { if (o.material) o.material.opacity = (o.isSprite ? .35 : .96) * (1 - e); }); }, () => { w.grp.visible = false; });
    if (!L.smashed){ L.smashed = true; say([['moon', 'Smashed it! Dust walls are no match for the Tidal Dash.']]); }
  };
  // keep Abe out of dust walls unless he is dashing (then they burst)
  const wallsTick = () => {
    const pv = L.prevP || P.pos.clone();
    for (const w of L.dustWalls){
      if (!w.alive) continue;
      const rel = P.pos.clone().sub(w.c), a = rel.x * w.t.x + rel.z * w.t.z, d = rel.x * w.n.x + rel.z * w.n.z;
      const pd = (pv.x - w.c.x) * w.n.x + (pv.z - w.c.z) * w.n.z;
      if (Math.abs(a) > w.half + BODY_R || P.pos.y + 1.8 < w.y0 || P.pos.y > w.y1) continue;
      const m = w.th / 2 + BODY_R, crossed = Math.sign(d) !== Math.sign(pd) && Math.abs(pd) < m + 1.5;
      if (Math.abs(d) < m || crossed){
        if (P.dashT > 0){ smash(w); continue; }
        const sd = Math.sign(pd) || 1;
        P.pos.x += w.n.x * (sd * m - d); P.pos.z += w.n.z * (sd * m - d);
        const vn = P.vel.x * w.n.x + P.vel.z * w.n.z; if (vn * sd < 0){ P.vel.x -= w.n.x * vn; P.vel.z -= w.n.z * vn; }
        if (!w.bumped || G.t - w.bumped > 1.5){ w.bumped = G.t; sfx('bump'); if (!L.bumpTip){ L.bumpTip = true; say([['moon', 'Too solid to walk through. Press E to dash into it!']]); } }
      }
    }
    L.prevP = P.pos.clone();
  };

  // ---- 1 · Groove Fields: learn the air dash
  PL(0, 0, 0, 5, 1);
  // gap sizes (edge to edge): plain jump 4, double jump 6.5, jump + dash 7.5, the big dash gaps 12.5
  // (a tapped jump + double jump + dash reaches about 13.6; without the dash nobody gets past about 11.3)
  const G1 = PL(0, 0, -12.2, 3.2, 2);
  const G2 = PL(0, 0, -24.9, 3, 3);
  const G3 = PL(0, .4, -43.8, 3.4, 4);           // 12.5 gap: jump, double jump, then dash
  const G4 = PL(0, 0, -63.3, 3.6, 5);            // another 12.5 gap
  // ---- 2 · Dust Gates
  const D1 = PL(0, 0, -75.4, 4.5, 6);
  dustWall(0, -75.4, 0, 1, 9, -2, 5.2);          // on the ground: dash through it
  const D2 = PL(0, 0, -90.6, 3.2, 7);
  dustWall(0, -83.65, 0, 1, 6, -4, 6);           // floating over a 7.5 gap: jump, then dash through
  const D3 = PL(0, .6, -109.6, 3.4, 8);
  dustWall(0, -100, 0, 1, 6, -4, 7.4);           // over a 12.4 gap: jump, double jump, dash through
  // side trip: Mars Express, hidden behind a dust wall to the right of D2
  const RX = PL(13.3, 1, -90.6, 2.6, 9);
  dustWall(6.95, -90.6, 1, 0, 5.5, -3.5, 6.5);
  // ---- 3 · Stickney Crater: rocks round the rim of a giant crater
  const CZ = -139, CR = 20, rimAt = th => V3(-CR * Math.sin(th), .6, CZ + CR * Math.cos(th));
  const thetas = [0, .635, 1.596, 2.557, Math.PI];   // gaps: double jump, dash, dash, double jump
  const K = thetas.map((th, i) => { const p = rimAt(th); return PL(p.x, p.y, p.z, 3, 10 + i); });
  // the crater itself: a deep bowl far below the floating rim rocks
  const bowlPts = []; for (let i = 0; i <= 14; i++){ const u = i / 14; bowlPts.push(new THREE.Vector2(.1 + u * 26, -22 + Math.pow(u, 1.6) * 12)); }
  bowlPts.push(new THREE.Vector2(29, -9.5), new THREE.Vector2(33, -12.5));
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlPts, 40), new THREE.MeshStandardMaterial({color: '#6b5a4c', roughness: 1, flatShading: true, side: THREE.DoubleSide})); bowl.position.set(0, 0, CZ); g.add(bowl);
  const rimRing = new THREE.Mesh(new THREE.TorusGeometry(27.5, 1.2, 6, 48), new THREE.MeshStandardMaterial({color: '#8a7462', roughness: 1, flatShading: true})); rimRing.rotation.x = Math.PI / 2; rimRing.position.set(0, -10, CZ); g.add(rimRing);
  { const lab = labelSprite('Stickney crater', '#ffcf9a'); lab.position.set(0, 5.5, CZ); lab.scale.set(4, .75, 1); g.add(lab); }
  // the dusty cave inside the crater: a ledge with a rock arch, sealed by a dust wall
  const cave = PL(-10.2, .6, -139.5, 2.8, 20);
  { const archM = new THREE.MeshStandardMaterial({color: '#5e5046', roughness: 1, flatShading: true});
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.1, .7, 6, 10, Math.PI), archM); arch.position.set(-10.2, .6, -139.5); arch.rotation.y = Math.PI / 2; g.add(arch); outline(arch, 1.03);
    const back = new THREE.Mesh(new THREE.DodecahedronGeometry(2.2, 0), archM); back.scale.set(.6, 1.1, 1.2); back.position.set(-7.6, 1.6, -139.5); g.add(back); }
  dustWall(-15, -139.5, 1, 0, 4.5, -3, 5.4, false);
  // ---- 4 · The Storm Ring
  const E0 = PL(0, .6, -169, 3, 21);
  const ARENA = V3(0, .6, -185);
  PL(ARENA.x, ARENA.y, ARENA.z, 10, 22);
  PL(0, .6, -200, 2.8, 23);                       // the beacon rock, a small hop behind the arena

  const beacon = (x, y, z, lit) => {
    const b = new THREE.Group(); b.position.set(x, y, z);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(.16, .26, 2.4, 6), new THREE.MeshStandardMaterial({color: '#c9d2dc', metalness: .6, roughness: .35, flatShading: true})); post.position.y = 1.2; b.add(post); outline(post, 1.08);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.42, 0), new THREE.MeshStandardMaterial({color: lit ? '#7df9ff' : '#4a5160', emissive: lit ? '#2bd5ff' : '#000', emissiveIntensity: 1.2, flatShading: true})); gem.position.y = 2.75; b.add(gem);
    const gl = glowSprite('rgba(125,249,255,.9)', 3.2); gl.position.y = 2.75; gl.visible = lit; b.add(gl);
    const fx = particles(b, 26, {color: lit ? '#7df9ff' : '#8a93a3', life: 2.6, size: .16, alpha: lit ? .95 : .5, add: true, spawn: sp => { const a = Math.random() * Math.PI * 2, r = .35 + Math.random() * .75; sp.position.set(Math.cos(a) * r, 1.6 + Math.random() * 1.4, Math.sin(a) * r); sp.userData.v.set(-Math.sin(a) * .25, .45 + Math.random() * .4, Math.cos(a) * .25); }});
    g.add(b); const bc = {b, gem, gl, fx}; (L.beacons = L.beacons || []).push(bc); return bc;
  };
  beacon(-2.6, 0, 1.2, true);
  L.goal = beacon(0, .6, -200, false); L.goalPos = V3(0, .6, -200);

  // stardust: on the rocks and along the easy jumps (all of it can be reached both ways)
  const dustGeo = new THREE.OctahedronGeometry(.17, 0), dustMat = new THREE.MeshBasicMaterial({color: '#7df9ff'});
  const addDust = (x, y, z) => { const d = new THREE.Mesh(dustGeo, dustMat); d.position.set(x, y + .9, z); g.add(d); d.add(glowSprite('rgba(125,249,255,.55)', .9)); L.dust.push({m: d, got: false}); };
  const onRock = (s, n, rr = .55) => { for (let i = 0; i < n; i++){ const a = i / n * Math.PI * 2 + .5; addDust(s.x + Math.cos(a) * s.r * rr, s.y, s.z + Math.sin(a) * s.r * rr); } };
  addDust(0, 0, -2.5); addDust(0, 0, -4.2); addDust(0, .9, -7); addDust(0, 0, -12.2);
  addDust(0, 1.2, -18.6); addDust(0, 0, -24.9);
  onRock(G3, 3); onRock(G4, 3);
  addDust(-2, 0, -73); addDust(2, 0, -73); addDust(0, 0, -78);
  onRock(D2, 3); onRock(D3, 3);
  for (const s of K) addDust(s.x, s.y, s.z);
  onRock(K[2], 2, .6); addDust(-10.2, .6, -140.8);
  onRock(E0, 2);
  for (let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2 + .4; addDust(ARENA.x + Math.cos(a) * 7.6, ARENA.y, ARENA.z + Math.sin(a) * 7.6); }
  addDust(13.3, 1, -91.8);
  L.dustTotal = L.dust.length;

  // secrets: a Phobos rock sample in the crater cave, and Mars Express behind the side dust wall
  const sample = new THREE.Mesh(new THREE.DodecahedronGeometry(.42, 0), new THREE.MeshStandardMaterial({color: '#3d3833', roughness: .9, emissive: '#2a1a10', emissiveIntensity: .6, flatShading: true}));
  sample.position.set(-9.6, 1.6, -139.5); sample.add(glowSprite('rgba(255,200,150,.8)', 2.2)); g.add(sample);
  L.secrets.push({kind: 'shard', m: sample, r: 1.4, got: false});
  L.shardLine = ['moon', 'A Phobos rock sample! Phobos is one of the darkest things in the solar system. Did it come from Mars, or is it a captured asteroid? Scientists still wonder.'];
  const mex = spacecraftModel('mex'); mex.scale.setScalar(.75); mex.position.set(13.3, 3.4, -90.6); mex.rotation.y = -.5; g.add(mex);
  mex.add(glowSprite('rgba(255,214,120,.55)', 3));
  L.secrets.push({kind: 'relic', m: mex, r: 2.4, got: false, title: 'Mars Express', text: 'The European Space Agency\'s Mars Express launched in June 2003 and arrived at Mars on Christmas Day 2003. In December 2013 it swooped just 45 km above Phobos, its closest pass ever, and it has taken some of the sharpest pictures of the little moon.'});

  // Phobos, held in a column of swirling dust in the middle of the Storm Ring
  const phobos = gameChar('phobos'); phobos.root.position.copy(ARENA); phobos.root.scale.setScalar(4.2); g.add(phobos.root); L.captive = phobos;
  const cage = new THREE.Group(); cage.position.copy(ARENA); g.add(cage); L.cage = cage;
  const colM = new THREE.MeshBasicMaterial({color: '#c8643a', transparent: true, opacity: .32, depthWrite: false, side: THREE.DoubleSide});
  for (let i = 0; i < 3; i++){ const c = new THREE.Mesh(new THREE.CylinderGeometry(2.1 + i * .25, 1.6 + i * .3, 4.6, 14, 1, true), colM); c.position.y = 2.3; cage.add(c); }
  L.colPuffs = []; for (let i = 0; i < 14; i++){ const p = glowSprite('rgba(220,120,70,.5)', 1.6); cage.add(p); L.colPuffs.push([p, Math.random() * 6.3, Math.random() * 4.4, .9 + Math.random() * .9]); }
  L.cageSolid = {type: 'cyl', x: ARENA.x, y: ARENA.y + 4.6, z: ARENA.z, r: 2.2, bottom: ARENA.y}; L.solids.push(L.cageSolid);
  // the storm ring round the arena
  const ring = new THREE.Group(); ring.position.copy(ARENA); g.add(ring); L.stormRing = ring;
  for (let i = 0; i < 40; i++){ const a = i / 40 * Math.PI * 2, p = glowSprite('rgba(200,100,60,.45)', 3 + (i % 3)); p.position.set(Math.cos(a) * 14, 1 + (i % 4) * 1.6, Math.sin(a) * 14); ring.add(p); }
  // three dust devils whirling round Phobos
  const devilM = new THREE.MeshStandardMaterial({color: '#c8643a', emissive: '#5a1a08', emissiveIntensity: .6, transparent: true, opacity: .62, depthWrite: false, side: THREE.DoubleSide, flatShading: true});
  L.devils = [0, 1, 2].map(i => {
    const d = new THREE.Group(); g.add(d);
    for (let k = 0; k < 4; k++){ const c = new THREE.Mesh(new THREE.ConeGeometry(.5 + k * .38, 1.3, 9, 1, true), devilM); c.rotation.x = Math.PI; c.position.y = .7 + k * 1.05; d.add(c); }
    const puffs = []; for (let k = 0; k < 8; k++){ const p = glowSprite('rgba(230,140,90,.45)', 1.2); d.add(p); puffs.push(p); }
    const eye = glowSprite('rgba(255,210,59,.9)', .7); eye.position.y = 3.3; d.add(eye);
    return {g: d, puffs, ang: i * 2.1, sp: [.42, -.55, .62][i], rad: 6.2, ph: i * 1.3, alive: true, hitT: 0};
  });
  L.popped = 0;
  const devilAt = (d, t) => { const rad = 5.6 + Math.sin(t * .7 + d.ph) * 1.6; d.g.position.set(ARENA.x + Math.cos(d.ang) * rad, ARENA.y, ARENA.z + Math.sin(d.ang) * rad); };
  L.devils.forEach(d => devilAt(d, 0));
  L.warden = rogueWarden(DUSTY); L.warden.position.set(0, 14, -207); g.add(L.warden);
  const cloak = new THREE.Group(); L.warden.add(cloak); L.cloak = cloak;
  for (let i = 0; i < 18; i++){ const a = i / 18 * Math.PI * 2, p = glowSprite('rgba(200,100,60,.4)', 4); p.position.set(Math.cos(a) * 6.5, Math.sin(i * 1.7) * 2, Math.sin(a) * 6.5); cloak.add(p); }
  L.palFlank = () => P.pos.z < -174 && !ui.freed;

  const Wd = o => () => L.warden.position.clone().add(V3(...o));
  L.cine = {shots: [
      {dur: 3.6, pos: [16, 9, 12], tgt: [-60, 0, -120], line: ['pluto', 'Look, Abe! Mars! And its little moon Phobos is in trouble!']},
      {dur: 3.2, pos: [7, 7, -169], tgt: [0, 3, -185], line: ['phobos', 'Help! I\'m Phobos! The Dust-Lurker trapped me in this dust storm!']},
      {dur: 4.2, pos: Wd([3, -1.2, 13]), tgt: Wd([0, -.3, 0]), line: ['rogue', 'Phobos is falling towards Mars anyway. Let the dust have it!']},
      {dur: 3.4, pos: 'game', tgt: 'game', line: ['moon', 'Phobos shared the Tidal Dash before the storm closed in. Press E to dash!']}],
    after: [['', 'Level 4: Grooved Sky: rescue Phobos from the Rogue Dust-Lurker.']]};
  L.freeCine = {shots: [
      {dur: 4, pos: Wd([-3, -1.2, 13]), tgt: Wd([0, -.3, 0]), line: ['rogue', 'My dust devils, gone? The Council will not like this!']},
      {dur: 2.6, pos: 'game', tgt: 'game', line: ['phobos', 'The storm is gone! Thank you, Abe and Moon!']}], after: []};
  const zone = (z, lines) => L.zones.push({z, lines, done: false});
  zone(-17, [['moon', 'That next gap is huge! Jump, jump again, then press E to dash across.'], ['moon', 'You get one dash in each jump. Land to get it back.']]);
  zone(-50, [['pluto', 'Phobos goes all the way round Mars three times every day!']]);
  zone(-68, [['moon', 'A red dust wall! Run at it and press E to dash straight through.']]);
  zone(-78, [['moon', 'This one floats over a gap. Jump, then dash through the dust!']]);
  zone(-89, [['moon', 'The next gap is wide AND dusty. Jump, jump again, then dash!'], ['vesta', 'Those long grooves on Phobos might be stretch marks from Mars pulling on it.']]);
  zone(-114, [['moon', 'Stickney crater! It is about 9 km wide, nearly half as wide as Phobos.'], ['ceres', 'I can see something glinting inside the crater…']]);
  zone(-166, [['moon', 'The Dust-Lurker spins up dust devils. Dash right through them to blow them away!'], ['moon', 'Bump into one without dashing and it will push you back.']]);
  L.speak = {abe: 'Abe', moon: 'Moon', pluto: 'Pluto', ceres: 'Ceres', vesta: 'Vesta', phobos: 'Phobos', rogue: 'Rogue Dust-Lurker'};
  L.intro = 'Level 4: Grooved Sky';
  L.tips = ['Tip: the Phobos rock sample is in a dusty cave inside Stickney crater. From the rock on the far left of the rim, jump towards the middle and dash through the dust.', 'Tip: Mars Express hides to the right of the rock just after the floating dust gate. Jump at the side dust wall and dash through it.'];
  L.startPals = ['pluto', 'ceres', 'vesta'];
  L.magMode = () => (P.grounded || !P.dashUsed) ? ['Tidal Dash ready', '#ff9a5c'] : ['Dash used: land to recharge', '#9aa3b2'];

  L.tick = (dt, t) => {
    wallsTick();
    { const cp = camPos(); for (const w of L.dustWalls) if (w.alive){ const rx = cp.x - w.c.x, rz = cp.z - w.c.z; w.grp.visible = !(Math.abs(rx * w.n.x + rz * w.n.z) < 1.6 && Math.abs(rx * w.t.x + rz * w.t.z) < w.half + 1 && cp.y < w.y1 + 1); } }   // never leave the camera inside a wall
    for (const w of L.dustWalls) if (w.alive) w.puffs.forEach((p, i) => { p.position.y += Math.sin(t * 1.3 + i) * .004; p.material.rotation = t * .2 + i; });
    // the dust column round Phobos swirls
    L.cage.rotation.y += dt * 1.4;
    for (const c of L.colPuffs){ c[1] += dt * 2.2; c[0].position.set(Math.cos(c[1]) * 2.3, c[2] + Math.sin(t * 2 + c[1]) * .3, Math.sin(c[1]) * 2.3); }
    L.stormRing.rotation.y += dt * (ui.freed ? .1 : .5);
    if (L.captive && !ui.freed) L.captive.root.position.y = ARENA.y + Math.sin(t * 1.5) * .15;
    // dust devils
    for (const d of L.devils){
      if (!d.alive) continue;
      d.ang += dt * d.sp; devilAt(d, t);
      d.g.children.forEach((c, k) => { if (c.isMesh) c.rotation.y += dt * (5 + k); });
      d.puffs.forEach((p, k) => { const a = t * 5 + k * .8; p.position.set(Math.cos(a) * (.6 + k * .18), .4 + k * .45, Math.sin(a) * (.6 + k * .18)); });
      d.hitT = Math.max(0, d.hitT - dt);
      const dx = P.pos.x - d.g.position.x, dz = P.pos.z - d.g.position.z, dd = Math.hypot(dx, dz);
      if (dd < (P.dashT > 0 ? 2 : 1.5) && P.pos.y < ARENA.y + 4.2 && !(P.catchT > 0)){
        if (P.dashT > 0){
          d.alive = false; L.popped++; sfx('dustpop'); burst(d.g.position.clone().add(V3(0, 1.5, 0)), '#ff9a5c'); burst(d.g.position.clone().add(V3(0, 3, 0)), '#ffcf9a');
          CA.tween(.45, e => d.g.scale.set(1 + e, Math.max(.01, 1 - e), 1 + e), () => { d.g.visible = false; });
          if (L.popped >= 3) freeFriend();
          else say([['moon', L.popped === 1 ? 'Whoosh! One dust devil gone. Two more!' : 'Only one dust devil left!']]);
        } else if (d.hitT <= 0){
          d.hitT = .8; const ux = dx / (dd || 1), uz = dz / (dd || 1);
          P.vel.set(ux * 9, 6, uz * 9); P.grounded = null; P.knock = .45; abe.jump = 1; sfx('bump'); burst(P.pos.clone().add(V3(0, 1, 0)), '#c8643a');
        }
      }
    }
    if (!ui.freed){
      L.warden.position.set(Math.sin(t * .35) * 5, 14 + Math.sin(t * .8) * 1.2, -207);
      L.cloak.rotation.y += dt * .8;
    } else if (L.warden.visible){ L.warden.position.y += dt * 7; L.warden.position.z -= dt * 9; if (L.warden.position.y > 70) L.warden.visible = false; }
  };
  L.onFree = () => {
    ui.freedAt = G.t;
    L.cageSolid.off = true; burst(ARENA.clone().add(V3(0, 2, 0)), '#ffcf9a');
    CA.tween(.9, e => { L.cage.scale.set(1 + e * 1.5, Math.max(.01, 1 - e), 1 + e * 1.5); L.stormRing.scale.setScalar(1 + e * .8); L.stormRing.children.forEach(p => p.material.opacity = .45 * (1 - e)); }, () => { L.cage.visible = false; L.stormRing.visible = false; });
    CA.tween(.8, e => L.cloak.scale.setScalar(Math.max(.01, 1 - e)));
    L.captive.jump = 1;
  };
  L.rescue = {key: 'phobos', name: 'Phobos', power: 'Tidal Dash', how: 'Press E to dash: on the ground any time, or once in every jump. Dash right through red dust walls!',
    join: [['phobos', 'Mars pulls on me with its tides, and now you can zoom like me. Keep the Tidal Dash!'], ['moon', 'The Starlight Beacon is on the little rock behind Phobos. Hop over and let\'s go home!']],
    draw: drawPhobos, facts: [
      ['Round Mars three times a day', 'Phobos whips round Mars about three times every day. Seen from Mars, it rises in the west and sets in the east!'],
      ['A giant crater', 'Stickney crater is about 9 km wide, nearly half as wide as Phobos itself. Phobos is only about 22 km across.'],
      ['Slowly falling', 'Phobos gets about 1.8 metres closer to Mars every 100 years. In 30 to 50 million years it may crash into Mars or break up into a ring.']
    ]};
  return L;
}
// Phobos: a dark grey potato with long grooves and the giant Stickney crater, close to Mars
function drawPhobos(g, t){
  const cx = 270, cy = 255;
  // Mars, big, in the corner
  const mg = g.createRadialGradient(40, 520, 20, 40, 520, 260); mg.addColorStop(0, '#e07a4a'); mg.addColorStop(1, '#8a2e14');
  g.fillStyle = mg; g.beginPath(); g.arc(40, 540, 250, 0, 7); g.fill();
  // the orbit, slowly spiralling in
  g.strokeStyle = 'rgba(255,207,154,.5)'; g.setLineDash([6, 8]); g.lineWidth = 2; g.beginPath(); g.ellipse(40, 540, 420, 400, 0, -1.25, -.15); g.stroke(); g.setLineDash([]);
  g.save(); g.translate(cx, cy); g.rotate(-.25 + Math.sin(t * .8) * .04);
  g.beginPath(); g.ellipse(0, 0, 150, 108, 0, 0, 7); g.closePath(); g.save(); g.clip();
  const pg = g.createRadialGradient(-50, -40, 10, 0, 0, 170); pg.addColorStop(0, '#8d8378'); pg.addColorStop(1, '#3e3832');
  g.fillStyle = pg; g.fillRect(-160, -120, 320, 240);
  g.strokeStyle = 'rgba(30,25,20,.55)'; g.lineWidth = 3;
  for (let i = -6; i <= 6; i++){ g.beginPath(); g.moveTo(-170, i * 16 - 30); g.lineTo(170, i * 16 + 20); g.stroke(); }    // grooves
  g.fillStyle = 'rgba(30,25,20,.6)'; g.beginPath(); g.ellipse(70, 20, 52, 44, 0, 0, 7); g.fill();                     // Stickney
  g.fillStyle = 'rgba(160,150,140,.35)'; g.beginPath(); g.ellipse(62, 12, 40, 32, 0, 0, 7); g.fill();
  for (const [x, y, r] of [[-80, -30, 10], [-40, 40, 8], [10, -60, 7], [-100, 30, 6]]){ g.fillStyle = 'rgba(30,25,20,.5)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.restore(); g.restore();
  g.font = '600 19px Fredoka, sans-serif'; g.textAlign = 'center';
  g.fillStyle = '#ffcf9a'; g.fillText('Stickney crater', cx + 90, cy - 70);
  g.fillStyle = '#eaf6ff'; g.fillText('long grooves', cx - 110, cy - 120);
  g.fillStyle = '#ffcf9a'; g.fillText('Mars', 90, 470);
  g.fillStyle = '#eaf6ff'; g.fillText('spiralling in, 1.8 m every 100 years', cx, cy + 165);
}

function rogueWarden(look = BROWN){
  // a Rogue Planet: a round world with an angry face, cracks that glow, a crown of spikes and stuff boiling off it
  const g = new THREE.Group(), R = 3.6;
  const skin = CA.canvasTex(512, 256, (c, W, H) => {
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, look.skin[0]); gr.addColorStop(.5, look.skin[1]); gr.addColorStop(1, look.skin[0]); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 10){ c.fillStyle = look.skin[2].replace('%r', look.skin[3] + (y * 7) % 60).replace('%g', look.skin[4] + (y * 3) % 30); c.beginPath(); for (let x = 0; x <= W; x += 16) c.lineTo(x, y + Math.sin(x * .03 + y) * 4); c.lineTo(W, y + 6); c.lineTo(0, y + 6); c.fill(); }
  });
  const glow = CA.canvasTex(512, 256, (c, W, H) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.strokeStyle = look.crack; c.lineCap = 'round';
    const Rr = CA.rng(91);
    for (let k = 0; k < 30; k++){ let x = Rr() * W, y = Rr() * H; c.lineWidth = 1.5 + Rr() * 3; c.beginPath(); c.moveTo(x, y); for (let q = 0; q < 6; q++){ x += (Rr() - .5) * 60; y += (Rr() - .5) * 40; c.lineTo(x, y); } c.stroke(); }
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 40), new THREE.MeshStandardMaterial({map: skin, emissiveMap: glow, emissive: look.emissive, emissiveIntensity: 1.2, roughness: look.metal ? .35 : look.frost ? .35 : .8, metalness: look.metal ? .6 : look.frost ? .2 : 0}));
  g.add(body); outline(body, 1.035); g.userData.body = body;
  // a thin hot rim so he reads as a round ball against space
  const rim = new THREE.Mesh(new THREE.SphereGeometry(R * 1.06, 48, 32), new THREE.MeshBasicMaterial({color: look.rim, transparent: true, opacity: .22, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending})); g.add(rim);
  const face = new THREE.Group(); g.add(face);                                  // the face sits on the front of the sphere (+z faces Abe)
  const on = (x, y, lift = .05) => { const z = Math.sqrt(Math.max(.2, R * R - x * x - y * y)) + lift; return V3(x, y, z); };
  const ink = new THREE.MeshBasicMaterial({color: '#05070c'});
  for (const sx of [-1, 1]){
    const sock = new THREE.Mesh(new THREE.CircleGeometry(.78, 24), ink); sock.scale.set(1.25, .62, 1); sock.position.copy(on(sx * 1.25, .55, .12)); sock.lookAt(sock.position.clone().multiplyScalar(2)); sock.rotateZ(sx * .32); face.add(sock);
    const eye = new THREE.Mesh(new THREE.CircleGeometry(.62, 24), new THREE.MeshBasicMaterial({color: look.eye})); eye.scale.set(1.25, .5, 1); eye.position.copy(on(sx * 1.25, .52, .16)); eye.lookAt(eye.position.clone().multiplyScalar(2)); eye.rotateZ(sx * .32); face.add(eye);
    const pup = new THREE.Mesh(new THREE.CircleGeometry(.2, 12), ink); pup.scale.set(.45, 1.5, 1); pup.position.copy(on(sx * 1.12, .5, .2)); pup.lookAt(pup.position.clone().multiplyScalar(2)); face.add(pup);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(1.8, .36, .4), ink); brow.position.copy(on(sx * 1.2, 1.32, .14)); brow.lookAt(brow.position.clone().multiplyScalar(2)); brow.rotateZ(sx * .48); face.add(brow);
  }
  // the mouth is a crescent wrapped onto the ball's surface (so it never floats in front of it),
  // with a row of jagged teeth hanging from the upper lip and two fangs rising from the lower lip
  const MY = -.9, lip = (t, c) => .15 * ((1 - t) * (1 - t) + t * t) + 2 * t * (1 - t) * c;   // a lip's height at t in 0..1 (c = curve)
  const mouthShape = new THREE.Shape(); mouthShape.moveTo(-1.6, .15); mouthShape.quadraticCurveTo(0, -1.25, 1.6, .15); mouthShape.quadraticCurveTo(0, -.45, -1.6, .15);
  const mg = new THREE.ShapeGeometry(mouthShape, 20), mp = mg.attributes.position;
  for (let i = 0; i < mp.count; i++){ const q = on(mp.getX(i), mp.getY(i) + MY, .1); mp.setXYZ(i, q.x, q.y, q.z); }
  mg.computeVertexNormals();
  const mouth = new THREE.Mesh(mg, new THREE.MeshBasicMaterial({color: '#2a0306', side: THREE.DoubleSide})); face.add(mouth);
  const toothM = new THREE.MeshBasicMaterial({color: '#f4ead2'});
  const tooth = (x, top, len, w, up) => {
    const tt = new THREE.Mesh(new THREE.ConeGeometry(w, len, 4), toothM);
    const base = on(x, top, .14), n = base.clone().normalize();
    tt.position.copy(on(x, top + (up ? len / 2 : -len / 2), .14));
    // point straight down (or up), sitting flat against the face
    tt.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(0, up ? 1 : -1, 0)); tt.position.addScaledVector(n, .02); face.add(tt);
  };
  for (let k = -3; k <= 3; k++){ const x = k * .38, t = (x + 1.6) / 3.2; tooth(x, MY + lip(t, -.45) + .02, .34 - Math.abs(k) * .03, .12, false); }
  for (const x of [-.57, .57]){ const t = (x + 1.6) / 3.2; tooth(x, MY + lip(t, -1.25) - .02, .34, .1, true); }
  const spikeM = new THREE.MeshStandardMaterial({color: look.spike, flatShading: true, roughness: .6, emissive: look.spikeE}), tipM = new THREE.MeshBasicMaterial({color: look.tip});
  for (let k = 0; k < 9; k++){
    const a = k / 9 * Math.PI * 2, sp = new THREE.Group(); const dir = V3(Math.cos(a) * .55, .85, Math.sin(a) * .55).normalize();
    sp.position.copy(dir.clone().multiplyScalar(R * .9)); sp.quaternion.setFromUnitVectors(V3(0, 1, 0), dir);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.42, 1.9 + (k % 2) * .7, 5), spikeM); cone.position.y = .9; sp.add(cone); outline(cone, 1.08);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.12, .45, 5), tipM); tip.position.y = 1.85 + (k % 2) * .35; sp.add(tip);
    g.add(sp);
  }
  const ring = new THREE.Group(); ring.rotation.set(.45, 0, .2); g.add(ring); g.userData.ring = ring;
  const Rr = CA.rng(93), rockM = new THREE.MeshStandardMaterial({color: look.rock, flatShading: true, emissive: look.rockE, emissiveIntensity: .8});
  for (let k = 0; k < 26; k++){ const a = k / 26 * Math.PI * 2 + Rr() * .2, r = R * 1.75 + Rr() * .8; const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(.18 + Rr() * .32, 0), rockM); rk.position.set(Math.cos(a) * r, (Rr() - .5) * .5, Math.sin(a) * r); ring.add(rk); }
  // fire: brown flames rolling off the surface, plus bright orange embers
  const fromSurface = (sp, speed) => { const d = V3(Math.random() - .5, Math.random() - .3, Math.random() - .5).normalize(); sp.position.copy(d).multiplyScalar(R * .98); sp.userData.v.copy(d).multiplyScalar(speed * (.6 + Math.random() * .8)).add(V3(0, .5, 0)); };
  const flames = particles(g, 70, {color: look.fire[0], life: 1.8, size: 1.5, grow: true, alpha: .8, spawn: sp => fromSurface(sp, 1.2)});
  const hot = particles(g, 50, {color: look.fire[1], life: 1.1, size: .9, grow: true, alpha: .9, add: true, spawn: sp => fromSurface(sp, 1.6)});
  const embers = particles(g, 40, {color: look.fire[2], life: 2.4, size: .22, alpha: 1, add: true, spawn: sp => fromSurface(sp, 3.2)});
  g.userData.fx = dt => { flames.update(dt); hot.update(dt); embers.update(dt); };
  // (no name label: the Rogues are introduced in the "Treasures and what's next" screen instead)
  return g;
}
function newHorizons(){
  // low-poly New Horizons: a gold, triangular body, a big white dish and a black power unit on a boom
  const s = new THREE.Group();
  const foil = new THREE.MeshStandardMaterial({color: '#d6aa4a', metalness: .7, roughness: .35, emissive: '#3a2a08', emissiveIntensity: .35, flatShading: true});
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .5, 3), foil); s.add(body); outline(body, 1.06);
  const pts = []; for (let i = 0; i <= 8; i++){ const r = i / 8 * .9; pts.push(new THREE.Vector2(r, r * r * .45)); }
  const dish = new THREE.Mesh(new THREE.LatheGeometry(pts, 18), new THREE.MeshStandardMaterial({color: '#f2f3f5', side: THREE.DoubleSide, roughness: .4, flatShading: true})); dish.position.y = .28; s.add(dish);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .9, 5), new THREE.MeshStandardMaterial({color: '#777'})); boom.rotation.z = Math.PI / 2; boom.position.set(.75, -.05, 0); s.add(boom);
  const rtg = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .55, 8), new THREE.MeshStandardMaterial({color: '#25272c', flatShading: true})); rtg.rotation.z = Math.PI / 2; rtg.position.set(1.3, -.05, 0); s.add(rtg);
  { const gl = glowSprite('rgba(255,214,120,.55)', 3); gl.position.set(0, .2, 0); s.add(gl); }
  return s;
}

/* ---------------- level control ---------------- */
/* ================= Bonus level: the CubeSat Lab =================
   No timer and nothing to fall off.
   Guided build (first time): a 1U CubeSat with 4 boards. Moon floats ahead to each part in turn; Abe picks it up
   (E / Use), carries it to the workbench and fits it. Then it is tested in the vacuum chamber, loaded into the
   deployer, and a short film shows it popping out into orbit and doing its job.
   Free build (after the first launch): choose 1U, 2U or 3U and fit any parts you like. Moon only speaks up when a
   part is already on board, when there is no room, or when something the CubeSat needs is missing.
   Parts follow NASA Space Place's CubeSat Builder: computer, power (battery + solar panels), communications
   (radio + antenna), steering (reaction wheels), navigation (star tracker) and payload. */
const LAB = {n: 0, sector: 'CubeSat Lab', bonus: true, mode: 0};   // mode 0 = guided 1U; 1, 2, 3 = free build of that many units
const LAB_PARTS = {
  frame:    {name: 'Frame', fact: ['moon', "The frame is the CubeSat's skeleton. A 1U frame is a cube about 10 centimetres on each side."]},
  computer: {name: 'Flight computer', board: 1, fact: ['moon', 'The flight computer is the brain. It controls the CubeSat and stores its data.']},
  battery:  {name: 'Battery', board: 1, fact: ['moon', "The battery stores power, so the CubeSat keeps working in Earth's shadow, where there is no sunlight."]},
  radio:    {name: 'Radio', board: 1, fact: ['moon', 'The radio lets the CubeSat talk to people on the ground.']},
  wheels:   {name: 'Reaction wheels', board: 1, big: 1, fact: ['moon', 'Reaction wheels steer the CubeSat. When a wheel spins one way, the CubeSat turns the other way!']},
  star:     {name: 'Star tracker', board: 1, big: 1, fact: ['moon', 'The star tracker sits on top, on the sunny side. It looks at the stars to work out which way the CubeSat is pointing.']},
  camera:   {name: 'Camera', payload: 1, fact: ['moon', 'The camera is our payload, the job this CubeSat does. It goes on the bottom, facing Earth, to take pictures.']},
  sensor:   {name: 'Weather sensor', payload: 1, fact: ['moon', 'The weather sensor is our payload, the job this CubeSat does. It faces Earth to measure rain and clouds.']},
  sar:      {name: 'Radar (SAR)', lc: 'radar (SAR)', board: 1, big: 1, mission: 1, needU: 2, fact: ['moon', 'SAR means Synthetic Aperture Radar. It sends radio pulses down to Earth and listens for the echoes, so it can see through clouds and even at night!']},
  labchip:  {name: 'Lab on a Chip', lc: 'Lab on a Chip', board: 1, big: 1, mission: 1, fact: ['moon', 'A Lab on a Chip is a tiny science lab, smaller than your hand. It can study living things, like bacteria, in space.']},
  solar:    {name: 'Solar panels', fact: ['moon', 'Solar panels on the sides turn sunlight into electricity. A small 1U CubeSat keeps its panels flat on its body.']},
  wings:    {name: 'Solar wings', big: 1, fact: ['moon', 'Solar wings fold out in space to catch extra sunlight. Bigger CubeSats need more power, so they use these.']},
  antenna:  {name: 'Antenna', fact: ['moon', 'The antenna sends the radio messages. It springs open in space, like a tape measure!']}
};
// how many of one part can go on: extra batteries give more power, two cameras can share the payload board
const lcn = k => LAB_PARTS[k].lc || LAB_PARTS[k].name.toLowerCase();   // part name inside a sentence
const andList = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1];
const LAB_MAX = {battery: 3, camera: 2};
const LAB_JOB = {camera: 'take pictures of Earth', sensor: 'measure rain and clouds', sar: 'map Earth with radar (even through clouds and at night)', labchip: 'run tiny biology experiments'};
const LAB_GUIDED = ['frame', 'computer', 'battery', 'radio', 'payload', 'solar', 'antenna'];
const LAB_NEEDS = [['computer', 'a flight computer'], ['battery', 'a battery'], ['radio', 'a radio'], ['antenna', 'an antenna']];
const LAB_SCALE = {1: 1.15, 2: .85, 3: .68}, LAB_CARRY = {1: .85, 2: .62, 3: .48}, LAB_DEP = .82;
const labH = U => 1.06 * U;

function labMat(color, o = {}){ return new THREE.MeshStandardMaterial(Object.assign({color, roughness: .6, metalness: .1}, o)); }
let labTex = null;
function labTextures(){
  if (labTex) return labTex;
  const pcb = (col, seed) => CA.canvasTex(256, 256, (c, W, H) => {
    c.fillStyle = col; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,220,120,.55)'; c.lineWidth = 3;
    const R = CA.rng(seed);
    for (let i = 0; i < 22; i++){ let x = R() * W, y = R() * H; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 3; k++){ if (k % 2) y += (R() - .5) * 120; else x += (R() - .5) * 120; c.lineTo(x, y); } c.stroke(); }
    c.fillStyle = 'rgba(255,215,90,.9)'; for (let i = 0; i < 30; i++){ c.beginPath(); c.arc(R() * W, R() * H, 4, 0, 7); c.fill(); }
    c.strokeStyle = '#d9b44a'; c.lineWidth = 8; c.strokeRect(4, 4, W - 8, H - 8);
  });
  const cells = (rows) => CA.canvasTex(256, 64 * rows + 16, (c, W, H) => {
    c.fillStyle = '#c9ced8'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 2; i++) for (let j = 0; j < rows; j++){ const x = 10 + i * 120, y = 8 + j * 64; const g = c.createLinearGradient(x, y, x + 116, y + 58); g.addColorStop(0, '#16235e'); g.addColorStop(1, '#2d4cb8'); c.fillStyle = g; c.fillRect(x, y, 116, 58); c.strokeStyle = 'rgba(200,220,255,.35)'; c.lineWidth = 1; for (let k = 1; k < 6; k++){ c.beginPath(); c.moveTo(x + k * 19, y); c.lineTo(x + k * 19, y + 58); c.stroke(); } }
  });
  labTex = {
    green: pcb('#1f7a3a', 3), orange: pcb('#8a5a14', 15), blue: pcb('#1d4f9a', 5), purple: pcb('#5a2f8f', 7), red: pcb('#8f2f2f', 9), teal: pcb('#1d7a7a', 11), dark: pcb('#2a2f3a', 13),
    solar: [null, cells(4), cells(8), cells(12)],
    floor: CA.canvasTex(512, 512, (c, W, H) => {
      c.fillStyle = '#d7dde6'; c.fillRect(0, 0, W, H); c.strokeStyle = '#b6bfcc'; c.lineWidth = 3;
      for (let i = 0; i <= 8; i++){ c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, H); c.stroke(); c.beginPath(); c.moveTo(0, i * 64); c.lineTo(W, i * 64); c.stroke(); }
    }),
    wall: CA.canvasTex(1024, 256, (c, W, H) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#eef3fa'); g.addColorStop(1, '#c4cfdd'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#9fb0c6'; c.lineWidth = 4; for (let i = 0; i < 8; i++) c.strokeRect(i * 128 + 6, 20, 116, 200);
      c.fillStyle = '#2bd5ff'; c.fillRect(0, 236, W, 8); c.fillStyle = '#ffd23f'; c.fillRect(0, 10, W, 4);
    })
  };
  for (const k of ['floor', 'wall']){ labTex[k].wrapS = labTex[k].wrapT = THREE.RepeatWrapping; }
  labTex.floor.repeat.set(6, 6); labTex.wall.repeat.set(5, 1);
  return labTex;
}
const LAB_SILVER = () => labMat('#c9ced8', {metalness: .85, roughness: .25});
// one circuit board (fits inside the 1U frame), with its stacking header along one edge
function labBoard(tex, extra){
  const g = new THREE.Group(), T = labTextures(), edge = labMat('#1b5e2e');
  const b = new THREE.Mesh(new THREE.BoxGeometry(.82, .045, .82), [edge, edge, labMat('#fff', {map: T[tex]}), edge, edge, edge]); g.add(b);
  const hdr = new THREE.Mesh(new THREE.BoxGeometry(.07, .05, .5), labMat('#15171c')); hdr.position.set(-.34, .047, 0); g.add(hdr);
  const pins = new THREE.Mesh(new THREE.BoxGeometry(.05, .012, .46), labMat('#d9b44a', {metalness: .8, roughness: .3})); pins.position.set(-.34, .078, 0); g.add(pins);
  if (extra) extra(g);
  return g;
}
function chip(g, x, z, w, d, h = .05, col = '#15171c'){ const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), labMat(col, {roughness: .4})); m.position.set(x, .022 + h / 2, z); g.add(m); return m; }
function labCamera(){ const g = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(.36, .14, .36), labMat('#e9edf2')); body.position.y = .09; g.add(body); const barrel = new THREE.Mesh(new THREE.CylinderGeometry(.13, .15, .16, 22), labMat('#22252c')); barrel.position.y = .24; g.add(barrel); const glass = new THREE.Mesh(new THREE.CircleGeometry(.11, 22), labMat('#7fd0ff', {metalness: .9, roughness: .05, emissive: '#0e3a5a'})); glass.rotation.x = -Math.PI / 2; glass.position.y = .321; g.add(glass); return g; }
function labSensor(){ const g = new THREE.Group(); const base = new THREE.Mesh(new THREE.CylinderGeometry(.22, .24, .08, 24), labMat('#e9edf2')); base.position.y = .06; g.add(base); const dome = new THREE.Mesh(new THREE.SphereGeometry(.19, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), labMat('#9fe8ff', {transparent: true, opacity: .55, roughness: .05, metalness: .2})); dome.position.y = .1; g.add(dome); const core = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 8), labMat('#ffd23f', {emissive: '#6a4a00'})); core.position.y = .14; g.add(core); return g; }
function labFrame(U){
  const g = new THREE.Group(), s = .5, H = labH(U), silver = LAB_SILVER();
  for (const [x, z] of [[-s, -s], [s, -s], [-s, s], [s, s]]){ const r = new THREE.Mesh(new THREE.BoxGeometry(.08, H, .08), silver); r.position.set(x, H / 2, z); g.add(r); }
  for (let u = 0; u <= U; u++){ const y = u === 0 ? .02 : u === U ? H - .02 : u * 1.06; for (const [x, z, w, d] of [[0, -s, 1.08, .06], [0, s, 1.08, .06], [-s, 0, .06, 1.08], [s, 0, .06, 1.08]]){ const b = new THREE.Mesh(new THREE.BoxGeometry(w, .05, d), silver); b.position.set(x, y, z); g.add(b); } }
  return g;
}
// a single part, as it sits on its table or is carried
function labPart(k){
  const silver = LAB_SILVER(), gold = labMat('#e0b84a', {metalness: .9, roughness: .25});
  if (k === 'frame') return labFrame(1);
  if (k === 'computer') return labBoard('green', g => { chip(g, 0, 0, .26, .26, .05); chip(g, .15, .28, .14, .1); chip(g, .24, -.22, .18, .08); const led = chip(g, .3, .3, .05, .05, .04, '#2bf5a0'); led.material.emissive = new THREE.Color('#2bf5a0'); });
  if (k === 'battery') return labBoard('blue', g => { for (let i = 0; i < 4; i++){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .46, 14), labMat(i % 2 ? '#2b7bd8' : '#1f5fae', {roughness: .35})); c.rotation.z = Math.PI / 2; c.position.set(.06, .072, -.27 + i * .18); g.add(c); const cap = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .02, 12), silver); cap.rotation.z = Math.PI / 2; cap.position.set(.3, .072, -.27 + i * .18); g.add(cap); } });
  if (k === 'radio') return labBoard('purple', g => { const sh = new THREE.Mesh(new THREE.BoxGeometry(.42, .08, .32), silver); sh.position.set(.02, .065, 0); g.add(sh); const cx = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .1, 10), gold); cx.position.set(.3, .07, .25); g.add(cx); chip(g, .25, -.24, .12, .12); });
  if (k === 'wheels') return labBoard('dark', g => { const w = []; for (const [x, z] of [[-.08, -.2], [.24, -.2], [.08, .2]]){ const d = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .08, 24), gold); d.position.set(x, .07, z); g.add(d); const mark = new THREE.Mesh(new THREE.BoxGeometry(.03, .02, .13), labMat('#c33')); mark.position.set(0, .05, .06); d.add(mark); w.push(d); } g.$wheels = w; });
  if (k === 'star') return labBoard('red', g => { const body = new THREE.Mesh(new THREE.BoxGeometry(.18, .14, .18), labMat('#1c1e24', {roughness: .4})); body.position.set(.27, .09, .27); g.add(body); const baffle = new THREE.Mesh(new THREE.CylinderGeometry(.085, .07, .1, 18, 1, true), labMat('#0d0f14', {side: THREE.DoubleSide})); baffle.position.set(.27, .21, .27); g.add(baffle); const lens = new THREE.Mesh(new THREE.CircleGeometry(.065, 18), labMat('#5fb3ff', {metalness: .9, roughness: .05, emissive: '#123a6a'})); lens.rotation.x = -Math.PI / 2; lens.position.set(.27, .165, .27); g.add(lens); chip(g, 0, -.2, .2, .16); });
  if (k === 'sar') return labBoard('dark', g => { const box = new THREE.Mesh(new THREE.BoxGeometry(.4, .1, .3), silver); box.position.set(.05, .072, -.08); g.add(box); for (let i = 0; i < 3; i++) chip(g, -.12 + i * .17, .26, .12, .1, .04, '#3a3f4a'); const cx = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .1, 10), gold); cx.position.set(.3, .07, .3); g.add(cx); });
  if (k === 'labchip') return labBoard('orange', g => {
    // a clear chip with coloured channels and little wells of liquid
    const glass = new THREE.Mesh(new THREE.BoxGeometry(.46, .05, .32), labMat('#dff6ff', {transparent: true, opacity: .45, roughness: .05})); glass.position.set(.04, .05, 0); g.add(glass);
    [['#ff5b7a', -.08], ['#2bd5ff', 0], ['#2bf56a', .08]].forEach(([c, z]) => { const ch = new THREE.Mesh(new THREE.BoxGeometry(.38, .012, .025), labMat(c, {emissive: c, emissiveIntensity: .35})); ch.position.set(.04, .05, z); g.add(ch); const w = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .03, 12), labMat(c, {emissive: c, emissiveIntensity: .4})); w.position.set(-.2, .07, z); g.add(w); });
    chip(g, .25, .28, .14, .1);
  });
  if (k === 'camera') return labBoard('teal', g => g.add(labCamera()));
  if (k === 'sensor') return labBoard('teal', g => g.add(labSensor()));
  if (k === 'solar' || k === 'wings'){
    const g = new THREE.Group(), face = labMat('#fff', {map: labTextures().solar[k === 'wings' ? 2 : 1], metalness: .3, roughness: .35}), rim = LAB_SILVER(), L2 = k === 'wings' ? 1.7 : .96;
    for (let i = 0; i < 4; i++){ const p = new THREE.Mesh(new THREE.BoxGeometry(.96, L2, .025), [rim, rim, rim, rim, face, rim]); p.rotation.x = -Math.PI / 2; p.position.set((i - 1.5) * .05, .02 + i * .035, (i - 1.5) * .04); g.add(p); }
    return g;
  }
  if (k === 'antenna'){
    const g = new THREE.Group(), base = new THREE.Mesh(new THREE.BoxGeometry(.3, .06, .3), labMat('#2a2f3a')); base.position.y = .03; g.add(base);
    for (let i = 0; i < 4; i++){ const coil = new THREE.Mesh(new THREE.TorusGeometry(.07, .02, 6, 16), silver); coil.position.set(Math.cos(i * Math.PI / 2 + Math.PI / 4) * .2, .08, Math.sin(i * Math.PI / 2 + Math.PI / 4) * .2); coil.rotation.x = Math.PI / 2; g.add(coil); }
    return g;
  }
}
// where the boards go: the payload board at the very bottom (instruments facing Earth), the star tracker at the very top
// (on the Sun side, where the solar wings open), everything else stacked in between, 4 boards to each unit
function labSlots(cfg){
  const U = cfg.U, n = 4 * U, out = [], others = cfg.boards.filter(k => k !== 'star');
  let i = cfg.payloads.length ? 1 : 0;
  if (cfg.payloads.length) out.push(['payload', 0]);
  for (const k of others) out.push([k, i++]);
  if (cfg.boards.includes('star')) out.push(['star', n - 1]);
  return out.map(([k, s]) => [k, s, Math.floor(s / 4) * 1.06 + .2 + (s % 4) * .2]);
}
function labBoardCount(cfg){ return cfg.boards.length + (cfg.payloads.length ? 1 : 0); }
// the whole CubeSat, built fresh from its list of parts; moving bits go in sat.$parts
function labBuildSat(cfg){
  const sat = new THREE.Group(), U = cfg.U, H = labH(U), P2 = sat.$parts = {wings: [], antenna: [], wheels: []};
  sat.$cfg = cfg;
  if (!cfg.frame) return sat;
  sat.add(labFrame(U));
  const slots = labSlots(cfg);
  for (const [k, s, y] of slots){
    let m;
    if (k === 'payload'){
      m = labBoard('teal', g => {
        const both = cfg.payloads.length > 1;
        cfg.payloads.forEach((p, i) => { const ins = p === 'camera' ? labCamera() : labSensor(); if (both){ ins.scale.setScalar(.72); ins.position.x = i ? .2 : -.16; } g.add(ins); });
      });
      m.rotation.x = Math.PI;   // upside down: the lens and the sensor dome poke out of the bottom, facing Earth
    } else m = labPart(k);
    m.position.y = y; sat.add(m);
    if (k === 'wheels') P2.wheels.push(...m.$wheels);
  }
  // four standoff posts that the boards stack on
  if (slots.length){
    const lo = Math.min(...slots.map(s => s[2])), hi = Math.max(...slots.map(s => s[2]));
    if (hi > lo) for (const [x, z] of [[-.36, -.36], [.36, -.36], [-.36, .36], [.36, .36]]){ const r = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, hi - lo, 6), labMat('#d9b44a', {metalness: .8, roughness: .3})); r.position.set(x, (lo + hi) / 2, z); sat.add(r); }
  }
  const rim = LAB_SILVER();
  if (cfg.solar){
    // body-mounted panels on the four sides
    const face = labMat('#fff', {map: labTextures().solar[U], metalness: .3, roughness: .35});
    for (let i = 0; i < 4; i++){ const a = i * Math.PI / 2, p = new THREE.Mesh(new THREE.BoxGeometry(.98, H - .06, .025), [rim, rim, rim, rim, face, rim]); p.position.set(Math.sin(a) * .53, H / 2, Math.cos(a) * .53); p.rotation.y = a; sat.add(p); }
  }
  if (cfg.wings){
    // deployable wings, hinged at the top edge: in space they swing up and out, cells facing the Sun
    const face = labMat('#fff', {map: labTextures().solar[U], metalness: .3, roughness: .35}), len = H - .08;
    for (let i = 0; i < 4; i++){
      const a = i * Math.PI / 2, hinge = new THREE.Group(); hinge.rotation.order = 'YXZ'; hinge.position.set(Math.sin(a) * .57, H - .02, Math.cos(a) * .57); hinge.rotation.y = a; sat.add(hinge);
      const p = new THREE.Mesh(new THREE.BoxGeometry(.96, len, .025), [rim, rim, rim, rim, face, rim]); p.position.y = -len / 2; hinge.add(p); P2.wings.push(hinge);
    }
  }
  P2.sar = [];
  if (cfg.boards.includes('sar')){
    // the radar's flat antenna, folded against one side; in orbit it swings down to face Earth
    const len = H * .85, patch = labMat('#fff', {map: labRadarTex(), metalness: .4, roughness: .4}), side = labMat('#5d6878', {metalness: .5});
    const hinge = new THREE.Group(); hinge.position.set(0, .03, -.63); sat.add(hinge);
    const p = new THREE.Mesh(new THREE.BoxGeometry(.9, len, .03), [side, side, side, side, side, patch]); p.position.y = len / 2; hinge.add(p); P2.sar.push(hinge);
  }
  if (cfg.antenna){
    // in the middle of the top face
    const g = new THREE.Group(); g.position.y = H + .03; sat.add(g); const base = new THREE.Mesh(new THREE.BoxGeometry(.28, .05, .28), labMat('#2a2f3a')); g.add(base);
    for (let i = 0; i < 4; i++){ const h = new THREE.Group(); h.rotation.y = i * Math.PI / 2 + Math.PI / 4; g.add(h); const tape = new THREE.Mesh(new THREE.BoxGeometry(.025, .015, .3), labMat('#e8ecf2', {metalness: .8, roughness: .2})); tape.position.z = .15; h.add(tape); P2.antenna.push(tape); }
  }
  return sat;
}
const labFull = w => !!w && (w.startsWith('No room') || w.startsWith('The payload board is full'));   // reasons that a swap can fix
let labRadar = null;
function labRadarTex(){ return labRadar || (labRadar = CA.canvasTex(128, 256, (c, W, H) => { c.fillStyle = '#4a5160'; c.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++){ c.fillStyle = '#d9b44a'; c.fillRect(8 + i * 30, 8 + j * 30, 22, 22); c.fillStyle = '#8a6d1f'; c.fillRect(15 + i * 30, 15 + j * 30, 8, 8); } })); }
// the deployer: an open-sided box (rails and rings, so you can see the CubeSat inside), 3 units long, with a spring door
function labDeployer(parent){
  const tube = new THREE.Group(); parent.add(tube); const m = labMat('#9aa3b2', {metalness: .7, roughness: .3}), Lz = 3.7, h = .66;
  for (const [x, y] of [[-h, -h], [h, -h], [-h, h], [h, h]]){ const r = new THREE.Mesh(new THREE.BoxGeometry(.1, .1, Lz), m); r.position.set(x, y, 0); tube.add(r); }
  for (const z of [-Lz / 2, 0, Lz / 2]) for (const [x, y, w, hh] of [[0, h, 1.42, .08], [0, -h, 1.42, .08], [h, 0, .08, 1.42], [-h, 0, .08, 1.42]]){ const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, .08), m); b.position.set(x, y, z); tube.add(b); }
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, .06), labMat('#5d6878')); back.position.z = Lz / 2 + .02; tube.add(back);
  // a low-poly coil spring on the back plate, pointing out towards the door (its length is set with scale.z)
  const coil = [], turns = 6; for (let q = 0; q <= turns * 8; q++){ const a = q / 8 * Math.PI * 2; coil.push(V3(Math.cos(a) * .22, Math.sin(a) * .22, -q / (turns * 8))); }
  const spring = new THREE.Group(); spring.position.z = Lz / 2 - .01; tube.add(spring);
  const springM = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coil), turns * 8, .03, 5, false), labMat('#c9ced8', {metalness: .8, roughness: .3, flatShading: true})); spring.add(springM);
  const pusher = new THREE.Mesh(new THREE.BoxGeometry(.6, .6, .04), labMat('#7d8899', {metalness: .6})); tube.add(pusher);
  const setSpring = len => { spring.scale.z = len; pusher.position.z = Lz / 2 - .01 - len; };
  setSpring(.08);   // squashed flat behind the CubeSat
  const door = new THREE.Group(); door.position.set(-h - .04, 0, -Lz / 2 - .05); tube.add(door);
  const doorP = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, .06), labMat('#ffd23f', {metalness: .3})); doorP.position.x = .7; door.add(doorP);
  return {tube, door, spring, setSpring, Lz};
}
// how a CubeSat lies inside the deployer: its top towards the door, centred in the tube
function labInDeployer(holder, sat, s){ const H = labH(sat.$cfg.U) * s; holder.add(sat); sat.scale.setScalar(s); sat.rotation.set(-Math.PI / 2, 0, 0); sat.position.set(0, 0, H / 2); }

function buildLab(){
  const mode = LAB.mode, free = mode > 0, U = free ? mode : 1;
  const L = {solids: [], movers: [], dust: [], zones: [], anchors: [], swings: [], secrets: [], startPos: V3(0, 0, 5.5), deathY: -20, dustTotal: 0, tips: [], lab: true, free, U};
  const g = new THREE.Group(); L.group = g; const T = labTextures(), R = 15.5;
  L.speak = {moon: 'Moon', abe: 'Abe'};
  g.add(new THREE.HemisphereLight('#ffffff', '#6a7688', .45));
  const key = new THREE.DirectionalLight('#fff4e0', .8); key.position.set(6, 12, 8); g.add(key);
  const lamp = new THREE.PointLight('#cfe8ff', 6, 22, 1.6); lamp.position.set(0, 6.5, 0); g.add(lamp);
  // room: floor, round wall and ceiling (wall and ceiling are drawn from the inside only, so the camera can see past the near wall)
  const floor = new THREE.Mesh(new THREE.CircleGeometry(R, 64), labMat('#9aa6b8', {map: T.floor, roughness: .85})); floor.rotation.x = -Math.PI / 2; g.add(floor);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 8, 64, 1, true), labMat('#aab6c8', {map: T.wall, side: THREE.BackSide, roughness: .8})); wall.position.y = 4; g.add(wall);
  const ceil = new THREE.Mesh(new THREE.CircleGeometry(R, 64), labMat('#8a96a8', {side: THREE.BackSide})); ceil.rotation.x = -Math.PI / 2; ceil.position.y = 8; g.add(ceil);
  for (let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2, lt = new THREE.Mesh(new THREE.BoxGeometry(2.2, .08, .5), new THREE.MeshBasicMaterial({color: '#ffffff'})); lt.position.set(Math.cos(a) * 8, 7.95, Math.sin(a) * 8); lt.rotation.y = -a; g.add(lt); }
  // a big window onto space (painted), with Earth's edge below
  const win = CA.canvasTex(1024, 512, (c, W, H) => {
    c.fillStyle = '#050816'; c.fillRect(0, 0, W, H); const r = CA.rng(4);
    for (let i = 0; i < 260; i++){ c.fillStyle = `rgba(255,255,255,${.3 + r() * .7})`; c.fillRect(r() * W, r() * H * .7, r() < .1 ? 3 : 1.6, r() < .1 ? 3 : 1.6); }
    const e = c.createRadialGradient(W / 2, H * 2.3, H * 1.2, W / 2, H * 2.3, H * 1.95); e.addColorStop(0, '#1d5fbf'); e.addColorStop(.85, '#4aa3ff'); e.addColorStop(.93, '#bfe6ff'); e.addColorStop(1, 'rgba(120,190,255,0)');
    c.fillStyle = e; c.beginPath(); c.arc(W / 2, H * 2.3, H * 1.95, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 14; i++){ c.beginPath(); c.ellipse(r() * W, H * .78 + r() * H * .2, 40 + r() * 70, 8 + r() * 8, 0, 0, 7); c.fill(); }
  });
  const winM = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({map: win})); winM.position.set(0, 4.2, -R + .15); g.add(winM);
  for (const [x, y, w, h] of [[0, 6.5, 9.4, .25], [0, 1.9, 9.4, .25], [-4.6, 4.2, .25, 4.8], [4.6, 4.2, .25, 4.8]]){ const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, .2), labMat('#8a96a8', {metalness: .6})); f.position.set(x, y, -R + .2); g.add(f); }
  const sign = labelSprite('CUBESAT LAB', '#ffd23f'); sign.position.set(0, free ? 7.45 : 7.25, -R + .6); sign.scale.set(5, .94, 1); g.add(sign);
  if (free){ const sub = labelSprite(U + 'U FREE BUILD', '#9fe8ff'); sub.position.set(0, 6.92, -R + .6); sub.scale.set(3.4, .64, 1); g.add(sub); }   // second line, smaller
  L.rift = new THREE.Object3D(); g.add(L.rift);
  const cyl = (x, z, r, top) => { const s = {type: 'cyl', x, y: top, z, r}; L.solids.push(s); return s; };
  L.solids.push({type: 'cyl', x: 0, y: 0, z: 0, r: R});   // the floor
  // the workbench in the middle, with a little stand (the payload pokes out underneath the CubeSat)
  const bench = new THREE.Group(); g.add(bench);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, .14, 40), labMat('#c9d1dc')); top.position.y = 1.05; bench.add(top);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(.35, .6, 1, 20), labMat('#7d8899', {metalness: .5})); stem.position.y = .5; bench.add(stem);
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, .02, 40), labMat('#1d6f8a', {emissive: '#0b5a70', emissiveIntensity: .2})); pad.position.y = 1.13; bench.add(pad);
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(.1, .3, .32, 16), labMat('#7d8899', {metalness: .5})); stand.position.y = 1.28; bench.add(stand);
  cyl(0, 0, 1.6, 1.12);
  const BENCH_Y = 1.44, benchLab = labelSprite('Workbench', '#9fe8ff'); benchLab.position.set(0, 3.4 + (U - 1) * .9, 0); benchLab.scale.set(2.6, .5, 1); g.add(benchLab);
  // the CubeSat: a holder on the bench; the model inside is rebuilt each time a part is fitted
  const cfg = L.cfg = {U, frame: free, boards: [], payloads: [], solar: false, wings: false, antenna: false};
  const sat = new THREE.Group(); sat.position.set(0, BENCH_Y, 0); g.add(sat); L.sat = sat;
  L.rebuild = () => { sat.clear(); const m = labBuildSat(cfg); sat.add(m); sat.$m = m; sat.$cfg = cfg; m.scale.setScalar(LAB_SCALE[U]); };
  L.rebuild();
  // the part tables in a ring
  const order = ['frame', 'computer', 'battery', 'radio', 'wheels', 'star', 'camera', 'sensor', 'sar', 'labchip', 'solar', 'wings', 'antenna'];
  L.stations = {};
  order.forEach((k, i) => {
    const a = (-30 + i * 21) * Math.PI / 180, x = Math.cos(a) * 10, z = Math.sin(a) * 10;
    const st = new THREE.Group(); st.position.set(x, 0, z); g.add(st);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(.75, .85, 1, 24), labMat('#4e5a70', {metalness: .3})); ped.position.y = .5; st.add(ped);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(.77, .77, .1, 24), labMat('#2bd5ff', {emissive: '#2bd5ff', emissiveIntensity: .25})); band.position.y = .95; st.add(band);
    const part = labPart(k); part.position.y = 1.02; part.scale.setScalar(k === 'frame' || k === 'solar' ? 1.05 : k === 'wings' ? .8 : 1.3); st.add(part);
    const lab = labelSprite(LAB_PARTS[k].name, '#ffffff'); lab.position.y = 2.6; lab.scale.set(2, .38, 1); st.add(lab);
    if (!free && LAB_PARTS[k].big){ lab.material.opacity = .4; }   // not needed for the small 1U build
    cyl(x, z, .85, 1);
    L.stations[k] = {k, g: st, part, lab, pos: V3(x, 0, z), taken: false};
  });
  // vacuum chamber: a tall glass bell jar that lowers over the CubeSat
  const vac = new THREE.Group(); vac.position.set(-6.5, 0, -10.5); g.add(vac);
  const vbase = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.4, 1, 32), labMat('#5d6878', {metalness: .6})); vbase.position.y = .5; vac.add(vbase);
  const vstand = new THREE.Mesh(new THREE.CylinderGeometry(.1, .3, .3, 16), labMat('#7d8899', {metalness: .5})); vstand.position.y = 1.15; vac.add(vstand);
  const bell = new THREE.Group(); vac.add(bell);
  const glassM = labMat('#bfe9ff', {transparent: true, opacity: .26, roughness: .05, metalness: .2, side: THREE.DoubleSide, depthWrite: false});
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 3.2, 32, 1, true), glassM); glass.position.y = 1.6; bell.add(glass);
  const lid = new THREE.Mesh(new THREE.SphereGeometry(1.05, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), glassM); lid.position.y = 3.2; bell.add(lid);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 8), labMat('#ffd23f')); knob.position.y = 4.3; bell.add(knob);
  const BELL_UP = 3.4; bell.position.y = BELL_UP;
  const lights = []; for (let i = 0; i < 5; i++){ const l = new THREE.Mesh(new THREE.SphereGeometry(.08, 10, 8), new THREE.MeshBasicMaterial({color: '#333344'})); const a = -.6 + i * .3; l.position.set(Math.sin(a) * 1.36, .7, Math.cos(a) * 1.36); vac.add(l); lights.push(l); }
  vac.rotation.y = Math.atan2(-vac.position.x, -vac.position.z);
  const vlab = labelSprite('Vacuum chamber', '#9fe8ff'); vlab.position.set(-6.5, 6.6, -10.5); vlab.scale.set(3.2, .6, 1); g.add(vlab);
  cyl(-6.5, -10.5, 1.4, 1);
  L.vac = {g: vac, bell, lights, pos: V3(-6.5, 0, -10.5), spot: V3(-6.5, 1.36, -10.5)};
  // the deployer, its open end facing the middle of the room
  const dep = new THREE.Group(); dep.position.set(6.5, 0, -10.5); g.add(dep);
  const legs = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1, 1.4), labMat('#5d6878', {metalness: .5})); legs.position.y = .5; dep.add(legs);
  const dp = labDeployer(dep); dp.tube.position.y = 1.78; dp.door.rotation.y = 1.9;
  dep.rotation.y = Math.atan2(-dep.position.x, -dep.position.z) + Math.PI;
  const dlab = labelSprite('Deployer', '#9fe8ff'); dlab.position.set(6.5, 4.3, -10.5); dlab.scale.set(2.4, .45, 1); g.add(dlab);
  cyl(6.5, -10.5, 1.1, 1);
  const toMid = V3(-dep.position.x, 0, -dep.position.z).normalize();
  L.dep = {g: dep, tube: dp.tube, door: dp.door, pos: V3(6.5, 0, -10.5), mouth: V3(6.5, 1.78, -10.5).addScaledVector(toMid, 2.6), dir: toMid};
  // where to go next (guided build only): a glowing ring on the floor and a bouncing arrow
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.45, 40), new THREE.MeshBasicMaterial({color: '#ffd23f', transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false})); ring.rotation.x = -Math.PI / 2; g.add(ring);
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(.28, .6, 4), new THREE.MeshBasicMaterial({color: '#ffd23f'})); arrow.rotation.x = Math.PI; g.add(arrow);
  L.marker = {ring, arrow};
  // the orbit scene for the ending film: far above the room, out of sight until then
  const space = new THREE.Group(); space.position.set(0, 400, 0); space.visible = false; g.add(space); L.space = space;
  {
    const sun = new THREE.DirectionalLight('#fff6e6', 1.5); sun.position.set(40, 30, 30); space.add(sun); space.add(new THREE.HemisphereLight('#bcd4ff', '#0b0e14', .5));
    const etex = new THREE.TextureLoader().load('tex/earth.webp'); etex.colorSpace = THREE.SRGBColorSpace;
    const earth = new THREE.Mesh(new THREE.SphereGeometry(60, 64, 48), new THREE.MeshStandardMaterial({map: etex, roughness: .9})); earth.position.set(0, -68, -20); earth.rotation.set(Math.PI / 2 - .35, 0, .3); space.add(earth); L.earth = earth;   // tipped so the camera sees oceans and land, not the polar ice
    const atm = new THREE.Mesh(new THREE.SphereGeometry(61.5, 64, 48), new THREE.MeshBasicMaterial({color: '#6fb6ff', transparent: true, opacity: .18, side: THREE.BackSide, depthWrite: false})); atm.position.copy(earth.position); space.add(atm);
    const r = CA.rng(9), sp = new THREE.BufferGeometry(), pts = []; for (let i = 0; i < 900; i++){ const v = V3(r() - .5, r() - .2, r() - .5).normalize().multiplyScalar(180); pts.push(v.x, v.y, v.z); } sp.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    space.add(new THREE.Points(sp, new THREE.PointsMaterial({color: '#ffffff', size: .7, sizeAttenuation: true, fog: false})));
    const d2 = new THREE.Group(); space.add(d2); L.dep2 = labDeployer(d2);
    const wave = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 6, 48), new THREE.MeshBasicMaterial({color: '#2bf5a0', transparent: true, opacity: 0})); wave.rotation.x = Math.PI / 2; space.add(wave); L.wave = wave;
    // what the payloads do: a camera flash and a weather-radar beam down to the clouds
    const flash = glowSprite('rgba(255,255,255,1)', 2.2); flash.visible = false; space.add(flash); L.flash = flash;
    const beam = new THREE.Mesh(new THREE.ConeGeometry(2.6, 8, 32, 1, true), new THREE.MeshBasicMaterial({color: '#7fe8ff', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false})); beam.visible = false; space.add(beam); L.beam = beam;
  }
  const pivot = new THREE.Group(); L.space.add(pivot); L.pivot = pivot;

  // ---- the build ----
  const S = L.state = {i: 0, carry: null, carryM: null, phase: 'build', guide: !free, idle: 0, fly: null, vacT: -1, launchT: -1};
  const stepKey = () => LAB_GUIDED[S.i];
  const HOME = V3(0, 0, 0);
  const count = k => k === 'frame' ? +cfg.frame : LAB_PARTS[k].payload ? cfg.payloads.filter(x => x === k).length : LAB_PARTS[k].board ? cfg.boards.filter(x => x === k).length : +!!cfg[k];
  const has = k => count(k) > 0;
  const satH = () => labH(U) * LAB_SCALE[U];
  L.target = () => {
    if (free) return null;
    if (S.phase === 'build'){
      if (S.carry) return HOME;
      const k = stepKey(); if (k !== 'payload') return L.stations[k].pos;
      const a = L.stations.camera.pos, b = L.stations.sensor.pos; return Math.hypot(P.pos.x - a.x, P.pos.z - a.z) <= Math.hypot(P.pos.x - b.x, P.pos.z - b.z) ? a : b;
    }
    if (S.phase === 'pickup') return HOME;
    if (S.phase === 'vacuum' || S.phase === 'retrieve') return L.vac.pos;
    if (S.phase === 'deploy') return L.dep.pos;
    return null;
  };
  L.moonGuide = () => {
    const tg = L.target(); if (!tg || G.cine) return null;
    const d = Math.hypot(P.pos.x - tg.x, P.pos.z - tg.z);
    if (S.guide && d < 3.4) S.guide = false;
    return S.guide ? tg.clone().add(V3(0, 3.1 + Math.sin(G.t * 2.2) * .2, 0)) : null;
  };
  const nextAsk = () => {
    if (S.phase === 'build' && !free){ const k = stepKey(); if (k === 'payload') return ['moon', "Now the payload, the CubeSat's job! Pick the camera or the weather sensor."]; return ['moon', 'Next, the ' + lcn(k) + '. Follow me!']; }
    if (S.phase === 'pickup') return ['moon', 'Our CubeSat is finished! Pick it up from the workbench.'];
    if (S.phase === 'vacuum') return ['moon', 'Every CubeSat is tested before launch. Take it to the vacuum chamber.'];
    if (S.phase === 'retrieve') return ['moon', 'It passed! Take the CubeSat out of the chamber.'];
    if (S.phase === 'deploy') return ['moon', 'Last stop: the deployer. It carries CubeSats into space.'];
    return null;
  };
  const setGuide = () => { S.guide = !free; S.idle = 0; labChecklist(); };
  const carry = m => { S.carryM = m; if (m.parent !== g) g.attach(m); };
  const flyTo = (m, to, scaleTo, then) => { S.fly = {m, from: m.position.clone(), to, s0: m.scale.x, s1: scaleTo, t: 0, then}; };
  const near = (p, r) => Math.hypot(P.pos.x - p.x, P.pos.z - p.z) < r;
  const moonSays = line => { ui.sayQ.length = 0; ui.sayT = 0; say([['moon', line]]); };
  const missing = () => { const m = LAB_NEEDS.filter(([k]) => !has(k)).map(n => n[1]); if (!cfg.solar && !cfg.wings) m.push('solar panels'); if (!cfg.payloads.length && !cfg.boards.some(k => LAB_PARTS[k].mission)) m.push('a payload (a camera, weather sensor, radar or Lab on a Chip)'); return m; };
  // can this part go on? returns a reason if not
  const why = k => {
    const max = LAB_MAX[k] || 1, nm = k === 'frame' ? 'frame' : lcn(k);
    if (count(k) >= max) return max === 1 ? 'We already have ' + (k === 'frame' ? 'a frame' : 'the ' + nm) + '. One is enough!' : 'We already have ' + max + ' ' + (k === 'battery' ? 'batteries' : nm + 's') + '. That is the most that fits!';
    if (LAB_PARTS[k].needU && U < LAB_PARTS[k].needU) return 'The ' + nm + ' is too big for a 1U. Try it in a 2U or 3U CubeSat.';
    if (LAB_PARTS[k].payload && cfg.payloads.length >= 2) return 'The payload board is full. It has room for two instruments.';
    if (k === 'wings' && U < 2) return 'Solar wings are for bigger CubeSats. A small 1U uses the panels on its sides.';
    if ((LAB_PARTS[k].board || (LAB_PARTS[k].payload && !cfg.payloads.length)) && labBoardCount(cfg) >= 4 * U) return 'No room for another board! A ' + U + 'U CubeSat holds ' + 4 * U + ' boards.';
    return null;
  };
  const fit = k => { if (k === 'frame') cfg.frame = true; else if (LAB_PARTS[k].payload) cfg.payloads.push(k); else if (LAB_PARTS[k].board) cfg.boards.push(k); else cfg[k] = true; L.rebuild(); };
  const fitCine = (k, after) => ({shots: [{pos: () => V3(2.4, BENCH_Y + satH() * .6 + 1.5, 3.2), tgt: () => V3(0, BENCH_Y + satH() * .45, 0), line: LAB_PARTS[k].fact, dur: 3}], after: after.filter(Boolean)});
  L.interact = () => {
    if (S.fly || S.phase === 'testing' || S.phase === 'launch' || S.phase === 'done') return null;
    if (S.phase === 'build'){
      if (!S.carry){
        for (const st of Object.values(L.stations)){
          if (!near(st.pos, 2.4)) continue;
          if (!free){
            if (st.taken) continue;
            const k = stepKey(), want = LAB_PARTS[st.k].payload ? 'payload' : st.k;
            if (LAB_PARTS[st.k].big) return {hint: 'We will use the ' + lcn(st.k) + ' in a bigger CubeSat, after this one!', go(){}};
            if (want !== k) return {hint: 'This is the ' + lcn(st.k) + '. We need the ' + (k === 'payload' ? 'payload (camera or weather sensor)' : lcn(k)) + ' first!', go(){}};
          }
          return {hint: 'Press E to pick up the ' + lcn(st.k), go(){
            if (free){ const w = why(st.k); if (w && w.startsWith('We already')){ moonSays(w); return; } }
            S.carry = st.k; const m = labPart(st.k); m.scale.setScalar(st.k === 'frame' || st.k === 'solar' ? .9 : st.k === 'wings' ? .6 : 1.15);
            m.position.copy(st.pos).setY(1.1); carry(m);
            if (!free){ st.taken = true; st.part.visible = false; st.lab.material.opacity = .35; if (LAB_PARTS[st.k].payload){ const other = L.stations[st.k === 'camera' ? 'sensor' : 'camera']; other.taken = true; other.lab.material.opacity = .35; } }
            sfx('dust'); setGuide(); if (!free) say([['moon', 'Got it! Now carry it to the workbench.']]);
          }};
        }
        if (free && near(HOME, 3.1)) return {hint: 'Press E to pick up the CubeSat and test it', go(){
          const m = missing(); if (m.length){ moonSays('Not ready yet! Our CubeSat still needs ' + m.join(', ') + '.'); return; }
          S.phase = 'vacuum'; carry(L.sat); flyTo(L.sat, L.sat.position.clone(), LAB_CARRY[U] / LAB_SCALE[U], null); S.carryM = L.sat; sfx('dust'); labChecklist(); say([nextAsk()]);
        }};
      } else {
        // carrying a part: put it back on its own table (free build), or fit it at the bench
        const own = L.stations[S.carry];
        if (free && near(own.pos, 2.4)) return {hint: 'Press E to put back the ' + lcn(S.carry), go(){ g.remove(S.carryM); S.carryM = null; S.carry = null; sfx('dust'); labChecklist(); }};
        if (near(HOME, 3.1)) return {hint: 'Press E to fit the ' + lcn(S.carry), go(){
          const k2 = S.carry; if (free){ const w = why(k2); if (w){ moonSays(w + (labFull(w) ? ' Tap a part in the workbench list to swap it.' : w.startsWith('Solar wings') ? ' You can put it back on its table.' : '')); return; } }
          const m = S.carryM; S.carryM = null; S.carry = null;
          flyTo(m, V3(0, BENCH_Y + satH() * .5, 0), .5, () => {
            g.remove(m); fit(k2); sfx('shard'); burst(V3(0, BENCH_Y + satH() * .6, 0), '#ffd23f');
            if (!free){ S.i++; if (S.i >= LAB_GUIDED.length) S.phase = 'pickup'; setGuide(); startCine(fitCine(k2, [nextAsk()])); }
            else { labChecklist(); if (!labTold[k2]){ labTold[k2] = 1; startCine(fitCine(k2, [])); } }
          });
        }};
      }
      return null;
    }
    if (S.phase === 'pickup' && near(HOME, 3.1)) return {hint: 'Press E to pick up the CubeSat', go(){ S.phase = 'vacuum'; carry(L.sat); flyTo(L.sat, L.sat.position.clone(), LAB_CARRY[U] / LAB_SCALE[U], null); S.carryM = L.sat; sfx('dust'); setGuide(); say([nextAsk()]); }};
    if (S.phase === 'vacuum' && near(L.vac.pos, 3.2)) return {hint: 'Press E to put the CubeSat in the vacuum chamber', go(){
      S.carryM = null; S.phase = 'testing'; labChecklist();
      flyTo(L.sat, L.vac.spot.clone(), LAB_CARRY[U] / LAB_SCALE[U], () => { S.vacT = 0; sfx('open');
        const cam = () => L.vac.pos.clone().add(V3(3.6, 3.4, 4.2)), look = () => L.vac.spot.clone().add(V3(0, 1, 0));
        startCine({shots: [
          {pos: cam, tgt: look, line: ['moon', 'The pump sucks all the air out, to make it just like space.'], dur: 3},
          {pos: () => L.vac.pos.clone().add(V3(2.8, 2.8, 3.4)), tgt: look, line: ['moon', 'Space has no air. It is very hot in sunlight and very cold in shadow. Tests make sure the CubeSat can take it.'], dur: 3},
          {pos: cam, tgt: look, line: ['abe', 'All the lights are green!'], dur: 2.5}
        ], onEnd(){ S.vacT = 99; S.phase = 'retrieve'; setGuide(); }, after: [['moon', 'It passed! Take the CubeSat out of the chamber.']]});
      });
    }};
    if (S.phase === 'retrieve' && near(L.vac.pos, 3.2)) return L.vac.bell.position.y > BELL_UP - .1 ? {hint: 'Press E to take out the CubeSat', go(){ S.phase = 'deploy'; carry(L.sat); sfx('dust'); setGuide(); say([nextAsk()]); }} : null;
    if (S.phase === 'deploy' && near(L.dep.pos, 3.2)) return {hint: 'Press E to load the CubeSat into the deployer', go(){
      S.carryM = null; S.phase = 'launch'; labChecklist();
      // fly to the open end, then slide in along the rails; it stays in view through the open sides
      flyTo(L.sat, L.dep.mouth.clone(), LAB_DEP / LAB_SCALE[U], () => { L.loadDeployer(); sfx('open'); startCine(launchCine()); });
    }};
    return null;
  };
  L.loadDeployer = () => {
    // the CubeSat lies down at the open end of the deployer and slides in along the rails
    L.sat.position.set(0, 0, 0); L.sat.rotation.set(0, 0, 0); L.sat.scale.setScalar(1);
    const m = L.sat.$m; L.dep.tube.add(m); m.scale.setScalar(LAB_DEP); m.rotation.set(-Math.PI / 2, 0, 0); m.position.set(0, 0, -L.dep.tube.userData.slide);
    S.slideT = 0; S.carryM = null; S.phase = 'launch'; S.launchT = 0; S.shotAt = {}; labChecklist();
  };
  L.dep.tube.userData.slide = 2.6;   // the open end of the tube, where the CubeSat starts sliding in
  // the ending film
  const launchCine = L.launchCine = () => {
    // a copy of the CubeSat in the orbit scene, lying in the deployer; a pivot at its middle lets it turn upright later
    pivot.clear(); L.dep2.door.rotation.y = 0;
    const c = labBuildSat(cfg), H = labH(U) * LAB_DEP; c.scale.setScalar(LAB_DEP); c.position.y = -H / 2; pivot.add(c); pivot.$c = c;
    pivot.rotation.set(-Math.PI / 2, 0, 0); pivot.position.set(0, 0, 0);
    const endZ = -(L.dep2.Lz / 2 + H / 2 + 3.4 + (cfg.wings || cfg.boards.includes('sar') ? H * .6 : 0)); S.endZ = endZ;   // well clear of the door, so the antenna and wings have room to open
    const sp = L.space.position, k = 1 + (U - 1) * .55, W = (x, y, z) => () => V3(sp.x + x, sp.y + y, sp.z + z);
    const mouth = L.dep.mouth.clone().addScaledVector(L.dep.dir, 1.6).add(V3(0, 1.2, 0)), side = V3(-L.dep.dir.z, 0, L.dep.dir.x);
    const pays = cfg.payloads, lines = [], unfold = [cfg.wings && 'solar wings', cfg.boards.includes('sar') && 'radar antenna', 'antenna'].filter(Boolean);
    if (pays.includes('camera')) lines.push({pos: W(5 * k, -.4 * k, endZ + 3 * k), tgt: W(0, -.7 * k, endZ), line: ['moon', 'Click! Our camera took its first picture of Earth.'], dur: 3.5, fx: 'camera'});
    if (pays.includes('sensor')) lines.push({pos: W(-5 * k, 1, endZ + 4 * k), tgt: W(0, -3, endZ), line: ['moon', 'Our weather sensor looks down at the clouds and measures the rain.'], dur: 3.5, fx: 'sensor'});
    if (cfg.boards.includes('sar')) lines.push({pos: W(5 * k, 0, endZ + 4 * k), tgt: W(0, -3, endZ), line: ['moon', 'Our radar sends radio pulses down to Earth. It can see through the clouds, even at night!'], dur: 3.5, fx: 'sar'});
    if (cfg.boards.includes('labchip')) lines.push({pos: W(2.4 * k, 1.2 * k, endZ + 2.2 * k), tgt: W(0, 0, endZ), line: ['moon', 'Inside, the Lab on a Chip is running a tiny science experiment.'], dur: 3.5, fx: 'labchip'});
    return {shots: [
      {pos: () => mouth.clone().addScaledVector(side, 1.4), tgt: () => L.dep.mouth.clone().addScaledVector(L.dep.dir, -1.2), line: ['moon', 'Real CubeSats ride to space on a rocket, packed inside a box like this.'], dur: 3.5},
      {cut: true, pos: W(6 * k, 2.4 * k, endZ * .35), tgt: W(0, 0, endZ * .55), line: ['moon', 'We are in orbit! The door opens, and a spring pushes our CubeSat out.'], dur: 4.5},
      {pos: W(4 * k, 1.6 * k, endZ + 2.4 * k), tgt: W(0, 0, endZ), line: cfg.boards.includes('wheels') ? ['moon', 'The reaction wheels spin, and our CubeSat turns its payload to face Earth.'] : ['moon', 'Our CubeSat turns so its payload faces Earth.'], dur: 3.5},
      {pos: W(3.4 * k, 2.6 * k, endZ + 2.6 * k), tgt: W(0, .2, endZ), line: unfold.length > 1 ? ['moon', 'Look! The ' + unfold.slice(0, -1).join(', the ') + ' and the antenna unfold.'] : ['moon', 'Look! The antenna springs open.'], dur: 3.5},
      ...lines,
      {pos: W(-6 * k, 4 * k, endZ + 6 * k), tgt: W(0, -1, endZ - 1), line: ['moon', 'Beep beep! It is sending its first message home.'], dur: 3.5, fx: 'wave'}
    ], onEnd: labDone, after: []};
  };
  L.cineTick = dt => {
    // vacuum test: the bell jar lowers, then the lights go green one by one
    if (S.vacT >= 0 && S.vacT < 99){
      S.vacT += dt; const t = S.vacT;
      L.vac.bell.position.y = BELL_UP - (BELL_UP - 1) * Math.min(1, t / 1.2);
      L.vac.lights.forEach((l, i) => l.material.color.set(t > 2 + i * .9 ? '#2bf5a0' : (Math.floor(t * 4) % 2 ? '#ff5b5b' : '#552222')));
    }
    if (S.launchT < 0 || !G.cine) return;
    const c = G.cine, cs = pivot.$c; if (!cs) return;
    // in the room: the CubeSat slides into the deployer and the door swings shut
    if (c.i === 0){
      S.slideT += dt; const k = Math.min(1, S.slideT / 1.6), e = k * k * (3 - 2 * k), m = L.sat.$m;
      if (m && m.parent === L.dep.tube) m.position.z = (1 - e) * -L.dep.tube.userData.slide + e * (L.dep2.Lz / 2 - .08);
      L.dep.door.rotation.y = 1.9 * (1 - Math.min(1, Math.max(0, (S.slideT - 2.6) / .7)));
    }
    L.space.visible = c.i >= 1;
    if (c.i < 1) return;
    S.launchT += dt; const t = S.launchT;
    // each step of the film starts with its own shot: 1 = pushed out, 2 = turns to face Earth, 3 = unfolds
    S.shotAt = S.shotAt || {}; if (S.shotAt[c.i] == null) S.shotAt[c.i] = t; const at = i => S.shotAt[i] == null ? 1e9 : S.shotAt[i];
    L.dep2.door.rotation.y = Math.min(1, Math.max(0, (t - .6) / .8)) * 1.9;
    const H = labH(U) * LAB_DEP;
    // a firm push from the spring: quick at first, then gliding to a stop
    const out = Math.min(1, Math.max(0, (t - 1.4) / 2.8)), e = 1 - Math.pow(1 - out, 3);
    // start: lying in the tube with its bottom against the spring; end: well clear of the door
    const z0 = L.dep2.Lz / 2 - .08 - H / 2;
    pivot.position.set(0, 0, z0 + (S.endZ - z0) * e);
    L.dep2.setSpring(Math.max(.08, Math.min(1.3, L.dep2.Lz / 2 - .01 - (pivot.position.z + H / 2))));   // the spring follows the CubeSat until it is fully stretched
    const up = Math.min(1, Math.max(0, (t - at(2) - .3) / 3)), ue = up * up * (3 - 2 * up);
    pivot.rotation.x = -Math.PI / 2 * (1 - ue); pivot.rotation.y = Math.sin(t * .3) * .05 * ue;
    const un = Math.min(1, Math.max(0, (t - at(3) - .3) / 2.6)), u = un * un * (3 - 2 * un);
    cs.$parts.wings.forEach(h => h.rotation.x = -u * 1.57);
    (cs.$parts.sar || []).forEach(h => h.rotation.x = -u * 1.57);
    cs.$parts.antenna.forEach(a => { a.scale.z = 1 + u * 5; a.position.z = .15 * (1 + u * 5); });
    cs.$parts.wheels.forEach((w, i) => w.rotation.y += dt * (up > 0 && up < 1 ? 14 : 2 + i));
    L.earth.rotation.z += dt * .01;
    const fx = c.def.shots[c.i] && c.def.shots[c.i].fx, base = pivot.position.clone();
    L.flash.visible = fx === 'camera' && (c.t % 1.6) < .18; L.flash.position.copy(base).add(V3(0, -H / 2 - .3, 0));
    L.beam.visible = fx === 'sensor' || fx === 'sar'; if (L.beam.visible){ L.beam.material.color.set(fx === 'sar' ? '#ffb86b' : '#7fe8ff'); L.beam.position.copy(base).add(V3(0, -H / 2 - 4.2, 0)); L.beam.material.opacity = .14 + Math.sin(t * 5) * .06; L.beam.rotation.y += dt; }
    if (fx === 'wave'){ const k = (t * .7) % 1; L.wave.position.copy(base).add(V3(0, H / 2 + .2, 0)); L.wave.scale.setScalar(1 + k * 9); L.wave.material.opacity = (1 - k) * .8; } else L.wave.material.opacity = 0;
    labShot(fx);
  };
  // free build: a little workbench list near the bench, to take parts off again or swap a board when there is no room
  const drop1 = (list, k) => { const i = list.lastIndexOf(k); if (i >= 0) list.splice(i, 1); };   // take off just one, if there are two
  const unfit = k => { if (LAB_PARTS[k].payload) drop1(cfg.payloads, k); else if (LAB_PARTS[k].board) drop1(cfg.boards, k); else cfg[k] = false; L.rebuild(); };
  L.benchClick = k => {
    if (!free || S.phase !== 'build' || S.fly || G.cine || !has(k)) return;
    const c = S.carry, full = c && labFull(why(c));
    unfit(k); sfx('dust'); burst(V3(0, BENCH_Y + satH() * .5, 0), '#9fe8ff');
    if (full){
      // swap: the board taken off goes back to its table, the one Abe is holding goes in
      if (!why(c)){ g.remove(S.carryM); S.carryM = null; S.carry = null; fit(c); sfx('shard'); moonSays('Swapped! The ' + lcn(k) + ' went back to its table, and the ' + lcn(c) + ' is in.'); }
    }
    labChecklist(); L.benchKey = '';
  };
  L.benchPanel = () => {
    const el = document.getElementById('gBench'); if (!el) return;
    const show = free && S.phase === 'build' && !G.cine && near(HOME, 4.2);
    const fitted = [...cfg.payloads, ...cfg.boards, ...['solar', 'wings', 'antenna'].filter(k => cfg[k])];
    const full = S.carry && labFull(why(S.carry)), payFull = full && why(S.carry).startsWith('The payload');
    const key = show + '|' + S.carry + '|' + fitted.join(',');
    if (key === L.benchKey) return; L.benchKey = key;
    el.classList.toggle('on', show && fitted.length > 0);
    if (!show) return;
    const items = payFull ? fitted.filter(k => LAB_PARTS[k].payload) : full ? fitted.filter(k => LAB_PARTS[k].board || (LAB_PARTS[k].payload && cfg.payloads.length === 1)) : fitted;   // only parts that free up a board slot
    el.innerHTML = '<b></b><div class="bl"></div>';
    el.querySelector('b').textContent = full ? 'No room! Swap the ' + lcn(S.carry) + ' with:' : 'On the CubeSat. Tap a part to take it off:';
    for (const k of [...new Set(items)]){ const n = items.filter(x => x === k).length, b = document.createElement('button'); b.textContent = (full ? '⇄ ' : '✕ ') + LAB_PARTS[k].name + (n > 1 ? ' ×' + n : ''); b.onclick = e => { e.stopPropagation(); L.benchClick(k); }; el.querySelector('.bl').appendChild(b); }
  };
  L.tick = (dt, t) => {
    L.space.visible = false;
    L.benchPanel();
    const rr = Math.hypot(P.pos.x, P.pos.z), lim = R - 1.2; if (rr > lim){ P.pos.x *= lim / rr; P.pos.z *= lim / rr; }
    // carried things float above Abe's head
    if (S.carryM && !S.fly){ S.carryM.position.lerp(P.pos.clone().add(V3(0, S.carryM === L.sat ? 2.6 : 2.55, 0)).add(V3(0, Math.sin(t * 3) * .05, 0)), 1 - Math.exp(-dt * 12)); S.carryM.rotation.y += dt * .8; }
    if (S.fly){ const f = S.fly; f.t += dt / .8; const e = Math.min(1, f.t), k = e * e * (3 - 2 * e); f.m.position.lerpVectors(f.from, f.to, k); f.m.position.y += Math.sin(e * Math.PI) * (f.from.distanceTo(f.to) > .5 ? 1.2 : 0); f.m.scale.setScalar(f.s0 + (f.s1 - f.s0) * k); f.m.rotation.y *= (1 - k); if (e >= 1){ S.fly = null; f.m.rotation.y = 0; if (f.then) f.then(); } }
    // guided build: the marker shows where to go next
    const tg = L.target(); L.marker.ring.visible = L.marker.arrow.visible = !!tg;
    if (tg){ L.marker.ring.position.set(tg.x, .03, tg.z); L.marker.ring.material.opacity = .55 + Math.sin(t * 4) * .3; L.marker.arrow.position.set(tg.x, 4.1 + Math.sin(t * 3) * .25, tg.z); L.marker.arrow.rotation.y += dt * 2; }
    for (const st of Object.values(L.stations)){ const want = !free && S.phase === 'build' && !S.carry && !st.taken && (LAB_PARTS[st.k].payload ? 'payload' : st.k) === stepKey(); st.part.position.y = 1.02 + (want ? .15 + Math.sin(t * 3) * .1 : 0); st.part.rotation.y += dt * (want ? 1.2 : .15); }
    if (L.sat.$m) L.sat.$m.$parts.wheels.forEach((w, i) => w.rotation.y += dt * (1 + i));
    if (S.vacT >= 99 && L.vac.bell.position.y < BELL_UP) L.vac.bell.position.y = Math.min(BELL_UP, L.vac.bell.position.y + dt * 1.6);
    if (tg && !S.guide){ const d = Math.hypot(P.pos.x - tg.x, P.pos.z - tg.z); S.idle = d > 8 ? S.idle + dt : 0; if (S.idle > 6){ S.guide = true; S.idle = 0; say([['moon', 'This way! Follow me.']]); } }
  };
  const labTold = {};
  L.cine = free ? {shots: [
    {pos: [0, 6.5, 13], tgt: [0, 2, -4], line: ['moon', 'Free build! This time you choose the parts for a ' + U + 'U CubeSat.'], dur: 3},
    {pos: [2.6, 3.6 + U * .6, 3.8], tgt: [0, BENCH_Y + satH() * .5, 0], line: ['moon', 'A ' + U + 'U frame has room for ' + 4 * U + ' boards. Bigger CubeSats can carry star trackers, reaction wheels, solar wings, extra batteries, a radar and a Lab on a Chip.'], dur: 3},
    {pos: 'game', tgt: 'game', line: ['abe', 'When it is ready, I will pick it up from the workbench and test it!'], dur: 3}
  ], after: []} : {shots: [
    {pos: [0, 6.5, 13], tgt: [0, 2, -4], line: ['moon', 'Welcome to the CubeSat Lab! Today we build our very own satellite.'], dur: 3},
    {pos: [2.6, 3.2, 3.4], tgt: [0, 1.4, 0], line: ['moon', 'A CubeSat is a tiny satellite. One unit, called 1U, is a cube about 10 centimetres on each side.'], dur: 3},
    {pos: [-3, 4.5, 7], tgt: [-8, 1.5, 3], line: ['abe', 'And students can build them?'], dur: 2.5},
    {pos: [-3, 4.5, 7], tgt: [-8, 1.5, 3], line: ['moon', 'Yes! Schools and universities build CubeSats. Most of them fly around the Earth.'], dur: 3},
    {pos: 'game', tgt: 'game', line: ['moon', 'Our first CubeSat is a small 1U, with room for four boards. I will show you each part, one at a time.'], dur: 3}
  ], after: [['moon', 'First, the frame! Follow me.']]};
  L.startPals = [];
  return L;
}
// the pictures the payloads send home, shown at the end of the film
let labPhoto = null;
function labShot(fx){
  const el = document.getElementById('gLabShot'); if (!el) return;
  if (!L || !L.lab || !G.cine || !['camera', 'sensor', 'sar', 'labchip'].includes(fx)){ el.classList.remove('on'); return; }
  if (el.dataset.fx === fx && el.classList.contains('on')) return;
  el.dataset.fx = fx; const cv = el.querySelector('canvas'), c = cv.getContext('2d'), W = cv.width, H = cv.height;
  c.fillStyle = '#0b0e14'; c.fillRect(0, 0, W, H);
  if (fx === 'camera'){
    const draw = () => { c.drawImage(labPhoto, labPhoto.naturalWidth * .52, labPhoto.naturalHeight * .3, labPhoto.naturalWidth * .18, labPhoto.naturalHeight * .22, 0, 0, W, H); const v = c.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, W * .7); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H); };
    if (!labPhoto){ labPhoto = new Image(); labPhoto.onload = draw; labPhoto.src = 'tex/earth.webp'; } else if (labPhoto.complete) draw(); else labPhoto.onload = draw;
    el.querySelector('b').textContent = 'First picture of Earth!';
  } else if (fx === 'sar'){
    // a grainy black-and-white radar picture of a coast, the way SAR sees it
    const r = CA.rng(33), img = c.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++){ const land = y > H * .35 + Math.sin(x / 26) * 22 + Math.sin(x / 9) * 6, v = (land ? 150 : 30) + r() * (land ? 90 : 40) + (land && (x * 7 + y * 3) % 53 < 4 ? 60 : 0); const i = (y * W + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = Math.min(255, v); img.data[i + 3] = 255; }
    c.putImageData(img, 0, 0);
    el.querySelector('b').textContent = 'Radar picture, through the clouds';
  } else if (fx === 'labchip'){
    c.fillStyle = '#f4f7fb'; c.fillRect(0, 0, W, H); const r = CA.rng(44);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++){ const x = 30 + i * 52, y = 30 + j * 46, k = r(); c.fillStyle = k < .3 ? '#ff5b7a' : k < .6 ? '#2bd5ff' : '#2bf56a'; c.globalAlpha = .35 + r() * .6; c.beginPath(); c.arc(x, y, 16, 0, 7); c.fill(); c.globalAlpha = 1; c.strokeStyle = '#9aa3b2'; c.lineWidth = 2; c.stroke(); }
    el.querySelector('b').textContent = 'Lab on a Chip results';
  } else {
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#1d5fbf'); g.addColorStop(1, '#2a7ad8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const r = CA.rng(21);
    for (let i = 0; i < 16; i++){ const x = r() * W, y = r() * H, s = 20 + r() * 50; c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(x, y, s, s * .55, r(), 0, 7); c.fill(); if (r() < .5){ for (const [col, k] of [['#2bf56a', .7], ['#ffd23f', .45], ['#ff5b5b', .22]]){ c.fillStyle = col; c.globalAlpha = .75; c.beginPath(); c.ellipse(x, y, s * k, s * k * .5, 0, 0, 7); c.fill(); } c.globalAlpha = 1; } }
    el.querySelector('b').textContent = 'Rain and cloud map';
  }
  el.classList.add('on');
}
// grown-up shortcuts for checking the lab quickly: type "cubesat" to fit the parts, "launch" to watch the ending
let labTyped = '';
addEventListener('keydown', e => {
  if (!G.on || !L || !L.lab || e.key.length !== 1) return;
  labTyped = (labTyped + e.key.toLowerCase()).slice(-12); const S = L.state, cfg = L.cfg;
  if (labTyped.endsWith('cubesat') && S.phase === 'build' && !S.carry){
    Object.assign(cfg, {frame: true, solar: true, antenna: true});
    if (L.free){ cfg.payloads = ['camera', 'sensor']; cfg.boards = cfg.U > 1 ? ['computer', 'battery', 'battery', 'radio', 'wheels', 'sar', 'labchip', 'star'] : ['computer', 'battery', 'radio']; if (cfg.U > 1) cfg.wings = true; }
    else { cfg.payloads = ['camera']; cfg.boards = ['computer', 'battery', 'radio']; S.i = LAB_GUIDED.length; for (const st of Object.values(L.stations)) if (!LAB_PARTS[st.k].big){ st.taken = true; st.part.visible = false; } }
    cfg.boards = cfg.boards.slice(0, 4 * cfg.U - 1);
    L.rebuild(); S.phase = L.free ? 'build' : 'pickup'; S.guide = !L.free; labChecklist(); labTyped = '';
  }
  if (labTyped.endsWith('launch') && S.phase !== 'launch' && S.phase !== 'done' && cfg.frame && cfg.antenna){
    L.loadDeployer(); startCine(L.launchCine()); labTyped = '';
  }
});
function labChecklist(){
  const el = document.getElementById('gLab'); if (!el) return;
  if (!L || !L.lab){ el.innerHTML = ''; const bp = document.getElementById('gBench'); if (bp) bp.classList.remove('on'); return; }
  const S = L.state, ph = S.phase, cfg = L.cfg, items = [];
  const tested = ['deploy', 'launch', 'done'].includes(ph), testing = ['pickup', 'vacuum', 'testing', 'retrieve'].includes(ph);
  let cur, head;
  if (!L.free){
    head = 'Build a 1U CubeSat';
    LAB_GUIDED.forEach((k, i) => { const name = k === 'payload' ? (cfg.payloads[0] ? LAB_PARTS[cfg.payloads[0]].name : 'Payload') : LAB_PARTS[k].name; items.push(`<li class="${i < S.i ? 'ok' : i === S.i && ph === 'build' ? 'now' : ''}">${i < S.i ? '✓' : (i + 1) + '.'} ${name}</li>`); });
    cur = ph === 'build' ? 'Step ' + (S.i + 1) + ' of ' + LAB_GUIDED.length + ': ' + (LAB_GUIDED[S.i] === 'payload' ? 'Payload' : LAB_PARTS[LAB_GUIDED[S.i]].name) : testing ? 'Test the CubeSat' : ph === 'done' ? 'Launched!' : 'Launch';
  } else {
    head = 'Free build: ' + cfg.U + 'U CubeSat';
    const n = labBoardCount(cfg), parts = [...cfg.payloads, ...cfg.boards, ...['solar', 'wings', 'antenna'].filter(k => cfg[k])];
    items.push(`<li class="now">Boards: ${n} of ${4 * cfg.U}</li>`);
    for (const k of [...new Set(parts)]){ const n2 = parts.filter(x => x === k).length; items.push(`<li class="ok">✓ ${LAB_PARTS[k].name}${n2 > 1 ? ' ×' + n2 : ''}</li>`); }
    if (S.carry) items.push(`<li class="now">Carrying: ${LAB_PARTS[S.carry].name}</li>`);
    cur = cfg.U + 'U · boards ' + n + '/' + 4 * cfg.U + (S.carry ? ' · carrying ' + lcn(S.carry) : '');
  }
  items.push(`<li class="${tested ? 'ok' : testing ? 'now' : ''}">${tested ? '✓' : '•'} Test in the vacuum chamber</li>`);
  items.push(`<li class="${ph === 'done' ? 'ok' : tested ? 'now' : ''}">${ph === 'done' ? '✓' : '•'} Launch from the deployer</li>`);
  el.innerHTML = '<b></b><span class="cur"></span><ol>' + items.join('') + '</ol>';
  el.querySelector('b').textContent = head; el.querySelector('.cur').textContent = cur;
}
function labDone(){
  const S = L.state, cfg = L.cfg; S.phase = 'done'; labChecklist(); labShot(null);
  const prev = save.get(0); save.set(0, Object.assign(prev, {done: 1}, L.free ? {free: Math.max(prev.free || 0, cfg.U)} : {}));
  const names = list => list.map(k => lcn(k));
  const tally = list => [...new Set(list)].map(k => { const n = list.filter(x => x === k).length; return lcn(k) + (n > 1 ? ' ×' + n : ''); });
  const kinds = [...new Set([...cfg.payloads, ...cfg.boards.filter(k => LAB_PARTS[k].mission)])];
  const pays = andList(tally(kinds)), jobs = andList(kinds.map(k => LAB_JOB[k]));
  document.getElementById('gDoneT').textContent = 'Your ' + cfg.U + 'U CubeSat is in orbit!';
  document.getElementById('gDoneP').textContent = (L.free
    ? 'You built a ' + cfg.U + 'U CubeSat with ' + labBoardCount(cfg) + ' boards: ' + tally(cfg.boards).concat(cfg.payloads.length ? ['payload board (' + andList(tally(cfg.payloads)) + ')'] : []).join(', ') + '. Its ' + pays + ' will ' + jobs + '. '
    : 'You and Abe built a 1U CubeSat with four boards. Its ' + pays + ' will ' + jobs + '. Now the Free build is open: try a 2U or 3U CubeSat with star trackers, reaction wheels, solar wings, a radar or a Lab on a Chip! ')
    + 'CubeSats that travel far away, like to Mars, also need little rocket engines.';
  const nb = document.getElementById('gDoneNext'); nb.style.display = ''; nb.textContent = 'Play Level 1';
  document.getElementById('gDonePeek').style.display = 'none'; document.getElementById('gDoneAgain').textContent = 'Build another'; document.getElementById('gDoneMore').style.display = 'none';
  sfx('finish'); hint('');
  closeCards(); doneCard.classList.add('on'); G.paused = true;
}
// choosing what to build (after the first launch)
const labModeCard = card('gLabMode', `<h2>CubeSat Lab</h2><p>What would you like to build?</p><div class="grow"><button class="gb alt" data-m="0">Guided build (1U)</button><button class="gb" data-m="1">Free build: 1U</button><button class="gb" data-m="2">Free build: 2U</button><button class="gb" data-m="3">Free build: 3U</button><button class="gb alt" data-m="x">Back</button></div><p style="font-size:14px;opacity:.8;margin-top:12px">1U holds 4 boards, 2U holds 8 and 3U holds 12. Bigger CubeSats can carry extra batteries, a radar (SAR) or a Lab on a Chip. In a free build, Moon lets you choose. She only speaks up if a part is already on board or something is missing.</p>`);
labModeCard.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { labModeCard.classList.remove('on'); if (b.dataset.m === 'x'){ if (G.on && G.paused && !doneCard.classList.contains('on')) G.paused = false; return; } LAB.mode = +b.dataset.m; startLevel(0); });
function openLabMode(){ if (!save.get(0).done){ LAB.mode = 0; startLevel(0); return; } closeCards(); labModeCard.classList.add('on'); }

let L = null, abe = null, moon = null;
const pals = [];   // rescued friends flying beside Abe: {key, c}
const hasPal = k => pals.some(p => p.key === k);
const hasPower = k => ({slingshot: 'pluto', geyser: 'ceres'})[k] ? hasPal(({slingshot: 'pluto', geyser: 'ceres'})[k]) : false;
const P = {pos: V3(), vel: V3(), grounded: null, coyote: 0, air: 0, dj: true, face: 0, lastSafe: V3(), lastSafeS: null, catchT: 0, swing: null, knock: 0, wall: null, wallCool: 0};
const ui = {dust: 0, shard: false, relic: false, freed: false, sayQ: [], sayT: 0, hint: ''};
function startLevel(n){
  if (CA.abeClose) CA.abeClose();
  const def = n === 0 ? Object.assign(LAB, {build: buildLab}) : LEVELS[n - 1]; if (!def || !def.build) return;
  if (!CA.ready) return;
  closeCards();
  const bootEl = document.getElementById('boot'); if (bootEl) bootEl.remove(); document.body.classList.remove('booting');
  CA.started = true; CA.startMusic(); CA.autoSet(false);
  if (CA.mode === 'explore') CA.setMode('story');
  CA.setScope(null); CA.setStorySolar(false); CA.setStage(null);
  if (G.group){ G.group.parent && G.group.parent.remove(G.group); }
  L = def.build(); L.n = n; G.lvl = def; G.group = L.group; CA.sceneEl.object3D.add(L.group);
  abe = gameChar('abe'); L.group.add(abe.root);
  moon = gameChar('moon'); L.group.add(moon.root); moon.root.scale.setScalar(1.05);
  pals.length = 0;
  for (const k of (L.startPals || [])) addPal(k, gameChar(k));
  Object.assign(ui, {beaconLock: false, left: null, dust: 0, shard: false, relic: false, freed: false, done: false, caught: false, codexAt: 0, doneAt: 0, freedAt: 0, sayQ: [], sayT: 0, hint: ''});
  errBox.style.display = 'none';
  G.camF = 1; P.boostT = 0; camDrag = null; for (const k in keys) keys[k] = false; stick.x = stick.y = 0; wantJump = 0; wantPow = false;
  P.pos.copy(L.startPos); P.vel.set(0, 0, 0); P.dashT = 0; P.dashUsed = false; P.dashCool = 0; P.grounded = null; P.dj = true; P.face = Math.PI; P.lastSafe.copy(L.startPos); P.catchT = 0; P.swing = null; P.knock = 0; P.wall = null; P.wallCool = 0;
  camS.yaw = 0; camS.pitch = .32;
  P.grounded = L.solids[0];
  { const m = /gtp=(-?[\d.]+),(-?[\d.]+),(-?[\d.]+)/.exec(location.hash); if (m) P.pos.set(+m[1], +m[2], +m[3]); }   // for testing: start somewhere else in the level
  CA.world.visible = false;
  // lights for the game: soft fill only, the level adds its own sun
  CA.LIGHTS.hemi.intensity = .55; CA.LIGHTS.dir.intensity = 0; CA.LIGHTS.sun.intensity = 0;
  document.querySelectorAll('[data-aframe-default-light]').forEach(el => el.object3D.traverse(o => { if (o.isLight){ if (o.userData.i0 == null) o.userData.i0 = o.intensity; o.intensity = o.userData.i0 * .35; } }));
  const fog = CA.sceneEl.object3D.fog; if (fog){ G.fog0 = fog.density; fog.density = .006; fog.color && fog.color.set('#0b0e14'); }
  G.on = true; G.paused = false; G.t = 0; G.cine = null; G.cineWait = false; G.eye = null;
  sndBtn.setAttribute('aria-pressed', CA.music.on); gameMusic(true);
  document.body.classList.add('gaming'); document.body.classList.toggle('labmode', !!L.lab); labChecklist();
  document.getElementById('gPow').textContent = L.lab ? 'Use' : 'Power';
  orbs(); counts();
  if (!save.get('help').seen){ helpCard.classList.add('on'); G.paused = true; save.set('help', {seen: 1}); G.cineWait = true; }
  else startCine();
}
function exitGame(){
  if (CA.abeClose) CA.abeClose();
  G.on = false; closeCards(); gameMusic(false); document.body.classList.remove('cine'); G.cine = null;
  if (G.group && G.group.parent) G.group.parent.remove(G.group);
  G.group = null; L = null;
  document.body.classList.remove('gaming');
  const fog = CA.sceneEl.object3D.fog; if (fog && G.fog0 != null) fog.density = G.fog0;
  document.querySelectorAll('[data-aframe-default-light]').forEach(el => el.object3D.traverse(o => { if (o.isLight && o.userData.i0 != null) o.intensity = o.userData.i0; }));
  hint(''); const cap = document.getElementById('cap'); cap.classList.remove('on');
  CA.restoreStory();
  if (CA.music.on) CA.startMusic();
}
function closeCards(){ for (const c of [mapCard, helpCard, codexCard, doneCard, postCard, pauseCard, peekCard, charCard, labModeCard]) c.classList.remove('on'); stopPeek(); stopChar(); }
function orbs(){
  const el = hud.querySelector('.orbs'); el.innerHTML = '';
  const add = (name, color) => { const d = document.createElement('div'); d.className = 'orb' + (name ? '' : ' empty'); d.title = name || 'Empty slot'; d.innerHTML = name ? `<i style="background:${color}"></i>` : '+'; el.appendChild(d); };
  add('Moon: Lunar Double-Jump and Gravity Catch', 'radial-gradient(circle at 35% 35%,#e8eef2,#7d8f99)');
  const look = {pluto: ['Pluto: Barycenter Slingshot', 'radial-gradient(circle at 35% 35%,#f0d2b0,#a8764c)'], ceres: ['Ceres: Cryo-Geyser Launch', 'radial-gradient(circle at 35% 35%,#e6e8ee,#6f7180)'], vesta: ['Vesta: Magnetic Wall-Anchor', 'radial-gradient(circle at 35% 35%,#d8cbb4,#7d6d58)'], phobos: ['Phobos: Tidal Dash', 'radial-gradient(circle at 35% 35%,#a89a8a,#4e463e)']};
  for (let i = 0; i < 3; i++){ const p = pals[i]; if (p && look[p.key]) add(...look[p.key]); else add('', ''); }
}
function totals(){ let s = 0, r = 0; for (const l of LEVELS){ const v = save.get(l.n); if (v.shard) s++; if (v.relic) r++; } return {s, r}; }
function counts(){
  // this level only: what was found now or on an earlier visit
  if (L && L.lab) return;
  const cur = save.get(L ? L.n : 0), def = L ? LEVELS[L.n - 1] : LEVELS[0];
  document.getElementById('gDust').textContent = ui.dust + (L ? '/' + L.dustTotal : '');
  document.getElementById('gShard').textContent = (ui.shard ? 1 : 0) + '/' + def.shards;
  document.getElementById('gShardL').textContent = (def.shardName || 'Comet shard') + ' '; document.getElementById('gShardBox').title = def.shardName || 'Comet shard';
  document.getElementById('gRelic').textContent = (ui.relic ? 1 : 0) + '/' + def.relics;
}
function hint(text){ if (ui.hint === text) return; ui.hint = text; const h = document.getElementById('gHint'); h.textContent = document.body.classList.contains('touch') ? text.replace(/^Press E/, 'Tap ' + document.getElementById('gPow').textContent) : text; h.classList.toggle('on', !!text); }
const CHUNK_T = 2.4;   // seconds each caption piece stays up
function chunks(line){
  const [who, text] = line, w = text.split(/\s+/).filter(Boolean);
  if (w.length <= 6) return [[who, text]];
  const n = Math.ceil(w.length / 6), size = Math.ceil(w.length / n), out = [];
  for (let i = 0; i < n; i++){ const part = w.slice(i * size, (i + 1) * size).join(' ').replace(/[.…]+$/, i < n - 1 ? '' : '$&'); out.push([who, (i ? '…' : '') + part + (i < n - 1 ? '…' : '')]); }
  return out;
}
function say(lines){ for (const l of lines) ui.sayQ.push(...chunks(l)); if (ui.sayT <= 0) nextLine(); }
function nextLine(){
  const cap = document.getElementById('cap');
  const ln = ui.sayQ.shift();
  if (!ln){ cap.classList.remove('on'); ui.sayT = 0; return; }
  const [who, text] = ln; cap.textContent = '';
  if (who){ const b = document.createElement('b'); b.textContent = (L.speak[who] || who) + ': '; if (who === 'rogue') b.style.color = '#5a1d06'; cap.appendChild(b); }
  cap.appendChild(document.createTextNode(text)); cap.classList.add('on');
  ui.sayT = CHUNK_T + Math.max(0, text.split(' ').length - 4) * .2;
}

/* ---------------- input ---------------- */
addEventListener('keydown', e => {
  if (!G.on || G.cine) return;
  const k = e.key.toLowerCase();
  if (k === 'escape'){ e.preventDefault(); togglePause(); return; }
  if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
  if (k === ' ' && !keys[' ']) wantJump = .15;
  if ((k === 'e' || k === 'enter') && !keys[k]){ const open = [postCard, codexCard].find(c => c.classList.contains('on')); if (open){ open.querySelector('.gb').click(); keys[k] = true; return; } }
  if (k === 'e' && !keys.e) wantPow = true;
  keys[k] = true;
}, true);
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
function togglePause(){ if (!G.on) return; const on = !pauseCard.classList.contains('on'); closeCards(); pauseCard.classList.toggle('on', on); G.paused = on; }
const cv = () => CA.sceneEl.canvas;
addEventListener('pointerdown', e => {
  if (!G.on || G.paused || e.target !== cv()) return;
  if (e.pointerType === 'touch') document.body.classList.add('touch');
  camDrag = {id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now()};
});
// a quick tap (not a camera drag) on Abe opens his menu: outfit switch, dance / random animation
function tapAbe(d, e){
  if (!d || Math.hypot(e.clientX - d.x0, e.clientY - d.y0) >= 10 || performance.now() - d.t0 >= 450 || G.cine) return;
  if (abe && CA.abeAt && CA.abeAt(abe, e.clientX, e.clientY)){ CA.abeOpen(abe); return; }
  // other characters: Moon, friends flying with Abe, the captured friend, the Rogue -> the character screen
  const cam = CA.camEl.getObject3D('camera'); if (!cam) return;
  const cands = [['moon', moon && moon.root, 1]];
  for (const p of pals) cands.push([p.key, p.c.root, 1.2]);
  if (L.captive) cands.push([L.n === 2 ? 'ceres' : 'pluto', L.captive.root, 2]);
  if (L.warden && L.warden.visible) cands.push([L.n === 2 ? 'icy' : 'brown', L.warden, 4.5]);
  let best = null, bd = 1e9; const v = V3();
  for (const [k, o, r] of cands){
    if (!o || !CHARS[k] || !charUnlocked(k)) continue;
    o.getWorldPosition(v); const dist = v.distanceTo(cam.getWorldPosition(V3())); v.project(cam); if (v.z > 1) continue;
    const sx = (v.x + 1) / 2 * innerWidth, sy = (1 - v.y) / 2 * innerHeight, rad = Math.max(30, r / dist * innerHeight * 1.2);
    const dd = Math.hypot(sx - e.clientX, sy - e.clientY); if (dd < rad && dd < bd){ bd = dd; best = k; }
  }
  if (best) openCharacter(best);
}
addEventListener('pointermove', e => {
  if (!camDrag || camDrag.id !== e.pointerId) return;
  camS.yaw -= (e.clientX - camDrag.x) * .006; camS.pitch = Math.max(-.15, Math.min(1.1, camS.pitch + (e.clientY - camDrag.y) * .004));
  camDrag.x = e.clientX; camDrag.y = e.clientY; camS.lastDrag = G.t;
});
addEventListener('pointerup', e => { if (camDrag && camDrag.id === e.pointerId){ tapAbe(camDrag, e); camDrag = null; } });
addEventListener('pointercancel', () => { camDrag = null; });
// touch stick and buttons
{
  const st = document.getElementById('gStick'), knob = st.querySelector('i');
  const upd = e => { const r = st.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2); const l = Math.hypot(dx, dy); if (l > 1){ dx /= l; dy /= l; } stick.x = dx; stick.y = dy; const tr = r.width * .29; knob.style.transform = `translate(${dx * tr}px,${dy * tr}px)`; };
  st.addEventListener('pointerdown', e => { stick.id = e.pointerId; st.setPointerCapture(e.pointerId); upd(e); });
  st.addEventListener('pointermove', e => { if (stick.id === e.pointerId) upd(e); });
  const end = e => { if (stick.id !== e.pointerId) return; stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  document.getElementById('gJump').addEventListener('pointerdown', e => { e.preventDefault(); wantJump = .15; keys[' '] = true; });
  document.getElementById('gJump').addEventListener('pointerup', () => { keys[' '] = false; });
  document.getElementById('gPow').addEventListener('pointerdown', e => { e.preventDefault(); const open = [postCard, codexCard].find(c => c.classList.contains('on')); if (open){ open.querySelector('.gb').click(); return; } wantPow = true; });
  const rb = document.getElementById('gRun'); rb.addEventListener('click', () => { runToggle = !runToggle; rb.setAttribute('aria-pressed', runToggle); });
  // dragging on the open part of the touch area turns the camera
  touch.addEventListener('pointerdown', e => { if (e.target !== touch) return; camDrag = {id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now()}; });
}
addEventListener('touchstart', () => document.body.classList.add('touch'), {once: true, passive: true});

/* ---------------- physics ---------------- */
const GRAV = 24, JUMP = 9.4, DJ = 8.6, WALK = 5.4, RUN = 8.8, BODY_R = .36, DASH = 21, DASH_T = .24;
// Tidal Dash (Level 4 on): a quick burst the way Abe is going. On the ground any time; in the air once per jump.
function dashReady(){ return !P.swing && !P.wall && !(P.catchT > 0) && !(P.dashT > 0) && !(P.dashCool > 0) && (P.grounded || !P.dashUsed); }
function startDash(){
  if (!dashReady()) return false;
  let ix = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0) + stick.x, iz = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0) + stick.y;
  const sy = Math.sin(camS.yaw), cy = Math.cos(camS.yaw); let dx = ix * cy + iz * sy, dz = -ix * sy + iz * cy, l = Math.hypot(dx, dz);
  if (l < .1){ dx = Math.sin(P.face); dz = Math.cos(P.face); l = 1; }
  P.dashDir = V3(dx / l, 0, dz / l); P.dashT = DASH_T; P.dashCool = .35; P.face = Math.atan2(dx, dz); P.knock = 0;
  if (!P.grounded){ P.dashUsed = true; P.vel.y = Math.max(P.vel.y, 1.2); }
  sfx('dash'); burst(P.pos.clone().add(V3(0, .9, 0)), '#ff9a5c'); return true;
}
function surfaceUnder(px, pz, py, prevY){
  // highest solid top that the feet pass through this frame
  let best = null;
  for (const s of L.solids){
    if (s.off) continue;
    const dx = px - s.x, dz = pz - s.z;
    if (dx * dx + dz * dz > s.r * s.r) continue;
    if (prevY >= s.y - .05 && py <= s.y + .02 && (!best || s.y > best.y)) best = s;
  }
  return best;
}
function pushOut(){
  if (!P.grounded && P.offT === 1e9) P.offT = G.t;   // when Abe left the ground (see the scramble rule below)
  for (const s of L.solids){
    if (s.off) continue;
    const bottom = s.bottom != null ? s.bottom : s.y - .9;
    if (P.pos.y >= s.y - .05 || P.pos.y + 1.9 < bottom) continue;
    const dx = P.pos.x - s.x, dz = P.pos.z - s.z, d = Math.hypot(dx, dz), m = s.r + BODY_R;
    // kid-friendly scramble: bumping the side of a ledge whose top is just above Abe's feet pops him up onto it
    if (d < m && d > 1e-4 && s.bottom == null && s.y - P.pos.y < .8 && !P.catchT && !P.swing && !(P.offS === s && G.t - P.offT < .6) && (P.vel.x * -dx + P.vel.z * -dz) > 0){ const k = Math.max(.2, s.r - .25) / d; P.pos.set(s.x + dx * k, s.y + .02, s.z + dz * k); P.vel.y = Math.min(P.vel.y, 0); continue; }
    if (d < m && d > 1e-4){ P.pos.x = s.x + dx / d * m; P.pos.z = s.z + dz / d * m; const vn = (P.vel.x * dx + P.vel.z * dz) / d; if (vn < 0){ P.vel.x -= dx / d * vn; P.vel.z -= dz / d * vn; } }
  }
}
function step(dt){
  // moving platforms (they carry Abe along)
  for (const mv of L.movers){
    const p = mv.at(G.t);
    const dx = p.x - mv.s.x, dy = p.y - mv.s.y, dz = p.z - mv.s.z;
    mv.s.x = p.x; mv.s.y = p.y; mv.s.z = p.z; mv.s.mesh.position.set(p.x, p.y, p.z);
    if (mv.spin){ const da = mv.spin * dt; mv.s.mesh.rotation.y += da;
      if (P.grounded === mv.s){ const ox = P.pos.x - (p.x - dx), oz = P.pos.z - (p.z - dz), c = Math.cos(-da), sn = Math.sin(-da); P.pos.x = p.x - dx + ox * c - oz * sn; P.pos.z = p.z - dz + ox * sn + oz * c; P.face += da; } }
    if (P.grounded === mv.s){ P.pos.x += dx; P.pos.y += dy; P.pos.z += dz; }
  }
  crumbleTick(dt);
  if (P.catchT > 0) return catchTick(dt);
  if (P.swing) return swingTick(dt);
  // input relative to the camera
  let ix = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0) + stick.x;
  let iz = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0) + stick.y;
  const il = Math.hypot(ix, iz); if (il > 1){ ix /= il; iz /= il; }
  const sy = Math.sin(camS.yaw), cy = Math.cos(camS.yaw);
  const wx = ix * cy + iz * sy, wz = -ix * sy + iz * cy;
  const run = keys.shift || runToggle || Math.hypot(stick.x, stick.y) > .97;
  const top = run ? RUN : WALK, want = V3(wx * top, 0, wz * top);
  const acc = P.grounded ? 14 : 9;
  if (P.dashT > 0){ P.dashT -= dt; P.vel.x = P.dashDir.x * DASH; P.vel.z = P.dashDir.z * DASH; if (P.dashT <= 0){ P.vel.x *= .5; P.vel.z *= .5; } }
  else if (P.knock > 0) P.knock -= dt; else { P.vel.x = CA.lerp(P.vel.x, want.x, 1 - Math.exp(-acc * dt)); P.vel.z = CA.lerp(P.vel.z, want.z, 1 - Math.exp(-acc * dt)); }
  P.dashCool = Math.max(0, (P.dashCool || 0) - dt);
  if (il > .1) P.face = Math.atan2(wx, wz);
  // jumping: a little forgiveness at ledges (coyote time) and for early presses
  if (P.grounded) { P.coyote = .12; P.dj = true; P.dashUsed = false; } else P.coyote -= dt;
  P.wallCool = Math.max(0, P.wallCool - dt);
  if (P.wall) return wallTick(dt, il, wx, wz);
  if (wantJump > 0){
    if (P.coyote > 0){ P.vel.y = JUMP; P.grounded = null; P.coyote = 0; wantJump = 0; abe.jump = 0; sfx('jump'); }
    else if (P.dj){ P.vel.y = DJ; P.dj = false; wantJump = 0; lunarBoost(); sfx('dj'); }
  }
  wantJump = Math.max(0, wantJump - dt);
  if (P.boostT > 0) P.boostT -= dt;
  else if (!keys[' '] && P.vel.y > 3) P.vel.y -= GRAV * dt * 1.2;   // let go early for a smaller hop
  P.vel.y -= GRAV * dt;
  if (P.dashT > 0) P.vel.y = Math.max(P.vel.y, .4);   // a dash holds Abe level in the air
  const prevY = P.pos.y;
  P.pos.addScaledVector(P.vel, dt);
  // land on things
  if (P.vel.y <= 0){
    const s = surfaceUnder(P.pos.x, P.pos.z, P.pos.y, prevY);
    if (s){ P.pos.y = s.y; P.vel.y = 0; if (!P.grounded){ landPuff(); if (prevY - s.y > .02) sfx('land'); } P.grounded = s; P.offS = s; P.offT = 1e9; if (!s.noSafe){ P.lastSafe.set(s.x, s.y, s.z); P.lastSafeS = s; } }
    else if (P.grounded){
      const dx = P.pos.x - P.grounded.x, dz = P.pos.z - P.grounded.z;
      if (P.grounded.off || dx * dx + dz * dz > P.grounded.r * P.grounded.r) P.grounded = null; else P.pos.y = P.grounded.y;
    }
  } else P.grounded = null;
  pushOut(); wallsOut();
  if (!P.grounded && !P.wall && il > .1) tryWallRun();
  if (P.pos.y < Math.max(L.deathY, P.lastSafe.y - 11)) startCatch();
}
// ---- crumbling ice ledges: crack a moment after Abe lands, drop away, then grow back
function crumbleTick(dt){
  for (const s of L.solids){
    const c = s.crumble; if (!c) continue;
    if (c.state === 'ok' && P.grounded !== s && !c.warned) c.t = Math.max(0, c.t - dt);
    if (c.state === 'ok' && P.grounded === s){ c.t += dt; if (c.t > .25 && !c.warned){ c.warned = true; sfx('crack'); } if (c.t > .9){ c.state = 'fall'; c.t = 0; s.off = true; if (P.grounded === s) P.grounded = null; } }
    if (c.state === 'ok'){ const sh = c.t > .25 ? Math.sin(G.t * 60) * .05 * Math.min(1, c.t * 2) : 0; s.mesh.position.x = s.x + sh; }
    else if (c.state === 'fall'){ c.t += dt; s.mesh.position.y = s.y - c.t * c.t * 9; s.mesh.rotation.z = c.t * .6; if (c.t > 1.4){ c.state = 'gone'; c.t = 0; s.mesh.visible = false; } }
    else if (c.state === 'gone'){ c.t += dt; if (c.t > 2.6){ c.state = 'ok'; c.t = 0; c.warned = false; s.off = false; s.mesh.visible = true; s.mesh.rotation.z = 0; s.mesh.position.set(s.x, s.y, s.z); s.mesh.scale.setScalar(.01); CA.tween(.4, e => s.mesh.scale.setScalar(Math.max(.01, e))); } }
  }
}
// ---- flex strips: curved, twisting bands Abe runs along on the inside, like a ninja course.
// They bend under him the longer he stays on, then spring back once he leaves.
const UP = V3(0, 1, 0), SAG_MAX = 1.2, SAG_RATE = .62, SAG_DROP = 1.9;
// twist profile: zero (flat, like the platforms) at both ends, full twist in the middle, no kinks
const twist = peak => u => { const s = Math.sin(Math.PI * Math.max(0, Math.min(1, u))); return peak * s * s * (3 - 2 * s); };
// within this many metres of either end the band stays flat and stiff, so it meets the platforms cleanly
const STRIP_END = 3;
function stripTaper(w, s){ const x = Math.max(0, Math.min(1, s / STRIP_END, (w.len - s) / STRIP_END)); return x * x * (3 - 2 * x); }
function makeStrip(L, pts, opt = {}){
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), N = 72, M = 12, W = opt.w || 1.5, K = opt.cup == null ? .32 : opt.cup;
  const len = curve.getLength(), w = {curve: true, run: true, N, M, W, len, P: [], T: [], Nn: [], A: [], exitK: opt.exitK || .6, sagS: 0, relAmp: 0, relT: 9, live: 0};
  for (let i = 0; i <= N; i++){
    const u = i / N, p = curve.getPointAt(u), T = curve.getTangentAt(u).normalize();
    const S = V3(-T.z, 0, T.x).normalize(), r = opt.roll(u);            // r < 0: the band is on Abe's left
    const Nn = UP.clone().multiplyScalar(Math.cos(r)).addScaledVector(S, -Math.sin(r)).normalize();
    const A = V3().crossVectors(T, Nn).normalize();
    w.P.push(p); w.T.push(T); w.Nn.push(Nn); w.A.push(A);
  }
  // the band: a cupped surface, so its edges curl up towards Abe
  const pos = new Float32Array((N + 1) * (M + 1) * 3), col = new Float32Array(pos.length), idx = [];
  w.base = pos; w.vAcross = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++){
    const tp = stripTaper(w, i / N * len), v = (j / M * 2 - 1) * W, q = w.P[i].clone().addScaledVector(w.A[i], v).addScaledVector(w.Nn[i], K * (.25 + .75 * tp) * v * v - .03), o = (i * (M + 1) + j) * 3;
    pos[o] = q.x; pos[o + 1] = q.y; pos[o + 2] = q.z;
    const stripe = (Math.floor(i / 3) % 2) ? .85 : 1, edge = Math.abs(j / M * 2 - 1) > .8;
    const c = new THREE.Color(edge ? '#2bf5a0' : opt.color || '#7fa9c4').multiplyScalar(edge ? 1 : stripe);
    col[o] = c.r; col[o + 1] = c.g; col[o + 2] = c.b;
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++){ const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos.slice(), 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({vertexColors: true, side: THREE.DoubleSide, roughness: .45, metalness: .25, emissive: '#0d2a3a', emissiveIntensity: .6}));
  L.group.add(mesh); w.mesh = mesh; w.geo = geo;
  // a glowing run line down the middle, so kids can see where to go
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 3), 3));
  w.line = new THREE.Line(lg, new THREE.LineBasicMaterial({color: '#7df9ff'})); L.group.add(w.line);
  // little arrows along the run line
  w.arrows = [];
  for (let i = 6; i < N - 3; i += 9){ const a = glowSprite('rgba(125,249,255,.85)', .7); L.group.add(a); w.arrows.push([a, i]); }
  const lab = labelSprite('Bent Strip', '#7df9ff'); lab.position.copy(w.P[Math.round(N * .08)]).add(V3(0, 1.7, 0)); L.group.add(lab); w.lab = lab;
  L.walls.push(w); stripShape(w, 0); return w;
}
function camClip(a, b){
  const q = V3();
  for (let k = 1; k <= 24; k++){
    const f = k / 24; q.copy(a).lerp(b, f);
    for (const s of L.solids){
      if (s.off) continue;
      const bottom = s.bottom != null ? s.bottom : s.y - 1.7;
      if (q.y < s.y + .4 && q.y > bottom - .4 && Math.hypot(q.x - s.x, q.z - s.z) < s.r + .45) return Math.max(.12, (k - 1.5) / 24);
    }
    // and out of the Rogue Planet (it is big, spiky and surrounded by rubble)
    if (L.warden && L.warden.visible && q.distanceTo(L.warden.position) < 9) return Math.max(.12, (k - 1.5) / 24);
  }
  return 1;
}
function stripSag(w, i){
  // how far the band bends at sample i right now
  const si = i / w.N * w.len, live = P.wall && P.wall.w === w;
  const amp = live ? Math.min(SAG_MAX, P.wall.t * SAG_RATE) * (P.wall.slow ? 1.35 : 1) : w.relAmp * Math.exp(-2.6 * w.relT) * Math.cos(9 * w.relT);
  const at = live ? P.wall.s : w.sagS, g = Math.exp(-Math.pow((si - at) / 2.8, 2));
  return (amp * g + Math.sin(G.t * 1.4 + i * .18) * .05) * stripTaper(w, si);     // plus a slow idle sway; the ends stay put
}
function stripVec(w, i){ return V3(0, -.85, 0).addScaledVector(w.Nn[i], -.3); }
function stripShape(w, dt){
  w.relT += dt;
  const pa = w.geo.attributes.position.array, la = w.line.geometry.attributes.position.array, M = w.M;
  for (let i = 0; i <= w.N; i++){
    const sg = stripSag(w, i), d = stripVec(w, i);
    for (let j = 0; j <= M; j++){ const o = (i * (M + 1) + j) * 3, e = 1 - Math.pow(j / M * 2 - 1, 2) * .35; pa[o] = w.base[o] + d.x * sg * e; pa[o + 1] = w.base[o + 1] + d.y * sg * e; pa[o + 2] = w.base[o + 2] + d.z * sg * e; }
    const c = (i * (M + 1) + M / 2) * 3; la[i * 3] = pa[c] + w.Nn[i].x * .05; la[i * 3 + 1] = pa[c + 1] + w.Nn[i].y * .05; la[i * 3 + 2] = pa[c + 2] + w.Nn[i].z * .05;
  }
  w.geo.attributes.position.needsUpdate = true; w.line.geometry.attributes.position.needsUpdate = true;
  if (P.wall && P.wall.w === w || w.relT < 1.5) w.geo.computeVertexNormals();
  for (const [a, i] of w.arrows){ const c = (i * (M + 1) + M / 2) * 3; a.position.set(pa[c], pa[c + 1], pa[c + 2]).addScaledVector(w.Nn[i], .35); a.material.opacity = .45 + .45 * Math.sin(G.t * 5 - i * .3); }
}
function stripSample(w, s){
  const f = Math.max(0, Math.min(w.N, s / w.len * w.N)), i = Math.min(w.N - 1, Math.floor(f)), k = f - i;
  const lerp3 = (a, b) => a.clone().lerp(b, k);
  return {i: Math.round(f), p: lerp3(w.P[i], w.P[i + 1]), T: lerp3(w.T[i], w.T[i + 1]).normalize(), Nn: lerp3(w.Nn[i], w.Nn[i + 1]).normalize()};
}
function stripTick(dt, il){
  const r = P.wall, w = r.w; r.t += dt;
  r.slow = il < .3;
  r.speed = CA.lerp(r.speed, r.slow ? 3.2 : RUN, 1 - Math.exp(-dt * 4));
  r.s += r.sgn * r.speed * dt;
  const sm = stripSample(w, r.s), sag = stripSag(w, sm.i), d = stripVec(w, sm.i);
  P.pos.copy(sm.p).addScaledVector(d, sag).addScaledVector(sm.Nn, .04);
  P.vel.copy(sm.T).multiplyScalar(r.sgn * r.speed);
  P.face = Math.atan2(P.vel.x, P.vel.z); r.N = sm.Nn;
  if (!r.puffT || G.t > r.puffT){ r.puffT = G.t + .12; landPuff(); }
  const leave = vel => { w.relAmp = Math.min(SAG_MAX, r.t * SAG_RATE); w.relT = 0; w.sagS = r.s; P.wall = null; P.wallCool = .35; P.dj = true; P.vel.copy(vel); };
  if (wantJump > 0){ wantJump = 0; sfx('jump'); leave(sm.T.clone().multiplyScalar(r.sgn * r.speed * .7).addScaledVector(sm.Nn, 4.5).add(V3(0, JUMP * .9, 0))); return; }
  if (r.s < 0 || r.s > w.len){
    // the band ends flat and level on the next platform: just run straight off onto it
    const end = r.s > w.len ? w.N : 0; P.pos.copy(w.P[end]).add(V3(0, .05, 0));
    leave(w.T[end].clone().multiplyScalar(r.sgn * r.speed * w.exitK).setY(0)); return; }
  if (r.t * SAG_RATE * (r.slow ? 1.35 : 1) > SAG_DROP){
    // stayed too long: the band bends away and Abe slides off (Moon will catch him)
    leave(sm.Nn.clone().multiplyScalar(2).add(V3(0, -2, 0))); sfx('bump');
    if (!ui.stripTold){ ui.stripTold = true; say([['moon', 'Keep running! The Bent Strip bends if you stay too long.']]); }
  }
}
// ---- walls: flat rock faces Abe can't walk through but can run along
function wallLocal(w){ const dx = P.pos.x - w.c.x, dz = P.pos.z - w.c.z; return {along: dx * w.dir.x + dz * w.dir.z, off: dx * w.n.x + dz * w.n.z}; }
function wallsOut(){
  for (const w of (L.walls || [])){
    if (w.curve) continue;
    if (P.pos.y > w.y1 - .1 || P.pos.y + 1.8 < w.y0) continue;
    const {along, off} = wallLocal(w), m = w.th / 2 + BODY_R;
    if (Math.abs(along) < w.half + BODY_R * .5 && Math.abs(off) < m){ const sd = off >= 0 ? 1 : -1, push = m - Math.abs(off); P.pos.x += w.n.x * sd * push; P.pos.z += w.n.z * sd * push; const vn = P.vel.x * w.n.x + P.vel.z * w.n.z; if (vn * sd < 0){ P.vel.x -= w.n.x * vn; P.vel.z -= w.n.z * vn; } }
  }
}
function tryWallRun(){
  if (P.wallCool > 0 || P.swing || P.catchT) return;
  for (const w of (L.walls || [])){
    if (w.curve){
      let bi = -1, bd = 1.9;
      for (let i = 1; i < w.N - 3; i++){ const d = w.P[i].distanceTo(P.pos); if (d < bd){ bd = d; bi = i; } }
      if (bi < 0) continue;
      const vt = P.vel.dot(w.T[bi]);
      if (Math.abs(vt) < 1.5) continue;
      P.wall = {w, s: bi / w.N * w.len, sgn: vt > 0 ? 1 : -1, t: 0, speed: Math.max(RUN * .85, Math.abs(vt))}; P.dj = true; P.grounded = null; sfx('wall');
      if (!ui.wallTold){ ui.wallTold = true; say([['moon', 'You\'re on the Bent Strip! Keep running, or jump to leap off!']]); }
      return;
    }
    if (w.magnet){
      // magnet boots: any jump at an iron wall sticks, from any angle
      if (P.pos.y < w.y0 - .4 || P.pos.y > w.y1 - 1.2) continue;
      const {along, off} = wallLocal(w), m = w.th / 2 + BODY_R;
      if (Math.abs(along) > w.half - .3 || Math.abs(off) > m + .5) continue;
      P.wall = {w, side: off >= 0 ? 1 : -1, sgn: 1, t: 0}; P.dj = true; P.vel.set(0, 0, 0); sfx('wall');
      if (!ui.magTold){ ui.magTold = true; say([['moon', 'Stuck! Keep running to climb along the wall. Jump to let go.']]); }
      return;
    }
    if (!w.run || P.pos.y < w.y0 - .4 || P.pos.y > w.y1 - 1.2) continue;
    const {along, off} = wallLocal(w), m = w.th / 2 + BODY_R;
    if (Math.abs(along) > w.half - .3 || Math.abs(off) > m + .35) continue;
    const va = P.vel.x * w.dir.x + P.vel.z * w.dir.z;
    if (Math.abs(va) < 3.2) continue;
    P.wall = {w, side: off >= 0 ? 1 : -1, sgn: va > 0 ? 1 : -1, t: 0}; P.dj = true; P.vel.y = Math.min(4, Math.max(P.vel.y, 2.5)); sfx('wall');
    if (!ui.wallTold){ ui.wallTold = true; say([['moon', 'Run along the wall! Jump to leap off!']]); }
    return;
  }
}
// magnet boots on an iron wall: Abe stays stuck; pushing along the wall walks him along it, climbing its slope
function magnetTick(dt, il, wx, wz){
  const r = P.wall, w = r.w; r.t += dt;
  const push = il > .1 ? wx * w.dir.x + wz * w.dir.z : 0;
  const speed = Math.abs(push) > .15 ? RUN * .75 : 0; if (speed) r.sgn = push > 0 ? 1 : -1;
  P.vel.x = w.dir.x * speed * r.sgn; P.vel.z = w.dir.z * speed * r.sgn; P.vel.y = w.slope * speed * r.sgn;
  P.pos.addScaledVector(P.vel, dt);
  const m = w.th / 2 + BODY_R + .02, off = wallLocal(w).off; P.pos.x += w.n.x * (r.side * m - off); P.pos.z += w.n.z * (r.side * m - off);
  if (speed) P.face = Math.atan2(P.vel.x, P.vel.z);
  const {along} = wallLocal(w), end = Math.abs(along) > w.half || P.pos.y < w.y0 - .6 || P.pos.y > w.y1 - .3;
  if (wantJump > 0 || end){
    if (wantJump > 0){ P.vel.x = w.n.x * r.side * 5 + w.dir.x * speed * r.sgn; P.vel.z = w.n.z * r.side * 5 + w.dir.z * speed * r.sgn; P.vel.y = JUMP * .95; wantJump = 0; sfx('jump'); }
    else P.vel.y = (w.slope * r.sgn < 0 && speed) ? 6 : 1;   // running down off the bottom end: hop onto the rock below
    P.wall = null; P.wallCool = .35; P.dj = true;
  }
}
function wallTick(dt, il, wx = 0, wz = 0){
  if (P.wall.w.curve) return stripTick(dt, il);
  if (P.wall.w.magnet) return magnetTick(dt, il, wx, wz);
  const r = P.wall, w = r.w; r.t += dt;
  const speed = Math.max(RUN, Math.abs(P.vel.x * w.dir.x + P.vel.z * w.dir.z));
  P.vel.x = w.dir.x * speed * r.sgn; P.vel.z = w.dir.z * speed * r.sgn;
  P.vel.y = w.climb ? Math.max(P.vel.y, 3.2) : Math.max(-3, P.vel.y - GRAV * .22 * dt);
  P.pos.addScaledVector(P.vel, dt);
  const {along} = wallLocal(w), m = w.th / 2 + BODY_R + .02;
  P.pos.x += w.n.x * (r.side * m - wallLocal(w).off); P.pos.z += w.n.z * (r.side * m - wallLocal(w).off);
  P.face = Math.atan2(P.vel.x, P.vel.z);
  const end = Math.abs(along) > w.half || r.t > (w.climb ? 1.2 : 1.5) || P.pos.y < w.y0 - .6 || P.pos.y > w.y1 - .3;
  if (wantJump > 0 || end){
    if (wantJump > 0){ P.vel.x += w.n.x * r.side * 5; P.vel.z += w.n.z * r.side * 5; P.vel.y = JUMP * .95; wantJump = 0; sfx('jump'); }
    P.wall = null; P.wallCool = .35; P.dj = true;
  }
  if (P.pos.y < L.deathY) { P.wall = null; startCatch(); }
}
function lunarBoost(){
  // Moon's silver-blue ring under Abe's feet
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.5, .06, 6, 24), new THREE.MeshBasicMaterial({color: '#bfe2ff', transparent: true}));
  ring.rotation.x = Math.PI / 2; ring.position.copy(P.pos); L.group.add(ring);
  CA.tween(.5, e => { ring.scale.setScalar(1 + e * 2.2); ring.material.opacity = 1 - e; }, () => L && L.group.remove(ring));
  moon.jump = 1;
}
function landPuff(){
  const ring = new THREE.Mesh(new THREE.RingGeometry(.2, .32, 16), new THREE.MeshBasicMaterial({color: '#cfe3f0', transparent: true, side: THREE.DoubleSide}));
  ring.rotation.x = -Math.PI / 2; ring.position.copy(P.pos).setY(P.pos.y + .03); L.group.add(ring);
  CA.tween(.35, e => { ring.scale.setScalar(1 + e * 3); ring.material.opacity = .7 * (1 - e); }, () => L && L.group.remove(ring));
}
// Lunar Gravity Catch: no game over, Moon brings Abe back with a tether
function startCatch(){
  P.catchT = 1.6; P.vel.set(0, 0, 0); P.dashT = 0; P.catchFrom = P.pos.clone();
  const s = P.lastSafeS; P.catchTo = s && !s.off ? V3(s.x, s.y, s.z) : L.startPos.clone();
  if (!P.tether){ P.tether = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1, 6, 1, true), new THREE.MeshBasicMaterial({color: '#bfe2ff', transparent: true, opacity: .85})); L.group.add(P.tether); }
  P.tether.visible = true; sfx('catch');
  if (!ui.caught){ ui.caught = true; say([['moon', 'Gotcha! Falling is never game over. I will always catch you.']]); }
}
function catchTick(dt){
  P.catchT -= dt; const e = CA.ease(1 - Math.max(0, P.catchT) / 1.6);
  const a = P.catchFrom, b = P.catchTo;
  P.pos.set(CA.lerp(a.x, b.x, e), CA.lerp(a.y, b.y, e) + Math.sin(e * Math.PI) * 4, CA.lerp(a.z, b.z, e));
  const top = P.pos.clone().add(V3(0, 4.5, 0)), mid = top.clone().add(P.pos).multiplyScalar(.5);
  P.tether.position.copy(mid); P.tether.scale.set(1, top.distanceTo(P.pos) - 1.8, 1); P.tether.position.y += .9;
  if (P.catchT <= 0){ P.catchT = 0; P.tether.visible = false; P.grounded = null; P.pos.copy(b).add(V3(0, .2, 0)); }
}
// Barycenter Slingshot: swing round the Pluto–Charon point and fly across a rift
function swingTick(dt){
  const w = P.swing; w.t += dt; const k = Math.min(1, w.t / w.dur);
  const e = k * k * (3 - 2 * k), u = 1 - e;
  P.pos.set(0, 0, 0).addScaledVector(w.a, u * u).addScaledVector(w.c, 2 * u * e).addScaledVector(w.b, e * e);
  if (k >= 1){ P.swing = null; P.vel.set(0, 0, 0); P.grounded = null; }
  P.face = Math.atan2(w.b.x - w.a.x, w.b.z - w.a.z);
}

/* ---------------- level logic ---------------- */
function levelTick(dt){
  const t = G.t;
  // stardust
  for (const d of L.dust){ if (d.got) continue; d.m.rotation.y += dt * 2; d.m.position.y += Math.sin(t * 3 + d.m.position.x) * .003; if (d.m.position.distanceTo(P.pos.clone().setY(P.pos.y + .9)) < 1.05){ d.got = true; d.m.visible = false; ui.dust++; counts(); sfx('dust'); } }
  // secrets
  for (const s of L.secrets){
    if (s.got) continue; s.m.rotation.y += dt * (s.kind === 'shard' ? 1.6 : .4);
    if (s.m.position.distanceTo(P.pos) < s.r + 1){
      if (s.kind === 'shard'){ s.got = true; s.m.visible = false; ui.shard = true; counts(); sfx('shard'); say([L.shardLine || ['moon', 'A primordial comet shard! It is left over from when the solar system was born, 4.6 billion years ago.']]); }
      else { hint('Press E to look at the spacecraft'); if (wantPow){ wantPow = false; s.got = true; ui.relic = true; counts(); s.m.children.forEach(c => c.isSprite && (c.visible = false)); postcard(s.title, s.text); } }
    }
  }
  // story zones
  for (const z of L.zones) if (!z.done && P.pos.z < z.z){ z.done = true; say(z.lines); }
  if (L.tick) L.tick(dt, t);
  for (const w of (L.walls || [])) if (w.curve) stripShape(w, dt);
  if (ui.freed && ui.codexAt && G.t > ui.codexAt && P.grounded && !P.catchT && !P.swing){ ui.codexAt = 0; openCodex(); }
  if (L.warden){ L.warden.userData.ring.rotation.y += dt * .35; L.warden.userData.fx(dt); }
  if (L.beacons) L.beacons.forEach(b => b.fx.update(dt));
  // swing points
  let near = null, act = null;
  const sling = hasPower('slingshot');
  for (const s of L.swings){
    s.ang += dt * (sling ? 2.4 : .4);
    s.p.position.set(Math.cos(s.ang) * .25, 0, Math.sin(s.ang) * .25); s.c.position.set(-Math.cos(s.ang) * .6, 0, -Math.sin(s.ang) * .6);
    s.gl.visible = s.lab.visible = sling;
    if (sling && !P.swing && P.grounded && s.pos.distanceTo(P.pos) < 3.6) near = s;
  }
  // geysers (Ceres' power): salty vents that blast Abe high into the air
  const gey = hasPower('geyser');
  for (const v of (L.vents || [])){
    v.puffT -= dt; if (v.puffT <= 0){ v.puffT = gey ? .9 : 2.4; ventPuff(v, gey ? .9 : .35); }
    if (P.grounded && !P.swing && Math.hypot(P.pos.x - v.pos.x, P.pos.z - v.pos.z) < 1.5 && Math.abs(P.pos.y - v.pos.y) < .6) act = act || {v};
  }
  const lvAct = L.interact ? L.interact() : null;
  if (lvAct){ hint(lvAct.hint); if (wantPow){ wantPow = false; lvAct.go(); } }
  else if (act && act.v){ hint(gey ? 'Press E for the Cryo-Geyser Launch' : 'This salty vent is frozen shut. Ceres could open it!'); if (wantPow && gey){ wantPow = false; launchGeyser(act.v); } }
  else if (near){ hint('Press E for the Barycenter Slingshot'); if (wantPow){ wantPow = false; startSwing(near); } }
  else if (wantPow && L.dash && !ui.hint.startsWith('Press E')) startDash();
  else if (!L.secrets.some(s => !s.got && s.kind === 'relic' && s.m.position.distanceTo(P.pos) < s.r + 1)) hint('');
  document.getElementById('gPow').classList.toggle('ready', !!near || ui.hint.startsWith('Press E') || !!(L.dash && dashReady()));
  { const mg = document.getElementById('gMag'), mm = L.magMode && L.magMode(); mg.classList.toggle('on', !!mm);
    if (mm){ const cb = mg.parentNode.querySelector('.count'); if (cb){ const r = cb.getBoundingClientRect(), pr = mg.offsetParent && mg.offsetParent.getBoundingClientRect(); if (r.height && pr) mg.style.top = Math.round(r.bottom - pr.top + 8) + 'px'; } }
    if (mm && mg.dataset.k !== mm[0]){ mg.dataset.k = mm[0]; mg.style.color = mm[1]; mg.innerHTML = (L.dash ? '💨' : '🧲') + '<b></b>'; mg.querySelector('b').textContent = mm[0]; } }
  // goal
  if (ui.freed){
    L.goal.gem.rotation.y += dt;
    const gd = Math.hypot(P.pos.x - L.goalPos.x, P.pos.z - L.goalPos.z);
    if (ui.beaconLock && gd > 6 && P.grounded && !(P.catchT > 0)) ui.beaconLock = false;   // after "go back and find the rest", the beacon works again once Abe walks away
    if (gd < 3.4 && Math.abs(P.pos.y - L.goalPos.y) < 3 && !ui.done && !ui.beaconLock){ ui.done = true; finish(); }
    else if (!ui.done && gd < 8 && !ui.hint) hint('Touch the Starlight Beacon to finish the level');
  }
  if (ui.doneAt && G.t > ui.doneAt){ ui.doneAt = 0; closeCards(); doneCard.classList.add('on'); G.paused = true; }
  // rescued friends float round Abe's shoulders; the one still trapped turns to watch him
  pals.forEach((p, i) => {
    const a = t * 1.6 + i * 2.1; let tgt = P.pos.clone().add(V3(Math.cos(a) * 1.15, 2.1 + i * .35 + Math.sin(t * 2 + i) * .15, Math.sin(a) * 1.15));
    if (L.palFlank && L.palFlank()){   // in a boss fight, friends step out to the sides so the view of the Rogue stays clear
      const cp = camPos(), fx = P.pos.x - cp.x, fz = P.pos.z - cp.z, fl = Math.hypot(fx, fz) || 1, rx = -fz / fl, rz = fx / fl, sd = i % 2 ? 1 : -1, out = 2.6 + Math.floor(i / 2) * 1.8 + (p.key === 'ceres' ? .8 : 0);
      tgt = P.pos.clone().add(V3(rx * sd * out - fx / fl * .8, 1.2 + Math.sin(t * 2 + i) * .15, rz * sd * out - fz / fl * .8));
    }
    p.c.root.position.lerp(tgt, 1 - Math.exp(-dt * 6)); p.c.root.rotation.y = Math.atan2(camPos().x - p.c.root.position.x, camPos().z - p.c.root.position.z);
    CA.charTick(p.c, t, dt);
  });
  if (L.captive && !ui.freed){ const c = L.captive; CA.charTick(c, t, dt); c.root.rotation.y = Math.atan2(P.pos.x - c.root.position.x, P.pos.z - c.root.position.z); }
}
function addPal(key, c){ c.root.scale.setScalar(key === 'ceres' ? 2.2 : 1.1); if (c.shadow) c.shadow.visible = false; if (c.root.parent) c.root.parent.remove(c.root); L.group.add(c.root); c.root.position.copy(P.pos).add(V3(0, 2, 0)); pals.push({key, c}); orbs(); }
function ventPuff(v, power){
  // a puff of white vapour and salty spray from a vent
  const g = new THREE.Group(); g.position.copy(v.pos); L.group.add(g);
  const bits = []; const mm = new THREE.SpriteMaterial({map: CA.glowTex('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), color: power > .5 ? '#e8f6ff' : '#b9c7d8', transparent: true, depthWrite: false});
  for (let i = 0; i < (power > .5 ? 14 : 5); i++){ const b = new THREE.Sprite(mm); b.scale.setScalar(.5); const vv = V3((Math.random() - .5) * .8, 3 + Math.random() * 4 * power, (Math.random() - .5) * .8); g.add(b); bits.push([b, vv]); }
  CA.tween(1.2, e => { bits.forEach(([b, vv]) => { b.position.copy(vv).multiplyScalar(e); b.scale.setScalar(.4 + e * 1.4); }); mm.opacity = .8 * (1 - e); }, () => L && L.group.remove(g));
}
function launchGeyser(v){
  P.vel.set(0, 21, 0); P.grounded = null; P.knock = .2; P.dj = true; P.boostT = 1.2; sfx('geyser');
  if (v.aim){
    // work out how long Abe is in the air until he comes down to the target's height, and drift him there
    const up = 21 / GRAV, top = v.pos.y + 21 * 21 / (2 * GRAV), fall = Math.sqrt(Math.max(0, 2 * (top - v.aim.y) / GRAV)), T = up + fall;
    P.vel.x = (v.aim.x - v.pos.x) / T; P.vel.z = (v.aim.z - v.pos.z) / T; P.knock = T - .1;
    P.face = Math.atan2(P.vel.x, P.vel.z);
  }
  ventPuff(v, 2); ventPuff(v, 1.6);
  pals.forEach(p => p.key === 'ceres' && (p.c.jump = 1));
}
function pulse(){
  const m = new THREE.Mesh(new THREE.TorusGeometry(1, .12, 5, 40), new THREE.MeshBasicMaterial({color: '#b06bff', transparent: true}));
  m.rotation.x = Math.PI / 2; m.position.set(0, 3.85, -65); L.group.add(m);
  L.pulses.push({m, r: 1.4, hit: false}); if (P.pos.z < -52) sfx('pulse');
}
function burst(pos, color){
  const g = new THREE.Group(); g.position.copy(pos); L.group.add(g);
  const bits = []; const mm = new THREE.MeshBasicMaterial({color, transparent: true});
  for (let i = 0; i < 14; i++){ const b = new THREE.Mesh(new THREE.TetrahedronGeometry(.16, 0), mm); const v = V3(Math.random() - .5, Math.random() * .8, Math.random() - .5).normalize().multiplyScalar(3 + Math.random() * 3); g.add(b); bits.push([b, v]); }
  CA.tween(.9, e => { bits.forEach(([b, v]) => { b.position.copy(v).multiplyScalar(e); b.rotation.x += .2; }); mm.opacity = 1 - e; }, () => L && L.group.remove(g));
}
function freeFriend(){
  // generic part of a rescue: the level breaks its own cage first (L.onFree)
  if (ui.freed) return; ui.freed = true; sfx('free');
  if (abe) abe.cheer = 2.4;   // Abe cheers (rigged model)
  if (L.onFree) L.onFree();
  startCine(L.freeCine);
  ui.codexAt = G.t + 1;
}
function openCodex(){
  const R = L.rescue;
  document.getElementById('gCodexT').textContent = R.name + ' is free!';
  document.getElementById('gCodexP').textContent = R.name + ' joins your team and gives you a new power: the ' + R.power + '. ' + R.how + ' Tap a fact to learn more.';
  const hot = document.getElementById('gHot'); hot.innerHTML = '';
  for (const [h, f] of R.facts){ const b = document.createElement('button'); b.setAttribute('aria-expanded', 'false'); b.textContent = h; const sp = document.createElement('span'); sp.textContent = f; b.appendChild(sp); b.onclick = () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); hot.appendChild(b); }
  codexCard.classList.add('on'); codexAnim(); sfx('open'); joinRescued();
}
const ball2d = (g, x, y, r, c1, c2) => { const gr = g.createRadialGradient(x - r * .35, y - r * .35, 2, x, y, r); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
// Pluto and Charon circling their shared centre (the barycenter); drawn on a 520 × 520 board
function drawPlutoCharon(g, t){
  g.strokeStyle = 'rgba(125,249,255,.35)'; g.setLineDash([6, 8]); g.lineWidth = 2;
  g.beginPath(); g.ellipse(260, 260, 52, 18, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(260, 260, 168, 58, 0, 0, 7); g.stroke(); g.setLineDash([]);
  const a = t * .9, px = 260 + Math.cos(a) * 52, py = 260 + Math.sin(a) * 18, qx = 260 - Math.cos(a) * 168, qy = 260 - Math.sin(a) * 58;
  const order = Math.sin(a) > 0 ? [[qx, qy, 34, '#d8d4d0', '#6d6864'], [px, py, 62, '#f3dcc0', '#9c6c46']] : [[px, py, 62, '#f3dcc0', '#9c6c46'], [qx, qy, 34, '#d8d4d0', '#6d6864']];
  for (const o of order) ball2d(g, ...o);
  g.fillStyle = '#ffd166'; g.beginPath(); g.arc(260, 260, 6, 0, 7); g.fill();
  g.font = '600 20px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#ffd166'; g.fillText('barycenter', 260, 294);
  g.fillStyle = '#eaf6ff'; g.fillText('Pluto', px, py - 72); g.fillText('Charon', qx, qy - 44);
}
// Ceres cut open: rocky crust, a deep layer of salty water (brine), the bright salt spots and the ice volcano
function drawCeres(g, t){
  const cx = 260, cy = 270, R = 170;
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.clip();
  ball2d(g, cx, cy, R, '#9a9ba3', '#4b4d57');
  g.restore();
  // the cut-away wedge
  g.save(); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, -.15, .75); g.closePath(); g.clip();
  g.fillStyle = '#5b4a3c'; g.fillRect(0, 0, 520, 520);                                    // rocky crust
  g.fillStyle = '#2f7fb8'; g.beginPath(); g.arc(cx, cy, R * .78, 0, 7); g.fill();          // brine layer
  for (let i = 0; i < 18; i++){ const a = -.15 + (i / 18) * .9, r = R * (.72 + .05 * Math.sin(t * 2 + i)); g.fillStyle = 'rgba(180,230,255,.7)'; g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3, 0, 7); g.fill(); }
  g.fillStyle = '#6f6a66'; g.beginPath(); g.arc(cx, cy, R * .62, 0, 7); g.fill();          // rocky, muddy inside
  g.restore();
  // bright salt spots (Occator crater) and the lonely ice volcano (Ahuna Mons)
  const sx = cx - 70, sy = cy - 70; g.fillStyle = '#fbfdff'; g.shadowColor = '#fff'; g.shadowBlur = 18 + Math.sin(t * 3) * 6;
  g.beginPath(); g.arc(sx, sy, 10, 0, 7); g.fill(); g.beginPath(); g.arc(sx + 18, sy + 6, 5, 0, 7); g.fill(); g.shadowBlur = 0;
  g.fillStyle = '#7d7f88'; g.beginPath(); g.moveTo(cx - 150, cy - 70); g.lineTo(cx - 132, cy - 104); g.lineTo(cx - 112, cy - 74); g.closePath(); g.fill();
  g.font = '600 19px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#eaf6ff';
  g.fillText('salt spots', sx, sy - 22); g.fillText('ice volcano', cx - 170, cy - 112);
  g.fillStyle = '#bfe8ff'; g.fillText('salty water', cx + 128, cy + 98); g.fillStyle = '#e8c9a0'; g.fillText('rocky crust', cx + 150, cy + 6);
}
function codexAnim(){
  // a little diorama for the rescued friend (each level can draw its own)
  const c = document.getElementById('gCodexCv'), g = c.getContext('2d'); let t0 = performance.now();
  const draw = now => {
    if (!codexCard.classList.contains('on')) return;
    const t = (now - t0) / 1000, W = c.width, H = c.height, cx = W / 2, cy = H / 2;
    g.clearRect(0, 0, W, H);
    for (let i = 0; i < 70; i++){ g.fillStyle = `rgba(255,255,255,${(i * 37 % 10) / 14})`; g.fillRect((i * 97) % W, (i * 57) % H, 2, 2); }
    if (L.rescue.draw){ g.save(); g.translate(cx, cy); g.scale(W / 520, W / 520); g.translate(-260, -260); L.rescue.draw(g, t); g.restore(); requestAnimationFrame(draw); return; }
  };
  requestAnimationFrame(draw);
}
function joinRescued(){
  const key = L.rescue.key; if (hasPal(key)) return;
  addPal(key, L.captive);
  L.goal.gl.visible = true; L.goal.gem.material.emissive.set('#2bd5ff'); L.goal.gem.material.color.set('#7df9ff'); L.goal.fx.setColor('#7df9ff'); L.goal.fx.list.forEach(sp => sp.material.opacity = 1);
  say(L.rescue.join);
}
function startSwing(s){
  const a = P.pos.clone(), b = s.to.clone(), c = s.pos.clone().add(b).multiplyScalar(.5).add(V3(0, 9, 0));
  P.swing = {a, b, c, t: 0, dur: 1.9}; sfx('swing');
  pals.forEach(p => p.key === 'pluto' && (p.c.jump = 1));
  const line = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1, 5, 1, true), new THREE.MeshBasicMaterial({color: '#ffb86b', transparent: true, opacity: .9}));
  L.group.add(line);
  CA.tween(1.9, e => { const top = s.pos, bot = P.pos.clone().add(V3(0, 1.4, 0)); line.position.copy(top).add(bot).multiplyScalar(.5); line.scale.set(1, Math.max(.1, top.distanceTo(bot)), 1); line.quaternion.setFromUnitVectors(V3(0, 1, 0), bot.clone().sub(top).normalize()); line.material.opacity = e < .55 ? .9 : .9 * (1 - (e - .55) / .45); }, () => L && L.group.remove(line));
}
function postcard(title, text){ sfx('open'); document.getElementById('gPostT').textContent = 'Spacecraft relic: ' + title; document.getElementById('gPostP').textContent = text; postCard.classList.add('on'); hint(''); }
function finish(){
  const prev = save.get(L.n);
  const rec = {done: 1, dust: Math.max(prev.dust || 0, ui.dust), shard: prev.shard || (ui.shard ? 1 : 0), relic: prev.relic || (ui.relic ? 1 : 0)};
  save.set(L.n, rec); counts();
  const def = LEVELS[L.n - 1];
  document.getElementById('gDoneT').textContent = 'Level ' + L.n + ' complete! ' + def.rescue + ' is safe.';
  const found = (rec.shard ? 1 : 0) + (rec.relic ? 1 : 0) + (ui.dust >= L.dustTotal ? 1 : 0);
  const left = [];
  if (ui.dust < L.dustTotal) left.push((L.dustTotal - ui.dust) + ' stardust');
  if (!rec.shard) left.push('a ' + (def.shardName || 'comet shard').toLowerCase());
  if (!rec.relic) left.push('a hidden spacecraft');
  document.getElementById('gDoneP').textContent = 'Stardust ' + ui.dust + '/' + L.dustTotal + ' · ' + (def.shardName || 'Comet shard') + ' ' + (rec.shard ? 1 : 0) + '/1 · Spacecraft relic ' + (rec.relic ? 1 : 0) + '/1. ' +
    (left.length ? 'There is more to find here: ' + left.join(', ') + '. ' + L.tips.join(' ') : 'You found everything in this level. Amazing!');
  document.getElementById('gDonePeek').style.display = ''; document.getElementById('gDoneAgain').textContent = 'Play again';
  ui.left = left; document.getElementById('gDoneMore').style.display = left.length ? '' : 'none';
  const nx = LEVELS[L.n]; const nb = document.getElementById('gDoneNext'); nb.style.display = nx && nx.build ? '' : 'none'; nb.textContent = nx ? 'Next: Level ' + nx.n : '';
  sfx('finish');
  L.goal.gl.scale.setScalar(5);
  hint(''); ui.doneAt = G.t + .9;
}

/* ---------------- treasures and what's next (little 3D views) ---------------- */
let peekR = null, peekRaf = 0, peekItems = [];
function spacecraftModel(kind){
  if (kind === 'nh') return newHorizons();
  const s = new THREE.Group(), foil = new THREE.MeshStandardMaterial({color: '#d6aa4a', metalness: .6, roughness: .4, flatShading: true}), white = new THREE.MeshStandardMaterial({color: '#eef0f3', flatShading: true}), panel = new THREE.MeshStandardMaterial({color: '#1d2d6e', metalness: .3, roughness: .4, flatShading: true});
  const add = (geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); s.add(o); return o; };
  const dish = (r, y, m = white) => { const pts = []; for (let i = 0; i <= 8; i++){ const q = i / 8 * r; pts.push(new THREE.Vector2(q, q * q / r * .45)); } return add(new THREE.LatheGeometry(pts, 18), new THREE.MeshStandardMaterial({color: '#f2f3f5', side: THREE.DoubleSide, flatShading: true}), 0, y); };
  if (kind === 'psyche'){
    add(new THREE.BoxGeometry(.8, .8, .8), foil); dish(.32, .42);
    add(new THREE.CylinderGeometry(.12, .16, .25, 10), new THREE.MeshStandardMaterial({color: '#5fb3ff', emissive: '#2b6aff', emissiveIntensity: .8}), 0, -.5);   // blue ion thruster
    for (const sx of [-1, 1]){ add(new THREE.BoxGeometry(.6, .05, .08), white, sx * .65, 0, 0);
      const cx = sx * 2; for (const [x, z] of [[0, 0], [.75, 0], [-.75, 0], [0, .75], [0, -.75]]) add(new THREE.BoxGeometry(.72, .04, .72), panel, cx + x, 0, z); }
  }
  else if (kind === 'mex'){   // Mars Express: a gold box, two long solar wings, a dish, and two very long radar antenna booms
    add(new THREE.BoxGeometry(.9, .8, .75), foil); dish(.45, .42);
    for (const sx of [-1, 1]){ add(new THREE.BoxGeometry(.45, .05, .08), white, sx * .65, 0, 0); for (let k = 0; k < 2; k++) add(new THREE.BoxGeometry(.85, .04, .8), panel, sx * (1.3 + k * .9), 0, 0); }
    for (const sx of [-1, 1]) add(new THREE.CylinderGeometry(.015, .015, 3.4, 4), white, sx * 1.1, -.4 - .9, .3, 0, 0, sx * .6);
  }
  else if (kind === 'wings'){ add(new THREE.BoxGeometry(.7, .7, .7), foil); for (const sx of [-1, 1]) add(new THREE.BoxGeometry(2.2, .04, .6), panel, sx * 1.5, 0, 0); dish(.35, .38); }
  else if (kind === 'tri'){ add(new THREE.CylinderGeometry(.5, .5, .5, 6), foil); for (let k = 0; k < 3; k++){ const a = k / 3 * Math.PI * 2; const p = add(new THREE.BoxGeometry(2.2, .04, .5), panel, Math.cos(a) * 1.5, 0, Math.sin(a) * 1.5); p.rotation.y = -a; } dish(.4, .28); }
  else if (kind === 'probe'){ const pts = [new THREE.Vector2(0, .35), new THREE.Vector2(.9, 0), new THREE.Vector2(.95, -.05), new THREE.Vector2(0, -.15)]; add(new THREE.LatheGeometry(pts, 24), foil); add(new THREE.CylinderGeometry(.35, .4, .3, 12), white, 0, .45); }
  else if (kind === 'dish'){ dish(1, .55); add(new THREE.CylinderGeometry(.35, .35, .6, 10), foil, 0, .1); add(new THREE.CylinderGeometry(.03, .03, 2.2, 5), white, 1.1, 0, 0, 0, 0, Math.PI / 2); add(new THREE.CylinderGeometry(.12, .12, .5, 8), new THREE.MeshStandardMaterial({color: '#333'}), 2.2, 0, 0, 0, 0, Math.PI / 2); }
  else if (kind === 'array'){ for (const [x, z] of [[-1.3, 0], [0, -.6], [1.3, .2]]){ const d = dish(.55, .9); d.position.x = x; d.position.z = z; d.rotation.x = -.5; add(new THREE.BoxGeometry(.2, .9, .2), white, x, .4, z); } }
  else if (kind === 'jwst'){ const gold = new THREE.MeshStandardMaterial({color: '#e8b84a', metalness: .8, roughness: .25, flatShading: true}); for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++){ if (Math.abs(q + r) > 2) continue; add(new THREE.CylinderGeometry(.28, .28, .05, 6), gold, (q + r / 2) * .5, .9 + r * .43, 0, Math.PI / 2, 0, 0); } for (let k = 0; k < 4; k++) add(new THREE.BoxGeometry(3.2 - k * .25, .02, 1.6 - k * .1), new THREE.MeshStandardMaterial({color: '#c9a7d8', metalness: .5, roughness: .3}), 0, -.2 - k * .1, .6, 0, Math.PI / 4, 0); }
  return s;
}
function friendModel(f){
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({color: '#9aa3b0', flatShading: true});
  const b = new THREE.Mesh(f.lumpy ? new THREE.DodecahedronGeometry(f.r, 1) : new THREE.SphereGeometry(f.r, 24, 16), m); if (f.flat) b.scale.y = f.flat; if (f.lumpy) b.scale.set(1.3, .85, 1); g.add(b);
  if (f.moon){ const mo = new THREE.Mesh(new THREE.SphereGeometry(f.moon, 16, 12), m); mo.position.set(f.r + .9, .2, 0); g.add(mo); }
  if (f.ring){ const r = new THREE.Mesh(new THREE.RingGeometry(f.r * 1.35, f.r * 2, 40), new THREE.MeshStandardMaterial({color: '#c9b48a', side: THREE.DoubleSide})); r.rotation.x = f.ring === 'flat' ? -Math.PI / 2 + .4 : 0; r.rotation.y = f.ring === 'tall' ? Math.PI / 2 - .3 : 0; g.add(r); }
  if (f.hole){ for (let k = 0; k < (f.many ? 3 : 1); k++){ const d = new THREE.Mesh(new THREE.TorusGeometry(f.r * 1.6, f.r * .25, 8, 40), new THREE.MeshBasicMaterial({color: '#ff9d3a'})); d.rotation.x = Math.PI / 2 - .3; if (f.many){ d.position.x = (k - 1) * 1.2; d.scale.setScalar(.6); } g.add(d); } }
  return g;
}
function silhouette(obj){ obj.traverse(o => { if (o.isMesh){ o.material = new THREE.MeshBasicMaterial({color: '#05070c', side: THREE.DoubleSide}); } if (o.isSprite) o.visible = false; }); return obj; }
// who's who, for the Characters section of "Treasures and what's next"
const CAST = {
  Pluto: 'A dwarf planet far out in the Kuiper Belt, with a heart-shaped glacier and its big moon Charon.',
  Ceres: 'The biggest thing in the asteroid belt, with salty water hiding deep under its crust.',
  Vesta: 'The second biggest world in the asteroid belt, with an iron core and a giant crater.',
  Phobos: 'The bigger of Mars\'s two little moons, covered in long grooves, with a giant crater called Stickney.',
};
const VILLAINS = {
  1: {look: BROWN, about: 'A failed star wandering in the dark. It tied Pluto up with Dark Energy tethers.', hint: 'Something dark and burning hides beyond Neptune…'},
  2: {look: ICY, about: 'A frozen wanderer that trapped Ceres in ice and throws icy shards.', hint: 'Something very cold is drifting through the asteroid belt…'},
  3: {look: METAL, about: 'A heavy, magnetic Rogue that caged Vesta in the asteroid belt and hurls iron shards.', hint: 'Something heavy and magnetic is pulling metal rocks together…'},
  4: {look: DUSTY, about: 'A sneaky Rogue that hides in red dust storms. It trapped Phobos in a whirl of dust near Mars.', hint: 'A shadow is creeping through the red dust near Mars…'},
  5: {hint: 'Deep under the ice, something is freezing a hidden ocean…'},
  6: {hint: 'A giant even bigger than Jupiter is stirring up storms…'},
  7: {hint: 'A thick orange haze is rolling in…'},
  8: {hint: 'Someone is cracking the most beautiful rings in the solar system…'},
  9: {hint: 'A world that rolls on its side is wobbling strangely…'},
  10: {hint: 'The fastest winds in the solar system are howling…'},
  11: {hint: 'Two shapes guard the way to the centre of the galaxy…'},
  12: {hint: 'The ones who sent all the Rogues are finally watching…'},
};
/* ---------------- character screen: a 3D model you can turn and zoom, with who they are ---------------- */
const CHARS = {
  abe: {name: 'Abe', role: 'Hero', bio: 'The Prince of Cosmos. A curious kid explorer who loves baseball, space and his friends, and never gives up.',
    facts: ['Wears his baseball jersey, or a spacesuit with a glass bowl helmet (tap him in the game to switch).', 'Runs, jumps, rides Bent Strips and swings on slingshots.', 'With Moon, he is on a mission to free the worlds the Rogue Planets have captured.']},
  moon: {name: 'Moon', role: "Abe's best friend", bio: 'Always at Abe’s side. Moon lights the way and catches him with a gravity hug whenever he falls.',
    facts: ['Gives Abe his double jump.', 'Real fact: our Moon is about 3,475 km wide, about a quarter of Earth.', 'Real fact: the Moon always shows the same face to Earth.']},
  pluto: {name: 'Pluto', role: 'Friend · Level 1', lv: 1, bio: CAST.Pluto, power: 'Barycenter Slingshot',
    facts: ['Pluto is a dwarf planet about 2,377 km wide.', 'Its heart-shaped glacier is called Tombaugh Regio.', 'Pluto and its moon Charon swing around a point in space between them, called the barycenter.']},
  ceres: {name: 'Ceres', role: 'Friend · Level 2', lv: 2, bio: CAST.Ceres, power: 'Cryo-Geyser Launch',
    facts: ['Ceres is about 940 km wide, the only dwarf planet between Mars and Jupiter.', 'Its bright spots in Occator crater are salt.', 'Ahuna Mons is a mountain made by an ice volcano.']},
  brown: {name: 'Rogue Sub-Brown Dwarf', role: 'Villain · Level 1', lv: 1, villain: true, look: () => BROWN, bio: VILLAINS[1].about,
    facts: ['Real fact: a brown dwarf is a "failed star", too small to shine like the Sun.', 'Real fact: rogue planets drift through space without a star of their own.', 'It works for the Rogue Council… but who are they?']},
  icy: {name: 'Rogue Ice-Planetoid', role: 'Villain · Level 2', lv: 2, villain: true, look: () => ICY, bio: VILLAINS[2].about,
    facts: ['It wanted Ceres’ warm, salty water all for itself.', 'Real fact: telescopes have found planets floating alone in space, far from any star.', 'Melted by brine valves. Brr!']},
};
// spacecraft relics, viewable once found
Object.assign(CHARS, {
  nh: {name: 'New Horizons', role: 'Spacecraft · Level 1', lv: 1, craft: 'nh', bio: 'The NASA spacecraft that gave us our first close-up look at Pluto and its moon Charon.',
    facts: ['Launched in January 2006 and flew past Pluto on July 14, 2015.', 'About the size of a grand piano, it travelled for more than nine years to reach Pluto.', 'In 2019 it flew past Arrokoth, the farthest object ever explored up close.']},
  dawn: {name: 'Dawn', role: 'Spacecraft · Level 2', lv: 2, craft: 'wings', bio: 'The NASA spacecraft that explored the two biggest worlds in the asteroid belt.',
    facts: ['The first spacecraft to orbit two different worlds: Vesta (2011–2012) and Ceres (2015–2018).', 'Its ion engines pushed very gently with a glowing blue beam of xenon, for years at a time.', 'Its mission ended in 2018, and it is still circling Ceres today.']},
});
Object.assign(CHARS, {
  vesta: {name: 'Vesta', role: 'Friend · Level 3', lv: 3, bio: 'The second most massive world in the asteroid belt, with an iron core and a giant crater at its south pole.', power: 'Magnetic Wall-Anchor',
    facts: ['Vesta is more than 500 km wide.', 'Its Rheasilvia crater has a mountain in the middle about 20 to 25 km tall.', 'About 6 out of every 100 meteorites found on Earth came from Vesta.']},
  metal: {name: 'Rogue Metallic Core', role: 'Villain · Level 3', lv: 3, villain: true, look: () => METAL, bio: 'A heavy, magnetic Rogue that pulls iron rocks into a fortress. It caged Vesta to steal her iron heart.',
    facts: ['Its shield cracked when Abe threw its own iron shards back.', 'Real fact: asteroid Psyche may be the metal core of a baby planet.', 'It works for the Rogue Council… who are they?']},
  psyche: {name: 'Psyche', role: 'Spacecraft · Level 3', lv: 3, craft: 'psyche', bio: 'The NASA spacecraft on its way to Psyche, a metal-rich asteroid.',
    facts: ['Launched in October 2023.', 'Flew past Mars in 2026 for a gravity boost.', 'Should reach asteroid Psyche in 2029, pushed by glowing blue ion thrusters.']}
});
Object.assign(CHARS, {
  phobos: {name: 'Phobos', role: 'Friend · Level 4', lv: 4, bio: 'The bigger of Mars\'s two little moons: a dark, grooved potato that whips round Mars three times a day.', power: 'Tidal Dash',
    facts: ['Phobos is only about 22 km across.', 'Its Stickney crater is about 9 km wide.', 'It gets about 1.8 metres closer to Mars every 100 years.']},
  lurker: {name: 'Rogue Dust-Lurker', role: 'Villain · Level 4', lv: 4, villain: true, look: () => DUSTY, bio: 'A sneaky Rogue that hides in red dust storms. It trapped Phobos in a whirl of dust.',
    facts: ['Its dust devils blew apart when Abe dashed through them.', 'Real fact: Mars has dust storms that can cover the whole planet.', 'It works for the Rogue Council… who are they?']},
  mex: {name: 'Mars Express', role: 'Spacecraft · Level 4', lv: 4, craft: 'mex', bio: 'The European Space Agency\'s orbiter that has studied Mars, and Phobos, since 2003.',
    facts: ['Launched in June 2003 and arrived at Mars on Christmas Day 2003.', 'In December 2013 it flew just 45 km above Phobos, its closest pass.', 'It has taken some of the sharpest pictures of Phobos.']}
});
const CRAFT_KEY = {1: 'nh', 2: 'dawn', 3: 'psyche', 4: 'mex'};
const CHAR_ORDER = ['abe', 'moon', 'pluto', 'ceres', 'vesta', 'phobos', 'brown', 'icy', 'metal', 'lurker', 'nh', 'dawn', 'psyche', 'mex'];
function charUnlocked(k){
  const d = CHARS[k]; if (!d.lv) return true;
  const sv = save.get(d.lv), here = L && L.n === d.lv;
  if (d.craft) return !!(sv.relic || (here && ui.relic));
  return d.villain ? (sv.done || here || (L && L.n > d.lv)) : (sv.done || (here && ui.freed));
}
let charR = null, charRaf = 0, charView = null;
const charCache = {};
function charModel(k){ return charCache[k] || (charCache[k] = makeCharModel(k)); }
function makeCharModel(k){
  const d = CHARS[k];
  if (d.craft){ const sc = spacecraftModel(d.craft); return {obj: sc, tick: () => {}}; }
  if (d.look){ const w = rogueWarden(d.look()); return {obj: w, tick: dt => { w.userData.ring.rotation.y += dt * .35; w.userData.fx(dt); }}; }
  const c = gameChar(k); if (c.shadow) c.shadow.visible = false;
  if (k === 'pluto' || k === 'ceres') c.root.scale.setScalar(2.4); else if (k === 'moon') c.root.scale.setScalar(1.6);
  let t = 0; return {obj: c.root, c, tick: dt => { t += dt; CA.charTick(c, t, dt); }};
}
function openCharacter(k){
  if (!CHARS[k] || !charUnlocked(k)) k = 'abe';
  if (!charCard.classList.contains('on')){ const back = [mapCard, peekCard, doneCard].find(c => c.classList.contains('on')); charCard.dataset.back = back ? back.id : ''; }
  for (const c of [mapCard, helpCard, codexCard, doneCard, postCard, pauseCard, peekCard]) c.classList.remove('on');
  stopPeek(); charCard.classList.add('on'); G.paused = true; sfx('open');
  if (!charR){ try { charR = new THREE.WebGLRenderer({canvas: document.getElementById('gCharCv'), antialias: true, alpha: true}); charR.setPixelRatio(Math.min(2, devicePixelRatio || 1)); charR.outputColorSpace = THREE.SRGBColorSpace; } catch (e){ charR = null; } }
  showCharacter(k);
}
function showCharacter(k){
  const d = CHARS[k];
  document.getElementById('gCharName').textContent = d.name;
  const role = document.getElementById('gCharRole'); role.textContent = d.role; role.classList.toggle('villain', !!d.villain);
  charCard.querySelector('h2').textContent = d.craft ? 'Spacecraft' : 'Characters';
  document.getElementById('gCharBio').textContent = d.bio;
  document.getElementById('gCharPow').textContent = d.power ? 'Power: ' + d.power : '';
  document.getElementById('gCharFacts').innerHTML = ''; for (const f of d.facts){ const li = document.createElement('li'); li.textContent = f; document.getElementById('gCharFacts').appendChild(li); }
  const btns = document.getElementById('gCharBtns'); btns.innerHTML = '';
  // the list of everyone met so far
  const list = document.getElementById('gCharList'); list.innerHTML = '';
  for (const key of CHAR_ORDER){ if (!charUnlocked(key)) continue; const b = document.createElement('button'); b.textContent = CHARS[key].name; b.setAttribute('role', 'tab'); b.className = (key === k ? 'on' : '') + (CHARS[key].villain ? ' villain' : ''); b.setAttribute('aria-selected', key === k); b.onclick = () => showCharacter(key); list.appendChild(b); }
  // the 3D view
  stopChar();
  const m = charModel(k), sc = new THREE.Scene();
  sc.add(new THREE.HemisphereLight('#dfe9ff', '#2a2040', 1.5)); const kl = new THREE.DirectionalLight('#fff3e0', 2); kl.position.set(3, 5, 6); sc.add(kl); const rl = new THREE.DirectionalLight('#7df9ff', .7); rl.position.set(-4, 2, -5); sc.add(rl);
  m.obj.position.set(0, 0, 0); m.obj.rotation.set(0, 0, 0); if (m.obj.parent) m.obj.parent.remove(m.obj);
  const piv = new THREE.Group(); piv.add(m.obj); sc.add(piv);
  m.obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(m.obj), cen = box.getCenter(V3()), size = box.getSize(V3()), R = Math.max(size.x, size.y, size.z) || 2;
  m.obj.position.sub(cen);
  // a glowing floor disc under the model
  const disc = new THREE.Mesh(new THREE.CircleGeometry(R * .6, 48), new THREE.MeshBasicMaterial({color: d.villain ? '#ff6b81' : '#7df9ff', transparent: true, opacity: .16})); disc.rotation.x = -Math.PI / 2; disc.position.y = -size.y / 2 - .01; sc.add(disc);
  const cam = new THREE.PerspectiveCamera(32, 1, .05, 200);
  charView = {k, sc, cam, m, piv, R, yaw: .5, pitch: .18, dist: R * 2.1, minD: R * .9, maxD: R * 4, idle: 0, last: performance.now()};
  // Abe's extras: switch outfit, play his moves
  if (k === 'abe' && m.c && m.c.rig){
    const anims = ['dance', 'wave', 'cheer', 'jacks', 'pitch', 'swing', 'bow', 'clap']; let ai = 0;
    const ob = document.createElement('button'); ob.className = 'gb alt'; const lab = () => ob.textContent = m.c.rig.outfit === 'space' ? 'Switch to Casual' : 'Switch to Spacesuit'; lab();
    ob.onclick = () => { const o = m.c.rig.outfit === 'space' ? 'regular' : 'space'; if (CA.setAbeOutfit) CA.setAbeOutfit(o); else m.c.rig.setOutfit(o); lab(); sfx('open'); };
    const pb = document.createElement('button'); pb.className = 'gb alt'; pb.textContent = 'Play a move';
    pb.onclick = () => { const id = anims[ai++ % anims.length]; m.c.play(id, AbeCharacter.getAnimation(id).loop ? 3.5 : AbeCharacter.getAnimation(id).dur + .2); pb.textContent = 'Next move'; };
    btns.append(ob, pb);
  }
  const loop = now => {
    if (!charCard.classList.contains('on') || !charView || charView.k !== k) return;
    const v = charView, dt = Math.min(.05, (now - v.last) / 1000); v.last = now;
    v.m.tick(dt); v.idle += dt; if (v.idle > 2.5 && !charDrag) v.yaw += dt * .25;
    const cv = charR && charR.domElement, w = cv ? cv.clientWidth : 0;
    if (charR && w){ if (cv.width !== Math.round(w * charR.getPixelRatio())) charR.setSize(w, w, false);
      v.cam.position.set(Math.sin(v.yaw) * Math.cos(v.pitch) * v.dist, Math.sin(v.pitch) * v.dist, Math.cos(v.yaw) * Math.cos(v.pitch) * v.dist); v.cam.lookAt(0, 0, 0);
      try { charR.render(v.sc, v.cam); } catch (e){} }
    charRaf = requestAnimationFrame(loop);
  };
  charRaf = requestAnimationFrame(loop);
}
function stopChar(){ cancelAnimationFrame(charRaf); charRaf = 0; }
// orbit: drag to turn, wheel or pinch to zoom
let charDrag = null; const charPtrs = new Map();
{
  const view = document.getElementById('gCharView');
  view.addEventListener('pointerdown', e => { view.setPointerCapture(e.pointerId); charPtrs.set(e.pointerId, {x: e.clientX, y: e.clientY}); charDrag = {x: e.clientX, y: e.clientY}; if (charView) charView.idle = 0; });
  view.addEventListener('pointermove', e => {
    if (!charPtrs.has(e.pointerId) || !charView) return;
    const p = charPtrs.get(e.pointerId), v = charView;
    if (charPtrs.size === 2){ const [a, b] = [...charPtrs.values()], d0 = Math.hypot(a.x - b.x, a.y - b.y); p.x = e.clientX; p.y = e.clientY; const [c, d] = [...charPtrs.values()], d1 = Math.hypot(c.x - d.x, c.y - d.y); if (d0 > 0) v.dist = Math.max(v.minD, Math.min(v.maxD, v.dist * d0 / d1)); return; }
    v.yaw -= (e.clientX - p.x) * .01; v.pitch = Math.max(-.5, Math.min(1.2, v.pitch + (e.clientY - p.y) * .008)); p.x = e.clientX; p.y = e.clientY; v.idle = 0;
  });
  const up = e => { charPtrs.delete(e.pointerId); if (!charPtrs.size) charDrag = null; };
  view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up);
  view.addEventListener('wheel', e => { if (!charView) return; e.preventDefault(); charView.dist = Math.max(charView.minD, Math.min(charView.maxD, charView.dist * Math.exp(e.deltaY * .0012))); charView.idle = 0; }, {passive: false});
}
G.openCharacter = k => openCharacter(k);
document.getElementById('gCharClose').onclick = () => { const back = charCard.dataset.back; closeCards(); if (back === 'gPeek') openPeek(undefined, peekCard.dataset.from); else if (back){ document.getElementById(back).classList.add('on'); } else G.paused = false; };
function peekItem(holder, obj, title, sub, opts = {}){
  const it = document.createElement('div'); it.className = 'it' + (opts.got ? ' got' : '') + (opts.cls ? ' ' + opts.cls : '');
  if (opts.char){ it.dataset.char = opts.char; it.tabIndex = 0; it.title = 'Open ' + title + ' in the character screen'; it.onclick = () => openCharacter(opts.char); it.onkeydown = e => { if (e.key === 'Enter') openCharacter(opts.char); }; }
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; it.appendChild(cv);
  const b = document.createElement('b'); b.textContent = title; it.appendChild(b); it.appendChild(document.createTextNode(sub)); holder.appendChild(it);
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#dfe9ff', '#2a2040', 1.4)); const kl = new THREE.DirectionalLight('#fff3e0', 1.8); kl.position.set(3, 4, 5); sc.add(kl);
  if (opts.sil){ silhouette(obj); const rim = glowSprite(opts.rim || 'rgba(120,150,255,.55)', 6); rim.position.z = -2; sc.add(rim); }
  const box = new THREE.Box3().setFromObject(obj), sz = box.getSize(V3()), size = Math.hypot(sz.x, sz.y, sz.z) || 1, c = box.getCenter(V3()); obj.position.sub(c);
  const piv = new THREE.Group(); piv.add(obj); sc.add(piv);
  const cam = new THREE.PerspectiveCamera(35, 1, .1, 100); cam.position.set(0, size * .35, size * 1.5); cam.lookAt(0, 0, 0);
  peekItems.push({cv, sc, cam, piv, q: !!opts.sil, spin: opts.spin == null ? .6 : opts.spin, tick: opts.tick});
}
function stopPeek(){ cancelAnimationFrame(peekRaf); peekRaf = 0; }
function openPeek(lv, from){
  const n = lv || (L ? L.n : 1), def = LEVELS[n - 1], sv = save.get(n);
  closeCards(); peekCard.dataset.from = from || 'done'; peekCard.classList.add('on'); G.paused = true; sfx('open');
  peekItems = [];
  if (!peekR){ try { peekR = new THREE.WebGLRenderer({antialias: true, alpha: true}); peekR.setPixelRatio(1); peekR.setSize(256, 256, false); peekR.outputColorSpace = THREE.SRGBColorSpace; } catch(e){ peekR = null; } }
  document.getElementById('gPeekT').textContent = 'Level ' + n + ' treasures';
  const left = (sv.shard ? 0 : 1) + (sv.relic ? 0 : 1);
  document.getElementById('gPeekP').textContent = left ? 'You still have ' + left + ' treasure' + (left > 1 ? 's' : '') + ' to find here. The dark shapes are still hidden: play again to find them!' : 'You found every treasure in this level!';
  const now = document.getElementById('gPeekNow'), next = document.getElementById('gPeekNext'); now.innerHTML = ''; next.innerHTML = '';
  const fr = gameChar(def.rescue.toLowerCase()); fr.root.scale.setScalar(2.4); if (fr.shadow) fr.shadow.visible = false;
  peekItem(now, fr.root, def.rescue, 'Rescued! Power: ' + def.power, {got: true, spin: .4});
  const shard = new THREE.Mesh(new THREE.OctahedronGeometry(.5, 0), new THREE.MeshStandardMaterial({color: '#bff7ff', emissive: '#58e6ff', emissiveIntensity: .7, flatShading: true})); shard.scale.set(.7, 1.5, .7);
  peekItem(now, shard, sv.shard ? (def.shardName || 'Comet shard') : '???', sv.shard ? (def.shardText || 'Found! A piece left over from the birth of the solar system.') : 'Still hidden in this level.', {got: sv.shard, sil: !sv.shard, spin: 1.2});
  peekItem(now, spacecraftModel(def.craftKind), sv.relic ? def.craft : '???', sv.relic ? 'Spacecraft relic found! Tap to see it in 3D.' : 'A spacecraft is still hidden here.', {got: sv.relic, sil: !sv.relic, char: sv.relic && CRAFT_KEY[n] ? CRAFT_KEY[n] : null});
  // the cast: heroes, rescued friends, the Rogues met so far, and a silhouette of the next Rogue
  const cast = document.getElementById('gPeekCast'); cast.innerHTML = '';
  const hero = gameChar('abe'); if (hero.shadow) hero.shadow.visible = false;
  if (hero.rig){ hero.rig.play('happy'); hero.rig.update(.01); }
  peekItem(cast, hero.root, 'Abe', 'The Prince of Cosmos. A curious kid explorer who never gives up.', {cls: 'hero', spin: .35, char: 'abe', tick: dt => hero.rig && hero.rig.update(dt)});
  const moon = gameChar('moon'); moon.root.scale.setScalar(1.6); if (moon.shadow) moon.shadow.visible = false;
  peekItem(cast, moon.root, 'Moon', "Abe's best friend. Lights the way and catches him when he falls.", {cls: 'hero', spin: .4, char: 'moon'});
  for (const l of LEVELS.slice(0, n)){
    const info = CAST[l.rescue], done = save.get(l.n).done;
    if (info && done){ const f = gameChar(l.rescue.toLowerCase()); f.root.scale.setScalar(2.4); if (f.shadow) f.shadow.visible = false; peekItem(cast, f.root, l.rescue, info + ' Power: ' + l.power + '.', {cls: 'hero', got: true, spin: .4, char: l.rescue.toLowerCase()}); }
  }
  for (const l of LEVELS.slice(0, n)){ const v = VILLAINS[l.n]; if (!v || !v.look) continue; const w = rogueWarden(v.look); peekItem(cast, w, l.warden, v.about, {cls: 'villain', spin: .25, char: ({1: 'brown', 2: 'icy', 3: 'metal', 4: 'lurker'})[l.n]}); }
  const nv = LEVELS[n], tease = nv && VILLAINS[nv.n];
  if (tease){ const w = rogueWarden(tease.look || BROWN); if (!tease.look) w.scale.set(1.1, .95, 1.1); peekItem(cast, w, '???', tease.hint, {cls: 'tease', sil: true, rim: 'rgba(255,90,120,.55)', spin: .15}); }
  for (const l of LEVELS.slice(n)){
    peekItem(next, friendModel(l.friend), 'Level ' + l.n + ': ' + l.sector, 'A friend to rescue', {sil: true, rim: 'rgba(255,190,110,.5)', spin: .3});
    peekItem(next, spacecraftModel(l.craftKind), 'Level ' + l.n + ' spacecraft', 'Who could it be?', {sil: true, spin: .5});
  }
  let last = performance.now();
  const loop = now2 => {
    if (!peekCard.classList.contains('on')) return;
    const dt = Math.min(.05, (now2 - last) / 1000); last = now2;
    for (const p of peekItems){
      p.piv.rotation.y += dt * p.spin; if (p.tick) p.tick(dt);
      const r = p.cv.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue;
      const g = p.cv.getContext('2d'); g.clearRect(0, 0, 256, 256);
      if (peekR){ try { peekR.render(p.sc, p.cam); g.drawImage(peekR.domElement, 0, 0, 256, 256); } catch(e){} }
      if (p.q){ g.font = '700 54px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText('?', 128, 150); }
    }
    peekRaf = requestAnimationFrame(loop);
  };
  peekRaf = requestAnimationFrame(loop);
}
document.getElementById('gDonePeek').onclick = () => openPeek();
document.getElementById('gPeekBack').onclick = () => { const from = peekCard.dataset.from; closeCards(); if (from === 'map') openMap(); else doneCard.classList.add('on'); };

/* ---------------- opening fly-over ---------------- */
function startCine(def){
  def = def || (L && L.cine); if (!def) return;
  G.cine = {def, i: -1, t: 0}; document.body.classList.add('cine'); ui.sayQ.length = 0; ui.sayT = 0;
}
function endCine(){
  if (!G.cine) return;
  const after = G.cine.def.after || [], onEnd = G.cine.def.onEnd;
  G.cine = null; document.body.classList.remove('cine'); G.eye = null;
  // hand the controls straight back: nothing left focused, held or dragged, and never left paused without a card on screen
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  for (const k in keys) keys[k] = false; stick.x = stick.y = 0; camDrag = null; wantJump = 0; wantPow = false;
  P.knock = 0; if (!P.catchT && !P.swing && !P.wall) P.vel.x = P.vel.z = 0;
  if (G.paused && ![mapCard, helpCard, doneCard, pauseCard, peekCard].some(c => c.classList.contains('on'))) G.paused = false;
  ui.sayQ.length = 0; ui.sayT = 0; if (after.length) say(after); else document.getElementById('cap').classList.remove('on');
  if (onEnd) onEnd();
}
function cineAnim(dt){
  // keep things alive in the background while the camera flies
  if (L.anim) L.anim(dt);
  if (L.captive){ CA.charTick(L.captive, G.t, dt); }
  if (L.warden){ L.warden.userData.ring.rotation.y += dt * .35; L.warden.userData.fx(dt); }
  if (L.beacons) L.beacons.forEach(b => b.fx.update(dt));
}
skipBtn.onclick = () => endCine();
addEventListener('keydown', e => { if (G.on && G.cine && [' ', 'enter', 'escape'].includes(e.key.toLowerCase())){ e.preventDefault(); e.stopImmediatePropagation(); endCine(); } }, true);

/* ---------------- per-frame ---------------- */
const tmpM = new THREE.Matrix4();
function camPos(){ return CA.camEl.object3D.position; }
// one bad frame must never freeze the game: report it on screen (so it can be fixed) and keep going
const errBox = document.createElement('div'); errBox.id = 'gErr';
errBox.style.cssText = 'position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:40;display:none;background:#2a0f14f2;color:#ffd6dc;border:2px solid #ff6b81;border-radius:14px;padding:8px 14px;font:600 14px Fredoka,sans-serif;max-width:90vw;pointer-events:auto';
document.body.appendChild(errBox);
G.errors = [];
function gameError(e){
  const msg = (e && e.message) || String(e);
  if (G.errors.length < 20) G.errors.push(msg + ' @ ' + ((e && e.stack) || '').split('\n').slice(1, 3).join(' | '));
  console.error('[Cosmic Abe game]', e);
  // only speak up if it keeps happening; a one-off hiccup is skipped quietly
  G.errT = (G.errT || []).filter(x => performance.now() - x < 3000); G.errT.push(performance.now());
  if (G.errT.length > 30 && errBox.style.display !== 'block'){
    errBox.innerHTML = 'Oops, the game hit a snag: <b></b><br><button class="gb" style="margin-top:6px">Restart level</button> <button class="gb alt" style="margin-top:6px">Hide</button>';
    errBox.querySelector('b').textContent = msg; errBox.style.display = 'block';
    const [rb, hb] = errBox.querySelectorAll('button'); rb.onclick = () => { errBox.style.display = 'none'; startLevel(L ? L.n : 1); }; hb.onclick = () => { errBox.style.display = 'none'; };
  }
}
G.tick = (dt, t) => { try { gameTick(dt, t); } catch (e){ gameError(e); } };
function gameTick(dt, t){
  if (!L) return;
  if (!G.paused){
    G.t += dt;
    if (!G.cine){ step(dt); levelTick(dt); } else { cineAnim(dt); }
    if (L && L.cineTick) L.cineTick(dt);
    // background life: drifting rocks and slowly turning far things, in every level
    if (L.belt && L.belt.tick) L.belt.tick(dt, G.t);
    for (const [m, ax, w] of (L.spin || [])) m.rotation[ax] += w * dt;
    wantPow = false;
    if (ui.sayT > 0){ ui.sayT -= dt; if (ui.sayT <= 0) nextLine(); }
  }
  // Abe
  abe.root.position.copy(P.pos);
  let dy = P.face - abe.root.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); abe.root.rotation.y += dy * (1 - Math.exp(-dt * 14));
  const sp = Math.hypot(P.vel.x, P.vel.z);
  abe.walk = P.grounded ? Math.min(1.3, sp / WALK) : .25;
  // the rigged Abe picks his own animation from these: speed (idle / walk / run) and whether he is in the air
  abe.speed = P.grounded ? sp : 0; abe.air = !P.grounded && !P.wall && !P.catchT;
  abe.shadow.visible = !!P.grounded;
  CA.charTick(abe, G.t, G.paused ? 0 : dt);
  if (!P.grounded && abe.arms){ abe.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * (.6 + (P.swing ? 1.6 : 0)); }); }
  abe.inner.position.y = 0;
  { // lean Abe onto a flex strip's surface while he runs along it
    const want = new THREE.Quaternion();
    if (P.wall && P.wall.N){ const yq = new THREE.Quaternion().setFromAxisAngle(UP, -abe.root.rotation.y); want.setFromUnitVectors(UP, P.wall.N.clone().applyQuaternion(yq)); }
    abe.inner.quaternion.slerp(want, 1 - Math.exp(-dt * 12));
  }
  // Moon floats at Abe's shoulder
  const side = V3(Math.cos(abe.root.rotation.y), 0, -Math.sin(abe.root.rotation.y));
  const mt = P.pos.clone().addScaledVector(side, -1).add(V3(0, 1.9 + Math.sin(G.t * 2.4) * .15, 0)).addScaledVector(V3(Math.sin(abe.root.rotation.y), 0, Math.cos(abe.root.rotation.y)), -.4);
  if (P.catchT > 0) mt.copy(P.pos).add(V3(0, 4.6, 0));
  const guide = L.moonGuide && L.moonGuide();   // in the lab, Moon floats ahead to show the way
  if (guide) mt.copy(guide);
  moon.root.position.lerp(mt, 1 - Math.exp(-dt * (guide || moon.guiding > 0 ? 2.2 : 7))); moon.guiding = guide ? 1 : Math.max(0, (moon.guiding || 0) - dt);
  moon.root.rotation.y = Math.atan2(camPos().x - moon.root.position.x, camPos().z - moon.root.position.z);
  moon.walk = 0; CA.charTick(moon, G.t, dt);
  moon.inner.position.y = 0;
  // the warden glares at Abe
  if (L.warden){ const lk = G.cine ? camPos() : P.pos.clone().add(V3(0, 3, 0)); L.warden.lookAt(lk.x, lk.y, lk.z); }
  L.rift.rotation.z += dt * .03;
  // camera: behind Abe, drifts round behind him while he runs
  const orbitYaw = L.camOrbit ? L.camOrbit() : null;
  if (orbitYaw != null && !camDrag && G.t - camS.lastDrag > 1.5){
    // on the spire: stay outside it, looking in at Abe and the next ledges
    let d = orbitYaw - camS.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); camS.yaw += d * (1 - Math.exp(-dt * 2.2));
    camS.pitch = CA.lerp(camS.pitch, .42, 1 - Math.exp(-dt * 1.5));
  }
  else if (!camDrag && G.t - camS.lastDrag > 1.5 && sp > 2 && !P.swing){
    const want = Math.atan2(-P.vel.x, -P.vel.z);
    let d = want - camS.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    if (Math.abs(d) < 2.4) camS.yaw += d * (1 - Math.exp(-dt * .9));
  }
  const tgt = P.pos.clone().add(V3(0, 1.5, 0));
  const dist = camS.dist * (P.swing ? 1.5 : 1);
  const eye = V3(Math.sin(camS.yaw) * Math.cos(camS.pitch) * dist, Math.sin(camS.pitch) * dist + .6, Math.cos(camS.yaw) * Math.cos(camS.pitch) * dist).add(tgt);
  if (!G.eye) G.eye = eye.clone();
  G.eye.lerp(eye, 1 - Math.exp(-dt * 7));
  let ce = G.eye, ct = tgt;
  if (G.cine){
    // a drone-like camera: glide from shot to shot, each shot holding its own line of dialogue
    const c = G.cine, val = (v, game) => v === 'game' ? game.clone() : typeof v === 'function' ? v() : V3(...v);
    if (!G.paused) c.t += dt;
    if (c.i < 0 || c.t >= c.dur){
      if (c.i >= 0) c.t -= c.dur;
      c.from = c.i < 0 ? {pos: CA.camEl.object3D.position.clone(), tgt: (G.lastTgt || tgt).clone()} : {pos: c.lastPos.clone(), tgt: c.lastTgt.clone()};
      c.i++;
      { const nx = c.def.shots[c.i]; if (nx && nx.cut) c.from = {pos: val(nx.pos, eye), tgt: val(nx.tgt, tgt)}; }   // a hard cut to a new place
      if (c.i >= c.def.shots.length){ endCine(); }
      else { const sh = c.def.shots[c.i], parts = chunks(sh.line); c.dur = Math.max(sh.dur, parts.length * (CHUNK_T + .4) + .3); ui.sayQ.length = 0; ui.sayT = 0; say([sh.line]); if (L.captive && L.rescue && sh.line[0] === L.rescue.key) L.captive.talk = c.dur * .6; }
    }
    if (G.cine){
      const sh = c.def.shots[c.i], k = Math.min(1, c.t / Math.min(c.dur, 2.2)), e = k * k * (3 - 2 * k);   // move during the first part of the shot, then hold
      c.lastPos = c.from.pos.clone().lerp(val(sh.pos, eye), e); c.lastTgt = c.from.tgt.clone().lerp(val(sh.tgt, tgt), e);
      ce = c.lastPos; ct = c.lastTgt;
      if (sh.pos === 'game') G.eye = ce.clone();
    }
  }
  if (!G.cine){
    if (!G.eye) G.eye = eye.clone();   // the opening scene may have just ended this frame
    // keep the camera out of rocks: if something solid sits between Abe and the camera, move in closer
    const f = camClip(tgt, G.eye);
    G.camF = f < (G.camF == null ? 1 : G.camF) ? f : Math.min(f, (G.camF == null ? 1 : G.camF) + dt * 1.2);
    if (G.camF < .999) ce = tgt.clone().lerp(G.eye, G.camF);
  }
  G.lastTgt = ct.clone ? ct.clone() : ct;
  CA.camEl.object3D.position.copy(ce);
  tmpM.lookAt(ce, ct, V3(0, 1, 0)); CA.camEl.object3D.quaternion.setFromRotationMatrix(tmpM);
}

/* ---------------- menus ---------------- */
function levelGrid(el){
  el.innerHTML = '';
  { // bonus: the CubeSat Lab, always open, no timer
    const b = document.createElement('button'); b.className = 'lvl bonus'; const sv = save.get(0);
    b.innerHTML = '<span class="k">Bonus level</span><span class="t">CubeSat Lab</span><span class="r">Build a satellite with Abe and Moon. No timer, no hurry.</span><span class="s"></span>';
    b.querySelector('.s').textContent = sv.done ? 'Launched ✓ · Guided or free build (1U to 3U) ›' : 'Play ›';
    b.disabled = !CA.ready; b.onclick = () => { if (CA.ready) openLabMode(); };
    el.appendChild(b);
  }
  for (const l of LEVELS){
    const b = document.createElement('button'); b.className = 'lvl'; const sv = save.get(l.n);
    b.innerHTML = '<span class="k"></span><span class="t"></span><span class="r"></span><span class="s"></span>';
    b.querySelector('.k').textContent = 'Level ' + l.n;
    b.querySelector('.t').textContent = l.sector;
    b.querySelector('.r').textContent = 'Rescue ' + l.rescue + ' · ' + l.power;
    b.querySelector('.s').textContent = !l.build ? 'Coming soon' : (l.n > 1 && !save.get(l.n - 1).done) ? 'Finish level ' + (l.n - 1) + ' first' : sv.done ? 'Done ✓ · shard ' + (sv.shard ? 1 : 0) + '/' + l.shards + ' · relic ' + (sv.relic ? 1 : 0) + '/' + l.relics + ' ›' : 'Play ›';
    const locked = l.n > 1 && !save.get(l.n - 1).done;
    b.disabled = !l.build || !CA.ready || locked;
    if (l.build) b.onclick = () => { if (!CA.ready){ return; } startLevel(l.n); };
    if (sv.done){
      const w = document.createElement('div'); w.style.cssText = 'display:flex;flex-direction:column;gap:6px';
      const t = document.createElement('button'); t.className = 'gb alt'; t.style.cssText = 'height:36px;font-size:14px'; t.textContent = 'Treasures and what\'s next';
      t.onclick = () => { if (CA.ready) openPeek(l.n, 'map'); };
      w.appendChild(b); w.appendChild(t); el.appendChild(w);
    } else el.appendChild(b);
  }
}
function openMap(){ closeCards(); levelGrid(document.getElementById('gLevels')); mapCard.classList.add('on'); if (G.on) G.paused = true; }
// on small screens the Menu button opens a short list (sound, full screen, level map); on big screens it opens the level map
const drop = document.createElement('div'); drop.id = 'gDrop'; drop.setAttribute('role', 'menu');
drop.innerHTML = '<button class="ibtn" id="gdSnd" role="menuitem">♪ <span>Sound</span></button><button class="ibtn" id="gdFull" role="menuitem">⛶ <span>Full screen</span></button><button class="ibtn" id="gdMap" role="menuitem">☰ <span>Level map and pause</span></button>';
document.body.appendChild(drop);
const small = () => matchMedia('(max-width:760px),(max-height:500px)').matches;
homeBtn.onclick = e => { e.stopPropagation(); if (small()){ document.getElementById('gdSnd').lastChild.textContent = CA.music.on ? 'Sound: on' : 'Sound: off'; drop.classList.toggle('on'); } else openMap(); };
document.getElementById('gdSnd').onclick = () => { sndBtn.click(); document.getElementById('gdSnd').lastChild.textContent = CA.music.on ? 'Sound: on' : 'Sound: off'; };
document.getElementById('gdFull').onclick = () => { drop.classList.remove('on'); fullBtn.click(); };
document.getElementById('gdMap').onclick = () => { drop.classList.remove('on'); openMap(); };
addEventListener('pointerdown', e => { if (drop.classList.contains('on') && !drop.contains(e.target) && e.target !== homeBtn && !homeBtn.contains(e.target)) drop.classList.remove('on'); });
document.getElementById('gMapClose').onclick = () => { mapCard.classList.remove('on'); if (G.on) G.paused = false; else if (!CA.started){ /* still on the start screen */ } };
document.getElementById('gSupport').onclick = () => { if (CA.openSupport) CA.openSupport(); };
document.getElementById('gToStory').onclick = () => {
  // go back to a freshly loaded start screen, so every story button and the right chapter are set up properly
  if (!G.on && !CA.started){ closeCards(); if (CA.closePick) CA.closePick(); return; }
  try { CA.store.set('home', 'story'); history.replaceState(null, '', location.pathname + location.search); } catch(e){}
  location.reload();
};
document.getElementById('gHelp').onclick = () => { mapCard.classList.remove('on'); helpCard.classList.add('on'); };
document.getElementById('gHelpOk').onclick = () => { helpCard.classList.remove('on'); if (G.on){ G.paused = false; if (G.cineWait){ G.cineWait = false; startCine(); } } else openMap(); };
document.getElementById('gCodexOk').onclick = () => { codexCard.classList.remove('on'); };
document.getElementById('gPost3d').onclick = () => { postCard.classList.remove('on'); if (L && CRAFT_KEY[L.n]) openCharacter(CRAFT_KEY[L.n]); };
document.getElementById('gPostOk').onclick = () => { postCard.classList.remove('on'); say([['moon', 'Wow. Real people built that and sent it all the way out here!']]); };
document.getElementById('gDoneMore').onclick = () => {
  // keep playing in the same level, with everything found so far kept, to collect what was missed
  closeCards(); G.paused = false; ui.done = false; ui.doneAt = 0; ui.beaconLock = true; hint('');
  if (L.goal && L.goal.gl) L.goal.gl.scale.setScalar(3);
  ui.sayQ.length = 0; ui.sayT = 0;   // drop leftover rescue chatter so Moon's tip shows straight away
  say([['moon', "Let's go treasure hunting! Still to find: " + (ui.left || []).join(', ') + '. Come back to the beacon when you are ready.']]);
};
document.getElementById('gDoneMap').onclick = () => openMap();
document.getElementById('gDoneNext').onclick = () => startLevel(L ? L.n + 1 : 2);
document.getElementById('gDoneAgain').onclick = () => { if (L && L.lab) openLabMode(); else startLevel(L ? L.n : 1); };
document.getElementById('gResume').onclick = () => togglePause();
document.getElementById('gRestart').onclick = () => startLevel(L ? L.n : 1);
document.getElementById('gQuit').onclick = () => openMap();

// the start screen: choose the story or the game
{
  const boot = document.getElementById('boot');
  if (boot){
    // the home screen's Game button opens the level list over the home screen
    const gameBox = document.createElement('div'); gameBox.id = 'bootGame';
    gameBox.innerHTML = '<div class="lgrid" id="bootLevels"></div>';
    document.getElementById('bootGrid').after(gameBox);
    document.getElementById('bGame').onclick = () => { levelGrid(document.getElementById('bootLevels')); CA.openPick('game'); };
  }
  // a Game button in the top bar during the story
  const tools = document.getElementById('tools');
  if (tools){
    const b = document.createElement('button'); b.className = 'ibtn'; b.id = 'tGame'; b.setAttribute('aria-label', 'Play the game');
    b.innerHTML = '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="11" rx="5"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="15.5" cy="12" r=".8"/><circle cx="17.5" cy="14" r=".8"/></svg><span class="lbl">Game</span>';
    tools.insertBefore(b, document.getElementById('tMusic'));
    b.onclick = () => openMap();
  }
}
})();
