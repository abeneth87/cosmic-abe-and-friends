/* The look of the game "Abe: Prince of Cosmos".
   Everything here is only about how things look: rocks, ice, iron, crystals, skies, beacons, Rogues and spacecraft.
   It never changes where a platform is or how far Abe can jump. It borrows the story's own shaders and models (CA.gx). */
(() => {
const THREE = AFRAME.THREE, CA = window.CA, X = CA.gx, V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), PI = Math.PI, TAU = PI * 2;
const hash = (x, y, z) => { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); };
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const PRE = {blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor}, ADD = {blending: THREE.AdditiveBlending};
const T = X.C9.T, SMALL = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);

/* ---- a tile of craters, shared by every rock: height in red, crater rims in green */
const CR = {value: null}, NR = {value: null}, NG = {value: null};
function half(n, H){ const F = THREE.DataUtils.toHalfFloat, d = new Uint16Array(n * n * 4); for (let i = 0; i < d.length; i++) d[i] = F(H(i)); const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
function init(){
  X.noise9(); if (CR.value) return;
  { const n = 256, R = CA.rng(606), out = new Float32Array(n * n * 4);
    for (let ch = 0; ch < 4; ch++){ let amp = 1, tot = 0; const acc = new Float32Array(n * n); for (let o = 0; o < 6; o++){ const f = 4 << o, G = new Float32Array(f * f); for (let i = 0; i < f * f; i++) G[i] = R(); for (let y = 0; y < n; y++){ const fy = y * f / n, y0 = fy | 0, ty = fy - y0, sy = ty * ty * (3 - 2 * ty), a = y0 * f, b = ((y0 + 1) % f) * f; for (let x = 0; x < n; x++){ const fx = x * f / n, x0 = fx | 0, tx = fx - x0, sx = tx * tx * (3 - 2 * tx), x1 = (x0 + 1) % f; acc[y * n + x] += amp * ((G[a + x0] * (1 - sx) + G[a + x1] * sx) * (1 - sy) + (G[b + x0] * (1 - sx) + G[b + x1] * sx) * sy); } } tot += amp; amp *= .55; } for (let i = 0; i < n * n; i++) out[i * 4 + ch] = Math.max(0, Math.min(1, (acc[i] / tot - .5) * 1.75 + .5)); }
    NR.value = half(n, i => out[i]);
    const at = (x, y, c) => out[(((y + n) % n) * n + (x + n) % n) * 4 + c], sl = (x, y, c, dx, dy) => ((at(x + dx, y + dy, c) - at(x - dx, y - dy, c)) * 2 + (at(x + dx + dy, y + dy + dx, c) - at(x - dx + dy, y - dy + dx, c)) + (at(x + dx - dy, y + dy - dx, c) - at(x - dx - dy, y - dy - dx, c))) * n / 8;
    NG.value = half(n, i => { const k = i >> 2, x = k % n, y = k / n | 0; return i % 4 === 0 ? sl(x, y, 0, 1, 0) : i % 4 === 1 ? sl(x, y, 0, 0, 1) : i % 4 === 2 ? sl(x, y, 1, 1, 0) : sl(x, y, 1, 0, 1); }); }
  const n = 256, H = new Float32Array(n * n), G = new Float32Array(n * n), R = CA.rng(404), d = new Float32Array(n * n * 4);
  for (let k = 0; k < 90; k++){ const cx = R() * n, cy = R() * n, r = 4 + Math.pow(R(), 3) * 30, e = Math.ceil(r * 1.5); for (let y = -e; y <= e; y++) for (let x = -e; x <= e; x++){ const q = Math.hypot(x, y) / r; if (q > 1.5) continue; const i = ((Math.floor(cy) + y + n * 4) % n) * n + (Math.floor(cx) + x + n * 4) % n, w = Math.min(1, r / 14); H[i] += (q < 1 ? (q * q - 1) * .8 + .35 * sm(.7, 1, q) : .35 * (1 - sm(1, 1.5, q))) * w * .5; G[i] = Math.max(G[i], (1 - Math.min(1, Math.abs(q - 1) / .22)) * w); } }
  for (let i = 0; i < n * n; i++){ d[i * 4] = Math.max(0, Math.min(1, .588 + H[i] * .588)); d[i * 4 + 1] = G[i]; const x = i % n, y = i / n | 0, q = (a, b) => H[((y + b + n) % n) * n + (x + a + n) % n] * .588; d[i * 4 + 2] = (q(1, 0) - q(-1, 0)) * n / 2; d[i * 4 + 3] = (q(0, 1) - q(0, -1)) * n / 2; }
  CR.value = half(n, i => d[i]);
}
let envT = null;
function env(){   // something for shiny metal to reflect: a dark sky, one warm Sun and a cool glow
  if (envT !== null) return envT;
  envT = makeEnv(CA.sceneEl.renderer); return envT;
}
function makeEnv(renderer){
  try {
    const es = new THREE.Scene(), et = CA.canvasTex(512, 256, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7f97c8'); g.addColorStop(.45, '#39456e'); g.addColorStop(.55, '#1a1c38'); g.addColorStop(1, '#2a1b40'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (const [x, y, r, k] of [[130, 60, 46, '255,244,220'], [360, 90, 34, '130,190,255'], [440, 40, 20, '255,255,255']]){ const q = c.createRadialGradient(x, y, 1, x, y, r); q.addColorStop(0, 'rgba(' + k + ',1)'); q.addColorStop(.4, 'rgba(' + k + ',.9)'); q.addColorStop(1, 'rgba(' + k + ',0)'); c.fillStyle = q; c.fillRect(x - r, y - r, r * 2, r * 2); } });
    es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.MeshBasicMaterial({map: et, side: THREE.BackSide})));
    return new THREE.PMREMGenerator(renderer).fromScene(es).texture;
  } catch (e){ return undefined; }
}

/* ---- living rock: a normal lit material with noise, cracks, craters, grooves, plates and a glowing rim painted on in the shader.
   k = [dark, middle, top], g = glow, p = colour of the patches (salt or rust) */
