// iso.js — 입체(아이소메트릭) SVG 무대. 장면을 id로 비교해 바뀐 것만 움직이고, 링크 위로 점을 흘려보낸다.
const NS = 'http://www.w3.org/2000/svg';
const TW = 52, TH = 30; // 격자 1칸의 화면 반폭 / 반높이
const P = (x, y, z = 0) => [(x - y) * TW, (x + y) * TH - z];
const el = (tag, attrs = {}, parent) => {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
};
const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
const textW = (s, px) => [...String(s)].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e7f ? px : px * 0.6), 0);

// [윗면, 왼쪽 면, 오른쪽 면]
const PAL = {
  indigo: ['#aab4ff', '#6f7cf2', '#4a54c8'],
  teal: ['#93e8d5', '#3fc3a6', '#1f957d'],
  coral: ['#ffb9ae', '#f97e6f', '#cf5546'],
  amber: ['#ffe3a1', '#f5b942', '#c88a17'],
  violet: ['#dcc0ff', '#a97bf0', '#7c4fc7'],
  sky: ['#b0e0ff', '#5fb5ef', '#3586c4'],
  slate: ['#d6dcea', '#9aa5bf', '#6c7794'],
  pink: ['#ffc5e3', '#f283bb', '#c4558d'],
};
export const FLOW = { request: '#5b62f0', response: '#12a886', fail: '#e5484d', cache: '#e09a12', write: '#9a5cf0', static: '#3b9be0' };
const TONE = { ok: '#12a886', warn: '#d98a00', bad: '#e5484d', info: '#5b62f0', neutral: '#6b7394' };
const SPEED = 230; // 점 이동 속도 (px/s)

const ease = {
  io: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  out: t => 1 - Math.pow(1 - t, 3),
  back: t => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2),
};

function box(g, w, d, h, pal, z0 = 0) {
  const a = w / 2, b = d / 2;
  const T = [P(-a, -b, z0 + h), P(a, -b, z0 + h), P(a, b, z0 + h), P(-a, b, z0 + h)];
  const face = (p, fill) => el('polygon', { points: pts(p), fill, stroke: fill, 'stroke-width': 0.8, 'stroke-linejoin': 'round' }, g);
  face([P(-a, b, z0), P(a, b, z0), T[2], T[3]], pal[1]);
  face([P(a, b, z0), P(a, -b, z0), T[1], T[2]], pal[2]);
  face(T, pal[0]);
}

const footprint = (w, d, grow = 0) => {
  const a = w / 2 + grow, b = d / 2 + grow;
  return [P(-a, -b), P(a, -b), P(a, b), P(-a, b)];
};

// 종류별 기본 크기: [w, d, h]
const SIZE = { block: [1, 1, 44], db: [0.9, 0.9, 50], crowd: [1.5, 1.5, 8], device: [1, 0.8, 5], zone: [2, 2, 0], card: [0, 0, 0] };
const dims = e => {
  const s = SIZE[e.type] || SIZE.block;
  return [e.w ?? s[0], e.d ?? s[1], e.h ?? s[2]];
};

