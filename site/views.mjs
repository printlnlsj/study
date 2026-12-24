// views.mjs — 입체 그림 말고 단계에 쓸 수 있는 표현들. 형식은 CLAUDE.md의 "표현 고르기"에 있다.
// checkView는 check.mjs가 쓴다. 이 파일은 불러올 때 DOM을 건드리지 않는다.
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TONES = [undefined, 'ok', 'warn', 'bad', 'info', 'neutral'];
export const VIEW_NAME = { sequence: '순서 그림', timeline: '시간 막대', code: '코드 읽기', table: '비교표', quiz: '맞혀 보기', lab: '직접 해보기', decide: '골라 가기' };
const tone = t => (t ? ` data-tone="${t}"` : '');
const cell = c => (c && typeof c === 'object' ? c : { t: c });

// ---------- 계산식 (직접 해보기) ----------
const FN = ['min', 'max', 'ceil', 'floor', 'round'];
// 식은 이 저장소의 레슨 파일에만 있다. 바깥 입력을 넣지 않는다.
const calc = (expr, vals) => new Function(...Object.keys(vals), ...FN, `return (${expr})`)(...Object.values(vals), ...FN.map(f => Math[f]));
const range = i => (i.values ? { min: 0, max: i.values.length - 1, step: 1, value: i.values.indexOf(i.value) } : i);
const read = (i, raw) => (i.values ? i.values[+raw] : +raw);