const KIND = {
  rock:   {k: ['#1d2233', '#4d5a75', '#76869f'], g: '#2bf5a0', r: .85, crater: .55, vein: 0, patch: .55, p: '#b5cbe2'},
  ice:    {k: ['#1a5f96', '#4fa3cf', '#93cbe4'], g: '#2bf5a0', v: '#c8fbff', r: .22, vein: .55, bump: .5, fres: .4},
  dark:   {k: ['#120d20', '#2f2650', '#51437c'], g: '#b06bff', v: '#a35bff', r: .6, vein: 1, crater: .3},
  salt:   {k: ['#2a2523', '#6e655d', '#7a7268'], g: '#2bf5a0', r: .9, crater: .5, patch: 1, p: '#cfdbe4'},
  brine:  {k: ['#1b6f93', '#62b4d0', '#a5d9ea'], g: '#2bf5a0', v: '#ffffff', r: .25, vein: .45, patch: .6, p: '#d8eef6', bump: .6, fres: .4},
  iron:   {k: ['#171a21', '#525a68', '#848e9e'], g: '#5fb3ff', v: '#5fb3ff', r: .42, m: .72, plate: 1, patch: .5, p: '#8a4524', crater: .15, bump: .2},
  phobos: {k: ['#33291f', '#78685a', '#93806d'], g: '#ff9a5c', r: .95, crater: 1, groove: 1},
  canyon: {k: ['#5e1c0a', '#b4502a', '#e8935c'], g: '#000000', r: 1, strata: 1, bump: 1.3},
  belt0:  {k: ['#232a3a', '#7a89a3', '#a9b8d0'], g: '#000000', r: .9, crater: .8, top: -1},
  belt1:  {k: ['#2b2623', '#857a6f', '#a39a8e'], g: '#000000', r: .95, crater: .9, top: -1},
  belt2:  {k: ['#1a1d24', '#6e7683', '#9aa3b2'], g: '#000000', r: .42, m: .7, crater: .6, patch: .6, p: '#7a3f22', top: -1},
  belt3:  {k: ['#3a2219', '#94694e', '#b98d6c'], g: '#000000', r: .95, crater: .9, top: -1},
  foil:   {k: ['#a8701c', '#f0b63c', '#ffe08a'], g: '#000000', r: .3, m: .92, bump: 1.1, scale: 4.2, top: -1},
  silver: {k: ['#8e97a5', '#b9c3cf', '#d5dde6'], g: '#000000', r: .24, m: .9, bump: .12, scale: 2, top: -1},
  nugget: {k: ['#6a7078', '#d9dee6', '#ffffff'], g: '#000000', r: .14, m: 1, bump: .5, scale: 1.6, top: -1, crater: .35, env: 2.2},
  horn:   {k: ['#17100c', '#4a382c', '#6a5240'], g: '#ff7a2a', r: .6, bump: 1, scale: 2, top: -1}
};
const VDEF = 'attribute vec2 gE; varying vec3 gP, gN; varying vec2 vE9;\n', VSET = `
  gP = position; gN = normal; vE9 = gE;
  #ifdef USE_INSTANCING
    gP *= length(instanceMatrix[0].xyz); vE9.y = float(gl_InstanceID) * .37;
  #endif
`;
const FDEF = `uniform sampler2D N9, K9, G9; uniform float T9; uniform vec3 k1, k2, k3, kg, kv, kp; uniform vec4 o1, o2, o3; varying vec3 gP, gN; varying vec2 vE9; float hh9, gl9, ve9, fr9; vec3 gg9;
  vec4 n9(vec2 p){ return texture2D(N9, p); }
  vec3 s9(vec3 p, vec3 w, float c){ vec4 a = texture2D(G9, p.zy), b = texture2D(G9, p.xz + .37), d = texture2D(G9, p.xy + .71); vec2 A = mix(a.xy, a.zw, c), B = mix(b.xy, b.zw, c), D = mix(d.xy, d.zw, c); return vec3(0., A.y, A.x) * w.x + vec3(B.x, 0., B.y) * w.y + vec3(D.x, D.y, 0.) * w.z; }
  vec3 k9(vec3 p, vec3 w){ vec2 A = texture2D(K9, p.zy).ba, B = texture2D(K9, p.xz + .37).ba, D = texture2D(K9, p.xy + .71).ba; return vec3(0., A.y, A.x) * w.x + vec3(B.x, 0., B.y) * w.y + vec3(D.x, D.y, 0.) * w.z; }
  vec3 w9(vec3 n){ vec3 w = pow(abs(n), vec3(4.)); return w / (w.x + w.y + w.z); }
  vec4 t9(vec3 p, vec3 w){ return n9(p.zy) * w.x + n9(p.xz + .37) * w.y + n9(p.xy + .71) * w.z; }
  vec4 c9(vec3 p, vec3 w){ return texture2D(K9, p.zy) * w.x + texture2D(K9, p.xz + .37) * w.y + texture2D(K9, p.xy + .71) * w.z; }
  float hx9(vec2 p){ p.x *= 1.1547; vec2 q = vec2(p.x, p.y + p.x * .5); vec2 r = vec2(1., 1.7320508); p.x *= .8660254; vec2 a = mod(p, r) - r * .5, b = mod(p - r * .5, r) - r * .5; vec2 g = dot(a, a) < dot(b, b) ? a : b; g = abs(g); return .5 - max(g.x, dot(g, r * .5)); }
`;
const FCOL = `
  { vec3 gn = normalize(gN), w = w9(gn), p = gP * o1.x + vE9.y * 7.31; vec4 a = t9(p * .062, w), b = t9(p * .23 + a.rgb * .07, w), d = t9(p * .9 + b.rgb * .05, w); float up = smoothstep(.45, .9, gn.y), f = a.r * .42 + b.g * .4 + d.b * .22;
    vec3 k = mix(k1, k2, smoothstep(.34, .62, f)); float st = n9(vec2(p.y * .23 + a.g * .3, .31)).b; k *= 1. - (1. - up) * mix(.25, .75, o3.x) * smoothstep(.44, .58, st); k = mix(k, k3, o3.x * (1. - up) * smoothstep(.52, .62, n9(vec2(p.y * .16 + b.r * .12, .77)).r) * .7);
    k = mix(k, k3 * (.72 + d.g * .55), max(up, .0) * smoothstep(-.1, .1, o1.z) * smoothstep(.3, .56, f + .1) * .85); k = mix(k, k3, (1. - smoothstep(-.1, .1, o1.z)) * smoothstep(.55, .75, f) * .7);
    gg9 = (s9(p * .23 + a.rgb * .07, w, 1.) * .23 * .5 + s9(p * .9 + b.rgb * .05, w, 0.) * .9 * .27) * o1.x; hh9 = 0.; vec4 c = c9(p * .13, w); k *= 1. + (c.r - .59) * 1.5 * o2.w; k += k3 * c.g * .3 * o2.w; if (o2.w > 0.) gg9 += k9(p * .13, w) * .13 * .85 * o2.w * o1.x;
    float gv = abs(fract((gP.x * .74 + gP.z * .5) * .62 + a.r * .22 + vE9.y) - .5), gr = (1. - smoothstep(.035, .11, gv)) * o2.x * up * (.55 + b.r * .7); k *= 1. - .62 * gr; hh9 -= gr * .5;
    float pa = smoothstep(.56, .64, a.g * .62 + b.a * .3 + d.g * .1) * o2.z * mix(.35, 1., up); k = mix(k, kp * (.85 + d.r * .25), pa);
    float hs = 1.; if (o2.y > 0.){ float hx = hx9((abs(gn.y) > .5 ? gP.xz : vec2(gP.x + gP.z, gP.y)) * .82); hs = smoothstep(.02, .055, hx); k *= mix(.35, 1., hs); hh9 += hs * .2; gl9 = (1. - smoothstep(.0, .035, hx)) * (.25 + .75 * smoothstep(.55, .75, n9(gP.xz * .03 + T9 * .02).r)) * .9; }
    ve9 = (1. - smoothstep(0., .03, abs(b.r - .5) + abs(a.b - .5) * .22)) * o3.y; k = mix(k, k3, ve9 * .5); 
    #ifdef USE_COLOR
      k *= .5 + diffuseColor.rgb;
    #endif
    diffuseColor.rgb = k * (1. - .8 * step(.01, dot(kg, vec3(1.))) * smoothstep(.91, .95, vE9.x) * (1. - smoothstep(1.02, 1.09, vE9.x))); fr9 = f; }
`;
const FNRM = `
  { vec3 q = -vViewPosition, dx = dFdx(q), dy = dFdy(q); vec3 gx = dFdx(gP), gy = dFdy(gP); float hx = dFdx(hh9) + dot(gg9, gx), hy = dFdy(hh9) + dot(gg9, gy); vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float dt = dot(dx, r1); vec3 gd = sign(dt) * (hx * r1 + hy * r2); normal = normalize(abs(dt) * normal - o1.y * gd / (1. + length(vViewPosition) * .05)); }
`;
const FEMI = `
  { float e = vE9.x, a = atan(gP.z, gP.x), ln = smoothstep(.94, .972, e) * (1. - smoothstep(1.02, 1.09, e)), run = .7 + .3 * sin(a * 3. - T9 * 2.2) + .25 * pow(.5 + .5 * sin(a - T9 * 1.3), 12.); totalEmissiveRadiance += kg * (ln * 1.35 * run + smoothstep(.62, 1., e) * (1. - smoothstep(1., 1.25, e)) * .16);
    totalEmissiveRadiance += kv * (ve9 * o3.z * (.55 + .45 * sin(T9 * 1.6 + fr9 * 30.)) + gl9 * .55); float fz = 1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.); totalEmissiveRadiance += k2 * fz * fz * o3.w; }
`;
const matCache = {};
function rockMat(kind, over){
  if (!over && matCache[kind]) return matCache[kind];
  const q = Object.assign({}, KIND[kind], over), m = new THREE.MeshStandardMaterial({color: '#ffffff', roughness: q.r, metalness: q.m || 0});
  const C = c => ({value: new THREE.Color(c)}), U = {N9: NR, G9: NG, K9: CR, T9: T, k1: C(q.k[0]), k2: C(q.k[1]), k3: C(q.k[2]), kg: C(q.g), kv: C(q.v || '#000000'), kp: C(q.p || '#000000'),
    o1: {value: new THREE.Vector4(q.scale || 1, (q.bump || 1) * .75 / (q.scale || 1), q.top || 1, 0)}, o2: {value: new THREE.Vector4(q.groove || 0, q.plate || 0, q.patch || 0, q.crater || 0)}, o3: {value: new THREE.Vector4(q.strata || 0, q.vein || 0, q.vein ? .55 : 0, q.fres || 0)}};
  m.userData.U = U; if (q.m){ m.envMap = env() || null; m.envMapIntensity = q.env || 1.15; }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = VDEF + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>' + VSET);
    s.fragmentShader = FDEF + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>' + FCOL).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + FNRM).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>' + FEMI);
  };
  m.customProgramCacheKey = () => 'rock9'; m.userData.kind = kind; if (!over) matCache[kind] = m; return m;
}

