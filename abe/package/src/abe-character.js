/**
 * Abe: Prince of Cosmos — playable character
 * ==========================================
 *   import { createAbe } from 'abe-character';            // or './src/abe-character.js'
 *   const abe = createAbe({ outfit: 'regular' });
 *   scene.add(abe.object);
 *   abe.play('walk');
 *   // every frame:  abe.update(deltaSeconds);
 *
 * The character is built from three.js primitives on a 27-bone hierarchy
 * (Mixamo-style bone names, no "mixamorig:" prefix). Each body part is a rigid
 * mesh parented to a bone (no skinning). Animations are procedural and are
 * evaluated live in update(); bakeClip()/exportGLB() turn them into keyframes.
 * abe.object is a plain wrapper Group: give it to your game exactly like any
 * single-object model (position / rotation / scale / your existing tweens).
 * The joints inside are animated by abe.update(dt), so your engine never needs
 * to know about them.
 * Units: metres. Up: +Y. Forward: +Z. Height ≈ 1.55 m. Feet at y = 0.
 * See CLAUDE.md for the full integration manual.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { ANIMATIONS, JOINTS, newPose, getAnimation } from './animations.js';
import { createCardboardHead } from './cardboard-head.js';

export { ANIMATIONS, CATEGORIES, getAnimation } from './animations.js';
export { createCardboardHead } from './cardboard-head.js';

const V3 = THREE.Vector3, PI = Math.PI;

/* ------------------------------------------------------------------ *
 *  MATERIALS
 * ------------------------------------------------------------------ */
