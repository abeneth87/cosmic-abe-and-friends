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
  {n: 2, sector: 'The Brine Crag', warden: 'Rogue Ice-Planetoid', rescue: 'Ceres', power: 'Cryo-Geyser Launch', craft: 'Dawn', craftKind: 'wings', friend: {r: .85}},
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
<div class="grow"><button class="gb alt" id="gToStory">Back to the story</button><button class="gb alt" id="gHelp">How to play</button><button class="gb alt" id="gMapClose">Close</button></div>`);
const helpCard = card('gHelpCard', `<h2>How to play</h2><p><b>Move:</b> W A S D or the arrow keys (on a phone, the stick on the left).<br><b>Run:</b> hold Shift (or the Run button).<br><b>Jump:</b> Space. Press it again in the air and Moon gives you a <b>Lunar Double-Jump</b>.<br><b>Power and use:</b> E (or the Power button) when a glowing sign shows up.<br><b>Look around:</b> drag the screen.<br><br>Falling is never game over: Moon's <b>Gravity Catch</b> brings you back.</p><div class="grow"><button class="gb" id="gHelpOk">Got it</button></div>`);
const codexCard = card('gCodex', `<div class="codex"><canvas id="gCodexCv" width="300" height="300" aria-label="Pluto and Charon going round each other"></canvas><div><h2 id="gCodexT">Pluto is free!</h2><p id="gCodexP"></p><div class="hot" id="gHot"></div><div class="grow"><button class="gb" id="gCodexOk">Keep going (E)</button></div></div></div>`);
const doneCard = card('gDone', `<h2 id="gDoneT">Level complete!</h2><p id="gDoneP"></p><div class="grow"><button class="gb" id="gDonePeek">Peek at treasures and what's next</button><button class="gb alt" id="gDoneMap">Level map</button><button class="gb alt" id="gDoneAgain">Play again</button></div>`);
const peekCard = card('gPeek', `<h2 id="gPeekT">Treasures</h2><p id="gPeekP"></p><div class="peek" id="gPeekNow"></div><h2 style="font-size:24px;margin-top:18px">Coming next</h2><p>Silhouettes of the friends and spacecraft waiting in the next levels.</p><div class="peek next" id="gPeekNext"></div><div class="grow"><button class="gb" id="gPeekBack">Back</button></div>`);
const postCard = card('gPost', `<h2 id="gPostT"></h2><p id="gPostP"></p><div class="grow"><button class="gb" id="gPostOk">Nice! (E)</button></div>`);
panel(codexCard); panel(postCard);
const pauseCard = card('gPause', `<h2>Paused</h2><p>Take a breather. Pluto can wait a minute.</p><div class="grow"><button class="gb" id="gResume">Keep playing</button><button class="gb alt" id="gRestart">Restart level</button><button class="gb alt" id="gQuit">Level map</button></div>`);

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
function platformMesh(r, kind, seed){
  const R = CA.rng(seed), g = new THREE.Group();
  const top = kind === 'ice' ? '#cfe3f0' : kind === 'dark' ? '#3b3550' : '#8d96a3';
  const side = kind === 'ice' ? '#8fb2c8' : kind === 'dark' ? '#251f36' : '#5f6874';
  const seg = 9 + (r > 4 ? 5 : 0);
  const slab = new THREE.CylinderGeometry(r, r * .9, .9, seg, 1);
  const pa = slab.attributes.position;
  for (let i = 0; i < pa.count; i++) if (pa.getY(i) < 0){ const k = .9 + R() * .14; pa.setX(i, pa.getX(i) * k); pa.setZ(i, pa.getZ(i) * k); }
  slab.computeVertexNormals();
  const m = new THREE.Mesh(slab, [new THREE.MeshStandardMaterial({color: side, flatShading: true, roughness: .8, metalness: .25}), new THREE.MeshStandardMaterial({color: top, flatShading: true, roughness: .55, metalness: .35}), new THREE.MeshStandardMaterial({color: side, flatShading: true})]);
  m.position.y = -.45; g.add(m); outline(m);
  const cone = new THREE.ConeGeometry(r * .85, r * 1.1 + 1, seg, 2);
  const cp = cone.attributes.position;
  for (let i = 0; i < cp.count; i++){ const y = cp.getY(i); if (y > -r * .5 && y < r * .5){ cp.setX(i, cp.getX(i) * (.85 + R() * .3)); cp.setZ(i, cp.getZ(i) * (.85 + R() * .3)); } }
  cone.computeVertexNormals();
  const under = new THREE.Mesh(cone, new THREE.MeshStandardMaterial({color: side, flatShading: true, roughness: .9}));
  under.rotation.x = Math.PI; under.position.y = -.9 - (r * 1.1 + 1) / 2; g.add(under); outline(under, 1.03);
  const edge = new THREE.Mesh(new THREE.TorusGeometry(r * .985, .045, 4, seg * 2), new THREE.MeshBasicMaterial({color: kind === 'dark' ? '#b06bff' : '#2bf5a0'}));
  edge.rotation.x = Math.PI / 2; edge.position.y = .01; g.add(edge);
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
  const R = CA.rng(7), N = 420;
  const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({color: '#9aa7b8', flatShading: true, roughness: .8}), N);
  const o = new THREE.Object3D(), cc = new THREE.Color();
  for (let i = 0; i < N; i++){
    const a = R() * Math.PI * 2, d = 45 + R() * 90, y = (R() - .5) * 60;
    o.position.set(Math.cos(a) * d, y, -48 + Math.sin(a) * d); o.rotation.set(R() * 6, R() * 6, R() * 6); o.scale.setScalar(.3 + Math.pow(R(), 3) * 4); o.updateMatrix();
    rocks.setMatrixAt(i, o.matrix); rocks.setColorAt(i, cc.set(R() < .5 ? '#cfe3f0' : '#8a8f99'));
  }
  g.add(rocks); L.rocks = rocks;

  // ---- platforms: [x, topY, z, r, kind]
  const P = (x, y, z, r, kind = 'rock', seed = 1) => {
    const m = platformMesh(r, kind, seed + Math.round(x * 7 + z * 3)); m.position.set(x, y, z); g.add(m);
    const s = {type: 'cyl', x, y, z, r, mesh: m}; L.solids.push(s); return s;
  };
  P(0, 0, 0, 5, 'rock', 1);
  P(0, .5, -10, 2.2, 'rock', 2);
  P(2.4, 1, -16, 2, 'ice', 3);
  P(-.6, 1.6, -21.5, 2, 'rock', 4);
  P(1, 2.2, -28, 2.6, 'ice', 5);
  P(0, 3, -39, 3.4, 'rock', 6);
  const m1 = P(0, 3, -46, 1.8, 'ice', 7), m2 = P(0, 3.4, -52, 1.8, 'ice', 8);
  L.movers.push({s: m1, base: V3(0, 3, -46), amp: V3(3.2, 0, 0), w: .75, ph: 0}, {s: m2, base: V3(0, 3.1, -52), amp: V3(0, .7, 0), w: .9, ph: 0});   // one drifts side to side, one bobs up and down
  const hidden = P(-8.4, 5.6, -49, 1.3, 'ice', 9);
  const arena = P(0, 3.6, -65, 9, 'ice', 10);
  const exitP = P(0, 5, -96, 4.2, 'rock', 11);
  const relicP = P(16, 6.2, -84, 2.2, 'rock', 12);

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
  const pluto = gameChar('pluto'); pluto.root.position.set(0, 3.6, -65); pluto.root.scale.setScalar(1.6); g.add(pluto.root); L.pluto = pluto;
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
  L.rescue = {name: 'Pluto', power: 'Barycenter Slingshot', facts: [
    ['Pluto and Charon dance together', 'Pluto and its moon Charon both circle a point in the empty space between them, called the barycenter. That is why they look like they are spinning round each other.'],
    ['Pluto is tiny', 'Pluto is about 2,377 km across, smaller than Earth\'s Moon. Charon is about half as wide as Pluto.'],
    ['Pluto has a heart', 'Pluto has a huge heart-shaped plain of frozen nitrogen ice. The New Horizons spacecraft photographed it in 2015.']
  ]};
  return L;
}
function rogueWarden(){
  // a sub-brown dwarf: a round, dark-brown failed star, cracked with heat, with brown flames and orange embers boiling off it
  const g = new THREE.Group(), R = 3.6;
  const skin = CA.canvasTex(512, 256, (c, W, H) => {
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3a2414'); gr.addColorStop(.5, '#6b4224'); gr.addColorStop(1, '#3a2414'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 10){ c.fillStyle = `rgba(${120 + (y * 7) % 60},${70 + (y * 3) % 30},${35},.35)`; c.beginPath(); for (let x = 0; x <= W; x += 16) c.lineTo(x, y + Math.sin(x * .03 + y) * 4); c.lineTo(W, y + 6); c.lineTo(0, y + 6); c.fill(); }
  });
  const glow = CA.canvasTex(512, 256, (c, W, H) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.strokeStyle = '#ff7a2a'; c.lineCap = 'round';
    const Rr = CA.rng(91);
    for (let k = 0; k < 30; k++){ let x = Rr() * W, y = Rr() * H; c.lineWidth = 1.5 + Rr() * 3; c.beginPath(); c.moveTo(x, y); for (let q = 0; q < 6; q++){ x += (Rr() - .5) * 60; y += (Rr() - .5) * 40; c.lineTo(x, y); } c.stroke(); }
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 40), new THREE.MeshStandardMaterial({map: skin, emissiveMap: glow, emissive: '#ff8a3a', emissiveIntensity: 1.2, roughness: .8}));
  g.add(body); outline(body, 1.035); g.userData.body = body;
  // a thin hot rim so he reads as a round ball against space
  const rim = new THREE.Mesh(new THREE.SphereGeometry(R * 1.06, 48, 32), new THREE.MeshBasicMaterial({color: '#a0521f', transparent: true, opacity: .22, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending})); g.add(rim);
  const face = new THREE.Group(); g.add(face);                                  // the face sits on the front of the sphere (+z faces Abe)
  const on = (x, y, lift = .05) => { const z = Math.sqrt(Math.max(.2, R * R - x * x - y * y)) + lift; return V3(x, y, z); };
  const ink = new THREE.MeshBasicMaterial({color: '#05070c'});
  for (const sx of [-1, 1]){
    const sock = new THREE.Mesh(new THREE.CircleGeometry(.78, 24), ink); sock.scale.set(1.25, .62, 1); sock.position.copy(on(sx * 1.25, .55, .12)); sock.lookAt(sock.position.clone().multiplyScalar(2)); sock.rotateZ(sx * .32); face.add(sock);
    const eye = new THREE.Mesh(new THREE.CircleGeometry(.62, 24), new THREE.MeshBasicMaterial({color: '#ffd23a'})); eye.scale.set(1.25, .5, 1); eye.position.copy(on(sx * 1.25, .52, .16)); eye.lookAt(eye.position.clone().multiplyScalar(2)); eye.rotateZ(sx * .32); face.add(eye);
    const pup = new THREE.Mesh(new THREE.CircleGeometry(.2, 12), ink); pup.scale.set(.45, 1.5, 1); pup.position.copy(on(sx * 1.12, .5, .2)); pup.lookAt(pup.position.clone().multiplyScalar(2)); face.add(pup);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(1.8, .36, .4), ink); brow.position.copy(on(sx * 1.2, 1.32, .14)); brow.lookAt(brow.position.clone().multiplyScalar(2)); brow.rotateZ(sx * .48); face.add(brow);
  }
  const mouthShape = new THREE.Shape(); mouthShape.moveTo(-1.6, .15); mouthShape.quadraticCurveTo(0, -1.25, 1.6, .15); mouthShape.quadraticCurveTo(0, -.45, -1.6, .15);
  const mouth = new THREE.Mesh(new THREE.ShapeGeometry(mouthShape, 16), new THREE.MeshBasicMaterial({color: '#2a0306'})); mouth.position.copy(on(0, -.9, .16)); mouth.lookAt(mouth.position.clone().multiplyScalar(2)); face.add(mouth);
  const toothM = new THREE.MeshBasicMaterial({color: '#f4ead2'});
  for (let k = -3; k <= 3; k++){ const tt = new THREE.Mesh(new THREE.ConeGeometry(.13, .38, 3), toothM); const x = k * .4, yTop = -.15 - (1 - Math.pow(k / 4, 2)) * .5; tt.position.copy(on(x, yTop - .2, .22)); tt.rotation.x = Math.PI; face.add(tt); }
  const spikeM = new THREE.MeshStandardMaterial({color: '#2a170c', flatShading: true, roughness: .6, emissive: '#3a1606'}), tipM = new THREE.MeshBasicMaterial({color: '#ff7a2a'});
  for (let k = 0; k < 9; k++){
    const a = k / 9 * Math.PI * 2, sp = new THREE.Group(); const dir = V3(Math.cos(a) * .55, .85, Math.sin(a) * .55).normalize();
    sp.position.copy(dir.clone().multiplyScalar(R * .9)); sp.quaternion.setFromUnitVectors(V3(0, 1, 0), dir);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.42, 1.9 + (k % 2) * .7, 5), spikeM); cone.position.y = .9; sp.add(cone); outline(cone, 1.08);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.12, .45, 5), tipM); tip.position.y = 1.85 + (k % 2) * .35; sp.add(tip);
    g.add(sp);
  }
  const ring = new THREE.Group(); ring.rotation.set(.45, 0, .2); g.add(ring); g.userData.ring = ring;
  const Rr = CA.rng(93), rockM = new THREE.MeshStandardMaterial({color: '#3a2a1e', flatShading: true, emissive: '#2a1206', emissiveIntensity: .8});
  for (let k = 0; k < 26; k++){ const a = k / 26 * Math.PI * 2 + Rr() * .2, r = R * 1.75 + Rr() * .8; const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(.18 + Rr() * .32, 0), rockM); rk.position.set(Math.cos(a) * r, (Rr() - .5) * .5, Math.sin(a) * r); ring.add(rk); }
  // fire: brown flames rolling off the surface, plus bright orange embers
  const fromSurface = (sp, speed) => { const d = V3(Math.random() - .5, Math.random() - .3, Math.random() - .5).normalize(); sp.position.copy(d).multiplyScalar(R * .98); sp.userData.v.copy(d).multiplyScalar(speed * (.6 + Math.random() * .8)).add(V3(0, .5, 0)); };
  const flames = particles(g, 70, {color: '#8a4a1e', life: 1.8, size: 1.5, grow: true, alpha: .8, spawn: sp => fromSurface(sp, 1.2)});
  const hot = particles(g, 50, {color: '#ff7a2a', life: 1.1, size: .9, grow: true, alpha: .9, add: true, spawn: sp => fromSurface(sp, 1.6)});
  const embers = particles(g, 40, {color: '#ffb36b', life: 2.4, size: .22, alpha: 1, add: true, spawn: sp => fromSurface(sp, 3.2)});
  g.userData.fx = dt => { flames.update(dt); hot.update(dt); embers.update(dt); };
  const lab = labelSprite('Rogue Sub-Brown Dwarf', '#ffb07a'); lab.position.y = R + 3.2; lab.scale.multiplyScalar(1.7); g.add(lab);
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
let L = null, abe = null, moon = null, plutoPal = null;
const P = {pos: V3(), vel: V3(), grounded: null, coyote: 0, air: 0, dj: true, face: 0, lastSafe: V3(), lastSafeS: null, catchT: 0, swing: null, knock: 0};
const ui = {dust: 0, shard: false, relic: false, freed: false, sayQ: [], sayT: 0, hint: ''};
function startLevel(n){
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
  plutoPal = null;
  Object.assign(ui, {dust: 0, shard: false, relic: false, freed: false, done: false, caught: false, codexAt: 0, sayQ: [], sayT: 0});
  P.pos.copy(L.startPos); P.vel.set(0, 0, 0); P.grounded = null; P.dj = true; P.face = Math.PI; P.lastSafe.copy(L.startPos); P.catchT = 0; P.swing = null; P.knock = 0;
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
function closeCards(){ for (const c of [mapCard, helpCard, codexCard, doneCard, postCard, pauseCard, peekCard]) c.classList.remove('on'); stopPeek(); }
function orbs(){
  const el = hud.querySelector('.orbs'); el.innerHTML = '';
  const add = (name, color) => { const d = document.createElement('div'); d.className = 'orb' + (name ? '' : ' empty'); d.title = name || 'Empty slot'; d.innerHTML = name ? `<i style="background:${color}"></i>` : '+'; el.appendChild(d); };
  add('Moon: Lunar Double-Jump and Gravity Catch', 'radial-gradient(circle at 35% 35%,#e8eef2,#7d8f99)');
  add(plutoPal ? 'Pluto: Barycenter Slingshot' : '', 'radial-gradient(circle at 35% 35%,#f0d2b0,#a8764c)');
  add('', ''); add('', '');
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
  camDrag = {id: e.pointerId, x: e.clientX, y: e.clientY};
});
addEventListener('pointermove', e => {
  if (!camDrag || camDrag.id !== e.pointerId) return;
  camS.yaw -= (e.clientX - camDrag.x) * .006; camS.pitch = Math.max(-.15, Math.min(1.1, camS.pitch + (e.clientY - camDrag.y) * .004));
  camDrag.x = e.clientX; camDrag.y = e.clientY; camS.lastDrag = G.t;
});
addEventListener('pointerup', e => { if (camDrag && camDrag.id === e.pointerId) camDrag = null; });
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
  touch.addEventListener('pointerdown', e => { if (e.target !== touch) return; camDrag = {id: e.pointerId, x: e.clientX, y: e.clientY}; });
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
  for (const s of L.solids){
    if (s.off) continue;
    const bottom = s.bottom != null ? s.bottom : s.y - .9;
    if (P.pos.y >= s.y - .05 || P.pos.y + 1.9 < bottom) continue;
    const dx = P.pos.x - s.x, dz = P.pos.z - s.z, d = Math.hypot(dx, dz), m = s.r + BODY_R;
    if (d < m && d > 1e-4){ P.pos.x = s.x + dx / d * m; P.pos.z = s.z + dz / d * m; const vn = (P.vel.x * dx + P.vel.z * dz) / d; if (vn < 0){ P.vel.x -= dx / d * vn; P.vel.z -= dz / d * vn; } }
  }
}
function step(dt){
  // moving platforms (they carry Abe along)
  for (const mv of L.movers){
    const p = mv.base.clone().addScaledVector(mv.amp, Math.sin(G.t * mv.w + mv.ph));
    const dx = p.x - mv.s.x, dy = p.y - mv.s.y, dz = p.z - mv.s.z;
    mv.s.x = p.x; mv.s.y = p.y; mv.s.z = p.z; mv.s.mesh.position.set(p.x, p.y, p.z);
    if (P.grounded === mv.s){ P.pos.x += dx; P.pos.y += dy; P.pos.z += dz; }
  }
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
  if (wantJump > 0){
    if (P.coyote > 0){ P.vel.y = JUMP; P.grounded = null; P.coyote = 0; wantJump = 0; abe.jump = 0; sfx('jump'); }
    else if (P.dj){ P.vel.y = DJ; P.dj = false; wantJump = 0; lunarBoost(); sfx('dj'); }
  }
  wantJump = Math.max(0, wantJump - dt);
  if (!keys[' '] && P.vel.y > 3) P.vel.y -= GRAV * dt * 1.2;   // let go early for a smaller hop
  P.vel.y -= GRAV * dt;
  const prevY = P.pos.y;
  P.pos.addScaledVector(P.vel, dt);
  // land on things
  if (P.vel.y <= 0){
    const s = surfaceUnder(P.pos.x, P.pos.z, P.pos.y, prevY);
    if (s){ P.pos.y = s.y; P.vel.y = 0; if (!P.grounded){ landPuff(); if (prevY - s.y > .02) sfx('land'); } P.grounded = s; if (!s.noSafe){ P.lastSafe.set(s.x, s.y, s.z); P.lastSafeS = s; } }
    else if (P.grounded){
      const dx = P.pos.x - P.grounded.x, dz = P.pos.z - P.grounded.z;
      if (P.grounded.off || dx * dx + dz * dz > P.grounded.r * P.grounded.r) P.grounded = null; else P.pos.y = P.grounded.y;
    }
  } else P.grounded = null;
  pushOut();
  if (P.pos.y < L.deathY) startCatch();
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
  // anchors and Pluto's cage
  if (!ui.freed){
    let left = 0;
    for (const a of L.anchors){
      if (a.broken) continue; left++;
      a.cr.rotation.y += dt * 2; a.beam.material.opacity = .55 + Math.sin(t * 9) * .2;
      if (a.pos.distanceTo(P.pos.clone().setY(P.pos.y + .8)) < 1.5){ a.broken = true; a.cr.visible = false; a.beam.visible = false; burst(a.pos, '#b06bff'); sfx('break'); left--; say([['moon', left ? 'One anchor down! ' + left + ' to go.' : 'That was the last one. The tether is breaking!']]); }
    }
    L.cage.rotation.y += dt * .6;
    if (left === 0) freePluto();
    // the warden's dark pulses roll out over the arena
    L.pulseT -= dt;
    if (L.pulseT <= 0 && P.pos.z < -55){ L.pulseT = 3.6; pulse(); }
  } else if (ui.codexAt && G.t > ui.codexAt && P.grounded && !P.catchT && !P.swing){ ui.codexAt = 0; openCodex(); }
  if (ui.freed && L.warden.visible){ L.warden.position.y += dt * 6; L.warden.position.z -= dt * 8; if (L.warden.position.y > 60) L.warden.visible = false; }
  L.warden.userData.ring.rotation.y += dt * .35; L.warden.userData.fx(dt);
  if (L.beacons) L.beacons.forEach(b => b.fx.update(dt));
  L.warden.position.x = Math.sin(t * .4) * 3;
  for (let i = L.pulses.length - 1; i >= 0; i--){
    const p = L.pulses[i]; p.r += dt * 4.2; p.m.scale.setScalar(p.r); p.m.material.opacity = Math.max(0, .9 - p.r / 11);
    const d = Math.hypot(P.pos.x - 0, P.pos.z + 65);
    if (!p.hit && Math.abs(d - p.r) < .55 && P.pos.y < 3.6 + .55 && P.grounded){ p.hit = true; const nx = P.pos.x / (d || 1), nz = (P.pos.z + 65) / (d || 1); P.vel.set(nx * 7, 6.5, nz * 7); P.grounded = null; P.knock = .45; abe.jump = 1; sfx('bump'); }
    if (p.r > 9.5){ L.group.remove(p.m); L.pulses.splice(i, 1); }
  }
  // swing points
  let near = null;
  for (const s of L.swings){
    s.ang += dt * (ui.freed ? 2.4 : .4);
    s.p.position.set(Math.cos(s.ang) * .25, 0, Math.sin(s.ang) * .25); s.c.position.set(-Math.cos(s.ang) * .6, 0, -Math.sin(s.ang) * .6);
    s.gl.visible = s.lab.visible = ui.freed;
    if (ui.freed && !P.swing && P.grounded && s.pos.distanceTo(P.pos) < 3.6) near = s;
  }
  if (near){ hint('Press E for the Barycenter Slingshot'); if (wantPow){ startSwing(near); } }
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
  // the rescued Pluto floats beside Abe
  if (plutoPal){
    const a = t * 1.6, tgt = P.pos.clone().add(V3(Math.cos(a) * 1.1, 2.1 + Math.sin(t * 2) * .15, Math.sin(a) * 1.1));
    plutoPal.root.position.lerp(tgt, 1 - Math.exp(-dt * 6)); plutoPal.root.rotation.y = Math.atan2(camPos().x - plutoPal.root.position.x, camPos().z - plutoPal.root.position.z);
    CA.charTick(plutoPal, t, dt);
  } else if (L.pluto){ CA.charTick(L.pluto, t, dt); L.pluto.talk = L.pluto.talk > 0 ? L.pluto.talk : 0; L.pluto.root.rotation.y = Math.atan2(P.pos.x - L.pluto.root.position.x, P.pos.z - L.pluto.root.position.z); }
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
function freePluto(){
  ui.freed = true;
  L.cageSolid.off = true; burst(V3(0, 5, -65), '#d9b0ff'); sfx('free');
  CA.tween(.8, e => { L.cage.scale.setScalar(Math.max(.01, 1 - e)); }, () => { L.cage.visible = false; });
  L.pluto.jump = 1;
  startCine(L.freeCine);
  ui.codexAt = G.t + 1;   // the fact card opens once Abe is standing safely (see levelTick)
  for (const p of L.pulses) L.group.remove(p.m); L.pulses.length = 0;
}
function openCodex(){
  const R = L.rescue;
  document.getElementById('gCodexT').textContent = R.name + ' is free!';
  document.getElementById('gCodexP').textContent = R.name + ' joins your team and gives you a new power: the ' + R.power + '. Find a glowing slingshot point and press E to swing across wide gaps. Tap a fact to learn more.';
  const hot = document.getElementById('gHot'); hot.innerHTML = '';
  for (const [h, f] of R.facts){ const b = document.createElement('button'); b.setAttribute('aria-expanded', 'false'); b.textContent = h; const sp = document.createElement('span'); sp.textContent = f; b.appendChild(sp); b.onclick = () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); hot.appendChild(b); }
  codexCard.classList.add('on'); codexAnim(); sfx('open'); joinPluto();
}
function codexAnim(){
  // a little diorama: Pluto and Charon going round their shared centre (the barycenter)
  const c = document.getElementById('gCodexCv'), g = c.getContext('2d'); let t0 = performance.now();
  const draw = now => {
    if (!codexCard.classList.contains('on')) return;
    const t = (now - t0) / 1000, W = c.width, H = c.height, cx = W / 2, cy = H / 2;
    g.clearRect(0, 0, W, H);
    for (let i = 0; i < 70; i++){ g.fillStyle = `rgba(255,255,255,${(i * 37 % 10) / 14})`; g.fillRect((i * 97) % W, (i * 57) % H, 2, 2); }
    g.strokeStyle = 'rgba(125,249,255,.35)'; g.setLineDash([6, 8]); g.lineWidth = 2;
    g.save(); g.translate(cx, cy); g.scale(W / 520, W / 520); g.translate(-260, -260);
    g.beginPath(); g.ellipse(260, 260, 52, 18, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(260, 260, 168, 58, 0, 0, 7); g.stroke(); g.setLineDash([]);
    const a = t * .9, px = 260 + Math.cos(a) * 52, py = 260 + Math.sin(a) * 18, qx = 260 - Math.cos(a) * 168, qy = 260 - Math.sin(a) * 58;
    const ball = (x, y, r, c1, c2) => { const gr = g.createRadialGradient(x - r * .35, y - r * .35, 2, x, y, r); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    const order = Math.sin(a) > 0 ? [[qx, qy, 34, '#d8d4d0', '#6d6864'], [px, py, 62, '#f3dcc0', '#9c6c46']] : [[px, py, 62, '#f3dcc0', '#9c6c46'], [qx, qy, 34, '#d8d4d0', '#6d6864']];
    for (const o of order) ball(...o);
    g.fillStyle = '#ffd166'; g.beginPath(); g.arc(260, 260, 6, 0, 7); g.fill();
    g.font = '600 20px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#ffd166'; g.fillText('barycenter', 260, 260 + 34);
    g.fillStyle = '#eaf6ff'; g.fillText('Pluto', px, py - 72); g.fillText('Charon', qx, qy - 44);
    g.restore(); requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}
function joinPluto(){
  if (plutoPal) return;
  L.pluto.root.parent.remove(L.pluto.root); plutoPal = L.pluto; plutoPal.root.scale.setScalar(1.1); L.group.add(plutoPal.root);
  orbs();
  L.goal.gl.visible = true; L.goal.gem.material.emissive.set('#2bd5ff'); L.goal.gem.material.color.set('#7df9ff'); L.goal.fx.setColor('#7df9ff'); L.goal.fx.list.forEach(sp => sp.material.opacity = 1);
  say([['pluto', 'Charon and I spin round a point between us. Use it! Stand near the glowing sign at the edge and press E.'], ['moon', 'The Starlight Beacon is across the rift. Let\'s go home!']]);
}
function startSwing(s){
  const a = P.pos.clone(), b = s.to.clone(), c = s.pos.clone().add(b).multiplyScalar(.5).add(V3(0, 9, 0));
  P.swing = {a, b, c, t: 0, dur: 1.9}; sfx('swing');
  plutoPal && (plutoPal.jump = 1);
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
function peekItem(holder, obj, title, sub, opts = {}){
  const it = document.createElement('div'); it.className = 'it' + (opts.got ? ' got' : '');
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; it.appendChild(cv);
  const b = document.createElement('b'); b.textContent = title; it.appendChild(b); it.appendChild(document.createTextNode(sub)); holder.appendChild(it);
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#dfe9ff', '#2a2040', 1.4)); const kl = new THREE.DirectionalLight('#fff3e0', 1.8); kl.position.set(3, 4, 5); sc.add(kl);
  if (opts.sil){ silhouette(obj); const rim = glowSprite(opts.rim || 'rgba(120,150,255,.55)', 6); rim.position.z = -2; sc.add(rim); }
  const box = new THREE.Box3().setFromObject(obj), sz = box.getSize(V3()), size = Math.hypot(sz.x, sz.y, sz.z) || 1, c = box.getCenter(V3()); obj.position.sub(c);
  const piv = new THREE.Group(); piv.add(obj); sc.add(piv);
  const cam = new THREE.PerspectiveCamera(35, 1, .1, 100); cam.position.set(0, size * .35, size * 1.5); cam.lookAt(0, 0, 0);
  peekItems.push({cv, sc, cam, piv, q: !!opts.sil, spin: opts.spin || .6});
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
  peekItem(now, spacecraftModel(def.craftKind), sv.relic ? def.craft : '???', sv.relic ? 'Spacecraft relic found!' : 'A spacecraft is still hidden here.', {got: sv.relic, sil: !sv.relic});
  for (const l of LEVELS.slice(n)){
    peekItem(next, friendModel(l.friend), 'Level ' + l.n + ': ' + l.sector, 'A friend to rescue', {sil: true, rim: 'rgba(255,190,110,.5)', spin: .3});
    peekItem(next, spacecraftModel(l.craftKind), 'Level ' + l.n + ' spacecraft', 'Who could it be?', {sil: true, spin: .5});
  }
  let last = performance.now();
  const loop = now2 => {
    if (!peekCard.classList.contains('on')) return;
    const dt = Math.min(.05, (now2 - last) / 1000); last = now2;
    for (const p of peekItems){
      p.piv.rotation.y += dt * p.spin;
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
  ui.sayQ.length = 0; ui.sayT = 0; if (after.length) say(after); else document.getElementById('cap').classList.remove('on');
}
function cineAnim(dt){
  // keep things alive in the background while the camera flies
  L.cage.rotation.y += dt * .6; if (L.pluto){ CA.charTick(L.pluto, G.t, dt); L.pluto.talk = Math.max(L.pluto.talk, 0); }
  L.warden.userData.ring.rotation.y += dt * .35; L.warden.userData.fx(dt);
  if (L.beacons) L.beacons.forEach(b => b.fx.update(dt));
  for (const a of L.anchors){ a.cr.rotation.y += dt * 2; a.beam.material.opacity = .55 + Math.sin(G.t * 9) * .2; }
}
skipBtn.onclick = () => endCine();
addEventListener('keydown', e => { if (G.on && G.cine && [' ', 'enter', 'escape'].includes(e.key.toLowerCase())){ e.preventDefault(); e.stopImmediatePropagation(); endCine(); } }, true);

/* ---------------- per-frame ---------------- */
const tmpM = new THREE.Matrix4();
function camPos(){ return CA.camEl.object3D.position; }
G.tick = (dt, t) => {
  if (!L) return;
  if (!G.paused){
    G.t += dt;
    if (!G.cine){ step(dt); levelTick(dt); } else { cineAnim(dt); }
    wantPow = false;
    if (ui.sayT > 0){ ui.sayT -= dt; if (ui.sayT <= 0) nextLine(); }
  }
  // Abe
  abe.root.position.copy(P.pos);
  let dy = P.face - abe.root.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); abe.root.rotation.y += dy * (1 - Math.exp(-dt * 14));
  const sp = Math.hypot(P.vel.x, P.vel.z);
  abe.walk = P.grounded ? Math.min(1.3, sp / WALK) : .25;
  abe.shadow.visible = !!P.grounded;
  CA.charTick(abe, G.t, G.paused ? 0 : dt);
  if (!P.grounded && abe.arms){ abe.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * (.6 + (P.swing ? 1.6 : 0)); }); }
  abe.inner.position.y = 0;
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
  if (!camDrag && G.t - camS.lastDrag > 1.5 && sp > 2 && !P.swing){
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
      else { const sh = c.def.shots[c.i], parts = chunks(sh.line); c.dur = Math.max(sh.dur, parts.length * (CHUNK_T + .4) + .3); ui.sayQ.length = 0; ui.sayT = 0; say([sh.line]); if (sh.line[0] === 'pluto' && L.pluto) L.pluto.talk = c.dur * .6; }
    }
    if (G.cine){
      const sh = c.def.shots[c.i], k = Math.min(1, c.t / Math.min(c.dur, 2.2)), e = k * k * (3 - 2 * k);   // move during the first part of the shot, then hold
      c.lastPos = c.from.pos.clone().lerp(val(sh.pos, eye), e); c.lastTgt = c.from.tgt.clone().lerp(val(sh.tgt, tgt), e);
      ce = c.lastPos; ct = c.lastTgt;
      if (sh.pos === 'game') G.eye = ce.clone();
    }
  }
  G.lastTgt = ct.clone ? ct.clone() : ct;
  CA.camEl.object3D.position.copy(ce);
  tmpM.lookAt(ce, ct, V3(0, 1, 0)); CA.camEl.object3D.quaternion.setFromRotationMatrix(tmpM);
};

/* ---------------- menus ---------------- */
function levelGrid(el){
  el.innerHTML = '';
  for (const l of LEVELS){
    const b = document.createElement('button'); b.className = 'lvl'; const sv = save.get(l.n);
    b.innerHTML = '<span class="k"></span><span class="t"></span><span class="r"></span><span class="s"></span>';
    b.querySelector('.k').textContent = 'Level ' + l.n;
    b.querySelector('.t').textContent = l.sector;
    b.querySelector('.r').textContent = 'Rescue ' + l.rescue + ' · ' + l.power;
    b.querySelector('.s').textContent = !l.build ? 'Coming soon' : sv.done ? 'Done ✓ · shard ' + (sv.shard ? 1 : 0) + '/' + l.shards + ' · relic ' + (sv.relic ? 1 : 0) + '/' + l.relics + ' ›' : 'Play ›';
    b.disabled = !l.build || !CA.ready;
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
document.getElementById('gToStory').onclick = () => {
  // go back to a freshly loaded start screen, so every story button and the right chapter are set up properly
  if (!G.on && !CA.started){ closeCards(); document.getElementById('bmStory') && document.getElementById('bmStory').click(); return; }
  try { CA.store.set('home', 'story'); history.replaceState(null, '', location.pathname + location.search); } catch(e){}
  location.reload();
};
document.getElementById('gHelp').onclick = () => { mapCard.classList.remove('on'); helpCard.classList.add('on'); };
document.getElementById('gHelpOk').onclick = () => { helpCard.classList.remove('on'); if (G.on){ G.paused = false; if (G.cineWait){ G.cineWait = false; startCine(); } } else openMap(); };
document.getElementById('gCodexOk').onclick = () => { codexCard.classList.remove('on'); };
document.getElementById('gPostOk').onclick = () => { postCard.classList.remove('on'); say([['moon', 'Wow. Real people built that and sent it all the way out here!']]); };
document.getElementById('gDoneMap').onclick = () => openMap();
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
