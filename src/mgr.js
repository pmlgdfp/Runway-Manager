// barra de cima e tabelas do Runway Manager e das Arrivals / Departures
'use strict';
const TT_ = document.title;
let baseW = 1900; const fit = () => document.documentElement.style.fontSize = Math.max(9, Math.min(innerWidth / baseW, innerHeight / (baseW * .56)) * 16) + 'px'; addEventListener('resize', fit);
let view = mem.get('view', 'DFLT'), pre = mem.get('pre2', 0), sel = '', lastQ = {};
function drawTop() {
  const m = wx[apt] || {}, lv = m.vis != null && (m.vis < 800 || m.ceil < 200), t = $('#top'); if (m.q && (!lastQ[apt] || lastQ[apt].q !== m.q)) lastQ[apt] = { q: m.q, t: now() };
  const la = letter(apt, 'A'), ld = letter(apt, 'D'), cw = chg(apt + 'q', m.q || ''), ca = chg(apt + 'la', la), cd = chg(apt + 'ld', ld), r = rwyOf(apt);
  t.innerHTML = (window.MNG ? `<button data-v="MNG" class="${view === 'MNG' ? 'on' : ''}">MNG</button>` : '') + `<button data-v="apt" class="on" title="Change airport">${apt}</button><button data-v="rwy" class="${mem.get('rwy_' + apt, '') ? 'amb' : ''}" title="Runway in use: click for the next one, all the way round = automatic">RWY ${r}</button>` + ['ARR', 'DEP', 'OVER', 'DFLT'].map(v => `<button data-v="${v}" class="${view === v ? 'on' : ''}">${v}</button>`).join('') +
    `<i></i><b class="${cw ? 'amb' : 'blue'}" data-a="${apt}q" data-w="${m.q || ''}">QNH ${m.q || '----'}</b><b class="${ca ? 'amb' : 'blk'}" data-a="${apt}la" data-w="${la}">ATIS ARR ${la}</b><span>${TL(m.q) ? 'T/L ' + TL(m.q) + '&nbsp; ' : ''}RWY ${r}&nbsp; LVO ${lv ? 'ON' : 'OFF'}&nbsp; <u data-v="tt" title="Taxi time in minutes: click to change" style="text-decoration:none;cursor:pointer">TT ${AD[apt].tt}</u></span><button data-v="upd">Update</button><span>Last Qnh Upd.Time ${lastQ[apt] ? hm(lastQ[apt].t).replace(/(..)/, '$1:') : '--:--'}</span><b class="${cd ? 'amb' : 'blue'}" data-a="${apt}ld" data-w="${ld}">ATIS DEP ${ld}</b><i></i>` +
    `<b class="${V.ok ? 'grn' : 'red'}" title="VATSIM data">FDPS</b><b class="${window.ES && now() - ES.t < 60000 ? 'grn' : ''}" title="Data from your EuroScope with Radar Tools (stands, SID, CTOT)">ES</b><time id="clk">${clk(now())}</time>`;
}
document.addEventListener('click', e => {
  const x = e.target.closest('[data-v]'), k = e.target.closest('[data-a]');
  if (k) { const v = k.dataset.w; ack(k.dataset.a, /^\d{12,}$/.test(v) || (k.dataset.a.endsWith('q') && v) ? +v : v); return fire(); }
  if (!x) return; const v = x.dataset.v;
  if (v === 'apt') return pick(); if (v === 'rwy') { const K = Object.keys(AD[apt].r), c = mem.get('rwy_' + apt, ''), i = K.indexOf(c), a = K.indexOf(rwyOf(apt)), z = i < 0 ? a : window.rw0 && rw0[0] === apt ? rw0[1] : a; if (i < 0) window.rw0 = [apt, a]; const nx = ((i < 0 ? a : i) + 1) % K.length; mem.set('rwy_' + apt, nx === z ? '' : K[nx]); } else if (v === 'tt') { const A = AD[apt]; A.tt = A.tt >= 30 ? 5 : A.tt + 5 - A.tt % 5; mem.set('tt_' + apt, A.tt); } else if (v === 'upd') { loadV(); loadM(apt); } else if (/^(MNG|ARR|DEP|OVER|DFLT)$/.test(v)) { view = v; mem.set('view', v); } fire();
});
const uq = (x, k, v, t) => { const id = x.cs + '|' + k; return v && chg(id, v, t) ? { c: 'b', a: id, w: v } : null; };
// linhas: cada celula = texto ou {t, c, a, w, d}
function tbl(el, cols, rows) {
  if (!el) return; el.style.gridTemplateColumns = cols.map(c => c[1] + 'fr').join(' ');
  el.innerHTML = cols.map(c => `<div class="h">${esc(c[0])}${c[2] ? '<u></u>' : ''}</div>`).join('') + rows.map(r => r.c.map((c, i) => { if (c == null || typeof c !== 'object') c = { t: c }; const cl = [c.c || '', r.g && !c.c ? 'g' : '', r.s === sel && i === 0 ? 'sel' : ''].join(' ').trim(); return `<div${cl ? ` class="${cl}"` : ''}${c.a ? ` data-a="${esc(c.a)}" data-w="${esc(c.w)}"` : ''}${c.d ? ` data-d="${esc(c.d)}"` : ''}${c.h ? ` title="${esc(c.h)}"` : ''}>${esc(c.t)}</div>`; }).join('')).join('');
}
const cell = (t, u) => u ? { t, c: u.c, a: u.a, w: u.w } : t;
// coluna E/CTOT: so o CTOT dos voos com slot, os mesmos da Departure List do radar (SAM e botao REA). A hora prevista dos outros esta no TTOT
const toT = x => x.ctot ? { t: hm(x.ctot), ...(uq(x, 'ctot', x.ctot) || {}), h: 'CTOT (departure slot)' } : '';
// so os voos ligados, como no radar; clicar no titulo (ou em PRE) mostra tambem os planos de quem ainda nao se ligou
const setPre = () => { pre = pre ? 0 : 1; mem.set('pre2', pre); fire(); }, seen_ = L => L.filter(x => pre || x.on); window.EF = 1;
// stand a laranja: a mesma stand para dois voos, ou ocupada por outro
function clash(R) { const c = {}; for (const x of [...R.dep.filter(x => x.on), ...R.arr, ...R.landed]) if (x.std) (c[x.std] = c[x.std] || new Set()).add(x.cs); return s => s && c[s] && c[s].size > 1; }
function boot(draw, w) { baseW = w || 1900; fit(); firstApt(); const d = () => { document.title = TT_ + ' ' + apt; drawTop(); draw(flights(apt)); $('.off').classList.toggle('v', !V.ok && V.t > 0); }; onData(d); d(); setInterval(() => { const c = $('#clk'); if (c) c.textContent = clk(now()); }, 1000); setInterval(d, 5000); start(); addEventListener('resize', d); }