/* ---- shapes */
function geoFrom(pos, idx, ge){ const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); if (ge) g.setAttribute('gE', new THREE.BufferAttribute(new Float32Array(ge), 2)); if (idx) g.setIndex(idx); g.computeVertexNormals(); return g; }
// a floating island: perfectly flat and round on top (that is what Abe stands on), ragged cliffs and hanging rock below
function islandGeo(r, seed, deep = 1){
  const R = CA.rng(seed * 7 + 3), S = r > 4 ? 72 : 44, W = Array.from({length: 7}, (_, i) => [2 + i + Math.floor(R() * 3), R() * TAU, 1 / (1 + i * .55), R() * 5]), nz = (a, y) => W.reduce((s, [f, p, w, q]) => s + Math.sin(a * f + p + y * q) * w, 0) / 2.4;
  const D = (r * 1.15 + 1.6) * deep, L = [[.45, 0, 0], [.82, 0, 0], [.955, 0, 0], [1, -.015, 0], [1.03, -.1, .012], [1.035, -.3, .035], [.99, -.62, .06], [1.0, -.8, .075], [.9, -1.15, .1]];
  for (let i = 1; i <= 8; i++){ const t = i / 8; L.push([.9 * Math.pow(1 - t, .72) + .02, -1.15 - D * Math.pow(t, .9), .3 * (1 - t * .5)]); }
  const pos = [0, 0, 0], ge = [0, seed % 13], idx = [];
  L.forEach(([k, y, n], j) => { for (let i = 0; i < S; i++){ const a = i / S * TAU, q = n ? nz(a, y * .55) : 0, rr = r * k * (1 + q * n * 1.1), yy = y + (j > 8 ? nz(a * 1, 9) * .3 * r * n : 0); pos.push(Math.cos(a) * rr, yy, Math.sin(a) * rr); ge.push(j < 4 ? k : k + .06 + j * .05, seed % 13); } });
  for (let i = 0; i < S; i++) idx.push(0, 1 + (i + 1) % S, 1 + i);
  for (let j = 0; j < L.length - 1; j++) for (let i = 0; i < S; i++){ const a = 1 + j * S + i, b = 1 + j * S + (i + 1) % S, c = a + S, d = b + S; idx.push(a, b, c, b, d, c); }
  return geoFrom(pos, idx, ge);
}
// a cluster of six-sided crystals: [x, y, z, dirx, diry, dirz, length, width]
function crystalGeo(list){
  const pos = [], q = new THREE.Quaternion(), v = V3();
  for (const [x, y, z, dx, dy, dz, len, w] of list){ q.setFromUnitVectors(V3(0, 1, 0), V3(dx, dy, dz).normalize()); const P = (a, r, h) => { v.set(Math.cos(a) * r, h, Math.sin(a) * r).applyQuaternion(q); return [v.x + x, v.y + y, v.z + z]; }; for (let i = 0; i < 6; i++){ const a = i / 6 * TAU, b = (i + 1) / 6 * TAU, A = P(a, w * .72, 0), B = P(b, w * .72, 0), C = P(a, w, len * .68), D = P(b, w, len * .68), E = P(0, 0, len); pos.push(...A, ...C, ...B, ...B, ...C, ...D, ...C, ...E, ...D); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.computeVertexNormals(); return g;
}
const FGEM = `uniform vec3 a, b, c; uniform float A, G; void main(){ vec3 e = normalize(vE), n = normalize(cross(dFdx(vE), dFdy(vE))); if (dot(n, e) < 0.) n = -n; float fz = pow(1. - max(0., dot(n, e)), 2.), fc = .5 + .5 * dot(n, normalize(vec3(.35, .8, .45))); vec3 q = vP * .9 + n * .4; float in1 = nz(q.xy * .5 + q.z * .3 + T * .01).r, cr = 1. - smoothstep(0., .05, abs(nz(q.yz * .7 + q.x * .2).g - .5));
  vec3 k = mix(a, b, clamp(fc * .75 + in1 * .5 - .15, 0., 1.)); k += c * (fz * .75 + cr * .28); float s = pow(max(0., dot(reflect(-e, n), normalize(vec3(.35, .75, .55)))), 26.); k += vec3(1.) * s * .9; k *= G * (.92 + .08 * sin(T * 2.5 + vP.x)); gl_FragColor = vec4(k, A); }`;
const GEM = {cyan: ['#0a5f9a', '#4fe0ff', '#c8fbff'], ice: ['#2f86b8', '#a9e6ff', '#ffffff'], purple: ['#2c0a6a', '#9b4dff', '#ecc8ff'], ember: ['#6a1604', '#ff7a2a', '#ffe0a0'], grey: ['#1a1f2c', '#56607a', '#8d9ab8'], green: ['#045a3c', '#2bf5a0', '#d8ffee'], red: ['#5a0412', '#ff3b5c', '#ffd0d8']};
function gemMat(name, A = .94, G = 1){ const [a, b, c] = GEM[name]; return X.shade9(FGEM, {a, b, c, A, G}, {depthWrite: true, side: THREE.DoubleSide}); }
function tintGem(m, name){ GEM[name].forEach((c, i) => m.uniforms['abc'[i]].value.copy(X.col9(c))); }
function cluster(n, size, name, seed, spread = .5){ const R = CA.rng(seed), L = [[0, 0, 0, 0, 1, 0, size, size * .24]]; for (let i = 1; i < n; i++){ const a = i / (n - 1) * TAU + R(), t = .35 + R() * .5; L.push([Math.cos(a) * size * .14, 0, Math.sin(a) * size * .14, Math.cos(a) * t * spread * 2, 1, Math.sin(a) * t * spread * 2, size * (.4 + R() * .4), size * (.1 + R() * .09)]); } return new THREE.Mesh(crystalGeo(L), gemMat(name)); }

/* ---- floating platforms */
const DRESS = {ice: 'ice', brine: 'ice', rock: 'ice', dark: 'purple', iron: null, salt: null, phobos: null};
function platform(r, kind, seed){
  const g = new THREE.Group(), m = new THREE.Mesh(islandGeo(r, seed), rockMat(kind)); g.add(m); const R = CA.rng(seed + 50), dr = DRESS[kind];
  if (dr){ const L = [], n = Math.round(3 + r * 1.6); for (let i = 0; i < n; i++){ const a = R() * TAU, low = R() < .55; const s = (.35 + R() * .75) * Math.min(1.3, .55 + r * .12); if (low){ const y = -1 - R() * r * .6, k = r * (.86 + y * .16 / r); L.push([Math.cos(a) * k, y, Math.sin(a) * k, Math.cos(a), -1.1 - R(), Math.sin(a), s * 1.5, s * .22]); } else L.push([Math.cos(a) * r * 1.0, -.28, Math.sin(a) * r * 1.0, Math.cos(a) * .9, 1, Math.sin(a) * .9, s * .8, s * .16]); } g.add(new THREE.Mesh(crystalGeo(L), gemMat(dr, .95, kind === 'rock' ? .8 : 1))); }
  if (kind === 'iron'){ const L = new THREE.Mesh(new THREE.TorusGeometry(r * .8, .07, 6, 48), X.basic('#5fb3ff', {toneMapped: false})); L.rotation.x = PI / 2; L.position.y = -1.32; g.add(L); }
  g.userData.top = m; return g;
}
// one lumpy asteroid shape, drawn hundreds of times
let rockG = null;
function lumpGeo(det, seed, amp = 1){
  const G = new THREE.IcosahedronGeometry(1, det), p = G.attributes.position, nrm = new Float32Array(p.count * 3), R = CA.rng(seed), W = Array.from({length: 6}, () => [R() - .5, R() - .5, R() - .5, 2 + R() * 4, R() * 6]), K = Array.from({length: 7}, () => [V3(R() - .5, R() - .5, R() - .5).normalize(), .25 + R() * .35]);
  const h = (x, y, z) => { let s = 1; W.forEach(([a, b, c, f, o], i) => { s += Math.sin((x * a + y * b + z * c) * f * 1.9 + o) * .13 * amp / (1 + i * .25); }); for (const [d, w] of K){ const a = Math.acos(Math.min(1, x * d.x + y * d.y + z * d.z)); if (a < w) s -= .2 * w * amp * (1 - (a / w) * (a / w)); } return s; };
  const v = V3(), a = V3(), b = V3(), P = (o, d) => { o.copy(d).normalize(); return o.multiplyScalar(h(o.x, o.y, o.z)); }, t1 = V3(), t2 = V3(), p0 = V3();
  for (let i = 0; i < p.count; i++){ v.fromBufferAttribute(p, i).normalize(); t1.set(-v.z, 0, v.x); if (t1.lengthSq() < 1e-4) t1.set(1, 0, 0); t1.normalize(); t2.crossVectors(v, t1); P(p0, v); P(a, a.copy(v).addScaledVector(t1, .05)); P(b, b.copy(v).addScaledVector(t2, .05)); a.sub(p0); b.sub(p0); a.cross(b).normalize(); if (a.dot(v) < 0) a.negate(); p.setXYZ(i, p0.x, p0.y, p0.z); nrm.set([a.x, a.y, a.z], i * 3); }
  G.setAttribute('normal', new THREE.BufferAttribute(nrm, 3)); return G;
}
const beltGeo = () => rockG || (rockG = lumpGeo(SMALL ? 1 : 2, 77));
const lump = (r, kind, seed, det = 5) => { const m = new THREE.Mesh(lumpGeo(det, seed), rockMat(kind)); m.scale.setScalar(r); return m; };

/* ---- skies, storms and planets */
function sky(a, b, c){
  const s = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 20), X.shade9(`uniform vec3 a, b, c; void main(){ vec3 n = normalize(vP); vec4 u = tri(n * .5, n), v = tri(n * 1.25 + u.rgb * .3, n), w = tri(n * 2.6 + v.gbr * .16, n); float bd = exp(-pow((n.y - .3 + n.x * .3 + (u.r - .5) * .32) * 3., 2.)); vec3 k = vec3(.008, .011, .032) + mix(a, b, smoothstep(.35, .65, v.g)) * smoothstep(.42, .82, u.g * .7 + v.r * .4) * .9 + c * bd * (.2 + v.r * .75) * (1. - smoothstep(.52, .7, w.b) * .8) * .8;
    vec3 q = n * 90.; vec3 i = floor(q), f = fract(q) - .5; float h = fract(sin(dot(i, vec3(127.1, 311.7, 74.7))) * 43758.5453); float st = step(.985 - bd * .012, h) * smoothstep(.28, .0, length(f)); k += mix(vec3(.7, .84, 1.), vec3(1., .86, .7), fract(h * 91.)) * st * (.55 + .45 * sin(T * (1. + fract(h * 17.) * 3.) + h * 40.)); gl_FragColor = vec4(k, 1.); }`, {a, b, c}, {side: THREE.BackSide, transparent: false, depthTest: false}));
  s.renderOrder = -20; s.frustumCulled = false; s.onBeforeRender = (r, sc, cam) => { s.position.setFromMatrixPosition(cam.matrixWorld); s.matrixWorld.makeTranslation(s.position.x, s.position.y, s.position.z); s.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse, s.matrixWorld); }; return s;
}
function storm(r, a, b, c, o = {}){   // a slow whirlpool far below the path
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 64), X.shade9(`uniform vec3 a, b, c; uniform float W, M; void main(){ vec2 p = (vU - .5) * 2.; float r = length(p), s = atan(p.y, p.x) / 6.28318, l = log(r + .03); vec4 n = nz(vec2(s * 2. + l * .5 * W - T * .006, l * .32 + T * .008)), m = nz(vec2(s * 4. + l * 1.1 * W - T * .012, l * .8) + n.rg * .14), q = nz(p * 2.4 + m.rg * .1);
    float arm = smoothstep(.4, .68, n.r * .6 + m.g * .45), fl = (1. - smoothstep(0., .035, abs(m.r - .5))) * arm; vec3 k = mix(a * .35, b, arm * (.35 + q.r * .8)) + c * fl * .85 + c * exp(-r * r * 30.) * .9; if (M > 0.){ float th = atan(p.y, p.x), L = log(r / (pow(abs(sin(th)), 2.) + .04)) * 5. - T * .12, g = abs(fract(L) - .5); k += c * (1. - smoothstep(0., .09, g)) * M * (.35 + n.b * .8); }
    float fd = 1. - smoothstep(.5, 1., r); k *= .5 + .3 * smoothstep(.0, .5, r); gl_FragColor = vec4(k * fd, fd * (.35 + arm * .5)); }`, {a, b, c, W: o.twist || 1, M: o.lines || 0}, Object.assign({side: THREE.DoubleSide}, PRE)));
  m.rotation.x = -PI / 2; m.renderOrder = -12; return m;
}
const texs = {};
function planetTex(k){ if (texs[k]) return texs[k]; const t = texs[k] = CA.skin(k); new THREE.TextureLoader().load('tex/' + k + '.webp', i => { t.dispose(); t.image = i.image; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; }, undefined, () => {}); return t; }
function halo(r, c, a = 1, k = 1.14){ const m = new THREE.Mesh(new THREE.SphereGeometry(r * k, 48, 32), X.shade9('uniform vec3 c; uniform float A; void main(){ float d = max(0., -dot(normalize(vNv), normalize(vE))); float f = pow(smoothstep(0., .5, d), 2.2); gl_FragColor = vec4(c * f * A, 1.); }', {c, A: a}, Object.assign({side: THREE.BackSide}, ADD))); m.renderOrder = -11; return m; }
function planet(r, k, atm, a = .9){ const g = new THREE.Group(), t = planetTex(k), m = new THREE.Mesh(new THREE.SphereGeometry(r, 72, 48), new THREE.MeshStandardMaterial({map: t, bumpMap: k === 'jupiter' ? null : t, bumpScale: 1.6, roughness: .95, fog: false})); g.add(m); if (atm) g.add(halo(r, atm, a)); g.userData.ball = m; return g; }
function sun(r, x, y, z){ const s = X.star9(r, 'yellow', {k: 4, a: 1.1}); s.position.set(x, y, z); s.children.forEach(o => { o.renderOrder = -11; }); return s; }