export const DEFAULT_COLORS = { skin:'#c68862', jersey:'#efe7d4', trim:'#b7312c', under:'#262e4b', jeans:'#4b70a8', shoes:'#2d3a5e', sole:'#f3f1ec' };
function noiseTex(kind){
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const img = g.createImageData(256,256), d = img.data;
  for (let y=0;y<256;y++) for (let x=0;x<256;x++){
    let v = 235 + Math.random()*20;
    if (kind==='denim'){ v = 205 + Math.random()*35 + (((x+y)%6)<3 ? 14 : 0); }
    if (kind==='knit'){ v = 232 + Math.random()*14 + ((x%4)<2 ? 8 : 0); }
    if (kind==='suit'){ v = 238 + Math.random()*12 - ((x%64)<2 || (y%64)<2 ? 22 : 0) - (((x+y)%32)<1 ? 6 : 0); }
    const i=(y*256+x)*4; d[i]=d[i+1]=d[i+2]=Math.min(255,v); d[i+3]=255;
  }
  g.putImageData(img,0,0);
  const t = new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.colorSpace=THREE.SRGBColorSpace;
  t.repeat.set(kind==='denim'?3:4, kind==='denim'?3:4); return t;
}
let _tex = null;
const sharedTextures = () => _tex ??= { knit: noiseTex('knit'), denim: noiseTex('denim'), suitTex: noiseTex('suit') };
function makeMaterials(colors){
  const { knit, denim, suitTex } = sharedTextures();
  const M = {
    skin:  new THREE.MeshPhysicalMaterial({ roughness:.58, sheen:.35, sheenColor:new THREE.Color('#ffb592'), sheenRoughness:.6 }),
    skinD: new THREE.MeshStandardMaterial({ roughness:.7 }),
    hair:  new THREE.MeshStandardMaterial({ roughness:.5 }),
    jersey:new THREE.MeshPhysicalMaterial({ roughness:.9, sheen:.6, sheenColor:new THREE.Color('#ffffff'), map:knit, side:THREE.DoubleSide }),
    trim:  new THREE.MeshStandardMaterial({ roughness:.75 }),
    under: new THREE.MeshStandardMaterial({ roughness:.85, map:knit }),
    jeans: new THREE.MeshStandardMaterial({ roughness:.92, map:denim }),
    shoes: new THREE.MeshStandardMaterial({ roughness:.7 }),
    sole:  new THREE.MeshStandardMaterial({ roughness:.6 }),
    white: new THREE.MeshStandardMaterial({ color:'#fbfaf7', roughness:.25 }),
    iris:  new THREE.MeshStandardMaterial({ roughness:.2 }),
    black: new THREE.MeshStandardMaterial({ color:'#0b0807', roughness:.2 }),
    brow:  new THREE.MeshStandardMaterial({ roughness:.8 }),
    mouth: new THREE.MeshStandardMaterial({ color:'#7c3328', roughness:.5 }),
    blush: new THREE.MeshStandardMaterial({ color:'#e06f5f', roughness:.9, transparent:true, opacity:.16, depthWrite:false }),
    button:new THREE.MeshStandardMaterial({ color:'#d9cfb8', roughness:.5 }),
    wood:  new THREE.MeshStandardMaterial({ color:'#c8955a', roughness:.45 }),
    ball:  new THREE.MeshStandardMaterial({ color:'#f7f5ef', roughness:.6 }),
    seam:  new THREE.MeshStandardMaterial({ color:'#c8322b', roughness:.6 }),
    // spacesuit
    suit:     new THREE.MeshPhysicalMaterial({ color:'#f6f6f3', roughness:.82, sheen:.5, sheenColor:new THREE.Color('#ffffff'), map:suitTex, side:THREE.DoubleSide }),
    suitTrim: new THREE.MeshStandardMaterial({ color:'#a3abb6', roughness:.35, metalness:.45 }),
    glove:    new THREE.MeshStandardMaterial({ color:'#dfe3e8', roughness:.6 }),
    boot:     new THREE.MeshStandardMaterial({ color:'#eceeef', roughness:.55 }),
    bootSole: new THREE.MeshStandardMaterial({ color:'#5b626c', roughness:.7 }),
    pack:     new THREE.MeshPhysicalMaterial({ color:'#eef0f2', roughness:.5, clearcoat:.3 }),
    panel:    new THREE.MeshStandardMaterial({ color:'#3d434d', roughness:.4, metalness:.3 }),
    patch:    new THREE.MeshStandardMaterial({ color:'#2f5fd0', roughness:.6 }),
    metal:    new THREE.MeshStandardMaterial({ color:'#c9ced6', roughness:.22, metalness:.9 }),
    glass:    new THREE.MeshPhysicalMaterial({ color:'#ffffff', roughness:.03, metalness:0, clearcoat:1, clearcoatRoughness:0, transparent:true, opacity:.16, depthWrite:false, envMapIntensity:1.6 }),
  };
  applyColors(M, colors);
  return M;
}
function applyColors(M, c){
  M.skin.color.set(c.skin); M.skinD.color.set(c.skin).multiplyScalar(.8);
  M.jersey.color.set(c.jersey); M.trim.color.set(c.trim); M.under.color.set(c.under);
  M.jeans.color.set(c.jeans); M.shoes.color.set(c.shoes); M.sole.color.set(c.sole);
}

/* ------------------------------------------------------------------ *
 *  BODY  (rigid parts parented to bones; every mesh knows both outfits)
 * ------------------------------------------------------------------ */
const JP = [[0.212,-0.14],[0.215,-0.09],[0.207,-0.02],[0.196,0.06],[0.19,0.14],[0.184,0.21],[0.166,0.255],[0.125,0.29],[0.065,0.296],[0.001,0.297]];
const JZ = 0.8;
function jr(y){ for (let i=0;i<JP.length-1;i++){ const [a,ya]=JP[i],[b,yb]=JP[i+1]; if (y<=yb){ const u=Math.max(0,Math.min(1,(y-ya)/(yb-ya))); return a+(b-a)*u; } } return 0; }
function jz(x,y){ const r=jr(y); return JZ*Math.sqrt(Math.max(0,r*r-x*x)); }

const HIPS_REST = new V3(0,0.70,0);
const _JOINTS_UNUSED = ['Hips','Spine','Spine1','Neck','Head','LeftArm','LeftForeArm','LeftHand','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot'];

/* Every mesh knows how it looks in each outfit:
 *   add(geo, mat, parent, pos, rot, scale, spaceMat)
 *     spaceMat undefined → same material in the spacesuit
 *     spaceMat null      → hidden in the spacesuit
 *     spaceMat material  → that material in the spacesuit
 *   addS(...)            → spacesuit-only part                                     */
