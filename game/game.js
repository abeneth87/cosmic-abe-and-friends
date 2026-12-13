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
  {n: 3, sector: 'Iron Bastion', warden: 'Rogue Metallic Core', rescue: 'Vesta', power: 'Magnetic Wall-Anchor', craft: 'Psyche', craftKind: 'wings', friend: {r: .75, lumpy: true}},
  {n: 4, sector: 'Grooved Sky', warden: 'Rogue Dust-Lurker', rescue: 'Phobos', power: 'Tidal Dash', craft: 'Mars Express', craftKind: 'wings', friend: {r: .6, lumpy: true}},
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
#gTouch{position:fixed;inset:auto 0 0 0;height:46vh;z-index:19;display:none;touch-action:none}
body.gaming.touch #gTouch{display:block}
#gStick{position:absolute;left:max(4vw,18px);bottom:calc(22px + env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:#ffffff14;border:2px solid #ffffff40}
#gStick i{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px;border-radius:50%;background:#2bf5a055;border:2px solid #2bf5a0}
.gbtn{position:absolute;width:78px;height:78px;border-radius:50%;border:3px solid #2bf5a0;background:#0b0e14cc;color:#eaf6ff;font:700 15px/1 Fredoka,sans-serif;display:grid;place-items:center}
#gJump{right:max(4vw,18px);bottom:calc(30px + env(safe-area-inset-bottom))}
#gPow{right:calc(max(4vw,18px) + 92px);bottom:calc(20px + env(safe-area-inset-bottom));width:64px;height:64px;border-color:#ffb86b;opacity:.45}
#gPow.ready{opacity:1}
#gRun{right:max(4vw,18px);bottom:calc(122px + env(safe-area-inset-bottom));width:60px;height:60px;font-size:13px}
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
  .gbtn{width:64px;height:64px;font-size:13px}#gPow{width:54px;height:54px;right:calc(max(4vw,18px) + 76px)}#gRun{width:50px;height:50px;bottom:calc(104px + env(safe-area-inset-bottom))}
  #gStick{width:112px;height:112px}#gStick i{width:48px;height:48px;margin:-24px}
  #gTouch{height:40vh}
  body.touch .gcard.panel{padding-bottom:calc(40vh + 4px)}
}
@media (max-height:500px){#gTouch{height:60vh}body.touch .gcard.panel{padding-bottom:8px;place-items:start center;padding-top:86px}.gcard.panel .box{max-height:52vh}}
#bootGame .lgrid{max-width:820px;margin:0 auto}
`;
document.head.appendChild(css);

const hud = document.createElement('div'); hud.id = 'gHud';
hud.innerHTML = `<div class="orbs" aria-label="Companions"></div>
<div class="count"><span title="Stardust"><i class="l">Stardust </i><i class="s">✦ </i><b id="gDust">0</b></span><span title="Comet shard"><i class="l">Comet shard </i><i class="s">◆ </i><b id="gShard">0/1</b></span><span title="Spacecraft relic"><i class="l">Spacecraft relic </i><i class="s">🛰 </i><b id="gRelic">0/1</b></span></div>
<div class="hint" id="gHint" role="status"></div>`;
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
const helpCard = card('gHelpCard', `<h2>How to play</h2><p><b>Move:</b> W A S D or the arrow keys (on a phone, the stick on the left).<br><b>Run:</b> hold Shift (or the Run button).<br><b>Jump:</b> Space. Press it again in the air and Moon gives you a <b>Lunar Double-Jump</b>.<br><b>Power and use:</b> E (or the Power button) when a glowing sign shows up.<br><b>Bent Strip:</b> run off a platform onto a curvy glowing strip and keep running to the end. Jump to leap off.<br><b>Look around:</b> drag the screen.<br><br>Falling is never game over: Moon's <b>Gravity Catch</b> brings you back.</p><div class="grow"><button class="gb" id="gHelpOk">Got it</button></div>`);
const codexCard = card('gCodex', `<div class="codex"><canvas id="gCodexCv" width="300" height="300" aria-label="Pluto and Charon going round each other"></canvas><div><h2 id="gCodexT">Pluto is free!</h2><p id="gCodexP"></p><div class="hot" id="gHot"></div><div class="grow"><button class="gb" id="gCodexOk">Keep going (E)</button></div></div></div>`);
const doneCard = card('gDone', `<h2 id="gDoneT">Level complete!</h2><p id="gDoneP"></p><div class="grow"><button class="gb" id="gDonePeek">Peek at treasures and what's next</button><button class="gb" id="gDoneNext" style="display:none">Next level</button><button class="gb alt" id="gDoneMap">Level map</button><button class="gb alt" id="gDoneAgain">Play again</button></div>`);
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
  const top = kind === 'ice' ? '#cfe3f0' : kind === 'dark' ? '#3b3550' : kind === 'salt' ? '#77746f' : kind === 'brine' ? '#a9d8ee' : '#8d96a3';
  const side = kind === 'ice' ? '#8fb2c8' : kind === 'dark' ? '#251f36' : kind === 'salt' ? '#4a4642' : kind === 'brine' ? '#5f97b4' : '#5f6874';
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
  const edge = new THREE.Mesh(new THREE.TorusGeometry(r * .985, .045, 4, seg * 2), new THREE.MeshBasicMaterial({color: kind === 'dark' ? '#b06bff' : '#2bf5a0'}));
  edge.rotation.x = Math.PI / 2; edge.position.y = .01; g.add(edge);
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
  g.font = '700 54px Fredoka, sans-serif'; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = '#05070c'; g.strokeText(text, 256, 66); g.fillStyle = color; g.fillText(text, 256, 66);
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
  const body = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 40), new THREE.MeshStandardMaterial({map: skin, emissiveMap: glow, emissive: look.emissive, emissiveIntensity: 1.2, roughness: look.frost ? .35 : .8, metalness: look.frost ? .2 : 0}));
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
let L = null, abe = null, moon = null;
const pals = [];   // rescued friends flying beside Abe: {key, c}
const hasPal = k => pals.some(p => p.key === k);
const hasPower = k => ({slingshot: 'pluto', geyser: 'ceres'})[k] ? hasPal(({slingshot: 'pluto', geyser: 'ceres'})[k]) : false;
const P = {pos: V3(), vel: V3(), grounded: null, coyote: 0, air: 0, dj: true, face: 0, lastSafe: V3(), lastSafeS: null, catchT: 0, swing: null, knock: 0, wall: null, wallCool: 0};
const ui = {dust: 0, shard: false, relic: false, freed: false, sayQ: [], sayT: 0, hint: ''};
function startLevel(n){
  if (CA.abeClose) CA.abeClose();
  const def = LEVELS[n - 1]; if (!def || !def.build) return;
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
  Object.assign(ui, {dust: 0, shard: false, relic: false, freed: false, done: false, caught: false, codexAt: 0, doneAt: 0, freedAt: 0, sayQ: [], sayT: 0, hint: ''});
  errBox.style.display = 'none';
  G.camF = 1; P.boostT = 0; camDrag = null; for (const k in keys) keys[k] = false; stick.x = stick.y = 0; wantJump = 0; wantPow = false;
  P.pos.copy(L.startPos); P.vel.set(0, 0, 0); P.grounded = null; P.dj = true; P.face = Math.PI; P.lastSafe.copy(L.startPos); P.catchT = 0; P.swing = null; P.knock = 0; P.wall = null; P.wallCool = 0;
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
  document.body.classList.add('gaming');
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
function closeCards(){ for (const c of [mapCard, helpCard, codexCard, doneCard, postCard, pauseCard, peekCard, charCard]) c.classList.remove('on'); stopPeek(); stopChar(); }
function orbs(){
  const el = hud.querySelector('.orbs'); el.innerHTML = '';
  const add = (name, color) => { const d = document.createElement('div'); d.className = 'orb' + (name ? '' : ' empty'); d.title = name || 'Empty slot'; d.innerHTML = name ? `<i style="background:${color}"></i>` : '+'; el.appendChild(d); };
  add('Moon: Lunar Double-Jump and Gravity Catch', 'radial-gradient(circle at 35% 35%,#e8eef2,#7d8f99)');
  const look = {pluto: ['Pluto: Barycenter Slingshot', 'radial-gradient(circle at 35% 35%,#f0d2b0,#a8764c)'], ceres: ['Ceres: Cryo-Geyser Launch', 'radial-gradient(circle at 35% 35%,#e6e8ee,#6f7180)']};
  for (let i = 0; i < 3; i++){ const p = pals[i]; if (p && look[p.key]) add(...look[p.key]); else add('', ''); }
}
function totals(){ let s = 0, r = 0; for (const l of LEVELS){ const v = save.get(l.n); if (v.shard) s++; if (v.relic) r++; } return {s, r}; }
function counts(){
  // this level only: what was found now or on an earlier visit
  const cur = save.get(L ? L.n : 0), def = L ? LEVELS[L.n - 1] : LEVELS[0];
  document.getElementById('gDust').textContent = ui.dust + (L ? '/' + L.dustTotal : '');
  document.getElementById('gShard').textContent = (ui.shard ? 1 : 0) + '/' + def.shards;
  document.getElementById('gRelic').textContent = (ui.relic ? 1 : 0) + '/' + def.relics;
}
function hint(text){ if (ui.hint === text) return; ui.hint = text; const h = document.getElementById('gHint'); h.textContent = text; h.classList.toggle('on', !!text); }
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
  const upd = e => { const r = st.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2); const l = Math.hypot(dx, dy); if (l > 1){ dx /= l; dy /= l; } stick.x = dx; stick.y = dy; knob.style.transform = `translate(${dx * 38}px,${dy * 38}px)`; };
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
const GRAV = 24, JUMP = 9.4, DJ = 8.6, WALK = 5.4, RUN = 8.8, BODY_R = .36;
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
  if (P.knock > 0) P.knock -= dt; else { P.vel.x = CA.lerp(P.vel.x, want.x, 1 - Math.exp(-acc * dt)); P.vel.z = CA.lerp(P.vel.z, want.z, 1 - Math.exp(-acc * dt)); }
  if (il > .1) P.face = Math.atan2(wx, wz);
  // jumping: a little forgiveness at ledges (coyote time) and for early presses
  if (P.grounded) { P.coyote = .12; P.dj = true; } else P.coyote -= dt;
  P.wallCool = Math.max(0, P.wallCool - dt);
  if (P.wall) return wallTick(dt, il);
  if (wantJump > 0){
    if (P.coyote > 0){ P.vel.y = JUMP; P.grounded = null; P.coyote = 0; wantJump = 0; abe.jump = 0; sfx('jump'); }
    else if (P.dj){ P.vel.y = DJ; P.dj = false; wantJump = 0; lunarBoost(); sfx('dj'); }
  }
  wantJump = Math.max(0, wantJump - dt);
  if (P.boostT > 0) P.boostT -= dt;
  else if (!keys[' '] && P.vel.y > 3) P.vel.y -= GRAV * dt * 1.2;   // let go early for a smaller hop
  P.vel.y -= GRAV * dt;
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
function wallTick(dt, il){
  if (P.wall.w.curve) return stripTick(dt, il);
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
  P.catchT = 1.6; P.vel.set(0, 0, 0); P.catchFrom = P.pos.clone();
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
      if (s.kind === 'shard'){ s.got = true; s.m.visible = false; ui.shard = true; counts(); sfx('shard'); say([['moon', 'A primordial comet shard! It is left over from when the solar system was born, 4.6 billion years ago.']]); }
      else { hint('Press E to look at the spacecraft'); if (wantPow){ s.got = true; ui.relic = true; counts(); s.m.children.forEach(c => c.isSprite && (c.visible = false)); postcard(s.title, s.text); } }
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
  if (lvAct){ hint(lvAct.hint); if (wantPow) lvAct.go(); }
  else if (act && act.v){ hint(gey ? 'Press E for the Cryo-Geyser Launch' : 'This salty vent is frozen shut. Ceres could open it!'); if (wantPow && gey) launchGeyser(act.v); }
  else if (near){ hint('Press E for the Barycenter Slingshot'); if (wantPow){ startSwing(near); } }
  else if (!L.secrets.some(s => !s.got && s.kind === 'relic' && s.m.position.distanceTo(P.pos) < s.r + 1)) hint('');
  document.getElementById('gPow').classList.toggle('ready', !!near || ui.hint.startsWith('Press E'));
  // goal
  if (ui.freed){
    L.goal.gem.rotation.y += dt;
    const gd = Math.hypot(P.pos.x - L.goalPos.x, P.pos.z - L.goalPos.z);
    if (gd < 3.4 && Math.abs(P.pos.y - L.goalPos.y) < 3 && !ui.done){ ui.done = true; finish(); }
    else if (!ui.done && gd < 8 && !ui.hint) hint('Touch the Starlight Beacon to finish the level');
  }
  if (ui.doneAt && G.t > ui.doneAt){ ui.doneAt = 0; closeCards(); doneCard.classList.add('on'); G.paused = true; }
  // rescued friends float round Abe's shoulders; the one still trapped turns to watch him
  pals.forEach((p, i) => {
    const a = t * 1.6 + i * 2.1, tgt = P.pos.clone().add(V3(Math.cos(a) * 1.15, 2.1 + i * .35 + Math.sin(t * 2 + i) * .15, Math.sin(a) * 1.15));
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
  if (!rec.shard) left.push('a comet shard');
  if (!rec.relic) left.push('a hidden spacecraft');
  document.getElementById('gDoneP').textContent = 'Stardust ' + ui.dust + '/' + L.dustTotal + ' · Comet shard ' + (rec.shard ? 1 : 0) + '/1 · Spacecraft relic ' + (rec.relic ? 1 : 0) + '/1. ' +
    (left.length ? 'There is more to find here: ' + left.join(', ') + '. ' + L.tips.join(' ') : 'You found everything in this level. Amazing!');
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
  if (kind === 'wings'){ add(new THREE.BoxGeometry(.7, .7, .7), foil); for (const sx of [-1, 1]) add(new THREE.BoxGeometry(2.2, .04, .6), panel, sx * 1.5, 0, 0); dish(.35, .38); }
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
};
const VILLAINS = {
  1: {look: BROWN, about: 'A failed star wandering in the dark. It tied Pluto up with Dark Energy tethers.', hint: 'Something dark and burning hides beyond Neptune…'},
  2: {look: ICY, about: 'A frozen wanderer that trapped Ceres in ice and throws icy shards.', hint: 'Something very cold is drifting through the asteroid belt…'},
  3: {hint: 'Something heavy and magnetic is pulling metal rocks together…'},
  4: {hint: 'A shadow is creeping through the red dust near Mars…'},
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
const CRAFT_KEY = {1: 'nh', 2: 'dawn'};
const CHAR_ORDER = ['abe', 'moon', 'pluto', 'ceres', 'brown', 'icy', 'nh', 'dawn'];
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
  peekItem(now, shard, sv.shard ? 'Comet shard' : '???', sv.shard ? 'Found! A piece left over from the birth of the solar system.' : 'Still hidden in this level.', {got: sv.shard, sil: !sv.shard, spin: 1.2});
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
  for (const l of LEVELS.slice(0, n)){ const v = VILLAINS[l.n]; if (!v || !v.look) continue; const w = rogueWarden(v.look); peekItem(cast, w, l.warden, v.about, {cls: 'villain', spin: .25, char: l.n === 1 ? 'brown' : 'icy'}); }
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
  const after = G.cine.def.after || [];
  G.cine = null; document.body.classList.remove('cine'); G.eye = null;
  // hand the controls straight back: nothing left focused, held or dragged, and never left paused without a card on screen
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  for (const k in keys) keys[k] = false; stick.x = stick.y = 0; camDrag = null; wantJump = 0; wantPow = false;
  P.knock = 0; if (!P.catchT && !P.swing && !P.wall) P.vel.x = P.vel.z = 0;
  if (G.paused && ![mapCard, helpCard, doneCard, pauseCard, peekCard].some(c => c.classList.contains('on'))) G.paused = false;
  ui.sayQ.length = 0; ui.sayT = 0; if (after.length) say(after); else document.getElementById('cap').classList.remove('on');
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
  moon.root.position.lerp(mt, 1 - Math.exp(-dt * 7));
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
  if (!G.on && !CA.started){ closeCards(); document.getElementById('bmStory') && document.getElementById('bmStory').click(); return; }
  try { CA.store.set('home', 'story'); history.replaceState(null, '', location.pathname + location.search); } catch(e){}
  location.reload();
};
document.getElementById('gHelp').onclick = () => { mapCard.classList.remove('on'); helpCard.classList.add('on'); };
document.getElementById('gHelpOk').onclick = () => { helpCard.classList.remove('on'); if (G.on){ G.paused = false; if (G.cineWait){ G.cineWait = false; startCine(); } } else openMap(); };
document.getElementById('gCodexOk').onclick = () => { codexCard.classList.remove('on'); };
document.getElementById('gPost3d').onclick = () => { postCard.classList.remove('on'); if (L && CRAFT_KEY[L.n]) openCharacter(CRAFT_KEY[L.n]); };
document.getElementById('gPostOk').onclick = () => { postCard.classList.remove('on'); say([['moon', 'Wow. Real people built that and sent it all the way out here!']]); };
document.getElementById('gDoneMap').onclick = () => openMap();
document.getElementById('gDoneNext').onclick = () => startLevel(L ? L.n + 1 : 2);
document.getElementById('gDoneAgain').onclick = () => startLevel(L ? L.n : 1);
document.getElementById('gResume').onclick = () => togglePause();
document.getElementById('gRestart').onclick = () => startLevel(L ? L.n : 1);
document.getElementById('gQuit').onclick = () => openMap();

// the start screen: choose the story or the game
{
  const boot = document.getElementById('boot');
  if (boot){
    const box = boot.firstElementChild, grid = document.getElementById('bootGrid'), sub = box.querySelector('.sub'), para = sub && sub.nextElementSibling;
    const modes = document.createElement('div'); modes.className = 'modes'; modes.setAttribute('role', 'group'); modes.setAttribute('aria-label', 'Story or game');
    modes.innerHTML = '<button aria-pressed="true" id="bmStory">Story</button><button aria-pressed="false" id="bmGame">Game: Prince of Cosmos</button>';
    box.insertBefore(modes, sub);
    const gameBox = document.createElement('div'); gameBox.id = 'bootGame';
    gameBox.innerHTML = '<p>A Rogue Planet has trapped Pluto in a Dark Energy tether. Run, jump and team up with your friends to set the worlds free. These game levels are a separate adventure from the story chapters.</p><div class="lgrid" id="bootLevels"></div>';
    grid.after(gameBox);
    const show = g => {
      document.getElementById('bmStory').setAttribute('aria-pressed', !g); document.getElementById('bmGame').setAttribute('aria-pressed', g);
      grid.style.display = g ? 'none' : ''; if (para) para.style.display = g ? 'none' : ''; gameBox.style.display = g ? 'block' : 'none';
      sub.textContent = g ? 'Choose a level' : 'Choose a chapter';
      if (g) levelGrid(document.getElementById('bootLevels'));
    };
    document.getElementById('bmStory').onclick = () => show(false);
    document.getElementById('bmGame').onclick = () => show(true);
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
