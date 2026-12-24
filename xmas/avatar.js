/* 人偶：全部以數字描述，方便存檔與多人同步 */
const SKIN = ['#ffe6d6', '#ffd9bf', '#f6c5a2', '#e8ab80', '#cf8c5f', '#a86a43', '#7a4a30', '#b9d9c0'];
const HAIR = ['#2a1d1a', '#5a3524', '#8f5a32', '#c98a45', '#f0cd85', '#f5efe6', '#b23a2c', '#e77f9b', '#7d5bb0', '#3f78b8', '#3f8f78', '#8d93a3'];
const CLOTH = ['#c9213c', '#1f6b4c', '#f6efe4', '#e9b440', '#2f5fa8', '#e98aa5', '#7c4fa0', '#e8743b', '#38a3a5', '#3b3a4a', '#8a5a3a', '#a9d6e5'];
const EYEC = ['#5b3420', '#2f2624', '#2f6fb5', '#2f8a5f', '#7d58b5', '#c08a2e', '#b23a48', '#6d7f8f'];
const S = (k, l, tab, a, b, d) => ({ k, l, tab, t: 's', a, b, d }), O = (k, l, tab, o, d = 0) => ({ k, l, tab, t: 'o', o, a: 0, b: o.length - 1, d }), C = (k, l, tab, o, d = 0) => ({ k, l, tab, t: 'c', o, a: 0, b: o.length - 1, d });
const TABS = ['臉型', '眼眉', '口鼻', '頭髮', '服裝', '配件', '身形'];
const FIELDS = [
  C('skin', '膚色', 0, SKIN, 1), S('fw', '臉寬', 0, .82, 1.22, 1), S('fh', '臉長', 0, .82, 1.2, .96), S('cheek', '臉頰肉', 0, 0, 1, .45), S('jaw', '下巴收窄', 0, 0, 1, .35), S('chin', '下巴突出', 0, 0, 1, .15),
  O('eye', '眼型', 1, ['圓亮', '杏眼', '豆豆', '笑眼', '貓眼', '睏眼']), C('eyec', '瞳色', 1, EYEC), S('es', '眼睛大小', 1, .55, 1.5, 1), S('ex', '眼距', 1, 0, 1, .45), S('ey', '眼睛高低', 1, 0, 1, .5), S('et', '眼尾角度', 1, -1, 1, 0),
  O('brow', '眉型', 1, ['細眉', '粗眉', '短眉', '無眉']), S('by', '眉毛高低', 1, 0, 1, .5), S('bt', '眉毛角度', 1, -1, 1, 0),
  O('mouth', '嘴型', 2, ['微笑', '大笑', '貓嘴', '嘟嘴', '吐舌', '抿嘴']), S('mw', '嘴巴寬度', 2, .55, 1.6, 1), S('my', '嘴巴高低', 2, 0, 1, .5), S('ns', '鼻子大小', 2, 0, 1, .35), S('ny', '鼻子高低', 2, 0, 1, .5), O('nc', '鼻子', 2, ['自然', '馴鹿紅鼻', '紅蘿蔔']),
  O('mk', '臉妝', 2, ['腮紅', '素顏', '雀斑', '星星彩繪', '雪花彩繪']), O('bd', '鬍子', 2, ['無', '聖誕大鬍', '翹鬍子', '落腮鬍']),
  O('hair', '髮型', 3, ['妹妹頭', '俐落短髮', '長直髮', '馬尾', '雙馬尾', '丸子頭', '蓬蓬捲', '雙辮子', '旁分', '光頭']), C('hairc', '髮色', 3, HAIR, 1),
  O('fit', '款式', 4, ['聖誕大衣', '羽絨外套', '精靈裝', '圖騰毛衣', '斗篷禮服']), C('c1', '主色', 4, CLOTH, 0), C('c2', '配色', 4, CLOTH, 2), C('pc', '褲襪', 4, CLOTH, 9), C('bc', '靴子', 4, CLOTH, 10),
  O('hat', '帽子', 5, ['聖誕帽', '毛線帽', '鹿角', '精靈帽', '耳罩', '星星髮箍', '禮帽', '不戴']), C('hatc', '帽子顏色', 5, CLOTH, 0), O('gl', '眼鏡', 5, ['無', '圓框', '墨鏡', '愛心']), O('sf', '圍巾', 5, ['無', '有']), C('sfc', '圍巾顏色', 5, CLOTH, 1), O('bag', '背飾', 5, ['無', '禮物袋', '天使翅膀', '小熊背包']),
  S('h', '身高', 6, .78, 1.2, 1), S('fat', '圓潤度', 6, .8, 1.4, 1), S('hd', '頭身比', 6, .85, 1.2, 1)
];
const defLook = () => Object.fromEntries(FIELDS.map(f => [f.k, f.d]));
const encLook = a => FIELDS.map(f => +(+a[f.k]).toFixed(2));
const decLook = arr => Object.fromEntries(FIELDS.map((f, i) => { let v = Array.isArray(arr) ? +arr[i] : NaN; if (!isFinite(v)) v = f.d; v = clamp(v, f.a, f.b); return [f.k, f.t === 's' ? v : Math.round(v)]; }));
function randLook() {
  const a = {}; FIELDS.forEach(f => a[f.k] = f.t === 's' ? clamp(f.d + (rnd() + rnd() - 1) * (f.b - f.a) * .55, f.a, f.b) : Math.floor(rnd(f.o.length)));
  a.skin = Math.floor(rnd(7)); if (rnd() < .85) a.bd = 0; if (rnd() < .85) a.nc = 0; if (rnd() < .6) a.gl = 0; if (a.hair === 9 && rnd() < .8) a.hair = 0; return a;
}
/* 頭部捏形：同時作用在頭與五官貼片，五官才會跟著臉走 */
function mold(v, a) {
  const x = v.x, y = v.y, z = v.z, t = clamp(-y, 0, 1), s = t * t * (3 - 2 * t);
  const g = (cx, cy, cz, w) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2) / w);
  const ck = a.cheek * .3 * (g(.62, -.34, .68, .16) + g(-.62, -.34, .68, .16)), ch = a.chin * .22 * g(0, -.82, .55, .1), k = 1 + ck + ch;
  v.set(x * k * a.fw * (1 - s * a.jaw * .52), y * k * a.fh, z * k * (1 - s * a.jaw * .14)); return v;
}
function moldGeo(g, a, r = 1) { g = g.clone(); const P = g.attributes.position, v = new T.Vector3(); for (let i = 0; i < P.count; i++) { mold(v.fromBufferAttribute(P, i), a).multiplyScalar(r); P.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
const headBase = new T.SphereGeometry(1, 36, 26), faceBase = new T.SphereGeometry(1, 30, 26, PI / 2 - 1.1, 2.2, PI / 2 - .95, 1.9);
const eyePos = a => ({ x: 62 + a.ex * 46, y: 222 + a.ey * 76 }), mouthY = a => 352 + a.my * 46;
function drawFace(c, a, shut) {
  c.clearRect(0, 0, 512, 512); c.lineCap = c.lineJoin = 'round';
  const E = eyePos(a), my = mouthY(a), sc = a.es, skin = new T.Color(SKIN[a.skin]), dark = '#' + skin.clone().multiplyScalar(.45).getHexString();
  const each = f => [-1, 1].forEach(s => { c.save(); c.translate(256 + s * E.x, E.y); c.scale(s, 1); f(s); c.restore(); });
  if (a.mk !== 1) { each(() => { const g = c.createRadialGradient(26, 70, 2, 26, 70, 40); g.addColorStop(0, 'rgba(244,96,108,.5)'); g.addColorStop(1, 'rgba(244,96,108,0)'); c.fillStyle = g; c.fillRect(-30, 20, 120, 100); }); }
  if (a.mk === 2) each(() => { c.fillStyle = dark; c.globalAlpha = .45; [[4, 62], [18, 56], [32, 64], [12, 74], [26, 76]].forEach(p => { c.beginPath(); c.arc(p[0], p[1], 3.4, 0, 7); c.fill(); }); });
  if (a.mk === 3) { c.fillStyle = '#ffc93c'; star(c, 256 + E.x + 34, E.y + 66, 20); c.fillStyle = '#c9213c'; star(c, 256 + E.x + 62, E.y + 46, 10); }
  if (a.mk === 4) { c.strokeStyle = '#6fc3ea'; c.lineWidth = 5; c.save(); c.translate(256 - E.x - 34, E.y + 66); for (let i = 0; i < 6; i++) { c.rotate(PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -22); c.moveTo(-6, -18); c.lineTo(0, -12); c.lineTo(6, -18); c.stroke(); } c.restore(); }
  each(() => {
    c.save(); c.rotate(-a.et * .35); c.scale(sc, sc); const ink = '#2a1a1c', st = a.eye;
    if (shut || st === 3) { c.strokeStyle = ink; c.lineWidth = 9; c.beginPath(); shut && st !== 3 ? c.arc(0, -10, 28, .35, PI - .35) : c.arc(0, 20, 28, PI + .35, -.35); c.stroke(); c.restore(); return; }
    if (st === 2) { c.fillStyle = ink; c.beginPath(); c.ellipse(0, 0, 17, 22, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-5, -8, 6, 0, 7); c.fill(); c.restore(); return; }
    const w = [36, 40, 0, 0, 38, 38][st], h = [45, 33, 0, 0, 35, 38][st];
    const path = () => { c.beginPath(); if (st === 0 || st === 5) c.ellipse(0, 0, w, h, 0, 0, 7); else { c.moveTo(-w, 6); c.quadraticCurveTo(-4, -h * 1.7, w + 4, -8); c.quadraticCurveTo(6, h * 1.6, -w, 6); } c.closePath(); };
    path(); c.fillStyle = '#fff'; c.fill(); c.save(); path(); c.clip();
    const ec = EYEC[a.eyec], g = c.createLinearGradient(0, -34, 0, 38); g.addColorStop(0, '#1d1218'); g.addColorStop(.45, ec); g.addColorStop(1, '#' + new T.Color(ec).lerp(new T.Color('#ffffff'), .45).getHexString());
    c.fillStyle = g; c.beginPath(); c.ellipse(-2, 3, 27, 34, 0, 0, 7); c.fill(); c.fillStyle = '#160d10'; c.beginPath(); c.ellipse(-2, 3, st === 4 ? 6 : 13, st === 4 ? 26 : 17, 0, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-12, -12, 10, 12, 0, 0, 7); c.fill(); c.globalAlpha = .8; c.beginPath(); c.arc(9, 17, 5.5, 0, 7); c.fill(); c.globalAlpha = 1;
    if (st === 5) { c.fillStyle = SKIN[a.skin]; c.fillRect(-50, -60, 100, 56); } c.restore();
    c.strokeStyle = ink; c.lineWidth = 8; c.beginPath();
    if (st === 5) { c.moveTo(-w, -4); c.lineTo(w, -4); } else if (st === 0) c.ellipse(0, 0, w, h, 0, PI + .25, -.12); else { c.moveTo(-w, 6); c.quadraticCurveTo(-4, -h * 1.7, w + 4, -8); } c.stroke();
    c.lineWidth = 6; c.beginPath(); c.moveTo(w - 1, st === 5 ? -4 : -10); c.lineTo(w + 11, st === 5 ? -14 : -24); c.stroke(); c.restore();
  });
  if (a.brow !== 3) each(() => { c.translate(0, -62 * Math.max(.8, sc) - 4 + (a.by - .5) * -34); c.rotate(-a.bt * .45); c.strokeStyle = a.hair === 9 ? dark : '#' + new T.Color(HAIR[a.hairc]).multiplyScalar(.72).getHexString(); c.lineWidth = [8, 17, 14][a.brow]; const w = [30, 32, 14][a.brow]; c.beginPath(); c.moveTo(-w, 5); c.quadraticCurveTo(0, -9, w, 3); c.stroke(); });
  c.save(); c.translate(256, my); c.scale(a.mw, 1); c.strokeStyle = '#6d2630'; c.lineWidth = 7; c.beginPath();
  const m = a.mouth;
  if (m === 0) { c.arc(0, -24, 34, .55, PI - .55); c.stroke(); }
  if (m === 1 || m === 4) { c.moveTo(-32, -8); c.quadraticCurveTo(0, -2, 32, -8); c.quadraticCurveTo(26, 34, 0, 34); c.quadraticCurveTo(-26, 34, -32, -8); c.fillStyle = '#7c1f31'; c.fill(); c.save(); c.clip(); c.fillStyle = '#ff8595'; c.beginPath(); c.ellipse(0, 32, 20, 14, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; if (m === 1) c.fillRect(-30, -10, 60, 11); c.restore(); c.stroke(); if (m === 4) { c.fillStyle = '#ff8595'; c.beginPath(); c.ellipse(6, 34, 13, 19, 0, 0, 7); c.fill(); } }
  if (m === 2) { c.arc(-14, -8, 14, .1, PI - .1); c.stroke(); c.beginPath(); c.arc(14, -8, 14, .1, PI - .1); c.stroke(); }
  if (m === 3) { c.fillStyle = '#c84a5c'; c.ellipse(0, 0, 11, 13, 0, 0, 7); c.fill(); c.stroke(); }
  if (m === 5) { c.moveTo(-22, 0); c.lineTo(22, 0); c.stroke(); }
  c.restore();
}
function star(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .45 : r, w = i * PI / 5 - PI / 2; c.lineTo(x + Math.cos(w) * q, y + Math.sin(w) * q); } c.closePath(); c.fill(); }
/* 頭髮：依方位角決定覆蓋到多低的殼 */
function hairShell(lim, thick, clump) {
  const A = 72, R = 14, p = [], ix = [];
  for (let i = 0; i <= A; i++) for (let j = 0; j <= R; j++) { const az = i / A * PI * 2 - PI, t = j / R, th = t * lim(az), r = thick * (1 + clump * Math.sin(az * 14) * t * t) - (t > .93 ? (thick - 1) * .7 : 0); p.push(Math.sin(az) * Math.sin(th) * r, Math.cos(th) * r, Math.cos(az) * Math.sin(th) * r); }
  for (let i = 0; i < A; i++) for (let j = 0; j < R; j++) { const o = i * (R + 1) + j; ix.push(o, o + 1, o + R + 1, o + 1, o + R + 2, o + R + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const mix3 = (az, f, s, b) => { const q = Math.abs(az) / PI; return q < .3 ? f : q < .42 ? lerp(f, s, (q - .3) / .12) : lerp(s, b, clamp((q - .42) / .3, 0, 1)); };
const HAIRS = [
  az => PI * (mix3(az, .355, .7, .76) + .008 * Math.sin(az * 18)), az => PI * (mix3(az, .29, .46, .6) + .035 * Math.abs(Math.sin(az * 7))), az => PI * (mix3(az, .33, .66, .78) + .03 * Math.abs(Math.sin(az * 4 + .8))),
  az => PI * (mix3(az, .29, .48, .56) + .03 * Math.sin(az * 3)), az => PI * (mix3(az, .35, .5, .58) + .014 * Math.sin(az * 16)), az => PI * (mix3(az, .3, .47, .55) + .03 * Math.cos(az * 5)),
  az => PI * mix3(az, .3, .6, .7), az => PI * (mix3(az, .34, .52, .6) + .02 * Math.sin(az * 12)), az => PI * (mix3(az, .3, .54, .64) + .085 * Math.sin(az * 1.6 + .5) * (Math.abs(az) < 1 ? 1 : 0)), null
];
function hatPlush(b, col, trim, pts, r0) { pts.forEach((p, i) => { const r = r0 * (1 - i / pts.length * .82); b.add(G.sph, col, mat4(p[0], p[1], p[2], 0, 0, 0, r, r * .92, r)); }); const l = pts[pts.length - 1]; if (trim) b.add(G.sph, trim, mat4(l[0], l[1] - .02, l[2], 0, 0, 0, .2)); }
class Doll {
  constructor(look, res = 256) {
    this.res = res; this.g = new T.Group(); this.in = new T.Group(); this.g.add(this.in); this.t = rnd(10); this.blink = rnd(1, 4); this.emote = null; this.speed = 0; this.mode = 'walk'; this.build(look);
  }
  build(a) {
    this.look = a; if (this.tex) this.tex.forEach(x => x.dispose()); [...this.in.children].forEach(dispose); const skin = SKIN[a.skin], c1 = CLOTH[a.c1], c2 = CLOTH[a.c2], pc = CLOTH[a.pc], bc = CLOTH[a.bc], hc = HAIR[a.hairc], f = a.fat, fur = '#fffaf2';
    const part = (x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); this.in.add(g); return g; };
    // 身體
    const body = this.body = part(0, 0, 0), b = new Batch(); const long = a.fit === 0 || a.fit === 4;
    const pr = a.fit === 1 ? [[0, .37], [.2, .37], [.245, .43], [.215, .49], [.255, .56], [.22, .63], [.235, .7], [.18, .78], [.1, .86], [0, .87]] : long ? [[0, .27], [.29, .27], [.285, .33], [.225, .5], [.195, .62], [.19, .72], [.15, .82], [.08, .87], [0, .88]] : [[0, .37], [.2, .37], [.225, .42], [.205, .58], [.195, .7], [.15, .82], [.08, .87], [0, .88]];
    b.add(new T.LatheGeometry(pr.map(p => new T.Vector2(p[0], p[1])), 26), c1, mat4(0, 0, 0, 0, 0, 0, f, 1, f * .94));
    const ring = (r, t, y, c) => b.add(G.tor(r, t), c, mat4(0, y, 0, PI / 2, 0, 0, f, f * .94, 1));
    if (a.fit === 0) { ring(.285, .042, .3, fur); ring(.2, .026, .56, '#2b2226'); b.add(G.box, '#e9b440', mat4(0, .56, .205 * f, 0, 0, 0, .085, .07, .03)); ring(.1, .05, .84, fur); [.43, .68].forEach(y => b.add(G.sphL, c2, mat4(0, y, (y < .5 ? .255 : .19) * f, 0, 0, 0, .022))); }
    if (a.fit === 1) { [.49, .63].forEach(y => ring(.213, .008, y, c2)); b.add(G.box, c2, mat4(0, .6, .222 * f, -.05, 0, 0, .022, .42, .03)); ring(.105, .055, .84, c2); }
    if (a.fit === 2) { for (let i = 0; i < 9; i++) { const w = i / 9 * PI * 2; b.add(G.cone, c2, mat4(Math.sin(w) * .15 * f, .77, Math.cos(w) * .15 * f, PI - .45 * Math.cos(w), 0, .45 * Math.sin(w), .065, .13, .03)); b.add(G.cone, c1, mat4(Math.sin(w) * .21 * f, .36, Math.cos(w) * .2 * f, PI, 0, 0, .075, .11, .04)); b.add(G.sphL, '#e9b440', mat4(Math.sin(w) * .185 * f, .7, Math.cos(w) * .18 * f, 0, 0, 0, .017)); } ring(.205, .024, .52, '#5a3524'); }
    if (a.fit === 3) { ring(.21, .024, .4, c2); ring(.1, .042, .85, c2);[.52, .66].forEach(y => ring(.198, .008, y, c2)); for (let i = 0; i < 14; i++) { const w = i / 14 * PI * 2; b.add(G.box, c2, mat4(Math.sin(w) * .2 * f, .59, Math.cos(w) * .19 * f, 0, w, PI / 4, .034, .034, .012)); } }
    if (a.fit === 4) { b.add(new T.LatheGeometry([[.09, .87], [.2, .8], [.27, .62], [.31, .48]].map(p => new T.Vector2(p[0], p[1])), 26), c2, mat4(0, 0, 0, 0, 0, 0, f, 1, f)); ring(.31, .03, .48, fur); ring(.1, .05, .85, fur); ring(.288, .022, .29, c2); b.add(G.sphL, '#e9b440', mat4(0, .78, .22 * f, 0, 0, 0, .035)); }
    if (a.sf) { const s = CLOTH[a.sfc]; b.add(G.tor(.135, .056), s, mat4(0, .87, .01, PI / 2 + .1, 0, 0)); b.add(G.box, s, mat4(.09, .7, .215 * f, -.12, 0, .1, .085, .28, .035)); b.add(G.box, fur, mat4(.098, .6, .23 * f, -.12, 0, .1, .088, .03, .037)); }
    if (a.bag === 1) { b.add(G.sph, '#a8713f', mat4(0, .62, -.3 * f, 0, 0, 0, .23, .26, .19)); b.add(G.taper(.09, .05, .1), '#a8713f', mat4(0, .9, -.3 * f)); b.add(G.box, '#c9213c', mat4(.08, .92, -.3 * f, .3, .4, .2, .11)); }
    if (a.bag === 2) [-1, 1].forEach(s => { for (let i = 0; i < 4; i++) b.add(G.sph, '#ffffff', mat4(s * (.13 + i * .075), .74 + i * .045, -.22 * f, 0, 0, s * (-.9 - i * .18), .07, .2 - i * .02, .03)); });
    if (a.bag === 3) { b.add(G.sph, '#a8713f', mat4(0, .6, -.27 * f, 0, 0, 0, .14, .16, .11)); b.add(G.sph, '#a8713f', mat4(0, .8, -.27 * f, 0, 0, 0, .115));[-1, 1].forEach(s => { b.add(G.sph, '#a8713f', mat4(s * .08, .89, -.27 * f, 0, 0, 0, .04)); b.add(G.sphL, '#221', mat4(s * .04, .82, -.375 * f, 0, 0, 0, .014)); }); }
    body.add(b.mesh(MAT.doll));
    // 手腳
    const limb = (x, y, fn) => { const g = part(x, y, 0), k = new Batch(); fn(k); g.add(k.mesh(MAT.doll)); return g; };
    const arm = s => limb(s * .185 * f, .77, k => { const r = a.fit === 1 ? .078 : .062; k.add(G.cap(r, .2), a.fit === 4 ? c2 : c1, mat4(0, -.13, 0)); k.add(G.tor(r * .92, .024), a.fit === 0 || a.fit === 4 ? fur : c2, mat4(0, -.255, 0, PI / 2)); k.add(G.sph, a.fit === 2 ? skin : c2 === c1 ? fur : c2, mat4(0, -.315, .005, 0, 0, 0, .066, .072, .06)); k.add(G.sphL, a.fit === 2 ? skin : c2 === c1 ? fur : c2, mat4(-s * .05, -.3, .03, 0, 0, 0, .028)); });
    this.aL = arm(-1); this.aR = arm(1);
    const leg = s => limb(s * .095 * Math.sqrt(f), .4, k => { k.add(G.cap(.07, .2), pc, mat4(0, -.13, 0)); k.add(G.taper(.085, .08, .15), bc, mat4(0, -.27, 0)); k.add(G.sph, bc, mat4(0, -.335, .035, 0, 0, 0, .085, .066, .125)); k.add(G.tor(.08, .024), a.fit === 2 ? '#e9b440' : fur, mat4(0, -.195, 0, PI / 2)); if (a.fit === 2) k.add(G.sphL, '#e9b440', mat4(0, -.29, .17, 0, 0, 0, .026)); });
    this.lL = leg(-1); this.lR = leg(1);
    // 頭
    const head = this.head = part(0, .84, 0), hg = new T.Group(); this.hg = hg; head.add(hg); hg.scale.setScalar(.36 * a.hd); hg.position.y = .31 * a.hd;
    const h = new Batch(); h.add(moldGeo(headBase, a), skin); const at = (x, y, z) => mold(new T.Vector3(x, y, z).normalize(), a), sc2 = '#' + new T.Color(skin).multiplyScalar(.93).getHexString();
    [-1, 1].forEach(s => { if (a.fit === 2) h.add(G.cone, skin, mat4(s * 1.12 * a.fw, .05, -.02, 0, 0, -s * 1.15, .15, .5, .09)); h.add(G.sph, skin, mat4(s * .99 * a.fw, -.08, 0, 0, 0, 0, .1, .17, .13)); h.add(G.sphL, sc2, mat4(s * 1.05 * a.fw, -.08, .05, 0, 0, 0, .05, .1, .07)); });
    const n = at(0, -.16 - (a.ny - .5) * .3 + .02, 1), ns = .05 + a.ns * .1;
    if (a.nc === 2) h.add(G.cone, '#f07a2c', mat4(n.x, n.y, n.z + .18, PI / 2, 0, 0, .08 + a.ns * .05, .5, .08 + a.ns * .05)); else h.add(G.sph, a.nc ? '#e2263c' : sc2, mat4(n.x, n.y, n.z, 0, 0, 0, a.nc ? ns * 1.5 : ns, a.nc ? ns * 1.4 : ns * .8, a.nc ? ns * 1.3 : ns * .9));
    // 頭髮
    const lim = HAIRS[a.hair], sx = a.fw, sy = Math.max(.94, a.fh);
    if (lim) h.add(hairShell(lim, a.hair === 6 ? 1.12 : 1.09, a.hair === 1 ? .03 : .012), hc, mat4(0, 0, 0, 0, 0, 0, sx, sy, 1.02));
    if (a.hair === 2) { h.add(G.sph, hc, mat4(0, -.72, -.42, .1, 0, 0, .95 * sx, 1.15, .5));[-1, 1].forEach(s => h.add(G.sph, hc, mat4(s * .88 * sx, -.62, .1, 0, 0, s * .08, .19, .75, .26))); }
    if (a.hair === 3) { h.add(G.tor(.2, .07), c1, mat4(0, .55, -.98, .5)); h.add(G.sph, hc, mat4(0, .2, -1.25, .3, 0, 0, .34, .62, .3)); h.add(G.sph, hc, mat4(0, -.4, -1.28, -.1, 0, 0, .25, .6, .22)); }
    if (a.hair === 4) [-1, 1].forEach(s => { h.add(G.sph, c1, mat4(s * 1.02 * sx, .3, -.2, 0, 0, 0, .14)); h.add(G.sph, hc, mat4(s * 1.24 * sx, -.12, -.2, 0, 0, s * .3, .25, .55, .25)); h.add(G.sph, hc, mat4(s * 1.36 * sx, -.68, -.18, 0, 0, s * .05, .17, .45, .17)); });
    if (a.hair === 5) [-1, 1].forEach(s => { h.add(G.sph, hc, mat4(s * .68 * sx, .86, -.1, 0, 0, 0, .34)); h.add(G.tor(.24, .05), c1, mat4(s * .56 * sx, .66, -.08, PI / 2, s * .6, 0)); });
    if (a.hair === 6) for (let i = 0; i < 46; i++) { const y = 1 - i / 46 * 1.55, r = Math.sqrt(Math.max(0, 1 - y * y)), w = i * 2.4, z = Math.cos(w) * r; if (z > .35 && y < .5) continue; h.add(G.sphL, hc, mat4(Math.sin(w) * r * 1.16 * sx, y * 1.14 * sy, z * 1.1, 0, 0, 0, .27)); }
    if (a.hair === 7) [-1, 1].forEach(s => { for (let i = 0; i < 5; i++) h.add(G.sph, hc, mat4(s * (.92 + i * .02) * sx, -.4 - i * .25, .22 + i * .03, 0, 0, s * (i % 2 ? .4 : -.4), .18 - i * .012, .17, .16)); h.add(G.tor(.1, .05), c1, mat4(s * 1.02 * sx, -1.6, .36, PI / 2)); h.add(G.sph, hc, mat4(s * 1.02 * sx, -1.72, .37, 0, 0, 0, .1, .15, .1)); });
    // 鬍子
    const bw = a.bd === 1 ? '#fffaf2' : hc, my = -(mouthY(a) - 256) / 512 * 1.9;
    if (a.bd === 1 || a.bd === 3) for (let i = 0; i < 26; i++) { const q = (i % 13) / 12 * 2 - 1, r = i > 12 ? 1 : 0, p = at(q * .85, -.42 - .4 * (1 - q * q) - r * .12, .75 - Math.abs(q) * .35 + .1); const big = a.bd === 1; h.add(G.sphL, bw, mat4(p.x, p.y - (big ? r * .3 * (1 - q * q) : 0), p.z + (big ? .03 : -.03), 0, 0, 0, big ? .24 : .13, big ? .27 : .13, big ? .19 : .1)); }
    if (a.bd === 1 || a.bd === 2) { const p = at(0, my + .13, .95);[-1, 1].forEach(s => { h.add(G.sph, bw, mat4(p.x + s * .15, p.y, p.z + .05, 0, 0, s * -.25, .19, .09, .09)); h.add(G.sph, bw, mat4(p.x + s * .34, p.y + (a.bd === 2 ? .05 : -.05), p.z - .04, 0, 0, s * (a.bd === 2 ? .7 : -.5), .13, .055, .06)); }); }
    // 眼鏡
    if (a.gl) { const e = eyePos(a), ax = (e.x / 512) * 2.2, ay = -((e.y - 256) / 512) * 1.9; const gc = ['', '#c9973a', '#1d1a22', '#e2456b'][a.gl]; const ps = [-1, 1].map(s => at(Math.sin(ax * s), ay, Math.cos(ax))); ps.forEach((p, i) => { const s = i ? 1 : -1, m = mat4(p.x, p.y, p.z + .13, 0, s * .3, 0); if (a.gl === 1) h.add(G.tor(.27, .03), gc, m); else if (a.gl === 2) h.add(G.cyl, gc, m.clone().multiply(mat4(0, 0, 0, PI / 2, 0, 0, .29, .05, .24))); else { [-1, 1].forEach(q => h.add(G.tor(.15, .035, PI * 1.1, 12), gc, m.clone().multiply(mat4(q * .14, .06, 0, 0, 0, q < 0 ? .3 : -.45)))); [-1, 1].forEach(q => h.add(G.cylL, gc, m.clone().multiply(mat4(q * .14, -.12, 0, 0, 0, q * -.8, .035, .4, .035)))); } h.add(G.box, gc, mat4(s * .92 * a.fw, p.y, .45, 0, s * .12, 0, .03, .04, 1)); }); h.add(G.box, gc, mat4(0, ps[0].y + .03, (ps[0].z + .2), 0, 0, 0, .16, .035, .035)); }
    // 帽子
    const hk = CLOTH[a.hatc], hb = new Batch(), hx = Math.max(sx, .95) * (a.hair === 6 ? 1.12 : 1);
    if (a.hat === 0 || a.hat === 3 || a.hat === 8) {
      const m = a.hat === 8 ? '#f2bd3a' : hk; hb.add(G.dome, m, mat4(0, .4, -.05, -.12, 0, 0, 1.03 * hx, .78, 1.05));
      hatPlush(hb, m, a.hat === 3 ? '#e9b440' : fur, a.hat === 3 ? [[0, .95, -.1], [0, 1.18, -.14], [0, 1.4, -.2], [0, 1.6, -.28], [0, 1.78, -.38], [0, 1.92, -.5]] : [[.06, .95, -.12], [.2, 1.12, -.16], [.4, 1.24, -.2], [.62, 1.26, -.22], [.82, 1.18, -.22], [.98, 1.02, -.2], [1.08, .84, -.18]], .62);
      if (a.hat === 3) for (let i = 0; i < 10; i++) { const w = i / 10 * PI * 2; hb.add(G.cone, CLOTH[a.c2], mat4(Math.sin(w) * 1.05 * hx, .42, Math.cos(w) * 1.05, 0, 0, 0, .24, .34, .14)); } hb.add(G.tor(1.02, a.hat === 3 ? .09 : .17), a.hat === 3 ? CLOTH[a.c2] : fur, mat4(0, .38, -.02, PI / 2 - .1, 0, 0, hx, 1.02, 1));
    }
    if (a.hat === 1) { hb.add(G.dome, hk, mat4(0, .36, -.05, -.1, 0, 0, 1.06 * hx, .86, 1.08)); hb.add(G.tor(1.04, .14), CLOTH[a.c2], mat4(0, .4, -.02, PI / 2 - .08, 0, 0, hx, 1.02, 1.2)); hb.add(G.sph, CLOTH[a.c2], mat4(0, 1.3, -.12, 0, 0, 0, .25)); }
    if (a.hat === 2) { hb.add(G.tor(1.1, .05, PI), hk, mat4(0, 0, 0, 0, 0, 0, hx, 1.02, 1));[-1, 1].forEach(s => { const q = mat4(s * .5 * hx, .98, 0, 0, 0, -s * .35); hb.add(G.cylL, '#9a6a42', q.clone().multiply(mat4(0, .3, 0, 0, 0, 0, .06, .75, .06))); hb.add(G.cylL, '#9a6a42', q.clone().multiply(mat4(s * .17, .35, 0, 0, 0, -s * .9, .05, .42, .05))); hb.add(G.cylL, '#9a6a42', q.clone().multiply(mat4(-s * .12, .58, 0, 0, 0, s * .8, .045, .32, .045))); hb.add(G.sph, '#a8713f', mat4(s * .82 * hx, .78, 0, 0, 0, -s * .9, .13, .24, .09)); }); }
    if (a.hat === 4) { hb.add(G.tor(1.13, .06, PI), CLOTH[a.c2], mat4(0, 0, 0, 0, 0, 0, hx, 1.02, 1));[-1, 1].forEach(s => hb.add(G.sph, hk, mat4(s * 1.16 * hx, -.06, 0, 0, 0, 0, .18, .32, .32))); }
    if (a.hat === 5) { hb.add(G.tor(1.1, .05, PI), hk, mat4(0, 0, 0, 0, 0, 0, hx, 1.02, 1));[-1, 1].forEach(s => { hb.add(G.cylL, '#e9b440', mat4(s * .42, 1.2, 0, 0, 0, -s * .25, .025, .5, .025)); for (let i = 0; i < 5; i++) { const w = i / 5 * PI * 2; hb.add(G.cone, '#ffd257', mat4(s * .49 + Math.sin(w) * .12, 1.5 + Math.cos(w) * .12, 0, 0, 0, -w, .09, .2, .07)); } }); }
    if (a.hat === 6) { hb.add(G.cyl, hk, mat4(0, .68, -.05, -.1, 0, 0, 1.45 * hx, .07, 1.45)); hb.add(G.taper(.98, .88, .9, 20), hk, mat4(0, 1.12, -.1, -.1, 0, 0, hx, 1, 1)); hb.add(G.tor(.93, .07), CLOTH[a.c2], mat4(0, .8, -.06, PI / 2 - .1, 0, 0, hx, 1, 1.4)); hb.add(G.sph, '#2f8a5f', mat4(.4, .84, .84, 0, 0, .5, .2, .08, .05)); hb.add(G.sph, '#e2263c', mat4(.28, .84, .92, 0, 0, 0, .07)); }
    hg.add(h.mesh(MAT.doll)); if (hb.p.length) hg.add(hb.mesh(MAT.doll));
    // 五官貼片
    const face = moldGeo(faceBase, a, 1.012), R = this.res; this.tex = [0, 1].map(k => canvasTex(R, R, c => { c.scale(R / 512, R / 512); drawFace(c, a, k); }));
    this.face = new T.Mesh(face, warm(new T.MeshStandardMaterial({ map: this.tex[0], transparent: true, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2 }))); this.face.userData.own = true; this.face.renderOrder = 1; hg.add(this.face);
    this.in.scale.setScalar(a.h); if (this.cup) this.hold(this.cup.name);
  }
  hold(name) { if (this.cup) { this.cup.parent && this.cup.parent.remove(this.cup); this.cup = null; } if (!name) return; const b = new Batch(); b.add(G.taper(.06, .05, .11), '#c9213c', mat4()); b.add(G.sphL, '#fff', mat4(0, .06, 0, 0, 0, 0, .05, .03, .05)); this.cup = b.mesh(MAT.doll); this.cup.name = name; this.cup.position.set(0, -.36, .07); this.aR.add(this.cup); }
  play(e) { this.emote = e; this.et = 0; }
  update(dt) {
    this.t += dt; const t = this.t, sp = this.speed, A = this, w = Math.min(1, sp / 2.5);
    if (sp > .2) this.ph = (this.ph || 0) + dt * (5.5 + sp * 1.5); const ph = this.ph || 0;
    let sw = Math.sin(ph) * .75 * w, y = Math.abs(Math.cos(ph)) * .05 * w, al = [sw, .16], ar = [-sw, .16], ll = -sw, lr = sw, tilt = 0, rx = w * .08, hx = 0, hz = 0, ry = 0, ls = 0;
    if (!w) { y = Math.sin(t * 2) * .006; al = [0, .16 + Math.sin(t * 2) * .03]; ar = [0, .16 + Math.sin(t * 2) * .03]; hz = Math.sin(t * .8) * .04; }
    if (this.mode === 'skate') { const q = Math.sin(t * 3.4) * w; ll = q * .5; lr = -q * .5; ls = Math.abs(q) * .16; al = [q * .7, .55 * w + .2]; ar = [-q * .7, .55 * w + .2]; tilt = q * .1; y = .02; rx = .16 * w; }
    if (this.mode === 'sit') { ll = lr = -1.45; y = -.27; al = [-.9, .1]; ar = [-.9, .1]; rx = 0; }
    if (this.air) { ll = -.5; lr = .3; al = [-.3, 1.7]; ar = [-.3, 1.7]; }
    if (this.cup && !this.emote) ar = [-1.25 + (Math.sin(t * .7) > .93 ? -.5 : 0), .02];
    if (this.emote) {
      const e = this.emote, q = this.et += dt, dur = this.keep ? 1e9 : ({ dance: 5, spin: 2.2 }[e] || 2.6);
      if (e === 'wave') ar = [-.15, 2.5 + Math.sin(q * 11) * .35], hz = .1;
      if (e === 'heart') al = [-.1, 2.72], ar = [-.1, 2.72], hz = Math.sin(q * 5) * .08;
      if (e === 'clap') { const c = Math.abs(Math.sin(q * 9)) * .35; al = [-1.35, -.42 + c]; ar = [-1.35, -.42 + c]; y += Math.abs(Math.sin(q * 9)) * .02; }
      if (e === 'jump') { const c = Math.abs(Math.sin(q * 4.5)); y = c * .4; al = [0, 1.2 + c * 1.5]; ar = [0, 1.2 + c * 1.5]; ls = c * .4; }
      if (e === 'dance') { y = Math.abs(Math.sin(q * 6)) * .09; tilt = Math.sin(q * 6) * .13; al = [-.7, .9 + Math.sin(q * 6) * .9]; ar = [-.7, .9 - Math.sin(q * 6) * .9]; ll = Math.max(0, Math.sin(q * 6)) * -.6; lr = Math.max(0, -Math.sin(q * 6)) * -.6; ry = Math.sin(q * 3) * .5; }
      if (e === 'hug') { al = [-1.35, .35 + Math.sin(q * 3) * .06]; ar = [-1.35, .35 + Math.sin(q * 3) * .06]; hz = .15; rx = .1; }
      if (e === 'spin') { ry = q * 6; al = [0, 1.45]; ar = [0, 1.45]; y = .06; }
      if (e === 'bow') { rx = Math.sin(clamp(q / 2.2, 0, 1) * PI) * .75; al = [-.2, .2]; ar = [-.9, -.3]; }
      if (e === 'throw') { ar = [q < .18 ? 2.4 : -1.4, .3]; if (q > .4) this.emote = null; }
      if (e === 'cheek') { al = [-2.15, -.28]; ar = [-2.15, -.28]; hz = Math.sin(q * 3) * .12; }
      if (q > dur) this.emote = null;
    }
    const k = 1 - Math.pow(.0001, dt), go = (o, x, z) => { o.rotation.x += (x - o.rotation.x) * k; o.rotation.z += (z - o.rotation.z) * k; };
    go(A.aL, al[0], -al[1]); go(A.aR, ar[0], ar[1]); go(A.lL, ll, -ls); go(A.lR, lr, ls); this.in.position.y += (y - this.in.position.y) * Math.min(1, k * 1.6); this.in.rotation.set(rx, ry, tilt); this.head.rotation.set(hx - rx * .6, this.lookY || 0, hz);
    this.blink -= dt; const shut = this.blink < 0; if (this.blink < -.13) this.blink = rnd(1.8, 5); if (this.face.material.map !== this.tex[+shut]) this.face.material.map = this.tex[+shut];
  }
}