function buildBody(M){
  const root = new THREE.Group(); root.name = 'LittleSlugger';
  const bones = {}, meshes = [];
  const bone = (name, parent, x,y,z) => { const b=new THREE.Bone(); b.name=name; b.position.set(x,y,z); (parent||root).add(b); bones[name]=b; return b; };
  const add = (geo, mat, parent, p=[0,0,0], r=[0,0,0], s=[1,1,1], sp) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(...p); m.rotation.set(...r); m.scale.set(...s);
    m.castShadow = true; m.receiveShadow = true; parent.add(m); meshes.push(m);
    m.userData.reg = mat; m.userData.spc = sp===undefined ? mat : sp; return m; };
  const addS = (geo, mat, parent, p, r, s) => { const m = add(geo, mat, parent, p, r, s); m.userData.only = 'space'; return m; };
  const sph = (r, ws=32, hs=24) => new THREE.SphereGeometry(r, ws, hs);
  const cap = (r, len) => new THREE.CapsuleGeometry(r, len, 8, 20);
  const ring = (R, t, sz=1) => { const g=new THREE.TorusGeometry(R,t,10,48); g.rotateX(PI/2); g.scale(1,1,sz); return g; };

  // --- skeleton
  const hips  = bone('Hips', null, HIPS_REST.x, HIPS_REST.y, HIPS_REST.z);
  const spine = bone('Spine', hips, 0,0.05,0);
  const chest = bone('Spine1', spine, 0,0.17,0);
  const neck  = bone('Neck', chest, 0,0.13,0);
  const head  = bone('Head', neck, 0,0.04,0);

  // --- pelvis / jeans
  add(sph(1), M.jeans, hips, [0,-0.035,0], [0,0,0], [0.183,0.13,0.135], M.suit);

  // --- jersey torso (lathe), hem, trim, buttons, V-neck undershirt
  const lathe = new THREE.LatheGeometry(JP.map(([r,y])=>new THREE.Vector2(r,y)), 56); lathe.scale(1,1,JZ);
  add(lathe, M.jersey, spine, undefined, undefined, undefined, M.suit);
  add(ring(0.213, 0.01, JZ), M.jersey, spine, [0,-0.137,0], undefined, undefined, M.suitTrim);
  const vPatch = new THREE.PlaneGeometry(1,1,6,12); const vp = vPatch.attributes.position;
  for (let i=0;i<vp.count;i++){ const u=vp.getY(i)+0.5, v=vp.getX(i)*2; const y=0.17+u*0.125, hw=0.012+u*0.066, x=v*hw; vp.setXYZ(i,x,y,jz(x,y)+0.004); }
  vPatch.computeVertexNormals(); add(vPatch, M.under, spine, undefined, undefined, undefined, null);
  const surfTube = (pts, r, mat, off=0.004) => { const c = new THREE.CatmullRomCurve3(pts.map(([x,y])=>new V3(x,y,jz(x,y)+off))); return add(new THREE.TubeGeometry(c, 48, r, 7), mat, spine, undefined, undefined, undefined, null); };
  for (const s of [-1,1]) surfTube([[0.084*s,0.294],[0.063*s,0.255],[0.036*s,0.205],[0.019*s,0.17],[0.019*s,0.12],[0.019*s,0.0],[0.019*s,-0.137]], 0.0068, M.trim);
  add(ring(0.092, 0.011, 0.8), M.trim, spine, [0,0.297,-0.004], undefined, undefined, null);
  for (const y of [0.13,0.06,-0.01,-0.08]) add(new THREE.CylinderGeometry(0.011,0.011,0.006,16), M.button, spine, [0,y,jz(0,y)+0.005], [PI/2,0,0], undefined, null);

  // --- spacesuit extras: belt, chest panel, patch, backpack, neck ring, glass bowl
  addS(ring(0.208, 0.013, JZ), M.suitTrim, spine, [0,-0.07,0]);
  addS(new RoundedBoxGeometry(0.14,0.09,0.03,3,0.008), M.panel, spine, [0,0.15,jz(0,0.15)+0.006]);
  [['#ff4a3d',-0.038],['#43e06a',0],['#3fa0ff',0.038]].forEach(([c,x])=>
    addS(new THREE.CylinderGeometry(0.011,0.011,0.012,16), new THREE.MeshStandardMaterial({ color:c, emissive:c, emissiveIntensity:0.9 }), spine, [x,0.15,jz(0,0.15)+0.024], [PI/2,0,0]));
  addS(new THREE.CircleGeometry(0.032,32), M.patch, spine, [0.1,0.2,jz(0.1,0.2)+0.004], [-0.15,0.55,0]);
  addS(new RoundedBoxGeometry(0.3,0.34,0.13,4,0.04), M.pack, spine, [0,0.12,-jz(0,0.12)-0.06]);
  for (const s of [-1,1]) addS(new THREE.CylinderGeometry(0.042,0.042,0.3,24), M.suitTrim, spine, [0.08*s,0.12,-jz(0,0.12)-0.14]);
  addS(new THREE.LatheGeometry([[0.12,0.065],[0.2,0.07],[0.207,0.09],[0.205,0.11],[0.19,0.122],[0.18,0.118]].map(([r,y])=>new THREE.Vector2(r,y)), 64), M.metal, chest);
  const BOWL_R = 0.32, thB = PI - Math.asin(0.19/BOWL_R);
  const bowl = addS(new THREE.SphereGeometry(BOWL_R, 64, 40, 0, PI*2, 0, thB), M.glass, chest, [0, 0.118 - BOWL_R*Math.cos(thB), 0]);
  bowl.castShadow = false; bowl.renderOrder = 5;

  // --- arms
  const fingers = { Left:[], Right:[] };
  for (const [side,s] of [['Left',1],['Right',-1]]){
    const arm = bone(side+'Arm', chest, 0.195*s, 0.07, 0);
    add(sph(0.08), M.jersey, arm, [0,-0.005,0], [0,0,0], [1,0.95,1], M.suit);
    add(new THREE.CylinderGeometry(0.079,0.088,0.15,32,1,true), M.jersey, arm, [0,-0.07,0], undefined, undefined, null);
    add(ring(0.087,0.0058), M.trim, arm, [0,-0.108,0], undefined, undefined, null);
    add(ring(0.088,0.0058), M.trim, arm, [0,-0.127,0], undefined, undefined, null);
    add(ring(0.088,0.0065), M.jersey, arm, [0,-0.145,0], undefined, undefined, null);
    add(cap(0.048,0.16), M.under, arm, [0,-0.11,0], undefined, undefined, M.suit);
    addS(cap(0.058,0.12), M.suit, arm, [0,-0.09,0]);
    const fore = bone(side+'ForeArm', arm, 0,-0.23,0);
    add(sph(0.047), M.under, fore, undefined, undefined, [1,1,1], M.suitTrim);
    add(cap(0.044,0.13), M.under, fore, [0,-0.09,0], undefined, undefined, M.suit);
    add(ring(0.041,0.009), M.under, fore, [0,-0.172,0], undefined, undefined, M.suitTrim);
    addS(ring(0.052,0.016), M.suitTrim, fore, [0,0,0]);
    const hand = bone(side+'Hand', fore, 0,-0.2,0);
    add(cap(0.03,0.02), M.skin, hand, [0,0.005,0], undefined, undefined, M.glove);
    add(sph(0.043), M.skin, hand, [0,-0.038,0], [0,0,0], [0.62,1,0.95], M.glove);
    const fz=[0.022,0.0075,-0.0075,-0.022], fl=[0.04,0.045,0.042,0.034], names=['Index','Middle','Ring','Pinky'];
    fz.forEach((z,i)=>{ const fb=bone(side+'Hand'+names[i]+'1', hand, 0,-0.07,z); fb.rotation.z = 0;
      add(cap(i===3?0.0102:0.0115, fl[i]-0.02), M.skin, fb, [0,-fl[i]/2+0.004,0], undefined, undefined, M.glove); fingers[side].push({b:fb, rx:0, rz:0, k:1, s}); });
    const tb = bone(side+'HandThumb1', hand, -0.012*s, -0.022, 0.03);
    tb.rotation.set(-0.5, 0, 0.25*s);
    add(cap(0.0125,0.022), M.skin, tb, [0,-0.02,0], undefined, undefined, M.glove);
    fingers[side].push({b:tb, rx:-0.5, rz:0.25*s, k:0.45, s});
  }

  // --- legs & sneakers / boots
  for (const [side,s] of [['Left',1],['Right',-1]]){
    const up = bone(side+'UpLeg', hips, 0.088*s, -0.045, 0);
    add(cap(0.076,0.17), M.jeans, up, [0,-0.13,0], undefined, undefined, M.suit);
    const leg = bone(side+'Leg', up, 0,-0.29,0);
    add(sph(0.071), M.jeans, leg, undefined, undefined, undefined, M.suit);
    addS(ring(0.074,0.017), M.suitTrim, leg, [0,0,0]);
    add(new THREE.CylinderGeometry(0.07,0.079,0.27,28), M.jeans, leg, [0,-0.14,0], undefined, undefined, M.suit);
    add(ring(0.077,0.011), M.jeans, leg, [0,-0.272,0], undefined, undefined, M.suitTrim);
    const foot = bone(side+'Foot', leg, 0,-0.30,0);
    add(cap(0.045,0.02), M.under, foot, [0,0.01,-0.005], undefined, undefined, M.boot);
    add(sph(1,32,24), M.shoes, foot, [0,-0.003,0.035], [0,0,0], [0.068,0.058,0.12], M.boot);
    addS(sph(1,32,16), M.bootSole, foot, [0,-0.045,0.035], [0,0,0], [0.074,0.02,0.128]);
    add(ring(0.052,0.008), M.sole, foot, [0,0.045,-0.015], undefined, undefined, M.suitTrim);
    for (const z of [0.045,0.07,0.095]){
      const yz = -0.003 + 0.058*Math.sqrt(Math.max(0,1-((z-0.035)/0.12)**2));
      add(new RoundedBoxGeometry(0.052,0.008,0.011,2,0.003), M.sole, foot, [0,yz,z], [-(z-0.035)*3.2,0,0], undefined, null);
    }
  }

  // --- props
  const bat = new THREE.Group(); bat.name='Bat';
  const batG = new THREE.LatheGeometry([[0,-0.07],[0.022,-0.068],[0.024,-0.058],[0.013,-0.05],[0.012,0.12],[0.02,0.33],[0.033,0.55],[0.035,0.64],[0.03,0.662],[0,0.665]].map(([r,y])=>new THREE.Vector2(r,y)), 24);
  batG.rotateX(PI/2);
  const bm = new THREE.Mesh(batG, M.wood); bm.castShadow=true; bat.add(bm); bat.visible=false;
  const ball = new THREE.Group(); ball.name='Ball';
  const bb = new THREE.Mesh(sph(0.036), M.ball); bb.castShadow=true; ball.add(bb);
  const seam = new THREE.Mesh(new THREE.TorusGeometry(0.0362,0.0018,6,40), M.seam); seam.rotation.set(0.5,0.3,0); ball.add(seam);
  ball.visible=false;

  root.traverse(o=>{ if (o.isBone) o.userData.rest = o.position.clone(); });
  return { root, bones, fingers, meshes, props:{ bat, ball } };
}