/* ---- energy: beams, fields and whirling dust. live() lets the old code keep using .opacity and .color */
function live(m, mat){ m.material = mat; mat.opacity = mat.uniforms.A.value; if (mat.uniforms.c) mat.color = new THREE.Color(0, 0, 0); m.onBeforeRender = () => { mat.uniforms.A.value = mat.opacity; if (mat.$c){ mat.uniforms.c.value.copy(X.col9('#' + mat.color.getHexString())); } mat.uniformsNeedUpdate = true; }; if (mat.color){ const set = mat.color.set.bind(mat.color); mat.color.set = v => { mat.$c = true; return set(v); }; } return m; }
const beamMat = c => X.shade9('uniform vec3 c; uniform float A; void main(){ float e = abs(dot(normalize(vNv), normalize(vE))); float f = nz(vec2(vU.x, vU.y * 1.4 - T * .5)).r; gl_FragColor = vec4(mix(c, vec3(1.), pow(e, 3.) * .7) * (.35 + e) * (.5 + f) * A, 1.); }', {c, A: .8}, ADD);
const fieldMat = (c, nx, ny, A = .7) => X.shade9('uniform vec3 c; uniform float A; uniform vec2 S; float hx(vec2 p){ vec2 r = vec2(1., 1.7320508), a = mod(p, r) - r * .5, b = mod(p - r * .5, r) - r * .5, g = dot(a, a) < dot(b, b) ? a : b; g = abs(g); return .5 - max(g.x, dot(g, r * .5)); } void main(){ float fz = pow(1. - abs(dot(normalize(vNv), normalize(vE))), 2.2), h = hx(vU * S), l = 1. - smoothstep(0., .07, h), n = nz(vU * vec2(2., 1.) + T * .03).r, sw = pow(.5 + .5 * sin(vU.y * 9. - T * 2.6), 10.); gl_FragColor = vec4(c * (fz * 1.1 + l * (.2 + n * .55 + sw * .7) + sw * .1 + .05) * A, 1.); }', {c, A, S: new THREE.Vector2(nx, ny)}, Object.assign({side: THREE.DoubleSide}, ADD));
const dustMat = (a, b, A = .7, tw = 1) => X.shade9('uniform vec3 a, b; uniform float A, W; void main(){ vec4 n = nz(vec2(vU.x * 1. + vU.y * W * .3 - T * .22, vU.y * .42 - T * .05)), m = nz(vec2(vU.x * 2. + vU.y * .55 * W - T * .5, vU.y * 1.1) + n.rg * .16); float d = smoothstep(.36, .72, n.r * .55 + m.g * .55), e = abs(dot(normalize(vNv), normalize(vE))); float al = d * smoothstep(0., .22, vU.y) * smoothstep(1., .66, vU.y) * smoothstep(0., .45, e) * A; gl_FragColor = vec4(mix(a, b, m.r * 1.1) * (.7 + d * .5), al); }', {a, b, A, W: tw}, {side: THREE.DoubleSide});
const columnMat = c => X.shade9('uniform vec3 c; uniform float A; void main(){ float e = pow(abs(dot(normalize(vNv), normalize(vE))), 1.3), n = nz(vec2(vU.x * 3., vU.y * .8 - T * .4)).r; gl_FragColor = vec4(mix(c, vec3(1.), .4 * (1. - vU.y)) * e * pow(1. - vU.y, 1.3) * (.35 + n) * A, 1.); }', {c, A: 1}, Object.assign({side: THREE.DoubleSide}, ADD));
const chevMat = c => X.shade9('uniform vec3 c; void main(){ float x = fract(vU.x * 9. + abs(vU.y - .5) * 1.1 - T * .9), v = smoothstep(.0, .08, x) * smoothstep(.5, .38, x), e = smoothstep(0., .12, vU.y) * smoothstep(1., .88, vU.y); float ed = 1. - smoothstep(0., .1, min(vU.y, 1. - vU.y)); gl_FragColor = vec4(c * (v * e * 1.2 + ed * .7 + .12), 1.); }', {c}, Object.assign({side: THREE.DoubleSide}, ADD));

