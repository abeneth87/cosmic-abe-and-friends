// Abe's comic kit from "Love U Honey": sound words, the hand-drawn look and the lemon honey tea page. Made by Abe.
// The code is the kit's own, put together in one plain script. Fonts: Modak and Baloo 2 (SIL Open Font License).
window.KIT = (() => {
const {loadWordFont, drawBurst, createWords3D, popOnPage} = (() => {
// COMIC WORDS: POOF! BOING! KABOOM! From "Love U Honey", made by Abe.
// Two ways to use the same artwork:
//   createWords3D(THREE, scene, camera)  words float inside a three.js / A-Frame world
//   popOnPage(word, x, y)                words pop on any web page, 2D game or button
// Font: Modak (free, Google Fonts). Load it in the page's <head>; see HANDOFF.md.

const WORD_COLOURS = { yellow: '#ffb81f', red: '#ff4a5e', blue: '#2f9fe8', green: '#4fb83a', purple: '#a05ce0', orange: '#ff8126' };
const INK = '#1b0f22', PAPER = '#fffdf0', FONT = 'Modak,"Baloo 2",Impact,sans-serif', TAU = Math.PI * 2;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const hex = c => WORD_COLOURS[c] || c;

/** Call once at the start, so the first word is not drawn in a fallback font. */
const loadWordFont = () => (document.fonts ? document.fonts.load('400 40px Modak').catch(() => {}) : Promise.resolve());

/** Draws one burst with its word on a 512 x 320 canvas. */
function drawBurst(word, colour = 'yellow') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320;
  const g = c.getContext('2d'); g.translate(256, 160); g.lineJoin = 'round';
  const pts = [], spikes = 15;
  for (let i = 0; i < spikes * 2; i++) { const a = i / spikes / 2 * TAU + .1, r = i % 2 ? .70 : .9 + ((i * 7) % 5) * .022; pts.push([Math.cos(a) * 246 * r, Math.sin(a) * 150 * r]); }
  const star = k => { g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0] * k, p[1] * k)); g.closePath(); };
  // shadow, white paper edge, coloured burst
  g.save(); g.translate(8, 10); star(1); g.fillStyle = INK; g.fill(); g.restore();
  star(1); g.fillStyle = PAPER; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  star(.86); g.fillStyle = hex(colour); g.fill();
  // printed halftone dots, bigger towards the bottom
  g.save(); star(.86); g.clip(); g.fillStyle = '#fff'; g.globalAlpha = .38;
  for (let row = 0, y = -140; y < 150; y += 15, row++) for (let x = -250; x < 250; x += 15) { g.beginPath(); g.arc(x + (row % 2 ? 7 : 0), y, (y + 140) / 280 * 6, 0, TAU); g.fill(); }
  g.restore();
  // the word, shrunk to fit if it is long
  g.rotate(-.07); let size = 132; g.font = `400 ${size}px ${FONT}`; const wide = g.measureText(word).width;
  if (wide > 372) { size *= 372 / wide; g.font = `400 ${size}px ${FONT}`; }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 24; g.strokeStyle = INK;
  g.strokeText(word, 5, 12); g.strokeText(word, 0, 6); g.fillStyle = '#fff'; g.fillText(word, 0, 6);
  return c;
}