function setOutfitOn(rig, o){ for (const m of rig.meshes){ const u=m.userData; if (u.only) m.visible = u.only===o; else if (o==='space'){ m.visible = u.spc!==null; if (u.spc) m.material=u.spc; } else { m.visible=true; m.material=u.reg; } } }

/* ------------------------------------------------------------------ *
 *  POSE → BONES  (mirroring, cross-fade, props)
 * ------------------------------------------------------------------ */
const swapLR = n => n.startsWith('Left') ? 'Right'+n.slice(4) : n.startsWith('Right') ? 'Left'+n.slice(5) : n;
const _e = new THREE.Euler();
function poseTarget(p, mirror){
  const t = { q:{}, pos:new V3(), fl:0, fr:0 };
  for (const j of JOINTS){ const a=p[mirror?swapLR(j):j]; const x=a[0]||0, y=a[1]||0, z=a[2]||0; _e.set(x, mirror?-y:y, mirror?-z:z); t.q[j]=new THREE.Quaternion().setFromEuler(_e); }
  t.pos.set(HIPS_REST.x+(mirror?-1:1)*(p.root[0]||0), HIPS_REST.y+p.root[1], HIPS_REST.z+p.root[2]);
  t.fl = mirror ? p.RightFingers : p.LeftFingers; t.fr = mirror ? p.LeftFingers : p.RightFingers;
  return t;
}
function snapshot(ch){ const t={q:{},pos:ch.bones.Hips.position.clone(),fl:ch.fl||0,fr:ch.fr||0}; for (const j of JOINTS) t.q[j]=ch.bones[j].quaternion.clone(); return t; }
function setFingers(ch, side, curl){ for (const f of ch.fingers[side]) f.b.rotation.set(f.rx, 0, f.rz - f.s*curl*f.k); }
function applyTarget(ch, t, from, k){
  for (const j of JOINTS){ const q=ch.bones[j].quaternion; q.copy(t.q[j]); if (from && k<1) q.slerpQuaternions(from.q[j], t.q[j], k); }
  const h=ch.bones.Hips.position; h.copy(t.pos); if (from && k<1) h.lerpVectors(from.pos, t.pos, k);
  ch.fl = from&&k<1 ? from.fl+(t.fl-from.fl)*k : t.fl; ch.fr = from&&k<1 ? from.fr+(t.fr-from.fr)*k : t.fr;
  setFingers(ch,'Left',ch.fl); setFingers(ch,'Right',ch.fr);
}
function setProps(ch, anim, ph, mirror){
  const { bat, ball } = ch.props; const hand = ch.bones[mirror?'LeftHand':'RightHand'], sx = mirror?-1:1;
  bat.visible = anim.prop==='bat'; ball.visible = anim.prop==='ball' && ph < (anim.propUntil ?? 1);
  if (bat.parent!==hand){ hand.add(bat); bat.position.set(0,-0.045,-0.02); bat.rotation.set(-0.25,0,0); }
  if (ball.parent!==hand){ hand.add(ball); }
  ball.position.set(0.028*sx,-0.07,0.012);
}