// the Bent Strip: a ribbon of cold light with arrows flowing along it
const ribbonMat = c => X.shade9('uniform vec3 c; void main(){ float v = abs(vU.y - .5) * 2., x = vU.x; vec3 n = normalize(vNv), e = normalize(vE); float fz = pow(1. - abs(dot(n, e)), 2.), lt = .5 + .5 * abs(dot(n, normalize(vec3(.3, .8, .4)))); vec4 q = nz(vec2(x * .05 - T * .02, vU.y * .35)), m = nz(vec2(x * .16 - T * .05, vU.y * .7) + q.rg * .15); float fl = 1. - smoothstep(0., .05, abs(m.r - .5)); float ch = fract(x * .55 - T * .9 + v * .35), ar = smoothstep(0., .06, ch) * smoothstep(.34, .2, ch) * smoothstep(.62, .5, v); float ed = smoothstep(.8, .86, v); vec3 k = c * (.28 + lt * .5) * (.75 + q.g * .5) + vec3(.45, .85, 1.) * (fl * .3 + fz * .4) + vec3(.49, .98, 1.) * ar * .85; k = mix(k, vec3(.17, .96, .63) * (1. + .3 * sin(x * 1.5 - T * 4.)), ed); gl_FragColor = vec4(k, mix(.86, 1., ed)); }', {c}, {side: THREE.DoubleSide, depthWrite: true});

