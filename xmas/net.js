/* 公開版多人連線：經公用訊息中繼站（MQTT）同步，內容先用村莊代碼加密 */
const VillageNet = {
  code: (/^#r-([a-z0-9]{12,40})$/.exec(location.hash) || [])[1] || '', get secret() { return !!this.code; },
  hosts: window.__brokers || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt'],
  newCode() { return [...crypto.getRandomValues(new Uint8Array(20))].map(b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join(''); },
  async open() {
    if (!window.mqtt || !crypto.subtle) return null; const E = new TextEncoder(), seedStr = 'aurora-xmas-village|' + (this.code || 'plaza'), h = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', E.encode(s)));
    const key = await crypto.subtle.importKey('raw', await h('key|' + seedStr), 'AES-GCM', false, ['encrypt', 'decrypt']), top = 'axv26/' + [...(await h('topic|' + seedStr)).slice(0, 12)].map(b => b.toString(16).padStart(2, '0')).join('') + '/', me = this.newCode(), map = new Map(); let cb = null, state = {}, n = 0, lastFull = '', fullAt = 0;
    const tell = ch => cb && cb(Object.assign({ left: [], peers: [...map.values()] }, ch)), gone = id => { const p = map.get(id); if (p) { map.delete(id); tell({ left: [p] }); } };
    const got = async (t, buf) => {
      const id = t.slice(top.length); if (id === me || !/^[a-z0-9]{20}$/.test(id)) return; if (!buf.length) return; if (buf.length > 4096) return;
      try { const d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12), additionalData: E.encode(id) }, key, buf.slice(12)))); let p = map.get(id); if (d.bye) return gone(id); if (!p && (!d.a || map.size >= 40)) return; if (p && !(d.q > p.q)) return; map.set(id, { peer: id, kind: 'viewer', sameTab: false, q: d.q, at: Date.now(), presence: Object.assign({}, p && p.presence, d) }); tell({}); } catch (e) { }
    };
    const cl = this.hosts.map(u => { const c = mqtt.connect(u, { clientId: 'axv' + me.slice(0, 14) + Math.floor(Math.random() * 99), clean: true, keepalive: 30, reconnectPeriod: 4000, connectTimeout: 9000 }); c.on('connect', () => { c.subscribe(top + '+', { qos: 0 }); fullAt = 0; }); c.on('message', got); c.on('error', () => { }); return c; });
    const send = async o => { o.q = Date.now() * 10 + (n = (n + 1) % 10); const iv = crypto.getRandomValues(new Uint8Array(12)), b = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: E.encode(me) }, key, E.encode(JSON.stringify(o)))), m = new Uint8Array(12 + b.length); m.set(iv); m.set(b, 12); cl.forEach(c => { if (c.connected) c.publish(top + me, mqtt.Buffer ? mqtt.Buffer.from(m) : m, { qos: 0 }); }); };
    const push = force => { if (!state.a) return; const { p, ...rest } = state, k = JSON.stringify(rest), t = Date.now(); if (force || k !== lastFull || t - fullAt > 3500) { lastFull = k; fullAt = t; send({ ...state }); } else send({ p }); };
    setInterval(() => { const t = Date.now(); for (const [id, p] of map) if (t - p.at > 13000) gone(id); if (t - fullAt > 3500) push(true); }, 1000); addEventListener('pagehide', () => send({ bye: 1 }));
    return { presence: async s => { state = s; push(); }, onPeers: f => { cb = f; }, connected: () => cl.some(c => c.connected), count: () => map.size + 1, status: () => cl.map(c => c.connected ? 1 : 0).join('') };
  }
};