/* ------------------------------------------------------------------ *
 *  CONTROLLER
 * ------------------------------------------------------------------ */
export class AbeCharacter {
  /**
   * @param {object}  [o]
   * @param {'regular'|'space'} [o.outfit='regular']
   * @param {number}  [o.headHeight=0]   fine-tune head up(+)/down(-) in metres (the studio's "Head height")
   * @param {object}  [o.colors]          override any of DEFAULT_COLORS (regular outfit)
   * @param {object}  [o.head]            { front, back, outline, aspect, height, sink } to use other photos
   * @param {boolean} [o.shadows=true]
   * @param {string}  [o.animation='idle'] animation to start with
   */
  constructor(o = {}){
    this.colors = { ...DEFAULT_COLORS, ...(o.colors||{}) };
    this.materials = makeMaterials(this.colors);
    this.rig = buildBody(this.materials);
    // Outer wrapper: your game's own simple animations (move / turn / scale the whole
    // character as one object) go on this node. The skeleton inside is driven only by update().
    this.object = new THREE.Group(); this.object.name = 'Abe';
    this.object.add(this.rig.root);
    this.head = createCardboardHead(o.head || {});
    this.rig.bones.Head.add(this.head);
    this.bones = this.rig.bones;
    this.setHeadHeight(o.headHeight ?? 0);
    this.setOutfit(o.outfit ?? 'regular');
    this.setShadows(o.shadows ?? true);
    this._s = null; this._from = null; this._blend = 1; this.paused = false;
    this._events = {};
    this.play(o.animation ?? 'idle', { fade: 0 });
    this.update(0);
  }