/* ---- treasures */
const FSPARK = 'uniform vec3 c; uniform float P; void main(){ vec2 p = (vU - .5) * 2.; float r = length(p); float tw = .75 + .25 * sin(T * 3.4 + P); float ry = exp(-abs(p.x) * 34.) * exp(-abs(p.y) * 3.2) + exp(-abs(p.y) * 34.) * exp(-abs(p.x) * 3.2); vec2 d = vec2(p.x + p.y, p.x - p.y) * .7071; float r2 = (exp(-abs(d.x) * 44.) * exp(-abs(d.y) * 6.) + exp(-abs(d.y) * 44.) * exp(-abs(d.x) * 6.)) * .6; float g = exp(-r * r * 26.) * 1.1 + exp(-r * 4.6) * .34; float ring = exp(-pow((r - .52 - .04 * sin(T * 2. + P)) * 22., 2.)) * .16; float k = (ry * tw + r2 * (1.6 - tw) + g + ring) * (1. - smoothstep(.75, 1., r)); gl_FragColor = vec4(mix(c, vec3(1.), exp(-r * 7.)) * k, 1.); }';
let dG = null, dM = null, dP = null, dQ = [];
function stardust(){   // a tiny star with a crystal heart and twinkling rays
  if (!dG){ dG = new THREE.IcosahedronGeometry(.13, 0); dM = gemMat('cyan', 1, 1.25); dP = new THREE.PlaneGeometry(2, 2); dQ = ['#7df9ff', '#ffe08a', '#a9c4ff'].map((c, i) => X.shade9(FSPARK, {c, P: i * 2.1}, Object.assign({bb: true}, ADD))); }
  const d = new THREE.Mesh(dG, dM), q = new THREE.Mesh(dP, dQ[Math.random() < .7 ? 0 : Math.random() < .5 ? 1 : 2]); q.scale.setScalar(.72); q.renderOrder = 3; d.add(q); return d;
}
function stand(c, r = .75){   // the light that every big treasure floats in: a beam, two thin rings and drifting motes
  const g = new THREE.Group(), b = new THREE.Mesh(new THREE.CylinderGeometry(r * .95, r * .6, 2.6, 32, 1, true), columnMat(c)); b.material.uniforms.A.value = .42; b.position.y = .1; g.add(b); const rs = [0, 1].map(i => { const l = X.loop9(r * (1 + i * .22), c, .016, .85 - i * .3); l.rotation.x = PI / 2; l.position.y = -1.05 + i * .16; g.add(l); return l; });
  const p = X.pts9(46, 9, (i, R) => [R(), R() * TAU, .3 + R() * .8, i % 3 ? c : '#ffffff', .05 + R() * .06], 'float u = fract(q.x + T * .16), an = q.y + T * .5; q = vec3(cos(an) * q.z * ' + r.toFixed(2) + ', -1.1 + u * 2.5, sin(an) * q.z * ' + r.toFixed(2) + '); a = sin(u * 3.14);'); g.add(p); return g;
}
function shardModel(){   // a piece of a comet: dirty ice, clear crystals and a wisp of tail
  const g = new THREE.Group(), core = lump(.3, 'belt0', 12, 4); core.scale.set(.32, .26, .3); core.position.y = -.12; g.add(core); const c = cluster(7, .95, 'ice', 5, .42); c.position.y = -.25; g.add(c); const c2 = cluster(5, .5, 'cyan', 8, .6); c2.position.y = -.2; c2.rotation.x = PI; g.add(c2);
  g.add(X.pts9(130, 14, (i, R) => [R(), X.gs9(R), X.gs9(R), ['#bff7ff', '#ffffff', '#7df9ff'][i % 3], .05 + R() * .08], 'float u = fract(q.x + T * .3), w = .06 + u * .26; q = vec3(.12 + u * 1.5 + q.y * w * .4, .25 + u * .5 + q.y * w, q.z * w); a = (1. - u) * smoothstep(0., .1, u);')); return g;
}
function nuggetModel(){ const g = new THREE.Group(), m = lump(.44, 'nugget', 21, 5); g.add(m); const b = lump(.2, 'nugget', 33, 4); b.position.set(.34, -.2, .1); g.add(b); const c = cluster(4, .34, 'grey', 3, .8); c.position.set(-.2, .24, .1); g.add(c); return g; }
function phobosModel(){ const g = new THREE.Group(), m = lump(.4, 'phobos', 6, 5); m.scale.set(.5, .38, .42); g.add(m); const gl = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, 1.05, 40, 1, true), fieldMat('#ffb27a', 14, 8, .35)); g.add(gl); const cap = rockMat('silver'); for (const s of [-1, 1]){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.66, .7, .12, 40), cap); c.position.y = s * .56; if (s < 0) c.rotation.x = PI; g.add(c); const l = X.loop9(.665, '#ff9a5c', .02, 1); l.rotation.x = PI / 2; l.position.y = s * .49; g.add(l); } return g; }