/** Words inside a three.js world. Call words.update(dt) once per frame, dt in seconds. */
function createWords3D(THREE, scene, camera, { max = 10, life = 1.05, repeatGap = .45 } = {}) {
  const art = new Map(), pool = [], last = new Map(), at = new THREE.Vector3(); let now = 0;
  const texture = (word, colour) => { const key = word + '|' + colour; if (!art.has(key)) { const t = new THREE.CanvasTexture(drawBurst(word, colour)); if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; art.set(key, t); } return art.get(key); };
  return {
    /** position: anything with x, y, z. up: how far above it the word appears. */
    pop(word, position, { colour = 'yellow', size = 1, up = 1.5 } = {}) {
      if (now - (last.get(word) ?? -99) < repeatGap) return; last.set(word, now); // stops the same word stacking up
      let o = pool.find(o => o.k >= 1);
      if (!o) { if (pool.length >= max) return; o = { sprite: new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false })), p: new THREE.Vector3() }; o.sprite.renderOrder = 999; o.sprite.raycast = () => {}; scene.add(o.sprite); pool.push(o); }
      o.k = 0; o.size = size; o.tilt = Math.random() * .4 - .2; o.p.set(position.x, position.y + up, position.z);
      o.sprite.material.map = texture(word, colour); o.sprite.material.needsUpdate = true; o.sprite.visible = false;
    },
    update(dt) {
      now += dt; camera.getWorldPosition(at);
      for (const o of pool) {
        if (o.k >= 1) { o.sprite.visible = false; continue; }
        o.k = Math.min(1, o.k + dt / life); const q = Math.min(1, o.k * 5);
        const spring = calm() ? 1 : 1 - Math.pow(2, -7 * q) * Math.sin((q * 7 - .75) * 2.1);
        const far = Math.max(5, Math.min(34, at.distanceTo(o.p)));             // keeps words readable near and far
        const w = far * .30 * o.size * (q < 1 ? spring * Math.min(1, q * 2) : 1), s = o.sprite;
        s.visible = true; s.position.copy(o.p); s.position.y += o.k * .7; s.scale.set(w, w * .625, 1);
        s.material.rotation = o.tilt + (calm() ? 0 : Math.sin(o.k * 30) * .03 * (1 - o.k)); s.material.opacity = o.k > .75 ? (1 - o.k) * 4 : 1;
      }
    },
    dispose() { pool.forEach(o => { o.sprite.removeFromParent(); o.sprite.material.dispose(); }); art.forEach(t => t.dispose()); pool.length = 0; art.clear(); },
  };
}

/** A word on the page itself. x and y are screen pixels, such as event.clientX and event.clientY. */
function popOnPage(word, x, y, { colour = 'yellow', width = 220, parent = document.body } = {}) {
  const c = drawBurst(word, colour), tilt = Math.random() * 22 - 11, still = calm();
  c.setAttribute('aria-hidden', 'true');
  Object.assign(c.style, { position: 'fixed', left: x + 'px', top: y + 'px', width: width + 'px', height: 'auto', margin: `${-width * .3125}px 0 0 ${-width / 2}px`, pointerEvents: 'none', zIndex: 8000 });
  parent.append(c);
  const f = (s, dy, o) => ({ transform: `translateY(${dy}px) rotate(${tilt}deg) scale(${s})`, opacity: o });
  const a = c.animate(still ? [f(1, 0, 1), { ...f(1, 0, 1), offset: .75 }, f(1, 0, 0)] : [f(.1, 0, 1), { ...f(1.22, -4, 1), offset: .1 }, { ...f(.93, -6, 1), offset: .17 }, { ...f(1, -8, 1), offset: .24 }, { ...f(1, -20, 1), offset: .76 }, f(1, -28, 0)], { duration: 1050, easing: 'ease-out', fill: 'forwards' });
  a.onfinish = () => c.remove(); return c;
}