function drawBody(g, e) {
  const [w, d, h] = dims(e);
  const pal = PAL[e.color] || PAL.indigo;
  const a = w / 2, b = d / 2;
  if (e.type === 'zone') {
    el('polygon', { points: pts(footprint(w, d)), fill: pal[1], 'fill-opacity': 0.09, stroke: pal[2], 'stroke-width': 1.6, 'stroke-dasharray': '7 6', 'stroke-linejoin': 'round' }, g);
    return;
  }
  if (e.type === 'card') return;
  el('polygon', { points: pts(footprint(w, d, 0.06)), class: 'shadow', transform: 'translate(7,9)' }, g);
  if (e.state === 'bad' || (e.load ?? 0) >= 85) el('polygon', { points: pts(footprint(w, d, 0.28)), class: 'glow-bad' }, g);
  if (e.type === 'db') {
    const rx = Math.SQRT2 * a * TW * 0.92, ry = Math.SQRT2 * a * TH * 0.92;
    el('path', { d: `M${-rx},${-h} L${-rx},0 A${rx},${ry} 0 0 0 ${rx},0 L${rx},${-h} Z`, fill: `url(#cyl-${e.color in PAL ? e.color : 'indigo'})` }, g);
    for (const z of [h * 0.34, h * 0.67]) el('path', { d: `M${-rx},${-z} A${rx},${ry} 0 0 0 ${rx},${-z}`, fill: 'none', stroke: '#fff', 'stroke-opacity': 0.38, 'stroke-width': 2 }, g);
    el('ellipse', { cx: 0, cy: -h, rx, ry, fill: pal[0] }, g);
    el('ellipse', { cx: 0, cy: -h, rx: rx * 0.55, ry: ry * 0.55, fill: '#fff', 'fill-opacity': 0.28 }, g);
  } else if (e.type === 'crowd') {
    box(g, w, d, h, PAL.slate);
    const n = e.n ?? 7, people = [];
    for (let i = 0; i < n; i++) {
      // 결정적 의사 난수: 같은 장면은 항상 같은 배치
      const r1 = ((i * 7919 + 13) % 97) / 97, r2 = ((i * 104729 + 7) % 89) / 89;
      people.push([(r1 - 0.5) * (w - 0.35), (r2 - 0.5) * (d - 0.35), i]);
    }
    people.sort((p, q) => p[0] + p[1] - (q[0] + q[1]));
    const colors = Object.values(PAL);
    for (const [px, py, i] of people) {
      const [sx, sy] = P(px, py, h);
      const pg = el('g', { transform: `translate(${sx.toFixed(1)},${sy.toFixed(1)})` }, g);
      const bob = el('g', { class: 'bob', style: `animation-delay:${-(i * 0.37).toFixed(2)}s` }, pg);
      const c = colors[i % colors.length];
      el('path', { d: 'M-5.5,0 Q0,3 5.5,0 L2.6,-13 Q0,-15 -2.6,-13 Z', fill: c[1] }, bob);
      el('circle', { cx: 0, cy: -18, r: 4.8, fill: c[0], stroke: c[2], 'stroke-width': 1 }, bob);
    }
  } else if (e.type === 'device') {
    const sc = z => [P(-a, -b, z[0]), P(a, -b, z[0]), P(a, -b, z[1]), P(-a, -b, z[1])];
    el('polygon', { points: pts(sc([h, h + 46])), fill: '#232a4d', stroke: '#232a4d', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    el('polygon', { points: pts([P(-a + 0.07, -b, h + 5), P(a - 0.07, -b, h + 5), P(a - 0.07, -b, h + 41), P(-a + 0.07, -b, h + 41)]), fill: 'url(#screen)' }, g);
    for (const [z, x1] of [[h + 33, 0.25], [h + 25, -0.05], [h + 17, 0.15]]) {
      const p0 = P(-a + 0.18, -b, z), p1 = P(x1, -b, z);
      el('line', { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: '#fff', 'stroke-opacity': 0.75, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g);
    }
    box(g, w, d, h, PAL.slate);
  } else {
    box(g, w, d, h, pal);
    for (const z of [h * 0.36, h * 0.62]) {
      const p0 = P(-a + 0.16, b, z), p1 = P(a - 0.16, b, z);
      el('line', { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: '#fff', 'stroke-opacity': 0.4, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g);
    }
    for (const y of [b - 0.2, b - 0.4]) {
      const p = P(a, y, h - 9);
      el('circle', { cx: p[0], cy: p[1], r: 2.3, fill: '#fff', 'fill-opacity': 0.9, class: 'led' }, g);
    }
  }
}

function drawOverlay(ov, e, prev, tween) {
  const [w, d, h] = dims(e);
  const a = w / 2, b = d / 2;
  if (e.type === 'card') {
    const lines = e.lines || [];
    const cw = Math.max(textW(e.title || '', 11) + 8, ...lines.map(l => textW(l.t ?? l, 12.5))) + 28;
    const ch = (e.title ? 24 : 8) + lines.length * 19 + 12;
    const g = el('g', { transform: `translate(${(-cw / 2).toFixed(1)},${-ch})` }, ov);
    el('rect', { width: cw, height: ch, rx: 12, class: 'card-bg' }, g);
    let y = 20;
    if (e.title) { el('text', { x: 14, y, class: 'card-title' }, g).textContent = e.title; y += 22; } else y = 22;
    for (const l of lines) {
      const t = el('text', { x: 14, y, class: 'card-line' }, g);
      t.textContent = l.t ?? l;
      if (l.tone) t.style.fill = TONE[l.tone];
      y += 19;
    }
    return;
  }
  if (e.type === 'zone') {
    if (e.label) {
      const p = P(-a, b);
      el('text', { x: p[0] - 6, y: p[1] + 16, 'text-anchor': 'end', class: 'zone-label', fill: (PAL[e.color] || PAL.indigo)[2] }, ov).textContent = e.label;
    }
    return;
  }
  const baseY = (a + b) * TH;
  if (e.label) el('text', { x: 0, y: baseY + 20, 'text-anchor': 'middle', class: 'ent-label' }, ov).textContent = e.label;
  if (e.sub) el('text', { x: 0, y: baseY + 36, 'text-anchor': 'middle', class: 'ent-sub' }, ov).textContent = e.sub;
  const hasLoad = typeof e.load === 'number';
  if (e.pill || hasLoad) {
    const tone = e.tone || (hasLoad ? (e.load >= 85 ? 'bad' : e.load >= 60 ? 'warn' : 'ok') : 'neutral');
    const text = e.pill || `${e.load}%`;
    const top = e.type === 'device' ? h + 46 : e.type === 'crowd' ? h + 24 : h;
    const pw = Math.max(textW(text, 12) + 22, hasLoad ? 62 : 0), ph = hasLoad ? 31 : 23;
    const g = el('g', { transform: `translate(${(-pw / 2).toFixed(1)},${(-top - (a + b) * TH - ph - 8).toFixed(1)})` }, ov);
    el('rect', { width: pw, height: ph, rx: 11.5, class: 'pill-bg', stroke: TONE[tone] }, g);
    el('text', { x: pw / 2, y: 16, 'text-anchor': 'middle', class: 'pill-text', fill: TONE[tone] }, g).textContent = text;
    if (hasLoad) {
      const bw = pw - 20;
      el('rect', { x: 10, y: 21, width: bw, height: 4.5, rx: 2.25, class: 'bar-bg' }, g);
      const bar = el('rect', { x: 10, y: 21, width: 0, height: 4.5, rx: 2.25, fill: TONE[tone] }, g);
      const from = typeof prev?.load === 'number' ? prev.load : 0;
      tween({ dur: 700, ease: ease.out, step: t => bar.setAttribute('width', ((from + (e.load - from) * t) / 100 * bw).toFixed(1)) });
    }
  }
}

function roundPath(points, r = 16) {
  let d = `M${points[0][0].toFixed(1)},${points[0][1].toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [p, c, n] = [points[i - 1], points[i], points[i + 1]];
    const l1 = Math.hypot(c[0] - p[0], c[1] - p[1]), l2 = Math.hypot(n[0] - c[0], n[1] - c[1]);
    const r1 = Math.min(r, l1 / 2), r2 = Math.min(r, l2 / 2);
    const q1 = [c[0] + (p[0] - c[0]) * r1 / l1, c[1] + (p[1] - c[1]) * r1 / l1];
    const q2 = [c[0] + (n[0] - c[0]) * r2 / l2, c[1] + (n[1] - c[1]) * r2 / l2];
    d += ` L${q1[0].toFixed(1)},${q1[1].toFixed(1)} Q${c[0].toFixed(1)},${c[1].toFixed(1)} ${q2[0].toFixed(1)},${q2[1].toFixed(1)}`;
  }
  const z = points[points.length - 1];
  return d + ` L${z[0].toFixed(1)},${z[1].toFixed(1)}`;
}

// 격자 축을 따라가는 경로. bend: 'y'면 y축부터 간다.
function gridRoute(a, b, bend) {
  const p0 = [a.x, a.y], p1 = [b.x, b.y];
  if (Math.abs(a.x - b.x) < 0.01 || Math.abs(a.y - b.y) < 0.01) return [p0, p1];
  return bend === 'y' ? [p0, [a.x, b.y], p1] : [p0, [b.x, a.y], p1];
}
function trim(route, padA, padB) {
  const r = route.map(p => [...p]);
  const cut = (p, q, pad) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (l > pad) { p[0] += (q[0] - p[0]) * pad / l; p[1] += (q[1] - p[1]) * pad / l; }
  };
  cut(r[0], r[1], padA);
  cut(r[r.length - 1], r[r.length - 2], padB);
  return r;
}
const pad = e => (e.type === 'zone' || e.type === 'card' ? 0.1 : Math.max(dims(e)[0], dims(e)[1]) / 2 + 0.16);
const normLink = l => (typeof l === 'string' ? { from: l.split('>')[0], to: l.split('>')[1] } : l);

export function createStage(svg) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const K = reduced ? 0 : 1;
  svg.innerHTML = '';
  const defs = el('defs', {}, svg);
  defs.innerHTML =
    '<filter id="blur4" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter>' +
    '<filter id="blur9" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>' +
    '<linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#6f7cf2"/></linearGradient>' +
    '<marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1,1 L9,5 L1,9 Z" class="arrow-head"/></marker>' +
    Object.entries(PAL).map(([k, p]) => `<linearGradient id="cyl-${k}" x1="0" x2="1"><stop offset="0" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></linearGradient>`).join('');
  const L = {};
  for (const k of ['floor', 'zones', 'links', 'dots', 'ents', 'over']) L[k] = el('g', { class: 'L-' + k }, svg);

  const ents = new Map(); // id → { data, g, body, ov, x, y }
  const links = new Map(); // key → <g>
  const tweens = new Set();
  let flows = [], dots = [], scene = null, paused = false, last = performance.now(), vb = null, raf = 0;

  function tween(o) {
    const t = { delay: 0, ease: ease.io, ...o, t0: performance.now() };
    t.dur *= K; t.delay *= K;
    if (t.dur + t.delay === 0) { t.step?.(1); t.done?.(); return; }
    tweens.add(t);
    return t;
  }
  const finishAll = () => { for (const t of [...tweens]) { tweens.delete(t); t.step?.(1); t.done?.(); } };

  const place = e => {
    const [sx, sy] = P(e.x, e.y);
    const tr = `translate(${sx.toFixed(1)},${sy.toFixed(1)})`;
    e.g.setAttribute('transform', tr);
    e.ov.setAttribute('transform', tr);
  };
  const lift = (e, dy, op) => {
    for (const n of [e.body, e.ovIn]) { n.setAttribute('transform', `translate(0,${dy.toFixed(1)})`); n.setAttribute('opacity', op.toFixed(2)); }
  };
  const redraw = (e, prev) => {
    e.body.innerHTML = ''; e.ovIn.innerHTML = '';
    drawBody(e.body, e.data);
    drawOverlay(e.ovIn, e.data, prev, tween);
  };

  function bbox(list, routes) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const e of list) {
      const [w, d, h] = dims(e), [sx, sy] = P(e.x, e.y), r = (w + d) / 2;
      if (e.type === 'card') {
        const cw = Math.max(...(e.lines || ['']).map(l => textW(l.t ?? l, 12.5)), textW(e.title || '', 11)) + 28, ch = (e.lines?.length || 0) * 19 + 40;
        x0 = Math.min(x0, sx - cw / 2); x1 = Math.max(x1, sx + cw / 2); y0 = Math.min(y0, sy - ch); y1 = Math.max(y1, sy);
        continue;
      }
      const lw = Math.max(textW(e.label || '', 13), textW(e.sub || '', 11), textW(e.pill || '', 12) + 22) / 2;
      const hw = Math.max(r * TW, lw);
      const extra = e.type === 'zone' ? 24 : (e.type === 'device' ? 46 : e.type === 'crowd' ? 24 : 0) + (e.pill || typeof e.load === 'number' ? 44 : 6);
      x0 = Math.min(x0, sx - hw); x1 = Math.max(x1, sx + hw);
      if (e.type === 'zone' && e.label) x0 = Math.min(x0, sx - r * TW - 6 - textW(e.label, 12)); // 이름표는 왼쪽 모서리 바깥에 있다
      y0 = Math.min(y0, sy - r * TH - h - extra); y1 = Math.max(y1, sy + r * TH + (e.type === 'zone' ? 6 : e.sub ? 44 : e.label ? 28 : 10));
    }
    if (!isFinite(x0)) return [-300, -200, 600, 400];
    for (const [gx, gy] of routes.flat()) { // 꺾인 선이 화면 밖으로 잘리지 않게
      const [sx, sy] = P(gx, gy);
      x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
    }
    const m = 34;
    y1 += 44; // 아래쪽 범례 자리
    let bw = x1 - x0 + m * 2, bh = y1 - y0 + m * 2;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    bw = Math.max(bw, 560); bh = Math.max(bh, 360);
    return [cx - bw / 2, cy - bh / 2, bw, bh];
  }

  function drawFloor(list) {
    L.floor.innerHTML = '';
    if (!list.length) return;
    const xs = list.map(e => e.x), ys = list.map(e => e.y);
    const [x0, x1, y0, y1] = [Math.floor(Math.min(...xs)) - 2, Math.ceil(Math.max(...xs)) + 2, Math.floor(Math.min(...ys)) - 2, Math.ceil(Math.max(...ys)) + 2];
    let d = '';
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) { const [sx, sy] = P(x, y); d += `M${sx - 2.4},${sy} l2.4,-1.4 l2.4,1.4 l-2.4,1.4 Z`; }
    el('path', { d, class: 'grid' }, L.floor);
  }

  function linkKey(l, a, b) { return [l.from, l.to, l.bend || '', a.x, a.y, b.x, b.y, l.dashed ? 1 : 0, l.label || '', l.kind || ''].join('|'); }

  function set(next) {
    finishAll();
    scene = next;
    flows.forEach(f => f.path.remove()); flows = []; dots.forEach(d => d.node.remove()); dots = [];
    const list = next?.entities || [];
    const want = new Map(list.map(e => [e.id, e]));
    let changed = false;

    for (const [id, e] of [...ents]) {
      if (want.has(id)) continue;
      ents.delete(id); changed = true;
      tween({ dur: 420, ease: ease.out, step: t => lift(e, -26 * t, 1 - t), done: () => { e.g.remove(); e.ov.remove(); } });
    }
    let fresh = 0;
    for (const data of list) {
      let e = ents.get(data.id);
      if (e) {
        const prev = e.data;
        const { x: _x, y: _y, ...pv } = prev, { x: _x2, y: _y2, ...nv } = data;
        e.data = data;
        if (JSON.stringify(pv) !== JSON.stringify(nv)) redraw(e, prev);
        if (prev.x !== data.x || prev.y !== data.y) {
          changed = true;
          const fx = e.x, fy = e.y;
          tween({ dur: 820, step: t => { e.x = fx + (data.x - fx) * t; e.y = fy + (data.y - fy) * t; place(e); } });
        }
      } else {
        changed = true;
        const layer = data.type === 'zone' ? L.zones : L.ents;
        e = { data, g: el('g', { class: 'ent' }, layer), ov: el('g', { class: 'ent-ov' }, L.over), x: data.x, y: data.y };
        e.body = el('g', {}, e.g); e.ovIn = el('g', {}, e.ov);
        ents.set(data.id, e);
        place(e); redraw(e, null); lift(e, -70, 0);
        const isFlat = data.type === 'zone' || data.type === 'card';
        const ring = isFlat ? null : el('polygon', { points: pts(footprint(...dims(data).slice(0, 2), 0.1)), class: 'ring', opacity: 0 });
        if (ring) e.g.insertBefore(ring, e.body);
        tween({
          dur: 680, delay: 180 + 130 * fresh++, ease: ease.back,
          step: t => lift(e, isFlat ? -24 * (1 - Math.min(t, 1)) : -70 * (1 - t), Math.min(1, t * 2.2)),
          done: () => {
            lift(e, 0, 1);
            if (ring) tween({ dur: 620, ease: ease.out, step: t => { ring.setAttribute('opacity', (0.9 * (1 - t)).toFixed(2)); ring.setAttribute('transform', `scale(${(1 + 0.5 * t).toFixed(3)})`); }, done: () => ring.remove() });
          },
        });
      }
    }
    // 그리는 순서: 뒤(x+y 작음)에서 앞으로
    [...ents.values()].filter(e => e.data.type !== 'zone').sort((p, q) => p.data.x + p.data.y - (q.data.x + q.data.y)).forEach(e => L.ents.appendChild(e.g));
    drawFloor(list);

    // 링크: 그대로인 것은 두고, 사라진 것은 지우고, 새 것은 개체가 자리 잡은 뒤 그린다
    const settle = changed ? 180 + 130 * fresh + 520 : 60;
    const wantLinks = new Map();
    for (const raw of next?.links || []) {
      const l = normLink(raw), a = want.get(l.from), b = want.get(l.to);
      if (a && b) wantLinks.set(linkKey(l, a, b), [l, a, b]);
    }
    for (const [key, node] of [...links]) {
      if (wantLinks.has(key)) continue;
      links.delete(key);
      tween({ dur: 200, step: t => node.setAttribute('opacity', (1 - t).toFixed(2)), done: () => node.remove() });
    }
    let li = 0;
    for (const [key, [l, a, b]] of wantLinks) {
      if (links.has(key)) continue;
      const route = trim(gridRoute(a, b, l.bend), pad(a), pad(b)).map(p => P(p[0], p[1]));
      const g = el('g', { opacity: 0 }, L.links);
      const path = el('path', { d: roundPath(route), class: 'link' + (l.dashed ? ' dashed' : ''), 'marker-end': 'url(#arrow)' }, g);
      if (l.kind) path.style.stroke = FLOW[l.kind];
      if (l.label) {
        const mid = path.getPointAtLength(path.getTotalLength() / 2);
        const tw = textW(l.label, 11) + 14;
        el('rect', { x: mid.x - tw / 2, y: mid.y - 22, width: tw, height: 18, rx: 9, class: 'link-tag-bg' }, g);
        el('text', { x: mid.x, y: mid.y - 9.5, 'text-anchor': 'middle', class: 'link-tag' }, g).textContent = l.label;
      }
      links.set(key, g);
      const len = path.getTotalLength();
      if (!l.dashed) { path.setAttribute('stroke-dasharray', len); path.setAttribute('stroke-dashoffset', len); }
      tween({
        dur: 560, delay: settle + 70 * li++, ease: ease.out,
        step: t => { g.setAttribute('opacity', Math.min(1, t * 3).toFixed(2)); if (!l.dashed) path.setAttribute('stroke-dashoffset', (len * (1 - t)).toFixed(1)); },
        done: () => { if (!l.dashed) path.removeAttribute('stroke-dasharray'); },
      });
    }

    // 흐름: 링크가 다 그려진 뒤 시작
    const mine = next;
    tween({
      dur: 1, delay: settle + (li ? 560 + 70 * li : 0), done: () => {
        if (scene !== mine) return;
        flows = (next?.flows || []).map((f, i) => {
          const pts2 = [];
          for (let k = 0; k < f.route.length - 1; k++) {
            const a = want.get(f.route[k]), b = want.get(f.route[k + 1]);
            if (!a || !b) return null;
            const fwd = (next.links || []).map(normLink).find(l => l.from === a.id && l.to === b.id);
            const rev = (next.links || []).map(normLink).find(l => l.from === b.id && l.to === a.id);
            const seg = rev && !fwd ? gridRoute(b, a, rev.bend).reverse() : gridRoute(a, b, fwd?.bend);
            pts2.push(...(k ? seg.slice(1) : seg));
          }
          const path = el('path', { d: roundPath(pts2.map(p => P(p[0], p[1]))), fill: 'none' }, defs);
          const len = path.getTotalLength();
          return { ...f, path, len, dur: len / SPEED, acc: (i * 0.37) % 1, rate: f.rate ?? 1 };
        }).filter(Boolean);
      },
    });

    // 화면 맞춤
    const to = bbox(list, [...wantLinks.values()].map(([l, a, b]) => gridRoute(a, b, l.bend))), from = vb || to;
    tween({ dur: vb ? 820 : 0, step: t => { vb = from.map((v, i) => v + (to[i] - v) * t); svg.setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' ')); } });
  }

  function spawn(flow, dir, kind) {
    const node = el('g', { class: 'dot' }, L.dots);
    el('circle', { r: 8, fill: FLOW[kind], opacity: 0.22 }, node);
    el('circle', { r: 4.4, fill: FLOW[kind], stroke: '#fff', 'stroke-width': 1.4 }, node);
    dots.push({ flow, dir, kind, t: 0, node });
  }
  function burst(x, y) {
    const c = el('circle', { cx: x, cy: y, r: 4, fill: 'none', stroke: FLOW.fail, 'stroke-width': 3 }, L.dots);
    const xg = el('path', { d: `M${x - 5},${y - 5} l10,10 M${x + 5},${y - 5} l-10,10`, stroke: FLOW.fail, 'stroke-width': 3, 'stroke-linecap': 'round' }, L.dots);
    tween({ dur: 520, ease: ease.out, step: t => { c.setAttribute('r', (4 + 16 * t).toFixed(1)); c.setAttribute('opacity', (1 - t).toFixed(2)); xg.setAttribute('opacity', (1 - t * t).toFixed(2)); }, done: () => { c.remove(); xg.remove(); } });
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    for (const t of [...tweens]) {
      const p = (now - t.t0 - t.delay) / (t.dur || 1);
      if (p < 0) continue;
      if (p >= 1) { tweens.delete(t); t.step?.(1); t.done?.(); } else t.step?.(t.ease(p));
    }
    if (paused) return;
    for (const f of flows) {
      f.acc += dt * f.rate;
      while (f.acc >= 1) { f.acc -= 1; spawn(f, 1, f.kind || 'request'); }
    }
    for (const d of [...dots]) {
      d.t += dt / d.flow.dur;
      const t = Math.min(1, d.t);
      const p = d.flow.path.getPointAtLength(d.flow.len * (d.dir > 0 ? t : 1 - t));
      d.node.setAttribute('transform', `translate(${p.x.toFixed(1)},${(p.y - 7).toFixed(1)})`);
      d.node.setAttribute('opacity', Math.min(1, t * 9, (1 - t) * 9 + 0.15).toFixed(2));
      if (d.t >= 1) {
        d.node.remove(); dots.splice(dots.indexOf(d), 1);
        if (d.dir > 0 && d.flow.end === 'fail') burst(p.x, p.y - 7);
        else if (d.dir > 0 && d.flow.back !== false) spawn(d.flow, -1, d.flow.backKind || 'response');
      }
    }
  }
  raf = requestAnimationFrame(frame);

  return {
    set,
    replay() { const s = scene; set({ entities: [], links: [], flows: [] }); finishAll(); set(s); },
    pause(v) { paused = v ?? !paused; return paused; },
    destroy() { cancelAnimationFrame(raf); },
  };
}