/* ---- the spacecraft you find */
function late(g, w, h, d){ const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial()); b.visible = false; b.userData.box = true; g.add(b); g.userData.late = []; g.userData.whenReady = f => { if (g.userData.model) f(g.userData.model); g.userData.late.push(f); }; return g; }
function nhModel(){   // the same New Horizons model as in Chapter 7
  const g = late(new THREE.Group(), 2.7, 1.7, 2.5), s = new THREE.Group(); s.scale.setScalar(.62); g.add(s); s.add(X.model7('nh', c => { const q = c; q.traverse(o => { if (o.isMesh) o.material = o.material.clone(); }); g.userData.model = q; g.userData.late.forEach(f => f(q)); })); return g;
}
const crinkle = () => rockMat('foil');
function ion(g, x, y, z, k = 1){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.03 * k, .19 * k, 1.1 * k, 24, 1, true), X.shade9('void main(){ float e = pow(abs(dot(normalize(vNv), normalize(vE))), 1.5); gl_FragColor = vec4(mix(vec3(.25, .5, 1.), vec3(.85, .95, 1.), vU.y) * e * vU.y * vU.y * (1.1 + .2 * sin(T * 22.)), 1.); }', {}, Object.assign({side: THREE.DoubleSide}, ADD))); c.position.set(x, y - .58 * k, z); c.rotation.x = PI; c.scale.y = -1; g.add(c); }
function dawnModel(){   // Dawn: a gold-wrapped box, a big dish, two very long solar wings and three ion engines
  const g = new THREE.Group(), {M, add, box, cyl, rod, dish, cells} = X.kit7(g), wh = M('#eceff5'), gr = M('#9aa1b0'), dk = M('#23262e'), F = crinkle(), pv = cells(.78, .8, 5, 5); add(new THREE.BoxGeometry(.72, .95, .8, 1, 1, 1), F); box(.74, .06, .82, wh, 0, .48, 0); box(.74, .06, .82, wh, 0, -.48, 0); box(.3, .34, .03, dk, -.12, .1, .415); box(.18, .18, .1, wh, .22, -.18, .44);
  dish(.46, [0, .1, .46], [0, .15, 1]); cyl(.07, .09, .26, 16, gr, -.2, .62, -.15); cyl(.045, .045, .2, 14, dk, -.2, .8, -.15); cyl(.06, .06, .3, 14, gr, .16, .64, -.2, .25); rod([.3, .5, .3], [.42, .95, .42], .012, wh);
  for (const s of [-1, 1]){ rod([s * .36, 0, 0], [s * .62, 0, 0], .035, gr); rod([s * .62, 0, -.3], [s * .62, 0, .3], .018, gr); for (let i = 0; i < 3; i++){ const p = new THREE.Mesh(new THREE.BoxGeometry(.78, .8, .025), [gr, gr, gr, gr, pv, pv]); p.position.set(s * (1.03 + i * .81), 0, 0); g.add(p); } }
  for (const [x, z] of [[0, 0], [.2, -.2], [-.2, -.2]]){ add(new THREE.CylinderGeometry(.07, .11, .14, 20), dk, x, -.57, z); } ion(g, 0, -.62, 0); return g;
}
function psycheModel(){   // Psyche: a tall box, a fixed dish and two cross-shaped solar wings
  const g = new THREE.Group(), {M, add, box, cyl, rod, dish, cells} = X.kit7(g), wh = M('#eceff5'), gr = M('#9aa1b0'), dk = M('#23262e'), pv = cells(.66, .66, 5, 5); add(new THREE.BoxGeometry(.8, 1.05, .74), crinkle()); box(.5, .7, .02, wh, 0, .02, .38); box(.82, .05, .76, dk, 0, .54, 0); dish(.4, [0, .14, .42], [0, .1, 1]); rod([.2, .54, -.1], [.2, 1.15, -.1], .016, wh); rod([-.2, .54, -.1], [-.2, 1.15, -.1], .016, wh); box(.09, .13, .09, dk, .2, 1.2, -.1); box(.09, .13, .09, dk, -.2, 1.2, -.1); cyl(.09, .09, .16, 16, gr, .24, .62, .2); cyl(.09, .09, .16, 16, gr, -.24, .62, .2);
  for (const s of [-1, 1]){ rod([s * .4, 0, 0], [s * .92, 0, 0], .03, gr); const cx = s * 2.0; for (const [x, y] of [[-1, 0], [0, 0], [1, 0], [0, 1], [0, -1]]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.67, .67, .022), [gr, gr, gr, gr, pv, pv]); p.position.set(cx + x * .7, y * .7, 0); g.add(p); } }
  add(new THREE.CylinderGeometry(.1, .15, .16, 22), dk, 0, -.6, 0); ion(g, 0, -.66, 0, 1.25); return g;
}
function mexModel(){   // Mars Express: a gold box, a dish, two solar wings and the long radar booms
  const g = new THREE.Group(), {M, add, box, cyl, rod, dish, cells} = X.kit7(g), wh = M('#eceff5'), gr = M('#9aa1b0'), dk = M('#23262e'), pv = cells(.9, .74, 6, 5); add(new THREE.BoxGeometry(.92, .84, .86), crinkle()); box(.94, .05, .88, dk, 0, -.42, 0); box(.94, .05, .88, wh, 0, .42, 0); dish(.5, [0, .48, -.05], [0, 1, .25]); box(.4, .3, .03, dk, .12, .02, .445); cyl(.11, .13, .2, 22, gr, -.24, .06, .5, PI / 2); cyl(.09, .09, .02, 22, M('#4f8dff', {emissive: '#1a3a8a', emissiveIntensity: .8}), -.24, .06, .605, PI / 2); cyl(.05, .05, .16, 16, wh, .3, .2, .5, PI / 2); add(new THREE.CylinderGeometry(.1, .16, .2, 22), dk, 0, -.54, 0);
  for (const s of [-1, 1]){ rod([s * .46, 0, 0], [s * .72, 0, 0], .032, gr); for (let i = 0; i < 2; i++){ const p = new THREE.Mesh(new THREE.BoxGeometry(.92, .76, .025), [gr, gr, gr, gr, pv, pv]); p.position.set(s * (1.2 + i * .95), 0, 0); p.rotation.x = -.5; g.add(p); } rod([s * .4, -.4, .3], [s * 2.6, -1.35, .75], .014, wh); const e = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), gr); e.position.set(s * 2.6, -1.35, .75); g.add(e); } rod([0, -.4, .4], [0, -1.7, .7], .012, wh); return g;
}