  /** Metadata for every animation (id, name, category, duration, loop, metersPerSecond, description). */
  get animations(){ return ANIMATIONS.map(a => ({ id:a.id, name:a.name, category:a.cat, duration:a.dur, loop:a.loop, metersPerSecond:a.metersPerSecond, description:a.desc })); }
  /** Id of the animation currently playing. */
  get current(){ return this._s?.anim.id; }

  /**
   * Play an animation, cross-fading from the current pose.
   * @param {string} id  e.g. 'idle','walk','run','jump','wave' (see animations)
   * @param {object} [o]
   * @param {number}  [o.fade=0.25]     cross-fade seconds
   * @param {number}  [o.speed=1]       playback speed ("Overdrive")
   * @param {number}  [o.intensity=1]   motion amplitude
   * @param {number}  [o.armSpace=0]    extra arm spacing, roughly -0.1 … 0.25
   * @param {boolean} [o.mirror=false]  swap left and right
   * @param {boolean} [o.inPlace=true]  false = walk/run move the Hips forward (root motion)
   * @param {boolean} [o.loop]          defaults to the animation's own setting
   * @param {string}  [o.next]          for one-shots: animation to cross-fade to when finished
   * @param {boolean} [o.restart=false] restart even if this animation is already playing
   */
  play(id, o = {}){
    const anim = getAnimation(id);
    if (!anim) throw new Error(`Abe: unknown animation "${id}". Known: ${ANIMATIONS.map(a=>a.id).join(', ')}`);
    if (this._s && this._s.anim === anim && !o.restart){ Object.assign(this._s, this._opts(anim, o, this._s)); return this; }
    if (this._s){ this._from = snapshot(this.rig); this._blend = (o.fade ?? 0.25) > 0 ? 0 : 1; }
    this._s = { anim, t:0, loops:0, done:false, fade:o.fade ?? 0.25, ...this._opts(anim, o) };
    this._emit('start', id);
    return this;
  }
  _opts(anim, o, prev = {}){
    return { speed:o.speed ?? prev.speed ?? 1, intensity:o.intensity ?? prev.intensity ?? 1, armSpace:o.armSpace ?? prev.armSpace ?? 0,
             mirror:o.mirror ?? prev.mirror ?? false, inPlace:o.inPlace ?? prev.inPlace ?? true,
             loop:o.loop ?? prev.loop ?? anim.loop, next:o.next ?? prev.next ?? null };
  }
  /** Change settings of the playing animation without restarting it (speed, intensity, mirror …). */
  set(o){ if (this._s) Object.assign(this._s, this._opts(this._s.anim, o, this._s)); return this; }
  pause(){ this.paused = true; return this; }
  resume(){ this.paused = false; return this; }
  /** Jump to a time (seconds) in the current animation. */
  seek(t){ if (this._s) this._s.t = Math.max(0, t); return this; }

