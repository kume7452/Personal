/* 共用工具：幾何合併、調色、貼圖 */
const T = THREE, PI = Math.PI, rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const $ = id => document.getElementById(id);
let seed = 7; const sr = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
const mat4 = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz));
const G = {
  box: new T.BoxGeometry(1, 1, 1), sph: new T.SphereGeometry(1, 16, 12), sphL: new T.SphereGeometry(1, 8, 6), sphH: new T.SphereGeometry(1, 28, 20),
  cyl: new T.CylinderGeometry(1, 1, 1, 12), cylL: new T.CylinderGeometry(1, 1, 1, 6), cone: new T.ConeGeometry(1, 1, 12),
  dome: new T.SphereGeometry(1, 20, 10, 0, PI * 2, 0, PI / 2), tor: (r, t, a = PI * 2, s = 20) => new T.TorusGeometry(r, t, 8, s, a),
  cap: (r, l) => new T.CapsuleGeometry(r, l, 4, 10), taper: (a, b, h, s = 12) => new T.CylinderGeometry(a, b, h, s)
};
/* 把很多小零件合併成一個 mesh，手機才跑得順 */
class Batch {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.m = new T.Matrix4(); }
  at(m) { this.m = m || new T.Matrix4(); return this; }
  add(geo, color, m) {
    const M = m ? this.m.clone().multiply(m) : this.m, N = new T.Matrix3().getNormalMatrix(M), P = geo.attributes.position, Q = geo.attributes.normal, o = this.p.length / 3, v = new T.Vector3(), c = new T.Color(color);
    for (let k = 0; k < P.count; k++) {
      v.fromBufferAttribute(P, k).applyMatrix4(M); this.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(Q, k).applyMatrix3(N).normalize(); this.n.push(v.x, v.y, v.z); this.c.push(c.r, c.g, c.b);
    }
    if (geo.index) for (let k = 0; k < geo.index.count; k++) this.i.push(o + geo.index.getX(k)); else for (let k = 0; k < P.count; k++) this.i.push(o + k);
    return this;
  }
  mesh(mat, cast = true, recv = true) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i);
    const m = new T.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = recv; return m;
  }
}
const MAT = {
  world: new T.MeshLambertMaterial({ vertexColors: true }),
  glow: new T.MeshBasicMaterial({ vertexColors: true, fog: true }),
  doll: new T.MeshStandardMaterial({ vertexColors: true, roughness: .72, side: T.DoubleSide }),
  shiny: new T.MeshStandardMaterial({ vertexColors: true, roughness: .3, metalness: .15 })
};
/* 角色自帶一點暖光，夜裡膚色才不會發灰 */
const warm = m => { m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(.26,.19,.13);'); }; return m; }; warm(MAT.doll);
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const glowTex = canvasTex(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.75)'); g.addColorStop(.45, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
function glowPoints(list, size, opacity = 1) { // list: [x,y,z,color]
  const g = new T.BufferGeometry(), p = [], c = [];
  list.forEach(a => { p.push(a[0], a[1], a[2]); const k = new T.Color(a[3]); c.push(k.r, k.g, k.b); });
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  return new T.Points(g, new T.PointsMaterial({ size, map: glowTex, vertexColors: true, transparent: true, opacity, blending: T.AdditiveBlending, depthWrite: false }));
}
function dispose(o) { o.traverse(k => { if (k.geometry && !Object.values(G).includes(k.geometry)) k.geometry.dispose(); if (k.material && k.material.map && k.userData.own) { k.material.map.dispose(); k.material.dispose(); } }); if (o.parent) o.parent.remove(o); }