/* ---- the Starlight Beacon */
function beacon(parent, x, y, z, lit, fxFn){
  const b = new THREE.Group(); b.position.set(x, y, z); parent.add(b); const me = rockMat('silver'), dk = X.mat('#1c2740', {metalness: .6, roughness: .4});
  { const base = new THREE.Mesh(new THREE.LatheGeometry([[0, .22], [.3, .22], [.5, .16], [.62, .1], [.66, 0]].map(p => new THREE.Vector2(...p)), 48), dk); base.userData.noOutline = true; b.add(base); } const l0 = X.loop9(.56, '#2bf5a0', .025, 1); l0.rotation.x = PI / 2; l0.position.y = .15; b.add(l0);
  b.add(new THREE.Mesh(new THREE.LatheGeometry([[.26, .2], [.13, .5], [.09, 1.1], [.12, 1.7], [.24, 2.0], [.3, 2.08], [.12, 2.12], [0, 2.12]].map(p => new THREE.Vector2(...p)), 32), me)); for (let i = 0; i < 3; i++){ const a = i / 3 * TAU, c = new THREE.CatmullRomCurve3([V3(.2, 1.95, 0), V3(.62, 2.3, 0), V3(.66, 2.85, 0), V3(.4, 3.25, 0)]), m = new THREE.Mesh(new THREE.TubeGeometry(c, 18, .035, 8), me); m.rotation.y = a; b.add(m); }
  const gem = new THREE.Mesh(crystalGeo([[0, 0, 0, 0, 1, 0, .52, .27], [0, 0, 0, 0, -1, 0, .52, .27]]), gemMat(lit ? 'cyan' : 'grey', 1, lit ? 1.3 : .8)); gem.position.y = 2.75; b.add(gem); const gl = new THREE.Group(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), X.shade9(FSPARK, {c: '#7df9ff', P: x}, Object.assign({bb: true}, ADD))); q.scale.setScalar(1.7); q.renderOrder = 3; const col = new THREE.Mesh(new THREE.CylinderGeometry(.8, .34, 16, 28, 1, true), columnMat('#5fe6ff')); col.material.uniforms.A.value = .4; col.position.y = 8; gl.add(q, col); gl.position.y = 2.75; gl.visible = lit; b.add(gl);
  const rs = [0, 1].map(i => { const r = X.loop9(.62 + i * .14, lit ? '#7df9ff' : '#6d7a96', .018, .95); r.position.y = 2.75; b.add(r); return r; }); q.onBeforeRender = () => {}; b.userData.spin = dt => { rs[0].rotation.x += dt * 1.1; rs[0].rotation.y += dt * .6; rs[1].rotation.y -= dt * .9; rs[1].rotation.x += dt * .35; if (lit) gem.rotation.y += dt; };
  const fx = fxFn(b), up = fx.update; fx.update = dt => { up(dt); b.userData.spin(dt); };
  return {b, gem, gl, fx, light(){ lit = true; gl.visible = true; tintGem(gem.material, 'cyan'); gem.material.uniforms.G.value = 1.3; rs.forEach(r => r.material.color.set('#7df9ff')); }};
}

/* ---- models shown in their own little windows (treasure room, characters): give each window its own reflections */
const viewEnv = new WeakMap();
function forView(obj, renderer, scene){ if (renderer){ if (!viewEnv.has(renderer)) viewEnv.set(renderer, makeEnv(renderer)); scene.environment = viewEnv.get(renderer) || null; scene.background = new THREE.Color('#0a1024'); } const fix = o => o.traverse && o.traverse(q => { if (q.isMesh && q.material && q.material.envMap){ const m = q.material, c = m.userData.kind ? rockMat(m.userData.kind, {}) : m.clone(); c.envMap = null; q.material = c; } }); fix(obj); obj.traverse(o => { if (o.userData && o.userData.whenReady) o.userData.whenReady(fix); }); }

/* ---- a burst of glowing sparks and a ring of light */
function burst(parent, pos, color){ const p = X.pts9(110, 1 + Math.floor(Math.random() * 99), (i, R) => { const u = R() * 2 - .7, a = R() * TAU, s = Math.sqrt(Math.max(.05, 1 - Math.min(1, u * u))); return [Math.cos(a) * s, u, Math.sin(a) * s, i % 3 ? color : '#ffffff', .12 + Math.pow(R(), 3) * .35]; }, 'float v = .4 + h * .9; q = q * (.2 + B * 4.2 * v) - vec3(0., B * B * 1.8, 0.); a = pow(1. - B, 1.4) * 1.3;', {B: 0}), r = X.loop9(1, color, .035, .9), g = new THREE.Group(); r.rotation.x = PI / 2; g.add(p, r); g.position.copy(pos); parent.add(g); CA.tween(.95, e => { p.material.uniforms.B.value = e; r.scale.setScalar(.3 + e * 3.2); r.material.opacity = .9 * (1 - e); }, () => { parent.remove(g); if (p.geometry.dispose) p.geometry.dispose(); }); }

/* ---- if the game runs slowly on a phone, draw a little less sharply (never the other way round while playing) */
const pace = {t: 0, n: 0, pr: null, last: 0};
function keepSmooth(){ const now = performance.now(), d = now - pace.last; pace.last = now; if (d > 250 || d <= 0){ pace.t = pace.n = 0; return; } pace.t += d; pace.n++; if (pace.t < 2500) return; const ms = pace.t / pace.n; pace.t = pace.n = 0; const rn = CA.sceneEl.renderer; if (!rn || !rn.getPixelRatio) return; const pr = rn.getPixelRatio(); if (pace.pr == null) pace.pr = pr; if (ms > 27 && pr > .85) rn.setPixelRatio(Math.max(.85, pr * .82)); }
function sharpAgain(){ const rn = CA.sceneEl.renderer; if (pace.pr != null && rn) rn.setPixelRatio(pace.pr); pace.pr = null; pace.t = pace.n = 0; }

window.LOOK = {T, keepSmooth, sharpAgain, init, ribbonMat, env, rockMat, islandGeo, geoFrom, crystalGeo, gemMat, tintGem, cluster, platform, beltGeo, lumpGeo, lump, sky, storm, planet, planetTex, halo, sun, live, beamMat, fieldMat, dustMat, columnMat, chevMat, stardust, stand, shardModel, nuggetModel, phobosModel, nhModel, dawnModel, psycheModel, mexModel, beacon, forView, burst, ADD, PRE};
})();