  /** Listen for 'start' (id), 'loop' (id), 'finished' (id). Returns an unsubscribe function. */
  on(evt, fn){ (this._events[evt] ??= new Set()).add(fn); return () => this._events[evt].delete(fn); }
  _emit(evt, ...a){ this._events[evt]?.forEach(f => f(...a)); }

  /** Advance and apply the animation. Call once per frame with seconds since the last frame. */
  update(dt){
    const s = this._s; if (!s) return;
    dt = Math.min(Math.max(dt || 0, 0), 0.1);
    const D = s.anim.dur / Math.max(0.01, s.speed);
    if (!this.paused && !s.done){
      s.t += dt;
      while (s.t >= D){
        if (s.loop){ s.t -= D; s.loops++; this._emit('loop', s.anim.id); }
        else { s.t = D; s.done = true; this._emit('finished', s.anim.id); if (s.next){ this.play(s.next, { fade:s.fade }); return this.update(0); } break; }
      }
    }
    const ph = Math.min(0.9999, s.t / D);
    const p = this._pose(s.anim, ph, s);
    if (s.anim.dist && !s.inPlace) p.root[2] += (s.loops + ph) * s.anim.dist;
    if (this._blend < 1) this._blend = Math.min(1, this._blend + dt / Math.max(0.001, s.fade));
    applyTarget(this.rig, poseTarget(p, s.mirror), this._from, smooth(this._blend));
    setProps(this.rig, s.anim, ph, s.mirror);
    return this;
  }
  _pose(anim, ph, s){ const p = newPose(); anim.fn(p, ph, { amp:s.intensity, arm:s.armSpace }); return p; }