return {loadWordFont, drawBurst, createWords3D, popOnPage};
})();
const {createComicLook} = (() => {
// COMIC LOOK: hand-drawn outlines and flat painted shading for three.js / A-Frame.
// From "Love U Honey", made by Abe.
// The outlines are real geometry: a slightly larger dark shell behind each mesh. They are NOT a
// full-screen filter. A filter version was tried first and flickered badly on phones, so keep it this way.

function createComicLook(THREE, { ink = '#2a1430', thickness = .0034, near = 30, storageKey = 'comic-look', start = 'comic' } = {}) {
  const on = { value: 1 }, toons = new Set(), shells = new Set(), listeners = new Set(), here = new THREE.Vector3(), eye = new THREE.Vector3();
  let mode = start; try { mode = localStorage.getItem(storageKey) || start; } catch (e) {}

  // ---- flat painted light. Works on MeshStandard and MeshPhysical materials.
  function toon(mat, { rim = .3 } = {}) {
    if (toons.has(mat) || !(mat.isMeshStandardMaterial)) return mat;
    const before = mat.onBeforeCompile; mat.userData.softBump = mat.bumpScale;
    mat.onBeforeCompile = (sh, r) => {
      before && before.call(mat, sh, r); sh.uniforms.inkOn = on;
      const paint = `
        vec3 inkW = vec3(.3, .59, .11);
        float inkK = dot(reflectedLight.directDiffuse, inkW) / (dot(diffuseColor.rgb, inkW) + .004);
        float inkB = .34 * smoothstep(.03, .13, inkK) + .46 * smoothstep(.30, .42, inkK);   // shade, mid, light
        outgoingLight = max(outgoingLight + diffuseColor.rgb * (inkB - min(inkK, .85)) * inkOn, vec3(0.));
        float inkR = pow(1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.), 2.2);
        outgoingLight += diffuseColor.rgb * inkR * ${rim.toFixed(2)} * mix(1., .55, inkOn);
      `;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float inkOn;')
        .replace(/#include <(opaque_fragment|output_fragment)>/, m => paint + m); // second name: three.js before r154
    };
    const key = mat.customProgramCacheKey.bind(mat); mat.customProgramCacheKey = () => key() + '|ink' + rim; mat.needsUpdate = true;
    toons.add(mat); mat.bumpScale = mode === 'comic' ? 0 : mat.userData.softBump; return mat;
  }

  // ---- outlines
  const HULL = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { ink: { value: new THREE.Color(ink) }, thick: { value: thickness }, far: { value: near } },
    vertexShader: `
      #include <common>
      #include <skinning_pars_vertex>
      attribute vec3 inkN; uniform float thick, far;
      void main() {
        vec3 objectNormal = inkN;
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        vec4 p = vec4(transformed, 1.); vec3 n = objectNormal;
        #ifdef USE_INSTANCING
          p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
        #endif
        p = modelViewMatrix * p; float d = -p.z;
        p.xyz += normalize(normalMatrix * n) * d * thick * (1. - smoothstep(far * .55, far, d)); // same width on screen, fading with distance
        p.z -= .0035 * d;                                                                       // hides tiny lines inside a shape
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader: `uniform vec3 ink; void main() { gl_FragColor = vec4(ink, 1.);
      #include <colorspace_fragment>
    }`.replace('colorspace_fragment', THREE.ShaderChunk && THREE.ShaderChunk.colorspace_fragment ? 'colorspace_fragment' : 'encodings_fragment') });

  // Corners of boxes have several normals. Averaging them keeps the outline closed there.
  function smoothNormals(geo) {
    if (geo.attributes.inkN) return; if (!geo.attributes.normal) geo.computeVertexNormals();
    const p = geo.attributes.position, n = geo.attributes.normal, sum = new Map(), out = new Float32Array(p.count * 3), keys = [];
    geo.computeBoundingSphere(); const grid = 1e4 / (geo.boundingSphere.radius || 1);
    for (let i = 0; i < p.count; i++) { const k = Math.round(p.getX(i) * grid) + ',' + Math.round(p.getY(i) * grid) + ',' + Math.round(p.getZ(i) * grid); keys.push(k); const s = sum.get(k) || [0, 0, 0]; s[0] += n.getX(i); s[1] += n.getY(i); s[2] += n.getZ(i); sum.set(k, s); }
    for (let i = 0; i < p.count; i++) { const s = sum.get(keys[i]), l = Math.hypot(...s); if (l > 1e-4) out.set([s[0] / l, s[1] / l, s[2] / l], i * 3); else out.set([n.getX(i), n.getY(i), n.getZ(i)], i * 3); }
    geo.setAttribute('inkN', new THREE.BufferAttribute(out, 3));
  }
  function outline(m) {
    if (m.userData.shell || m.userData.isShell || m.userData.noOutline) return m; smoothNormals(m.geometry); let h;
    if (m.isSkinnedMesh) { h = new THREE.SkinnedMesh(m.geometry, HULL); h.bind(m.skeleton, m.bindMatrix); }
    else if (m.isInstancedMesh) { h = new THREE.InstancedMesh(m.geometry, HULL, m.count); h.instanceMatrix = m.instanceMatrix; }
    else h = new THREE.Mesh(m.geometry, HULL);
    h.userData.isShell = true; h.castShadow = h.receiveShadow = false; h.raycast = () => {}; h.frustumCulled = m.frustumCulled; h.visible = mode === 'comic';
    m.userData.shell = h; m.add(h); shells.add(h); return m;
  }

  const api = {
    get mode() { return mode; }, toon, outline,
    /** Give a model, or a whole scene, the look. Skips see-through materials and anything with userData.noOutline = true. */
    apply(root, options) { const found = []; root.traverse(o => { if (o.isMesh && !o.userData.isShell) found.push(o); }); found.forEach(o => { const ms = [].concat(o.material); ms.forEach(m => toon(m, options)); if (ms.every(m => m.isMeshStandardMaterial && !m.transparent)) outline(o); }); return root; },
    /** Call before throwing a model away. */
    release(root) { root.traverse(o => { if (o.userData.isShell) shells.delete(o); [].concat(o.material || []).forEach(m => toons.delete(m)); }); },
    /** Optional, a few times a second: stops drawing outlines that are too far away to see. */
    update(camera) { camera.getWorldPosition(eye); shells.forEach(h => { const g = h.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); h.getWorldPosition(here); h.visible = mode === 'comic' && (h.isInstancedMesh || here.distanceTo(eye) - g.boundingSphere.radius * h.matrixWorld.getMaxScaleOnAxis() < near); }); },
    /** 'comic' for the drawn look, 'soft' for the original materials. Remembered for next time. */
    set(next) { mode = next === 'soft' ? 'soft' : 'comic'; on.value = mode === 'comic' ? 1 : 0; toons.forEach(m => { m.bumpScale = on.value ? 0 : m.userData.softBump; }); shells.forEach(h => { h.visible = !!on.value; }); try { localStorage.setItem(storageKey, mode); } catch (e) {} listeners.forEach(f => f(mode)); return mode; },
    toggle: () => api.set(mode === 'comic' ? 'soft' : 'comic'),
    onChange(f) { listeners.add(f); f(mode); return () => listeners.delete(f); },
  };
  api.set(mode); return api;
}

/** The stitched button that says "Comic look" or "Soft look". Put it in a menu: menu.append(lookButton(look)) */
function lookButton(look, labels = { comic: 'Comic look', soft: 'Soft look' }) {
  const b = document.createElement('button'); b.type = 'button';
  b.style.cssText = 'font:700 16px "Baloo 2",system-ui,sans-serif;color:#432446;background:#fff8e8;border:3px solid #1b0f22;border-radius:20px;outline-offset:3px;box-shadow:0 5px 0 #d8c39a;padding:11px 18px;min-height:48px;cursor:pointer;touch-action:manipulation';
  look.onChange(m => { b.textContent = labels[m]; }); b.addEventListener('click', look.toggle); return b;
}

return {createComicLook};
})();
const {createTeaPage} = (() => {
// LEMON HONEY TEA: the "support Abe" page with a UPI QR code and a Copy UPI ID button.
// From "Love U Honey", made by Abe. Its styles live in a shadow root, so they cannot clash with the project.
//   const tea = createTeaPage({ line: 'If the story made you smile, you can treat him to a cup.' });
//   document.querySelector('#support').onclick = tea.open;

const UPI_ID = 'abeneth87-1@okaxis';
// The QR holds the same details as Abe's own Google Pay code. Do not redraw, recolour or crop it.
const QR = `<svg class="qr" viewBox="-4 -4 41 41" role="img" aria-label="UPI payment QR code for Abe"><path d="M-4-4h41v41h-41z" fill="#fff"/><path d="M0 0h7v1h-7zM9 0h1v1h-1zM13 0h1v1h-1zM16 0h1v1h-1zM19 0h1v1h-1zM21 0h1v1h-1zM23 0h1v1h-1zM26 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h3v1h-3zM12 1h1v1h-1zM15 1h4v1h-4zM20 1h2v1h-2zM26 1h1v1h-1zM32 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h1v1h-1zM11 2h1v1h-1zM14 2h2v1h-2zM18 2h1v1h-1zM20 2h5v1h-5zM26 2h1v1h-1zM28 2h3v1h-3zM32 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM10 3h1v1h-1zM13 3h3v1h-3zM17 3h2v1h-2zM22 3h3v1h-3zM26 3h1v1h-1zM28 3h3v1h-3zM32 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h2v1h-2zM16 4h1v1h-1zM19 4h1v1h-1zM22 4h2v1h-2zM26 4h1v1h-1zM28 4h3v1h-3zM32 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM14 5h2v1h-2zM18 5h1v1h-1zM21 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h7v1h-7zM9 7h4v1h-4zM16 7h1v1h-1zM18 7h1v1h-1zM21 7h1v1h-1zM23 7h1v1h-1zM0 8h5v1h-5zM6 8h4v1h-4zM12 8h2v1h-2zM15 8h1v1h-1zM19 8h1v1h-1zM22 8h4v1h-4zM27 8h1v1h-1zM29 8h1v1h-1zM31 8h1v1h-1zM0 9h1v1h-1zM8 9h2v1h-2zM11 9h1v1h-1zM13 9h2v1h-2zM19 9h2v1h-2zM23 9h1v1h-1zM26 9h1v1h-1zM29 9h1v1h-1zM32 9h1v1h-1zM0 10h1v1h-1zM2 10h1v1h-1zM4 10h3v1h-3zM9 10h1v1h-1zM14 10h2v1h-2zM17 10h2v1h-2zM21 10h1v1h-1zM24 10h2v1h-2zM27 10h3v1h-3zM2 11h1v1h-1zM4 11h1v1h-1zM7 11h3v1h-3zM14 11h1v1h-1zM16 11h1v1h-1zM18 11h1v1h-1zM20 11h3v1h-3zM24 11h2v1h-2zM27 11h1v1h-1zM30 11h1v1h-1zM32 11h1v1h-1zM0 12h2v1h-2zM6 12h1v1h-1zM9 12h1v1h-1zM11 12h4v1h-4zM17 12h1v1h-1zM20 12h1v1h-1zM22 12h1v1h-1zM24 12h2v1h-2zM27 12h2v1h-2zM32 12h1v1h-1zM1 13h1v1h-1zM3 13h3v1h-3zM7 13h3v1h-3zM14 13h1v1h-1zM16 13h1v1h-1zM18 13h5v1h-5zM26 13h1v1h-1zM29 13h1v1h-1zM31 13h2v1h-2zM0 14h1v1h-1zM3 14h2v1h-2zM6 14h2v1h-2zM10 14h1v1h-1zM12 14h1v1h-1zM14 14h3v1h-3zM18 14h1v1h-1zM20 14h1v1h-1zM25 14h2v1h-2zM29 14h1v1h-1zM0 15h3v1h-3zM4 15h2v1h-2zM8 15h3v1h-3zM12 15h1v1h-1zM14 15h2v1h-2zM20 15h3v1h-3zM24 15h1v1h-1zM26 15h2v1h-2zM29 15h3v1h-3zM1 16h1v1h-1zM3 16h1v1h-1zM5 16h2v1h-2zM8 16h1v1h-1zM14 16h2v1h-2zM17 16h1v1h-1zM25 16h1v1h-1zM27 16h3v1h-3zM32 16h1v1h-1zM0 17h2v1h-2zM3 17h2v1h-2zM10 17h3v1h-3zM16 17h6v1h-6zM23 17h2v1h-2zM26 17h1v1h-1zM30 17h1v1h-1zM32 17h1v1h-1zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h2v1h-2zM10 18h1v1h-1zM13 18h3v1h-3zM22 18h1v1h-1zM25 18h1v1h-1zM30 18h2v1h-2zM0 19h3v1h-3zM4 19h1v1h-1zM7 19h2v1h-2zM10 19h1v1h-1zM12 19h1v1h-1zM14 19h1v1h-1zM19 19h3v1h-3zM25 19h1v1h-1zM28 19h3v1h-3zM1 20h1v1h-1zM3 20h1v1h-1zM6 20h2v1h-2zM9 20h2v1h-2zM14 20h4v1h-4zM19 20h1v1h-1zM22 20h4v1h-4zM28 20h1v1h-1zM0 21h1v1h-1zM3 21h2v1h-2zM8 21h2v1h-2zM11 21h3v1h-3zM16 21h1v1h-1zM18 21h10v1h-10zM30 21h3v1h-3zM0 22h1v1h-1zM2 22h1v1h-1zM4 22h3v1h-3zM9 22h1v1h-1zM15 22h1v1h-1zM18 22h1v1h-1zM20 22h2v1h-2zM25 22h1v1h-1zM29 22h3v1h-3zM0 23h1v1h-1zM2 23h4v1h-4zM7 23h6v1h-6zM14 23h3v1h-3zM20 23h2v1h-2zM23 23h1v1h-1zM27 23h1v1h-1zM29 23h3v1h-3zM0 24h1v1h-1zM3 24h2v1h-2zM6 24h2v1h-2zM9 24h2v1h-2zM12 24h1v1h-1zM14 24h2v1h-2zM17 24h1v1h-1zM22 24h1v1h-1zM24 24h6v1h-6zM31 24h1v1h-1zM8 25h3v1h-3zM16 25h1v1h-1zM18 25h3v1h-3zM23 25h2v1h-2zM28 25h1v1h-1zM31 25h2v1h-2zM0 26h7v1h-7zM8 26h3v1h-3zM13 26h1v1h-1zM15 26h1v1h-1zM17 26h2v1h-2zM22 26h3v1h-3zM26 26h1v1h-1zM28 26h4v1h-4zM0 27h1v1h-1zM6 27h1v1h-1zM9 27h1v1h-1zM12 27h1v1h-1zM14 27h1v1h-1zM16 27h1v1h-1zM19 27h1v1h-1zM21 27h1v1h-1zM24 27h1v1h-1zM28 27h1v1h-1zM30 27h2v1h-2zM0 28h1v1h-1zM2 28h3v1h-3zM6 28h1v1h-1zM8 28h1v1h-1zM10 28h3v1h-3zM14 28h1v1h-1zM17 28h1v1h-1zM24 28h6v1h-6zM31 28h2v1h-2zM0 29h1v1h-1zM2 29h3v1h-3zM6 29h1v1h-1zM8 29h2v1h-2zM16 29h5v1h-5zM22 29h1v1h-1zM24 29h2v1h-2zM27 29h3v1h-3zM0 30h1v1h-1zM2 30h3v1h-3zM6 30h1v1h-1zM8 30h1v1h-1zM15 30h2v1h-2zM18 30h1v1h-1zM20 30h3v1h-3zM26 30h1v1h-1zM29 30h1v1h-1zM31 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM8 31h1v1h-1zM10 31h2v1h-2zM14 31h2v1h-2zM18 31h1v1h-1zM21 31h3v1h-3zM26 31h2v1h-2zM29 31h2v1h-2zM0 32h7v1h-7zM8 32h1v1h-1zM10 32h1v1h-1zM12 32h4v1h-4zM17 32h1v1h-1zM21 32h2v1h-2zM24 32h1v1h-1zM27 32h1v1h-1zM29 32h1v1h-1zM31 32h1v1h-1z" fill="#000"/></svg>`;
const CUP = `<svg class="cup" viewBox="0 0 170 120" aria-hidden="true"><g fill="none" stroke="#1b0f22" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M62 30q-8-9 0-17M86 26q-8-9 0-18M110 30q-8-9 0-17" stroke="#fff8e8"/><path d="M124 56h10a17 17 0 0 1 0 34h-14" stroke-width="8"/><path d="M42 44h86v28c0 24-14 36-43 36S42 96 42 72z" style="fill:#fff8e8"/><path d="M47 56q19-7 38 0t38 0v16c0 20-12 31-38 31S47 92 47 72z" style="fill:#f59b1c;stroke:none"/><path d="M28 110h114" stroke-width="7"/></g><g stroke="#1b0f22" stroke-width="4"><circle cx="118" cy="42" r="21" style="fill:#ffe14a"/><circle cx="118" cy="42" r="14.5" style="fill:#fff6b0;stroke:#f2c21a;stroke-width:2.5"/><path d="M118 29v26M107 35.5l22 13M107 48.5l22-13" stroke="#f2c21a" stroke-width="2.5"/></g><path d="M66 70v14" stroke="#ffd98a" stroke-width="7" stroke-linecap="round"/></svg>`;

function createTeaPage({ title = 'Abe likes lemon honey tea', line = 'Not coffee! If this made you smile, you can treat him to a cup.', note = 'Scan with Google Pay or any UPI app. On this phone, copy the UPI ID and paste it in your app. Children, please ask a grown-up first.' } = {}) {
  const host = document.createElement('div'), root = host.attachShadow({ mode: 'open' }); let back = null;
  root.innerHTML = `<style>
    .veil{position:fixed;inset:0;z-index:9000;display:none;place-items:center;padding:14px;background:#2b1430b3;font:500 16px/1.35 "Baloo 2",system-ui,sans-serif;color:#432446}
    .veil.on{display:grid}*{box-sizing:border-box}
    .card{width:min(100%,400px);max-height:100%;overflow:auto;text-align:center;background:#ffd873;border:3px solid #1b0f22;border-radius:24px;padding:18px;box-shadow:0 12px 34px #2b143066;touch-action:pan-y}
    h2{margin:0 0 4px;font-size:24px;line-height:1.15;font-weight:800}p{margin:0 0 12px}
    .cup{width:150px;height:auto}.qr{display:block;width:min(100%,250px);height:auto;margin:0 auto 10px;border:3px solid #1b0f22;border-radius:14px;background:#fff}
    .upi{display:block;margin-bottom:10px;font-weight:800;font-size:18px;overflow-wrap:anywhere;user-select:all;-webkit-user-select:all}
    button{font:700 17px "Baloo 2",system-ui,sans-serif;min-height:48px;padding:11px 22px;color:#432446;background:#fff8e8;border:3px solid #1b0f22;border-radius:20px;box-shadow:0 5px 0 #c99a3a;cursor:pointer;touch-action:manipulation}
    button:active{transform:translateY(4px);box-shadow:0 1px 0 #c99a3a}button:focus-visible{outline:4px solid #1f7fa8;outline-offset:3px}
    .close{background:#e23a60;color:#fff;box-shadow:0 5px 0 #a92346}.msg{min-height:1.4em;margin:12px 0 0;font-weight:700}small{display:block;margin:6px 0 16px;font-size:14px}
  </style><div class="veil"><div class="card" role="dialog" aria-modal="true" aria-labelledby="t">${CUP}<h2 id="t"></h2><p class="line"></p>${QR}<span class="upi"></span><button class="copy" type="button">Copy UPI ID</button><p class="msg" role="status"></p><small></small><button class="close" type="button">Close</button></div></div>`;
  const $ = q => root.querySelector(q), veil = $('.veil'), msg = $('.msg');
  $('h2').textContent = title; $('.line').textContent = line; $('small').textContent = note; $('.upi').textContent = UPI_ID;
  $('.copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(UPI_ID); msg.textContent = 'Copied! Paste it in your UPI app.'; }
    catch (e) { msg.textContent = 'Press and hold the UPI ID above to copy it.'; } // the browser refused
  });
  const open = () => { back = document.activeElement; msg.textContent = ''; veil.classList.add('on'); $('.card').scrollTop = 0; $('.close').focus({ preventScroll: true }); };
  const close = () => { veil.classList.remove('on'); back && back.focus && back.focus(); };
  $('.close').addEventListener('click', close); veil.addEventListener('click', e => { if (e.target === veil) close(); });
  root.addEventListener('keydown', e => { if (e.key === 'Escape') close(); e.stopPropagation(); }); // keys typed here do not reach a game behind it
  document.body.append(host); return { open, close, element: host };
}

return {createTeaPage};
})();
return {loadWordFont, drawBurst, createWords3D, popOnPage, createComicLook, createTeaPage};
})();
