/**
 * Abe: Prince of Cosmos — cardboard cut-out head
 * A flat head cut to the outline of a photo: front photo on one side, back photo
 * on the other, black cardboard edge between. Photos are unlit and not
 * tone-mapped so they keep their true colours.
 *
 * Origin = the neck bone it is attached to. `sink` (default 0.057 m) lowers the
 * cut-out so the bottom of the neck hides just inside the shirt collar; move the
 * whole head with head.position.y (that is what AbeCharacter.setHeadHeight does).
 */
import * as THREE from 'three';

export const HEAD_FRONT_URL = new URL('../assets/abe_cardboard_front.jpg', import.meta.url).href;
export const HEAD_BACK_URL  = new URL('../assets/abe_cardboard_back.jpg',  import.meta.url).href;
/** Silhouette in frame-height units: y 0 = neck cut, 1 = top of hair, x centred. */
export const HEAD_OUTLINE = {"aspect":0.6828193832599119,"outline":[[0.0753,0.9692],[0.0639,0.9692],[0.0207,0.9797],[0.0066,0.9797],[0.0004,0.9824],[-0.0163,0.9797],[-0.0577,0.9789],[-0.1035,0.9674],[-0.1308,0.9551],[-0.1485,0.9524],[-0.1608,0.9454],[-0.1687,0.9436],[-0.1925,0.926],[-0.1996,0.9242],[-0.2057,0.9181],[-0.2145,0.9137],[-0.2401,0.8925],[-0.2445,0.8855],[-0.2621,0.8696],[-0.2727,0.8485],[-0.2841,0.8379],[-0.2868,0.8282],[-0.3,0.807],[-0.307,0.785],[-0.315,0.7718],[-0.315,0.763],[-0.3194,0.7524],[-0.3211,0.7339],[-0.322,0.6837],[-0.3194,0.674],[-0.3194,0.6537],[-0.3159,0.6449],[-0.3159,0.6115],[-0.3176,0.6035],[-0.3159,0.578],[-0.3088,0.5542],[-0.307,0.5154],[-0.315,0.504],[-0.3176,0.496],[-0.3141,0.4749],[-0.3079,0.4511],[-0.2868,0.4],[-0.2736,0.3595],[-0.2692,0.3392],[-0.2559,0.326],[-0.2366,0.3198],[-0.2269,0.2881],[-0.2181,0.2687],[-0.2048,0.2467],[-0.1767,0.2106],[-0.1714,0.1648],[-0.1714,0.1348],[-0.1687,0.1339],[-0.1687,0.0097],[0.1626,0.0097],[0.1626,0.1339],[0.1643,0.1348],[0.1652,0.1683],[0.1705,0.2062],[0.1828,0.2573],[0.1952,0.2811],[0.211,0.3286],[0.2154,0.3339],[0.2313,0.3348],[0.2445,0.3304],[0.2515,0.3313],[0.2665,0.3392],[0.2762,0.3489],[0.2921,0.3824],[0.3079,0.43],[0.3229,0.4652],[0.3264,0.5013],[0.3229,0.5145],[0.3106,0.5304],[0.3106,0.5559],[0.3141,0.563],[0.3141,0.5815],[0.3176,0.5974],[0.3167,0.6564],[0.3203,0.6907],[0.3247,0.7031],[0.3211,0.7145],[0.3211,0.748],[0.3115,0.7718],[0.3097,0.7877],[0.3026,0.8009],[0.2921,0.8115],[0.2833,0.8326],[0.2639,0.8581],[0.2604,0.867],[0.2498,0.8793],[0.2419,0.8846],[0.2401,0.8899],[0.2216,0.9093],[0.2013,0.9145],[0.1881,0.9242],[0.1643,0.9339],[0.1537,0.9427],[0.1352,0.9471],[0.1211,0.9542],[0.1035,0.9568],[0.0982,0.9612]]};

export function createCardboardHead(opts = {}) {
  const { outline = HEAD_OUTLINE.outline, aspect = HEAD_OUTLINE.aspect, height = 0.51, thickness = 0.014, name = 'CardboardHead', sink = 0.057 } = opts;
  const tex = t => { if (typeof t === 'string') t = new THREE.TextureLoader().load(t); if (t) { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; } return t; };
  const front = tex(opts.front ?? HEAD_FRONT_URL), back = tex(opts.back ?? HEAD_BACK_URL);
  const tz = thickness / height;
  const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
  // photos are unlit and not tone-mapped so they keep their true colours
  const mats = {
    front: new THREE.MeshBasicMaterial({ map: front, toneMapped: false }),
    back:  new THREE.MeshBasicMaterial({ map: back, toneMapped: false, side: THREE.BackSide }),
    edge:  new THREE.MeshStandardMaterial({ color: '#050505', roughness: 0.9 }),
  };
  const group = new THREE.Group(); group.name = name;
  const inner = new THREE.Group(); inner.position.y = -sink / height; group.add(inner);
  const add = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; inner.add(m); return m; };
  const ext = new THREE.ExtrudeGeometry(shape, { depth: 1, bevelEnabled: false, curveSegments: 2 });
  ext.scale(1, 1, tz); ext.translate(0, 0, -tz / 2);
  add(ext, mats.edge);
  const face = (mat, z, flip) => {
    const geo = new THREE.ShapeGeometry(shape, 2), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) / aspect + 0.5; uv.setXY(i, flip ? 1 - u : u, p.getY(i)); }
    geo.translate(0, 0, z); const m = add(geo, mat); m.receiveShadow = false; return m;
  };
  face(mats.front, tz / 2 + 0.002, false);
  face(mats.back, -tz / 2 - 0.002, true);
  group.scale.setScalar(height);
  group.userData = { cardboardHead: true, materials: mats };
  return group;
}