// ---------- 코드 색 ----------
const KW = /^(def|async|await|return|if|else|elif|for|while|in|not|try|except|catch|finally|with|as|import|from|class|new|public|private|static|final|record|sealed|interface|permits|implements|switch|case|const|let|function|throw|raise|int|String|void|SELECT|INSERT|INTO|VALUES|CREATE|UNIQUE|INDEX|TABLE|ON|WHERE|EXCEPT|FROM|BEGIN|COMMIT|IF|NOT|EXISTS|CONFLICT|DO|NOTHING|AND|OR|LIKE|JOIN|LEFT|INNER|GROUP|ORDER|BY|HAVING|LIMIT|UPDATE|SET|DELETE|ALTER|DROP|OVER|PARTITION|AS|DISTINCT|RUN|COPY|CMD|ENTRYPOINT|WORKDIR|EXPOSE|export|type|enum|extends|yield|None|True|False|null|true|false)$/;
export const paint = line => line.replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|((?<!\S)(?:#|\/\/|--) .*$)|([A-Za-z_]\w*)|([^A-Za-z_"'#/-]+|.)/g,
  (m, str, com, word) => (str ? `<i class="s">${esc(m)}</i>` : com ? `<i class="c">${esc(m)}</i>` : word && KW.test(word) ? `<i class="k">${esc(m)}</i>` : esc(m)));

const codeBox = (f, inline) => {
  const notes = new Map((f.notes || []).map(n => [n.line, n]));
  return `<figure class="v-code"${tone(f.tone)}>${f.name ? `<figcaption>${esc(f.name)}</figcaption>` : ''}<div class="v-lines">${f.code.split('\n').map((l, i) => {
    const n = notes.get(i + 1);
    return `<div class="ln${n ? ' hit' : ''}"${tone(n?.tone || (n && 'info'))}><b>${i + 1}</b><code>${paint(l) || ' '}</code></div>${n ? `<p class="ln-note"${tone(n.tone || 'info')}>${inline(n.text)}</p>` : ''}`;
  }).join('')}</div>${f.out ? `<pre class="v-out"${tone(f.outTone)}><span>실행 결과</span>${esc(f.out)}</pre>` : ''}</figure>`;
};

const R = {
  // 누가 누구에게 언제 보내는가
  sequence(v, inline) {
    const n = v.actors.length, at = id => v.actors.findIndex(a => cell(a).t === id);
    return `<div class="v-seq" style="--n:${n}"><div class="sq-heads">${v.actors.map(a => `<div${tone(cell(a).tone)}>${esc(cell(a).t).replace(/([a-z])(?=[A-Z])/g, "$1<wbr>")}</div>`).join('')}</div>
      <ol>${v.messages.map((m, i) => {
      const d = `style="--i:${i}`;
      if (m.gap) return `<li class="gap" ${d}"><span>${inline(m.gap)}</span></li>`;
      if (m.at) return `<li class="self" ${d};--c:${at(m.at)}"${tone(m.tone)}><span>${inline(m.text)}</span></li>`;
      const a = at(m.from), b = at(m.to), lo = Math.min(a, b), w = Math.min(n, Math.max(Math.abs(b - a), 2)), l = Math.max(0, Math.min(n - w, (a + b + 1) / 2 - w / 2));
      return `<li class="msg ${b < a ? 'left' : ''} ${m.fail ? 'fail' : ''}" ${d};--a:${lo};--w:${Math.abs(b - a)};--tl:${l};--tw:${w}"${tone(m.tone)}><span>${inline(m.text)}</span><i></i></li>`;
    }).join('')}</ol></div>`;
  },
  // 언제 시작해 언제 끝나는가
  timeline(v, inline) {
    const pct = x => `${(x / v.max) * 100}%`, ticks = v.ticks || [0, v.max / 2, v.max];
    let k = 0;
    return `<div class="v-time">${v.panels.map(p => `<section${tone(p.tone)}>${p.title ? `<h4>${inline(p.title)}</h4>` : ''}
      ${p.lanes.map(l => `<div class="lane"><b>${esc(l.label)}</b><div class="track">${l.bars.map(([a, b, t, tn]) => `<span class="tbar" style="left:${pct(a)};width:${pct(b - a)};--i:${k++}"${tone(tn)} title="${esc(t)}">${esc(t)}</span>`).join('')}${(p.marks || []).map(([x, , tn]) => `<i class="mark" style="left:${pct(x)}"${tone(tn)}></i>`).join('')}</div></div>`).join('')}
      <div class="lane axis"><b></b><div class="track">${ticks.map(x => `<span style="left:${pct(x)}">${esc(typeof x === 'number' ? (v.labels?.[x] ?? x + (v.unit || '')) : x)}</span>`).join('')}</div></div>
      ${(p.marks || []).map(([x, t, tn]) => `<p class="mark-note"${tone(tn)}>${inline(t)}</p>`).join('')}</section>`).join('')}</div>`;
  },
  code: (v, inline) => v.files.map(f => codeBox(f, inline)).join(''),
  table: (v, inline) => `<div class="v-table"><table><thead><tr>${v.head.map((h, i) => `<th scope="col"${i === v.pick ? ' class="pick"' : ''}>${inline(h)}</th>`).join('')}</tr></thead>
    <tbody>${v.rows.map(r => `<tr>${r.map((c, i) => `<${i ? 'td' : 'th scope="row"'}${i === v.pick ? ' class="pick"' : ''}${tone(cell(c).tone)}>${inline(cell(c).t)}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  quiz: (v, inline) => `<div class="v-quiz"><h3>${inline(v.q)}</h3>${v.code ? codeBox({ code: v.code }, inline) : ''}<div class="opts">${v.options.map((o, i) => `<button data-i="${i}"><b>${'가나다라'[i]}</b><span>${inline(o.t)}</span></button>`).join('')}</div><p class="why" role="status" hidden></p></div>`,
  lab: (v, inline) => `<div class="v-lab"><div class="ins">${v.inputs.map(i => { const r = range(i); return `<label><span>${esc(i.label)}</span><output></output><input type="range" data-id="${i.id}" min="${r.min}" max="${r.max}" step="${r.step || 1}" value="${r.value}"></label>`; }).join('')}</div>
    <div class="outs">${v.outputs.map(o => `<div class="out"><span>${esc(o.label)}</span><b></b><div class="meter"><i></i></div></div>`).join('')}</div><p class="say" role="status"></p>${v.note ? `<p class="note">${inline(v.note)}</p>` : ''}</div>`,
  decide: () => '<div class="v-decide"></div>',
};

export function renderView(root, v, { inline, onAnswer }) {
  const head = `<header class="v-head"><span>${VIEW_NAME[v.type]}</span>${v.title ? `<b>${inline(v.title)}</b>` : ''}</header>`;
  root.innerHTML = head + R[v.type](v, inline);
  const $$ = s => [...root.querySelectorAll(s)], $ = s => root.querySelector(s);
  if (v.type === 'quiz') {
    $$('.opts button').forEach(b => b.onclick = () => {
      const o = v.options[+b.dataset.i], why = $('.why');
      $$('.opts button').forEach((x, i) => { x.classList.toggle('sel', x === b); x.dataset.tone = v.options[i].ok ? 'ok' : x === b ? 'bad' : ''; });
      why.hidden = false; why.dataset.tone = o.ok ? 'ok' : 'bad'; why.innerHTML = `<b>${o.ok ? '맞았다.' : '아니다.'}</b> ${inline(o.why)}`;
      onAnswer?.();
    });
  }
  if (v.type === 'lab') {
    const upd = () => {
      const vals = {};
      v.inputs.forEach(i => { const el = $(`[data-id="${i.id}"]`); vals[i.id] = read(i, el.value); el.parentNode.querySelector('output').textContent = vals[i.id].toLocaleString() + (i.unit || ''); el.setAttribute('aria-valuetext', vals[i.id] + (i.unit || '')); });
      v.outputs.forEach((o, k) => {
        const x = calc(o.expr, vals), box = $$('.out')[k], lim = z => (typeof z === 'string' ? calc(z, vals) : z);
        box.querySelector('b').textContent = x.toLocaleString(undefined, { maximumFractionDigits: o.digits ?? 0 }) + (o.unit || '');
        box.querySelector('.meter i').style.width = Math.min(100, (x / lim(o.max)) * 100) + '%';
        box.dataset.tone = o.bad !== undefined && x > lim(o.bad) ? 'bad' : o.warn !== undefined && x > lim(o.warn) ? 'warn' : 'ok';
      });
      const s = (v.say || []).find(s => !s.if || calc(s.if, vals));
      $('.say').innerHTML = s ? inline(s.text) : ''; $('.say').dataset.tone = s?.tone || 'info';
    };
    $$('input').forEach(i => i.oninput = upd); upd();
  }
  if (v.type === 'decide') {
    let path = [];
    const box = $('.v-decide'), draw = () => {
      const node = v.nodes[path.length ? path.at(-1)[1] : v.start];
      let id = v.start;
      const trail = path.map(([t, to], i) => { const q = v.nodes[id].q; id = to; return `<li><button data-back="${i}" title="여기로 돌아가기"><span>${inline(q)}</span><b>${inline(t)}</b></button></li>`; }).join('');
      box.innerHTML = `<ol class="trail">${trail}</ol>` + (node.q
        ? `<div class="ask"><h3>${inline(node.q)}</h3><div class="opts">${node.options.map((o, i) => `<button data-i="${i}"><span>${inline(o[0])}</span></button>`).join('')}</div></div>`
        : `<div class="end"${tone(node.tone || 'ok')} role="status"><h3>${inline(node.result)}</h3><p>${inline(node.why)}</p></div><button class="again">처음부터 다시 고르기</button>`);
      box.querySelectorAll('.ask button').forEach(b => b.onclick = () => { path.push(node.options[+b.dataset.i]); draw(); box.querySelector('.ask button, .again')?.focus({ preventScroll: true }); });
      box.querySelectorAll('[data-back]').forEach(b => b.onclick = () => { path = path.slice(0, +b.dataset.back); draw(); });
      const again = box.querySelector('.again'); if (again) again.onclick = () => { path = []; draw(); };
    };
    draw();
  }
}

// 형식이 틀리면 오류 문장 목록을 돌려준다
export function checkView(v) {
  const e = [], t = (x, w) => { if (!TONES.includes(x)) e.push(`모르는 tone ${x} (${w})`); };
  try {
    if (!R[v.type]) return [`모르는 view ${v.type}`];
    if (v.type === 'sequence') {
      const ids = v.actors.map(a => cell(a).t);
      if (ids.length < 2 || ids.length > 5) e.push(`actors는 2~5개다`);
      for (const m of v.messages) { t(m.tone, m.text); if (!m.gap) for (const k of m.at ? [m.at] : [m.from, m.to]) if (!ids.includes(k)) e.push(`actors에 없는 이름 ${k}`); }
    }
    if (v.type === 'timeline') for (const p of v.panels) for (const l of p.lanes) {
      let end = 0;
      for (const [a, b, x, tn] of l.bars) { t(tn, x); if (!(a < b && b <= v.max && a >= end)) e.push(`막대 범위가 틀렸다: ${l.label} ${a}~${b}`); end = b; }
    }
    if (v.type === 'code') for (const f of v.files) for (const n of f.notes || []) { t(n.tone, n.text); if (!(n.line >= 1 && n.line <= f.code.split('\n').length)) e.push(`없는 줄 번호 ${n.line}`); }
    if (v.type === 'table') for (const r of v.rows) { if (r.length !== v.head.length) e.push(`칸 수가 머리글과 다르다: ${cell(r[0]).t}`); r.forEach(c => t(cell(c).tone, cell(c).t)); }
    if (v.type === 'quiz') { if (v.options.filter(o => o.ok).length !== 1) e.push('정답은 하나여야 한다'); if (v.options.some(o => !o.why)) e.push('보기마다 why가 있어야 한다'); }
    if (v.type === 'lab') for (const pick of ['min', 'value', 'max']) {
      const vals = Object.fromEntries(v.inputs.map(i => [i.id, read(i, range(i)[pick])]));
      for (const x of [...v.outputs.flatMap(o => [o.expr, o.max, o.warn ?? 0, o.bad ?? 0]), ...(v.say || []).map(s => s.if || '1')]) if (!Number.isFinite(+calc(String(x), vals))) e.push(`계산이 안 된다: ${x}`);
    }
    if (v.type === 'decide') {
      const seen = new Set(), go = id => { const n = v.nodes[id]; if (!n) return e.push(`없는 갈래 ${id}`); if (seen.has(id)) return; seen.add(id); if (n.q) n.options.forEach(o => go(o[1])); else if (!n.result || !n.why) e.push(`결론이 비었다 ${id}`); };
      go(v.start); for (const id in v.nodes) if (!seen.has(id)) e.push(`닿을 수 없는 갈래 ${id}`);
    }
  } catch (x) { e.push(`view를 읽을 수 없다: ${x.message}`); }
  return e;
}
