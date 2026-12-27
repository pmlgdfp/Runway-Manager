// Dados comuns das aplicacoes (rede VATSIM), para qualquer aeroporto. So para simulacao.
'use strict';
const AD = {}, AX = { LPFR: { n: 'Faro', la: 37.01440, lo: -7.96580, el: 24, pref: '28', tt: 10, h: { '28': [37.01345, -7.95904, 280], '10': [37.01722, -7.98561, 100] } }, LPPT: { n: 'Lisboa', pref: '02', tt: 12 }, LPPR: { n: 'Porto', pref: '35', tt: 12 }, LPMA: { n: 'Madeira', pref: '05', tt: 10 } };
// aeroporto do ficheiro apts.js (OurAirports): r = pista -> [latitude, longitude, rumo verdadeiro, ponta contraria, comprimento m, elevacao ft]
const aptLine = ic => { const D = window.APTS || '', i = D.indexOf('\n' + ic + '|'); return i < 0 ? '' : D.slice(i + 1, D.indexOf('\n', i + 1)); };
function setA(ic) {
  ic = String(ic || '').toUpperCase(); if (AD[ic]) return AD[ic]; const l = /^[A-Z]{4}$/.test(ic) && aptLine(ic); if (!l) return null; const f = l.split('|'), la = +f[2], lo = +f[3], A = { n: f[1], la, lo, el: +f[4], r: {}, pref: '', tt: 15, st: {} };
  for (const q of f[5].split(';')) { const v = q.split(','), n = v.map(Number); A.r[v[0]] = [la + n[4] / 1e5, lo + n[5] / 1e5, n[2], v[1], n[3], n[8]]; A.r[v[1]] = [la + n[6] / 1e5, lo + n[7] / 1e5, (n[2] + 180) % 360 || 360, v[0], n[3], n[9]]; if (!A.pref) A.pref = v[0]; }
  const X = AX[ic]; if (X) { for (const k in X) if (k !== 'h') A[k] = X[k]; for (const k in X.h || {}) A.r[k] = [...X.h[k], ...A.r[k].slice(3)]; if (X.st) A.st = X.st; } A.tt = mem.get('tt_' + ic, A.tt); return AD[ic] = A;
}
AX.LPFR.st = {"213":[37.017377,-7.969734],"211":[37.017376,-7.970116],"209":[37.017461,-7.970762],"207":[37.017561,-7.971366],"205":[37.017679,-7.971986],"203":[37.017723,-7.972544],"201":[37.017852,-7.973172],"212":[37.018712,-7.970619],"210":[37.018771,-7.971096],"208":[37.018812,-7.971542],"206":[37.018934,-7.971996],"204":[37.019061,-7.972778],"202":[37.019136,-7.973313],"314":[37.019527,-7.969789],"316":[37.019381,-7.969103],"318":[37.019349,-7.968412],"320":[37.019194,-7.96764],"322":[37.019133,-7.966897],"324":[37.018937,-7.96618],"432":[37.01886,-7.965569],"434":[37.018824,-7.965275],"436":[37.018679,-7.965065],"442":[37.0187,-7.964537],"444":[37.018683,-7.964221],"446":[37.018645,-7.964057],"452":[37.01851,-7.963582],"454":[37.01856,-7.963292],"456":[37.018453,-7.963128],"462":[37.018363,-7.962624],"464":[37.018393,-7.962374],"466":[37.018268,-7.962166],"475":[37.016402,-7.961747],"473":[37.016372,-7.962003],"471":[37.016481,-7.962202],"465":[37.016543,-7.962693],"463":[37.016528,-7.962989],"461":[37.016609,-7.963156],"455":[37.016607,-7.963665],"453":[37.016601,-7.963901],"451":[37.016735,-7.964139],"325":[37.017098,-7.966502],"323":[37.017169,-7.967148],"321":[37.017274,-7.967789],"500":[37.017004,-7.959894]};
const rad = Math.PI / 180, $ = (s, e) => (e || document).querySelector(s), $$ = (s, e) => [...(e || document).querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), p2 = n => String(n).padStart(2, '0'), p3 = n => String(n).padStart(3, '0');
const nm = (a, b, c, d) => { const x = (d - b) * Math.cos((a + c) / 2 * rad), y = c - a; return Math.hypot(x, y) * 60; };
const brg = (a, b, c, d) => (Math.atan2((d - b) * Math.cos((a + c) / 2 * rad), c - a) / rad + 360) % 360;
const hm = t => { const d = new Date(t); return p2(d.getUTCHours()) + p2(d.getUTCMinutes()); }, clk = t => { const d = new Date(t); return p2(d.getUTCHours()) + ':' + p2(d.getUTCMinutes()) + ':' + p2(d.getUTCSeconds()); };
const MIN = 60000, now = () => Date.now();
// "hhmm" -> a hora mais perto de agora
function near(h) { h = String(h || '').replace(/\D/g, '').padStart(4, '0').slice(-4); if (!/^\d{4}$/.test(h) || +h.slice(0, 2) > 23 || +h.slice(2) > 59) return 0; const d = new Date(); let t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), +h.slice(0, 2), +h.slice(2)); while (t - now() > 12 * 60 * MIN) t -= 24 * 60 * MIN; while (now() - t > 12 * 60 * MIN) t += 24 * 60 * MIN; return t; }
const mem = { get(k, d) { try { const v = localStorage.getItem('lpfr_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('lpfr_' + k, JSON.stringify(v)); } catch (e) { } } };
const V = { ok: false, t: 0, pilots: [], prefiles: [], controllers: [], atis: [] };
let apt = 'LPFR', wx = {}, T = mem.get('times', {}); const cbs = [];
const onData = f => cbs.push(f), fire = () => cbs.forEach(f => { try { f(); } catch (e) { console.error(e); } });
async function getJ(u, txt) { const c = new AbortController(), k = setTimeout(() => c.abort(), 12000); try { const r = await fetch(u, { cache: 'no-store', signal: c.signal }); if (!r.ok) throw new Error(r.status); return txt ? await r.text() : await r.json(); } finally { clearTimeout(k); } }
async function loadV() { try { const d = await getJ('https://data.vatsim.net/v3/vatsim-data.json'); Object.assign(V, d); V.ok = true; V.t = now(); V.upd = Date.parse(d.general.update_timestamp); } catch (e) { V.ok = V.t > 0 && now() - V.t < 60000; } track(); fire(); }
async function loadM(ic) { try { const t = (await getJ('https://metar.vatsim.net/' + ic, 1)).trim().split('\n')[0]; if (t.startsWith(ic)) { wx[ic] = parseM(t); fire(); } } catch (e) { } }
// dados do proprio EuroScope (stands, SID, CTOT, squawk), se o LPFR Tools estiver aberto neste PC
window.ES = null; const ESA = () => (window.ES && window.ES.ap) || 'LPFR'; let esK = null, esT = 0, esR = null; const esO = {};
function loadES() { const s = document.createElement('script'); s.src = 'dados.js?' + now(); s.onerror = () => s.remove(); s.onload = () => { s.remove(); const e = window.ES; if (e) { const nw = e.k !== esK; if (nw) { esK = e.k; esT = now(); } e.t = esT; for (const c in esO) if (now() - esO[c].t < 1600) e.f[c] = esO[c].f; else delete esO[c]; cdmIn(e); if (e.rw && e.rw !== esR && now() - esT < 20000) { if (esR) mem.set('rwy_' + ESA(), ''); esR = e.rw; fire(); } else if (nw && window.EF) fire(); } }; document.head.appendChild(s); }
const es = cs => { const e = window.ES; return e && now() - e.t < 60000 && e.f[cs] || {}; };
const stc = cs => { const e = window.ES; return !!(e && now() - e.t < 60000 && ((e.f[cs] || {}).al || e.st && e.st.includes(cs))); };   // em alerta de conflito
const edge = (ax, ay, bx, by, l, t, r, b) => { let u = 0, v = 1; for (const [p, d, lo, hi] of [[ax, bx - ax, l, r], [ay, by - ay, t, b]]) { if (!d) { if (p < lo || p > hi) return null; continue; } let x = (lo - p) / d, y = (hi - p) / d; if (x > y) [x, y] = [y, x]; u = Math.max(u, x); v = Math.min(v, y); } return u >= v || u <= 0 ? null : [Math.round(ax + (bx - ax) * u), Math.round(ay + (by - ay) * u)]; };   // onde a linha entra no retangulo
// ordens para o EuroScope: o plugin ouve so neste PC, na porta e com a chave que vem no dados.js. Devolve '' se ficou feito, ou o motivo
async function cmd(op, cs, v) {
  const e = window.ES; if (!e || now() - e.t > 60000) return 'EuroScope is not open'; if (!e.cp) return 'Restart EuroScope to edit from this window'; const c = new AbortController(), k = setTimeout(() => c.abort(), 2500);
  try { const t = await (await fetch('http://127.0.0.1:' + e.cp + '/c', { method: 'POST', body: [e.ck, op, cs, v == null ? '' : v].join('|'), signal: c.signal })).text(); if (t.slice(0, 3) !== 'OK|') return t.split('|')[1] || 'Not accepted'; const i = t.lastIndexOf('|['), o = Function('return [' + (i > 3 ? t.slice(3, i) + ',' + t.slice(i + 1) : t.slice(3)) + ']')(); esO[cs] = { f: o[0], t: now() }; if (window.ES) ES.f[cs] = o[0]; cmd.r = o[1]; return ''; } catch (x) { return 'No answer from EuroScope'; } finally { clearTimeout(k); }
}
function start(o) { loadV(); setInterval(loadV, 15000); loadM(apt); setInterval(() => loadM(apt), 60000); if (location.protocol === 'file:') { loadES(); setInterval(loadES, 1000); const s = document.createElement('script'); s.src = 'sids.js?' + now(); s.onload = () => { if (window.SIDS && window.SIDS !== mem.get('sids', '')) { mem.set('sids', window.SIDS); fire(); } }; s.onerror = () => s.remove(); document.head.appendChild(s); } }
function parseM(s) {
  const m = { raw: s, t: (s.match(/\b(\d{6})Z/) || [])[1] || '', w: null }; let r;
  if (r = s.match(/\b(\d{3}|VRB|\/{3})(\d{2,3})(?:G(\d{2,3}))?(KT|MPS|KMH)\b/)) { const k = r[4] === 'MPS' ? 1.94384 : r[4] === 'KMH' ? .539957 : 1; m.w = { d: r[1] === 'VRB' ? null : +r[1] || (+r[2] ? 360 : 0), s: Math.round(+r[2] * k), g: r[3] ? Math.round(+r[3] * k) : 0, vrb: r[1] === 'VRB' }; }
  if (r = s.match(/\b(\d{3})V(\d{3})\b/)) { m.v0 = +r[1]; m.v1 = +r[2]; }
  m.cavok = /\bCAVOK\b/.test(s); m.vis = m.cavok ? 9999 : (r = s.replace(/^\S+ \S+/, '').match(/ (\d{4})(?:NDV)?(?= )/)) ? +r[1] : 9999;
  m.cld = [...s.matchAll(/\b(FEW|SCT|BKN|OVC|VV)(\d{3})/g)].map(c => ({ k: c[1], h: +c[2] * 100 })); if (r = s.match(/ (M?\d{2})\/(M?\d{2})\b/)) { m.tt = +r[1].replace('M', '-'); m.dp = +r[2].replace('M', '-'); }
  if (r = s.match(/\bQ(\d{4})/)) m.q = +r[1]; else if (r = s.match(/\bA(\d{4})\b/)) { m.a = r[1].slice(0, 2) + '.' + r[1].slice(2); m.q = Math.round(+m.a * 33.8639); } if (r = s.match(/ (?:([PM])?(\d+)|(\d+ )?(\d)\/(\d+))SM\b/)) m.vis = r[2] ? (+r[2] >= 7 || r[1] === 'P' ? 9999 : Math.round(+r[2] * 1609)) : Math.round((+(r[3] || 0) + r[4] / r[5]) * 1609); m.rvr = [...s.matchAll(/\bR(\d{2}[LCR]?)\/([PM]?)(\d{4})/g)].map(c => ({ r: c[1], p: c[2], v: +c[3] }));
  m.pw = (s.match(/ ([-+]?(?:VC)?(?:MI|BC|PR|DR|BL|SH|TS|FZ)?(?:DZ|RA|SN|SG|PL|GR|GS|BR|FG|FU|HZ|DU|SA|SQ|TS)+)(?= )/) || [])[1] || '';
  const c = m.cld.filter(c => c.k !== 'FEW' && c.k !== 'SCT').map(c => c.h).sort((a, b) => a - b)[0]; m.ceil = c == null ? 99999 : c; m.vmc = m.vis >= 5000 && m.ceil >= 1500; return m;
}
const TL = q => !q || !/^LP/.test(apt) ? '' : q >= 1050.4 ? 40 : q >= 1031.7 ? 45 : q >= 1013.3 ? 50 : q >= 995.1 ? 55 : q >= 977.2 ? 60 : q >= 959.5 ? 65 : 70;
const atisOf = ic => V.atis.filter(a => a.callsign.startsWith(ic));
function letter(ic, k) { const a = atisOf(ic); const x = a.find(a => k && a.callsign.includes('_' + k + '_')) || a.find(a => !/_[AD]_/.test(a.callsign)) || a[0]; return x ? x.atis_code || '-' : '-'; }
const DG = { ZERO: 0, ONE: 1, TWO: 2, THREE: 3, TREE: 3, FOUR: 4, FOWER: 4, FIVE: 5, FIFE: 5, SIX: 6, SEVEN: 7, EIGHT: 8, NINE: 9, NINER: 9, LEFT: 'L', RIGHT: 'R', CENTER: 'C', CENTRE: 'C' };
function atisR(ic) {                                                                   // a primeira pista de que o ATIS fala
  const A = AD[ic]; let t = ' ' + atisOf(ic).map(a => (a.text_atis || []).join(' ')).join(' ').toUpperCase().replace(/[A-Z]+/g, w => w in DG ? DG[w] : w) + ' '; t = t.replace(/\b(\d) (\d)\b/g, '$1$2').replace(/\b(\d\d) ([LRC])\b/g, '$1$2');
  for (const m of t.matchAll(/(?:RWYS?|RUNWAYS?|LANDING|LDG|ARRIVALS?|APCH|APPROACH)[A-Z ,.:/-]{0,28}?(\d{2}[LRC]?)\b/g)) { if (A.r[m[1]]) return m[1]; const k = Object.keys(A.r).find(r => r.startsWith(m[1])); if (k && /^\d\d$/.test(m[1])) return k; } return '';
}
function rwyOf(ic) {                                                                   // a mao, a do EuroScope, a do ATIS ou a do vento
  const A = AD[ic], e = mem.get('rwy_' + ic, ''); if (e && A.r[e]) return e; const E = ESL(), g = E && ((E.act || {})[ic] || (ic === ESA() ? E.rw : '')); if (g && A.r[g]) return g; const t = atisR(ic); if (t) return t;
  const w = (wx[ic] || {}).w; if (!w || w.d == null || w.s < 5) return A.pref; const hw = r => w.s * Math.cos((w.d - A.r[r][2]) * rad); return Object.keys(A.r).sort((a, b) => hw(b) - hw(a) > .5 ? 1 : hw(a) - hw(b) > .5 ? -1 : (b === A.pref) - (a === A.pref) || A.r[b][4] - A.r[a][4])[0];
}
const wtc = f => (String(f.aircraft || '').match(/\/([LMHJ])\b/) || [])[1] || '';
// SID: a do EuroScope, a mesma da Departure List (vazia la = vazia aqui). Voos que ele ainda nao conhece: a SID do sector para a pista em uso e o primeiro ponto da rota
let sdK = '', sdT = []; const sids = () => { const s = window.SIDS || mem.get('sids', ''); if (s !== sdK) { sdK = s; sdT = s.split('|').map(l => l.split(' ')); } return sdT; };
// nomes como no AIP (no sector da vACC alguns vem encurtados: ETOL1F, SOT9C, ALA9A, GIM8A). So para mostrar: para o EuroScope vao os nomes dele
const PN_ = { ETOL: 'ETTOL', SOT: 'SOTEX', ALA: 'ALAGU', GIM: 'GIMAL' }, pn = n => String(n || '').replace(/^(ETOL|SOT|ALA|GIM)(?=\d)/, m => PN_[m]);
function sidOf(cs, f) { return pn(sidR(cs, f)); }
function sidR(cs, f) {
  const e = es(cs).sid; if (e) return e.replace(/^([A-Z]{2,5}\d[A-Z])X.*$/i, '$1'); const ic = f.departure; if (!AD[ic] || (ic === ESA() && Object.keys(es(cs)).length)) return ''; const R = String(f.route || '').toUpperCase().split(/\s+/).map(x => x.split('/')[0]).filter(x => x && x !== 'DCT' && x !== 'SID').slice(0, 4), p0 = ic === 'LPFR' && (/^(NARTA|BAROK|BEXAL)$/.test(R[0]) ? R.unshift('ETTOL') : /^(OSLAD|AMSEL|ORTOP)$/.test(R[0]) && R.unshift('OKARI')), rw = rwyOf(ic), T = sids().filter(t => !t[4] && t[0] === ic && t[1] === rw), own = R.find(x => /^[A-Z]{2,5}\d[A-Z]$/.test(x)) || '';
  if (own && T.some(t => t[2] === own)) return own; let b = '', q = 9; for (const t of T) { const i = R.indexOf(t[3]); if (i >= 0 && i < q) { q = i; b = t[2]; } } return b || (T.length ? '' : own);
}
function standAt(ic, la, lo) { let b = '', m = .035; const s = AD[ic].st; for (const k in s) { const d = nm(la, lo, s[k][0], s[k][1]); if (d < m) { m = d; b = k; } } return b; }
const enr = f => { const h = String(f.enroute_time || '0000').padStart(4, '0'); return (+h.slice(0, 2) * 60 + +h.slice(2)) * MIN; };
// guarda as horas a que vimos cada aviao descolar, aterrar e comecar a rolar
function track() {
  const n = now(); for (const p of V.pilots) {
    const f = p.flight_plan; if (!f) continue; for (const ic of [f.departure, f.arrival]) {
      const A = AD[ic]; if (!A) continue; const k = p.callsign + '|' + ic + '|' + f.departure, o = T[k] || (T[k] = { s: n }), d = nm(p.latitude, p.longitude, A.la, A.lo), g = p.groundspeed < 50 && p.altitude < A.el + 400; o.l = n;
      if (d < 4) { if (g) { if (ic === f.departure && p.groundspeed > 3 && !o.taxi && !o.air) o.taxi = n; if (ic === f.arrival && o.air && !o.ata) o.ata = n; o.gnd = 1; } else { if (ic === f.departure && o.gnd && !o.atd) o.atd = n; o.air = 1; } } else if (!g) { if (ic === f.departure && o.gnd && !o.atd) o.atd = n; o.air = 1; }
    }
  }
  for (const k in T) if (n - T[k].l > 6 * 60 * MIN) delete T[k]; mem.set('times', T);
}
// voos de um aeroporto, ja separados
function flights(ic) {
  const A = AD[ic], n = now(), R = { arr: [], landed: [], dep: [], gone: [], over: [] }, rw = rwyOf(ic), seen = new Set();
  const mk = (cs, f, p) => { const e = es(cs), tk = T[cs + '|' + ic + '|' + f.departure] || {}, ssr = e.ssr || (f.assigned_transponder && f.assigned_transponder !== '0000' ? f.assigned_transponder : ''); return { cs, f, p, e, tk, ssr, type: f.aircraft_short || '', wtc: wtc(f), vfr: f.flight_rules === 'V', adep: f.departure, ades: f.arrival, rfl: (/^\d+$/.test(f.altitude) ? p3(Math.round(f.altitude / 100)) : f.altitude || ''), eobt: near(f.deptime), std: e.std || '', rwy: (String((f.departure === ic ? e.dr : e.rwy) || rw).match(/^\d{2}[LRC]?/) || [rw])[0], on: !!p }; };
  for (const p of V.pilots) {
    const f = p.flight_plan; if (!f) continue; const d = nm(p.latitude, p.longitude, A.la, A.lo), g = p.groundspeed < 50 && (d < 4 ? p.altitude < A.el + 400 : true); seen.add(p.callsign);
    if (f.arrival === ic && !(f.departure === ic && g && d < 4)) {
      const x = mk(p.callsign, f, p); x.d = d; x.std = x.std || (g && d < 4 ? standAt(ic, p.latitude, p.longitude) : '');
      if (g && d < 4) { x.ata = x.tk.ata; R.landed.push(x); continue; }
      if (g) { x.eta = Math.max(x.eobt, n) + 10 * MIN + enr(f); if (x.eta - n > 5 * 60 * MIN) continue; } else { x.air = true; const hi = Math.max(0, d - 40), lo = Math.min(d, 40), v = Math.max(p.groundspeed, 90); x.eta = n + (hi / v + lo * 1.12 / Math.min(v, d < 8 ? 145 : 210)) * 60 * MIN; }
      R.arr.push(x);
    } else if (f.departure === ic) {
      const x = mk(p.callsign, f, p); x.d = d; if (g && d < 4) { x.std = x.std || standAt(ic, p.latitude, p.longitude); x.taxi = p.groundspeed > 3 || !!x.tk.taxi; plan(x, A, n); R.dep.push(x); }
      else if (!g) { x.atd = x.tk.atd; x.est = !x.atd; if (!x.atd) x.atd = n - d / Math.max(200, p.groundspeed * .85) * 60 * MIN; if (n - x.atd < 90 * MIN) { plan(x, A, n); R.gone.push(x); } }
    } else if (d < 60 && !g && p.altitude < 24500) { const x = mk(p.callsign, f, p); x.d = d; x.air = true; x.eto = n + d / Math.max(80, p.groundspeed) * 60 * MIN; x.away = Math.abs(((brg(p.latitude, p.longitude, A.la, A.lo) - p.heading + 540) % 360) - 180) > 100; R.over.push(x); }
  }
  for (const q of V.prefiles || []) { const f = q.flight_plan; if (!f || seen.has(q.callsign)) continue; const t = near(f.deptime); if (f.departure === ic && t > n - 30 * MIN && t < n + 180 * MIN) { const x = mk(q.callsign, f, null); plan(x, A, n); R.dep.push(x); } else if (f.arrival === ic && f.departure !== ic && t > n - 30 * MIN && t + enr(f) < n + 300 * MIN) { const x = mk(q.callsign, f, null); x.eta = t + 10 * MIN + enr(f); R.arr.push(x); } }
  R.arr.sort((a, b) => a.eta - b.eta); R.dep.sort((a, b) => a.ttot - b.ttot); R.landed.sort((a, b) => (b.ata || 0) - (a.ata || 0)); R.gone.sort((a, b) => b.atd - a.atd); R.over.sort((a, b) => a.eto - b.eto); R.rwy = rw; return R;
}
const U = mem.get('cdm', {});           // o que o controlador marcou: STUP, TOBT
function plan(x, A, n) { const u = U[x.cs + x.adep] || {}; x.u = u; x.ctot = x.e.ctot ? near(x.e.ctot) : 0; x.tobt = u.tobt || 0; const b = x.tobt || x.eobt; x.etot = b + A.tt * MIN; x.stup = u.stup || x.tk.taxi || 0; x.ttot = x.ctot || (x.stup ? Math.max(x.stup + A.tt * MIN, n + (x.taxi ? 3 : 5) * MIN) : Math.max(x.etot, n + A.tt * MIN)); x.tsat = x.ctot || x.stup ? Math.max(b, x.ctot - A.tt * MIN) : x.ttot - A.tt * MIN; }
// v190: STUP, TOBT e REA iguais em todos os controladores com o plugin: vao e vem pelo EuroScope (dados.js, cd). Valor: aeroporto,TOBT,STUP,REA
const uS = {}, uL = {}, uE = (x, u) => [x.adep, ...['tobt', 'stup'].map(k => u[k] ? hm(u[k]) : '-'), u.rea ? 1 : 0].join(',');
function cdmIn(e) { let c = 0; for (const cs in e.cd || {}) { const v = e.cd[cs]; if (uS[cs] === v || now() - (uL[cs] || 0) < 8000) continue; uS[cs] = v; const [ap, a, b, q] = v.split(','); if (!ap || q == null) continue; const id = cs + ap, u = U[id] || (U[id] = {}); for (const [k, h] of [['tobt', a], ['stup', b]]) { const t = near(h); if (h === '-') delete u[k]; else if (t && !(u[k] && Math.abs(u[k] - t) < 6e4)) u[k] = t; } if (q === '1') u.rea = u.rea || now(); else delete u.rea; u.l = now(); c = 1; } if (c) { mem.set('cdm', U); fire(); } }
function mark(x, k, v) { const u = U[x.cs + x.adep] || (U[x.cs + x.adep] = {}); if (v) u[k] = v; else delete u[k]; u.l = now(); if (k !== 'q') { uL[x.cs] = now(); uS[x.cs] = uE(x, u); cmd('CDM', x.cs, uS[x.cs]).catch(() => 0); } for (const q in U) if (now() - (U[q].l || 0) > 12 * 60 * MIN) delete U[q]; mem.set('cdm', U); fire(); }
// azul = mudou e ainda nao foi visto; clicar aceita
const A0 = {}; function chg(k, v, tol) { if (v === '' || v === '-' || v == null) return false; if (!(k in A0)) { A0[k] = v; return false; } return tol ? Math.abs(A0[k] - v) > tol : A0[k] !== v; } const ack = (k, v) => { A0[k] = v; };
// tamanho da janela na primeira vez que abre (depois fica como a deixares)
const WIN = (w, h, v = '') => { try { const k = 'win_' + location.pathname.split('/').pop() + v; if (mem.get(k, 0) || !matchMedia('(display-mode: standalone),(display-mode: minimal-ui)').matches) return; mem.set(k, 1); resizeTo(Math.min(w, screen.availWidth), Math.min(h, screen.availHeight)); } catch (e) { } };
// ---- o aeroporto: segue sozinho a posicao em que a pessoa esta ligada. Pelo EuroScope (Radar Tools ou a DLL desta aplicacao: indicativo, ou aeroporto ativo num centro)
//      ou, sem plugin, pelo CID na lista da rede. Escolhido a mao fica fixo; "Automatic" volta a seguir.
const ESL = () => { const E = window.ES; return E && now() - E.t < 60000 ? E : null; }, cidPos = () => { const c = String(mem.get('cid', '')); const k = c && (V.controllers || []).find(k => String(k.cid) === c && k.facility > 1); return k ? k.callsign : ''; };
function myApt() { const E = ESL(); if (E && E.wa) return E.wa; const p = cidPos(); return /^[A-Z]{4}_/.test(p) && setA(p.slice(0, 4)) ? p.slice(0, 4) : ''; }
const HASH = (location.hash.slice(1).match(/^[A-Za-z]{4}$/) || [''])[0].toUpperCase();
function follow() { if (HASH || mem.get('aptfix', '')) return; const a = myApt(); if (a && a !== apt && setA(a)) useApt(a); }
function useApt(ic) { apt = ic; mem.set('apt', ic); loadM(ic); if (window.onApt) onApt(); setTimeout(fire, 0); }
function setApt(ic) { ic = String(ic).toUpperCase(); if (!setA(ic)) return false; mem.set('aptfix', ic); useApt(ic); return true; }
function firstApt() { const a = HASH || mem.get('aptfix', '') || mem.get('apt', ''); if (a && setA(a)) apt = a; else { setA(apt); setTimeout(() => { if (!myApt() && !mem.get('apt', '')) pick(); }, 2500); } onData(follow); }
function pick() {
  if ($('#pk')) return; const o = document.createElement('div'), fx = HASH || mem.get('aptfix', ''), mine = myApt(); o.id = 'pk'; o.innerHTML = `<style>#pk{position:fixed;inset:0;z-index:99;background:#0009;display:flex;justify-content:center;align-items:flex-start;padding-top:9vh;font:15px "Segoe UI",Tahoma,sans-serif}#pk form{background:#20263f;color:#e8edff;border:1px solid #5d6ca8;border-radius:6px;padding:18px 20px;width:380px;line-height:1.35}#pk label{display:block;margin:0 0 8px}#pk input{box-sizing:border-box;font:600 20px "Segoe UI",sans-serif;padding:7px 10px;background:#0c101f;color:#fff;border:1px solid #5d6ca8;border-radius:4px;width:100%}#pk p{margin:8px 0 0;max-height:38vh;overflow:auto}#pk b{display:block;font-weight:400;padding:7px 9px;border-radius:4px;cursor:pointer}#pk b:hover,#pk b.on{background:#3f62c4}#pk .au{border:1px solid #5d6ca8;margin-bottom:14px}#pk small{display:block;color:#aab6e6;margin-top:14px}#pk .cd{width:130px;font-size:15px;padding:4px 8px;margin-top:6px}</style><form><b class="au${fx ? '' : ' on'}" data-ic="*">Automatic: ${mine ? mine + ', where you are connected' : 'the airport where you are connected'}</b><label>Or choose one (ICAO code or name)</label><input class="q" spellcheck="false" autocomplete="off"><p></p><small>Without EuroScope: your VATSIM ID, so the program finds your position by itself. It stays in this computer.<br><input class="cd" inputmode="numeric" maxlength="8" autocomplete="off" value="${esc(mem.get('cid', ''))}"></small></form>`;
  document.body.append(o); const q = $('.q', o), p = $('p', o), D = window.APTS || '', off = () => { const c = $('.cd', o).value.replace(/\D/g, ''); if (c !== String(mem.get('cid', ''))) mem.set('cid', c); o.remove(); fire(); }, go = ic => { if (ic === '*') { mem.set('aptfix', ''); off(); } else if (setApt(ic)) off(); }; q.focus();
  q.oninput = () => { const t = q.value.trim().toUpperCase(); if (t.length < 2) return p.textContent = ''; const R = [], F = (re, n) => { for (const m of D.matchAll(re)) { if (!R.some(r => r[0] === m[1])) R.push([m[1], m[2]]); if (R.length >= n) break; } }, e = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); if (/^[A-Z]{2,4}$/.test(t)) F(new RegExp('\\n(' + e + '[A-Z]{' + (4 - t.length) + '})\\|([^|]*)', 'g'), 6); if (t.length > 2 && R.length < 8) F(new RegExp('\\n([A-Z]{4})\\|([^|\\n]*' + e + '[^|\\n]*)', 'gi'), 9); p.innerHTML = R.map((r, i) => `<b data-ic="${r[0]}"${i ? '' : ' class="on"'}>${r[0]} &nbsp; ${esc(r[1])}</b>`).join('') || 'Not found'; };
  $('form', o).onsubmit = e => { e.preventDefault(); const b = $('b', p); if (b) go(b.dataset.ic); else off(); }; o.onclick = e => { const b = e.target.closest('[data-ic]'); if (b) go(b.dataset.ic); else if (e.target === o) off(); }; o.onkeydown = e => { if (e.key === 'Escape') off(); else if (e.key === 'Enter' && e.target.className === 'cd') { e.preventDefault(); off(); } e.stopPropagation(); };
}
