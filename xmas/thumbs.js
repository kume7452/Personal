/* 捏臉示意圖：把每個選項套在目前的人偶上，逐格拍成小圖 */
const Thumb = {
  q: [], S: 176,
  // 每個欄位的取景：half=畫面半高、dy=相對頭部中心、a=轉角、body=看全身
  view: { eye: 'eyes', es: 'eyes', ex: 'pair', ey: 'pair', et: 'pair', brow: 'brow', by: 'pair', bt: 'pair', mouth: 'mouth', mw: 'mouth', my: 'mouth', nc: 'nose', ns: 'nose', ny: 'nose', bd: 'low', mk: 'face', gl: 'face', fw: 'face', fh: 'face', cheek: 'face', jaw: 'face', chin: 'side', hair: 'hair', hat: 'hat', fit: 'torso', h: 'tall', fat: 'full', hd: 'full', sf: 'neck', bag: 'back' },
  cams: { eyes: { half: .14, eye: 0 }, brow: { half: .13, eye: .06 }, pair: { half: .27, dy: .01 }, mouth: { half: .13, dy: -.15 }, nose: { half: .13, dy: -.05 }, low: { half: .24, dy: -.13 }, face: { half: .39, dy: -.02 }, side: { half: .43, dy: -.02, a: .95 }, hair: { half: .66, dy: -.1, a: .62 }, hat: { half: .64, dy: .15, a: .3 }, neck: { half: .36, dy: -.36 }, torso: { half: .47, y: .5, a: .3 }, full: { half: .84, y: .76 }, tall: { half: 1.12, y: .98 }, back: { half: .6, y: .78, a: 2.55 } },
  init() {
    const r = this.r = new T.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(1); r.setSize(this.S, this.S, false); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
    this.sc = new T.Scene(); this.sc.add(new T.HemisphereLight('#ffffff', '#c9b6c8', 2.1)); const d = new T.DirectionalLight('#fff0dc', 2); d.position.set(1.5, 2.5, 3); this.sc.add(d); this.cam = new T.PerspectiveCamera(18, 1, .1, 60);
  },
  clear() { this.q.length = 0; },
  add(cv, key, val, look) {
    const v = this.view[key], a = Object.assign({}, look), n = defLook(), head = !['torso', 'full', 'tall', 'neck', 'back'].includes(v); a[key] = val;
    if (key !== 'h') a.h = 1; if (key !== 'hd') a.hd = 1; if (head) { ['c2', 'pc', 'bc', 'bag', 'fat', 'sf', 'sfc'].forEach(k => a[k] = n[k]); if (a.fit !== 2) a.fit = 0; }
    if (key !== 'hat') a.hat = 7; if (['fw', 'fh', 'cheek', 'jaw', 'chin'].includes(key)) a.hair = 1; if (key !== 'gl' && head) a.gl = 0; if (['mouth', 'mw', 'my'].includes(key)) a.bd = 0; if (key === 'bag') { a.hair = a.hair === 2 ? 0 : a.hair; }
    const id = v + JSON.stringify(encLook(a)); if (cv.dataset.id === id) return; cv.dataset.id = id; this.q.push({ cv, a, v, id });
  },
  // 任意物件（雪橇、吊飾、動作）：make() 回傳要拍的物件
  obj(cv, view, make) { cv.dataset.id = Math.random(); this.q.push({ cv, id: cv.dataset.id, view, make }); return cv; },
  snap(o, c, cv) { this.sc.add(o); const D = c.half / Math.tan(9 * PI / 180), w = c.a || 0, e = c.e || 0; this.cam.position.set(Math.sin(w) * D, c.y + e * D, (c.z || 0) + Math.cos(w) * D); this.cam.lookAt(0, c.y, c.z || 0); this.r.render(this.sc, this.cam); const x = cv.getContext('2d'); x.clearRect(0, 0, this.S, this.S); x.drawImage(this.r.domElement, 0, 0); },
  step() {
    let j; do j = this.q.shift(); while (j && (!j.cv.isConnected || j.cv.dataset.id !== j.id)); if (!j) return; if (!this.r) this.init(); if (j.make) { const o = j.make(); this.snap(o, j.view, j.cv); if (o.userData.tex) o.userData.tex.forEach(x => x.dispose()); dispose(o); return; }
    const d = new Doll(j.a, 384), c = this.cams[j.v]; d.blink = 9; d.update(.6); d.in.position.y = 0; d.head.rotation.set(0, 0, 0); this.sc.add(d.g);
    const E = eyePos(j.a), one = c.eye !== undefined, X = one ? Math.sin(E.x / 512 * 2.2) * .36 * j.a.fw : 0, y = c.y ?? .84 + .31 * j.a.hd + (one ? c.eye - (E.y - 256) / 512 * 1.9 * .36 : c.dy), D = c.half / Math.tan(9 * PI / 180), w = c.a || 0; this.cam.position.set(X + Math.sin(w) * D, y, Math.cos(w) * D); this.cam.lookAt(X, y, 0); this.r.render(this.sc, this.cam);
    const x = j.cv.getContext('2d'); x.clearRect(0, 0, this.S, this.S); x.drawImage(this.r.domElement, 0, 0); d.tex.forEach(t => t.dispose()); dispose(d.g);
  }
};