  /** 'regular' (baseball jersey, jeans) or 'space' (white spacesuit + glass bowl helmet). */
  setOutfit(o){ if (o !== 'regular' && o !== 'space') throw new Error("Abe: outfit must be 'regular' or 'space'"); this.outfit = o; setOutfitOn(this.rig, o); return this; }
  /** Move the cardboard head up (+) or down (-) in metres, like the studio's Head height slider. */
  setHeadHeight(m){ this.headHeight = m; this.head.position.y = m; return this; }
  /** Recolour the regular outfit: { skin, jersey, trim, under, jeans, shoes, sole }. */
  setColors(c){ Object.assign(this.colors, c); applyColors(this.materials, this.colors); return this; }
  setShadows(on){ this.object.traverse(m => { if (m.isMesh && m.material !== this.materials.glass){ m.castShadow = on; m.receiveShadow = on; } }); return this; }

  /**
   * Bake an animation into a THREE.AnimationClip that targets this character's bones,
   * for use with THREE.AnimationMixer(abe.object). Do not also call update() while a mixer drives it.
   */
  bakeClip(id, o = {}){
    const anim = getAnimation(id); if (!anim) throw new Error(`Abe: unknown animation "${id}"`);
    const s = { ...this._opts(anim, o) }, fps = o.fps ?? 30;
    const D = anim.dur / s.speed, n = Math.max(2, Math.round(D * fps)) + 1;
    const fingers = [...this.rig.fingers.Left, ...this.rig.fingers.Right];
    const times = [], q = {}, fq = {}, pos = [];
    for (const j of JOINTS) q[j] = []; for (const f of fingers) fq[f.b.name] = [];
    const saved = snapshot(this.rig);
    for (let i = 0; i < n; i++){
      const u = i / (n - 1), ph = Math.min(0.9999, u); times.push(u * D);
      const p = this._pose(anim, ph, s);
      if (anim.dist && !s.inPlace) p.root[2] += ph * anim.dist;
      applyTarget(this.rig, poseTarget(p, s.mirror));
      for (const j of JOINTS) q[j].push(...this.rig.bones[j].quaternion.toArray());
      for (const f of fingers) fq[f.b.name].push(...f.b.quaternion.toArray());
      pos.push(...this.rig.bones.Hips.position.toArray());
    }
    applyTarget(this.rig, saved);
    const tracks = [ new THREE.VectorKeyframeTrack('Hips.position', times, pos) ];
    for (const j of JOINTS) tracks.push(new THREE.QuaternionKeyframeTrack(j + '.quaternion', times, q[j]));
    for (const k in fq) tracks.push(new THREE.QuaternionKeyframeTrack(k + '.quaternion', times, fq[k]));
    const clip = new THREE.AnimationClip(anim.id, D, tracks);
    clip.userData = { name: anim.name, loop: s.loop, metersPerSecond: anim.metersPerSecond };
    return clip;
  }
  /** Bake every animation (or the ids you pass). */
  bakeClips(ids = ANIMATIONS.map(a => a.id), o = {}){ return ids.map(id => this.bakeClip(id, o)); }

  /**
   * Export the character (current outfit) with baked animations as a binary glTF (.glb).
   * Uses TRS nodes so Unity (glTFast), Godot, Babylon and Blender play the animations.
   * Props (bat, ball) are not included. Resolves to an ArrayBuffer.
   */
  async exportGLB({ animations = ANIMATIONS.map(a => a.id), ...o } = {}){
    const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
    const clips = this.bakeClips(animations, o);
    const { bat, ball } = this.rig.props; const vis = [bat.visible, ball.visible]; bat.visible = ball.visible = false;
    try {
      return await new Promise((res, rej) => new GLTFExporter().parse(this.object, res, rej, { binary:true, trs:true, onlyVisible:true, animations:clips }));
    } finally { bat.visible = vis[0]; ball.visible = vis[1]; }
  }

  /** Free GPU resources. */
  dispose(){
    this.object.removeFromParent();
    this.object.traverse(m => { if (m.isMesh){ m.geometry.dispose(); [].concat(m.material).forEach(x => x.dispose()); } });
    for (const k in this.materials) this.materials[k].dispose();
    Object.values(this.head.userData.materials || {}).forEach(m => { m.map?.dispose(); m.dispose(); });
  }
}
const smooth = u => u * u * (3 - 2 * u);

/** Shorthand for new AbeCharacter(options). */
export const createAbe = (options) => new AbeCharacter(options);
