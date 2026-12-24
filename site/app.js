// app.js — wiki/ 를 읽어 화면으로 보여준다. 빌드 과정 없음.
// ponytail: 시작할 때 모든 문서와 레슨 파일을 한 번에 받는다. 문서가 수백 개를 넘으면 검색 색인 파일을 따로 만든다.
import { marked } from './vendor/marked.esm.js';
import { load as yamlLoad } from './vendor/js-yaml.mjs';
import { createStage, FLOW } from './iso.js';
import { renderView, paint } from './views.mjs';

marked.use({ tokenizer: { del: src => (src.startsWith('~~') ? false : undefined) } }); // "1~3위, 3~5위"의 물결표가 취소선이 되지 않게 한다
marked.use({ renderer: {
  html: t => (/^<(sup class="fn"|\/sup|a href=|\/a|\/?strong>)/.test(t) ? t : esc(t)), // 백틱을 빠뜨린 <where> 같은 글자가 태그로 사라지지 않게. sup·a·strong은 아래에서 넣는다
  code: text => `<pre><code>${text.split('\n').map(paint).join('\n')}</code></pre>`,
  table: (head, body) => `<div class="tbl"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>`,
} });
const WIKI = 'wiki/';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('study:' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('study:' + k, JSON.stringify(v)); } catch { /* 저장소를 못 쓰면 진도만 저장되지 않는다 */ } },
};
const CHAPTER = { problem: '문제', solution: '해결', technique: '기법', background: '배경', tradeoff: '트레이드오프', summary: '정리' };
const CALLOUT = { warn: '주의', insight: '핵심', tip: '알아두면 좋아요' };

const docs = new Map(); // id → doc
let cats = [], bundle = {};

// ---------- 불러오기 ----------
function splitDoc(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  let fm = {};
  if (m) { try { fm = yamlLoad(m[1]) || {}; } catch { fm = {}; } }
  return { fm, body: m ? m[2] : text };
}
function sectionsOf(body, depth = 1) {
  const out = new Map(), re = new RegExp(`^\`\`\`|^${'#'.repeat(depth)} +(.+)$`, 'gm');
  let m, lastTitle = null, lastEnd = 0, fence = false;
  while ((m = re.exec(body))) {
    if (!m[1]) { fence = !fence; continue; } // 코드 안의 "# 주석"은 제목이 아니다
    if (fence) continue;
    if (lastTitle !== null) out.set(lastTitle, body.slice(lastEnd, m.index).trim());
    lastTitle = m[1].trim(); lastEnd = re.lastIndex;
  }
  if (lastTitle !== null) out.set(lastTitle, body.slice(lastEnd).trim());
  return out;
}
const getText = async path => { const r = await fetch(path).catch(() => fetch(path)); // 파일이 많아 하나쯤 끊길 수 있다. 한 번 더 부른다
  if (!r.ok) throw new Error(`${path} → ${r.status}`); return r.text(); };

async function boot() {
  const idx = splitDoc(await getText(WIKI + 'index.md'));
  bundle = idx.fm;
  let cat = null;
  for (const line of idx.body.split('\n')) {
    const h = line.match(/^#\s+(.+)/), li = line.match(/^[*-]\s+\[(.+?)\]\((.+?)\)(?:\s+-\s+(.*))?/);
    if (h) cats.push(cat = { title: h[1].trim(), ids: [] });
    else if (li && cat && li[2].endsWith('.md')) { cat.ids.push(li[2].replace(/\.md$/, '')); docs.set(li[2].replace(/\.md$/, ''), { id: li[2].replace(/\.md$/, ''), title: li[1], desc: li[3] || '', cat: cat.title }); }
  }
  cats = cats.filter(c => c.ids.length);
  await Promise.all([...docs.values()].map(async d => {
    try {
      const { fm, body } = splitDoc(await getText(WIKI + d.id + '.md'));
      Object.assign(d, { fm, title: fm.title || d.title, desc: fm.description || d.desc });
      d.body = body.replace(/^\[\^[^\]]+\]:.*$/gm, '');
      d.sections = sectionsOf(d.body);
      if (fm['x-study-lesson']) {
        const dir = d.id.includes('/') ? d.id.slice(0, d.id.lastIndexOf('/') + 1) : '';
        d.lesson = normLesson(JSON.parse(await getText(WIKI + dir + fm['x-study-lesson'])));
      }
    } catch (err) { d.error = String(err.message || err); d.fm = d.fm || {}; d.body = d.body || ''; d.sections = d.sections || new Map(); }
  }));
}

// 레슨 파일: entities 사전 + 단계별 show(덮어쓰기)를 합쳐 장면을 만든다. view가 있는 단계는 views.mjs가 그린다
function normLesson(l) {
  l.steps.forEach(s => {
    if (s.view) return;
    s.scene = {
      entities: (s.show || []).map(x => (typeof x === 'string' ? { id: x, ...l.entities[x] } : { ...l.entities[x.id], ...x })),
      links: s.links || [], flows: s.flows || [],
    };
  });
  return l;
}

// ---------- 마크다운 ----------
function md(text, doc, inline = false) {
  const src = (doc?.fm?.sources || []);
  // 각주와 굵은 글씨는 코드 밖에서만 바꾼다
  const b = String(text || '').split(/(^```[\s\S]*?^```|`[^`\n]+`)/m).map((part, k) => (k % 2 ? part : part.replace(/\[\^([^\]]+)\]/g, (_, id) => {
    const i = src.findIndex(s => s.id === id);
    return i < 0 ? '' : `<sup class="fn"><a href="${esc(src[i].resource)}" title="${esc(src[i].title || id)}">${i + 1}</a></sup>`;
  }))).join('').replace(/(^```[\s\S]*?^```)|\*\*((?:[^*\n`]|`[^`\n]*`)+)\*\*/gm, (m, code, bold) => code || `<strong>${bold}</strong>`);
  return inline ? marked.parseInline(b) : marked.parse(b);
}
// wiki 안의 .md 링크는 사이트 안 이동으로, 바깥 링크는 새 탭으로. 아직 없는 문서는 링크를 뗀다.
function fixLinks(root, doc) {
  for (const a of $$('a[href]', root)) {
    const href = a.getAttribute('href');
    if (/^[a-z]+:/i.test(href)) { a.target = '_blank'; a.rel = 'noopener'; continue; }
    if (href.startsWith('#')) continue;
    const id = new URL(href, 'http://x/' + (doc?.id || '')).pathname.slice(1).replace(/\.md$/, '');
    if (docs.has(id)) a.setAttribute('href', '#/learn/' + id);
    else { const s = document.createElement('span'); s.className = 'soon'; s.innerHTML = a.innerHTML; a.replaceWith(s); }
  }
}
const put = (node, html, doc) => { node.innerHTML = html; fixLinks(node, doc); return node; };

// ---------- 진도 ----------
const done = () => new Set(store.get('done', []));
const lessons = () => [...docs.values()].filter(d => d.lesson);
const isStale = d => d.fm?.stale_after && new Date(d.fm.stale_after) <= new Date();
const dateOf = v => (!v ? '' : typeof v === 'string' ? v.slice(0, 10) : new Date(v).toISOString().slice(0, 10));
function trust(d) {
  const g = d.fm?.generated?.at ? new Date(d.fm.generated.at) : null;
  const v = [].concat(d.fm?.verified || []).filter(x => x?.by && (!g || new Date(x.at) >= g));
  if (v.some(x => String(x.by).startsWith('human:'))) return '사람이 검증함';
  return v.length ? '자동 검증됨' : '아직 사람이 검증하지 않음';
}

// ---------- 공통 화면 ----------
function renderTree(activeId) {
  const dn = done(), all = lessons(), opened = new Set($$('#tree details[open]').map(x => x.dataset.c)); // 펼쳐 둔 분류는 단계를 넘겨도 그대로 둔다
  $('#tree').innerHTML = `<div class="tree-head">레슨 ${all.length}개</div>` + cats.map(c => {
    const ls = c.ids.map(id => docs.get(id));
    const n = ls.filter(d => dn.has(d.id)).length, tot = ls.filter(d => d.lesson).length;
    return `<details data-c="${esc(c.title)}" ${opened.has(c.title) || c.ids.includes(activeId) ? 'open' : ''}><summary><span>${esc(c.title)}</span>${tot ? `<em>${n}/${tot}</em>` : ''}</summary>${ls.map(d =>
      `<a href="#/learn/${d.id}" class="${d.id === activeId ? 'on' : ''}"><i class="${dn.has(d.id) ? 'chk' : d.lesson ? 'dot' : 'page'}"></i><span>${esc(d.title)}</span>${isStale(d) ? '<b class="stale-dot" title="점검 필요"></b>' : ''}</a>`).join('')}</details>`;
  }).join('') + `<div class="tree-foot"><span>진도</span><div class="bar"><i style="width:${all.length ? (all.filter(d => dn.has(d.id)).length / all.length) * 100 : 0}%"></i></div><b>${all.filter(d => dn.has(d.id)).length} / ${all.length}</b></div>`;
}
function setTab(tab) { $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab)); }

let cur = null; // 열려 있는 레슨 { doc, stage, step, shown }
function leaveLesson() { if (cur) { cur.stage.destroy(); cur = null; } }

// ---------- 홈 ----------
function home() {
  leaveLesson(); setTab('learn'); renderTree();
  const last = store.get('last'), ld = last && docs.get(last.id), dn = done();
  $('#main').innerHTML = `<div class="page">
    <header class="hero"><h1>${esc(bundle.title || 'study')}</h1><p>${esc(bundle.description || '')}</p>
    ${ld?.lesson ? `<a class="btn pri" href="#/learn/${ld.id}/${last.step}">이어서 보기: ${esc(ld.title)} · ${last.step}단계</a>` : ''}</header>
    ${cats.map(c => `<h2 class="cat">${esc(c.title)}</h2><div class="cards">${c.ids.map(id => {
      const d = docs.get(id);
      return `<a class="card" href="#/learn/${d.id}"><div class="card-top">${dn.has(d.id) ? '<span class="chip ok">완료</span>' : ''}${isStale(d) ? '<span class="chip warn">점검 필요</span>' : ''}${d.lesson ? `<span class="chip">${d.lesson.steps.length}단계</span><span class="chip">${d.lesson.minutes}분</span>` : '<span class="chip">문서</span>'}</div><h3>${esc(d.title)}</h3><p>${esc(d.desc)}</p><div class="tags">${(d.fm?.tags || []).map(t => `<span>#${esc(t)}</span>`).join('')}</div></a>`;
    }).join('')}</div>`).join('')}</div>`;
  document.title = bundle.title || 'study';
}

// ---------- 레슨 ----------
function metricsAt(l, n) {
  const out = {};
  for (let i = 0; i < n; i++) Object.assign(out, l.steps[i].metrics || {});
  return out;
}
function openLesson(doc, n) {
  setTab('learn'); renderTree(doc.id);
  if (!doc.lesson) return openDoc(doc);
  const l = doc.lesson, N = l.steps.length;
  n = Math.min(N, Math.max(1, n || 1));
  if (!cur || cur.doc !== doc) {
    leaveLesson();
    const sec = doc.sections, links = sectionsOf(sec.get('이어지는 레슨') || '', 2);
    const qs = [...sectionsOf(sec.get('면접 질문') || '', 2)], all = [...sectionsOf(sec.get('전체 정리') || '', 2)];
    $('#main').innerHTML = `<div class="lesson">
      <div class="l-main">
        <header class="l-head"><div class="crumb">${esc(doc.cat)}</div><h1>${esc(doc.title)}</h1><p>${esc(doc.desc)}</p>
          <div class="badges"><span class="chip">${l.minutes}분</span><span class="chip">${esc(l.level || '')}</span><span class="chip">${N}단계</span>${doc.fm.generated?.at ? `<span class="chip">작성 ${dateOf(doc.fm.generated.at)}</span>` : ''}${isStale(doc) ? '<span class="chip warn">점검 필요</span>' : ''}</div>
          ${all.length ? `<a class="btn" href="#/learn/${doc.id}/t0">전체 정리 ${all.length}갈래 보기</a>` : ''}
          ${links.get('먼저') ? `<div class="prereq"><b>먼저 보면 좋은 레슨</b><div class="mdx" id="prereq"></div></div>` : ''}</header>
        <div class="tiles" id="tiles">${(l.metrics || []).map(m => `<div class="tile" data-id="${m.id}"><span>${esc(m.label)}</span><b><i>–</i><small>${esc(m.unit || '')}</small></b></div>`).join('')}</div>
        <div class="stage-wrap" id="stage-wrap"><svg class="stage" id="stage" role="img" aria-label="${esc(doc.title)} 그림"></svg><div class="view" id="view"></div>
          <div class="legend">${(l.legend || []).map(g => `<span><i style="background:${FLOW[g.kind]}"></i>${esc(g.label)}</span>`).join('')}</div>
          <div class="stage-ctl"><button id="replay" title="다시 재생 (R)" aria-label="다시 재생"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="pause" title="일시정지 (Space)" aria-label="일시정지"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button><button id="full" title="전체 화면" aria-label="전체 화면"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>
        <ol class="stepper" id="stepper">${l.steps.map((s, i) => `<li><a href="#/learn/${doc.id}/${i + 1}" data-ch="${s.chapter}"><b>${i + 1}</b><span>${esc(s.short)}</span></a></li>`).join('')}</ol>
      </div>
      <aside class="l-side"><section class="guide" id="guide"></section>
        <section class="goals"><h4>배울 내용</h4><ul id="goals">${(l.goals || []).map(g => `<li data-step="${g.step}"><i></i><span>${md(g.text, doc, true)}</span></li>`).join('')}</ul></section></aside>
      <div class="l-after" id="after">
        ${all.length ? `<section id="all"><header><h2>전체 정리</h2><button class="btn" id="allbtn">모두 펼치기</button></header>
          <p class="lead">위 단계는 원리를, 여기는 ${esc(doc.title)} 전체를 갈래별로 다룬다.</p>
          <div class="qa">${all.map(([t], i) => `<details id="t${i + 1}"><summary><b>${i + 1}</b>${esc(t)}</summary><div class="mdx" data-t="${i}"></div></details>`).join('')}</div></section>` : ''}
        ${qs.length ? `<section><h2>면접 질문</h2><div class="qa">${qs.map(([q], i) => `<details><summary>${esc(q)}</summary><div class="mdx" data-q="${i}"></div></details>`).join('')}</div><a class="btn" href="#/practice">연습에서 카드로 풀기</a></section>` : ''}
        ${sec.get('최신 동향') ? `<section><h2>최신 동향</h2><div class="mdx" id="trend"></div></section>` : ''}
        <section><h2>출처</h2><ol class="src">${(doc.fm.sources || []).map(s => `<li><a href="${esc(s.resource)}" target="_blank" rel="noopener">${esc(s.title || s.resource)}</a></li>`).join('')}</ol>
          <p class="meta">작성 ${dateOf(doc.fm.generated?.at)} · ${esc(doc.fm.generated?.by || '')} · ${trust(doc)}${doc.fm.stale_after ? ` · ${dateOf(doc.fm.stale_after)} 이후 다시 점검` : ''}</p></section>
        ${links.get('다음') ? `<section class="next"><h2>다음 레슨</h2><div class="mdx" id="nextl"></div></section>` : ''}
      </div></div>`;
    if (links.get('먼저')) put($('#prereq'), md(links.get('먼저'), doc), doc);
    if (links.get('다음')) put($('#nextl'), md(links.get('다음'), doc), doc);
    if (sec.get('최신 동향')) put($('#trend'), md(sec.get('최신 동향'), doc), doc);
    qs.forEach(([, a], i) => put($(`[data-q="${i}"]`), md(a, doc), doc));
    all.forEach(([, a], i) => put($(`[data-t="${i}"]`), md(a, doc), doc));
    if (all.length) $('#allbtn').onclick = e => { const ds = $$('#all details'), open = ds.some(d => !d.open); ds.forEach(d => { d.open = open; }); e.target.textContent = open ? '모두 접기' : '모두 펼치기'; };
    cur = { doc, stage: createStage($('#stage')), step: 0, shown: {} };
    $('#replay').onclick = replay;
    $('#pause').onclick = () => $('#pause').classList.toggle('on', cur.stage.pause());
    $('#full').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : $('#stage-wrap').requestFullscreen?.());
    document.title = `${doc.title} · study`;
    scrollTo(0, 0);
  }
  showStep(n);
}

function replay() {
  const s = cur.doc.lesson.steps[cur.step - 1];
  if (s.view) drawView(s); else cur.stage.replay();
}
function drawView(s) {
  const lock = s.view.type === 'quiz', root = $('.lesson');
  root.classList.toggle('locked', lock); // 맞혀 보기: 답하기 전에는 설명과 지표를 가린다
  renderView($('#view'), s.view, { inline: t => md(t, cur.doc, true), onAnswer: () => root.classList.remove('locked') });
  fixLinks($('#view'), cur.doc);
}

function showStep(n) {
  const { doc } = cur, l = doc.lesson, N = l.steps.length, s = l.steps[n - 1];
  cur.step = n;
  $('#stage-wrap').dataset.view = s.view?.type || 'scene';
  $('#pause').classList.remove('on'); cur.stage.pause(!!s.view);
  $('.lesson').classList.remove('locked');
  if (s.view) drawView(s); else { $('#view').innerHTML = ''; cur.stage.set(s.scene); }
  // 지표 타일
  const mv = metricsAt(l, n);
  for (const t of $$('#tiles .tile')) {
    const m = mv[t.dataset.id] || {}, out = $('i', t), prev = cur.shown[t.dataset.id];
    t.dataset.tone = m.tone || ''; t.classList.toggle('nonum', typeof m.v !== 'number');
    if (prev === m.v) continue;
    cur.shown[t.dataset.id] = m.v;
    t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash');
    if (typeof m.v === 'number' && typeof prev === 'number') {
      const t0 = performance.now(), dec = (String(m.v).split('.')[1] || '').length, tick = now => {
        if (cur?.shown[t.dataset.id] !== m.v) return; // 그사이 값이 또 바뀌었다
        const p = Math.min(1, (now - t0) / 600), e = 1 - Math.pow(1 - p, 3);
        out.textContent = (+(prev + (m.v - prev) * e).toFixed(dec)).toLocaleString();
        if (p < 1) requestAnimationFrame(tick); else out.textContent = m.v.toLocaleString();
      };
      requestAnimationFrame(tick);
    } else out.textContent = typeof m.v === 'number' ? m.v.toLocaleString() : (m.v ?? '–');
  }
  // 단계 표시
  $$('#stepper a').forEach((a, i) => { a.classList.toggle('on', i + 1 === n); a.classList.toggle('past', i + 1 < n); });
  const on = $('#stepper a.on'), sp = $('#stepper'); if (on) sp.scrollTo({ left: on.parentNode.offsetLeft - sp.clientWidth / 2 + on.parentNode.clientWidth / 2, behavior: 'smooth' });
  // 설명
  const g = $('#guide'), nx = l.steps[n];
  put(g, `<div class="g-meta"><span>${n} / ${N}단계</span><span class="chapter" data-ch="${s.chapter}">${CHAPTER[s.chapter] || ''}</span></div>
    <h2>${esc(s.title)}</h2>${s.view?.type === 'quiz' ? '<div class="lock-note"><p>먼저 답을 골라 보면 설명이 열린다.</p><button class="btn" id="unlock">설명 바로 보기</button></div>' : ''}<div class="mdx">${md((s.body || []).join('\n\n'), doc)}</div>
    ${s.callout ? `<div class="callout" data-kind="${s.callout.kind}"><b>${CALLOUT[s.callout.kind] || ''}</b><div>${md(s.callout.text, doc, true)}</div></div>` : ''}
    ${s.changes?.length ? `<div class="changes"><h4>달라진 점</h4><ul>${s.changes.map(c => `<li class="${c[0] === '+' ? 'add' : 'mod'}"><i>${esc(c[0])}</i><span>${md(c.slice(1).trim(), doc, true)}</span></li>`).join('')}</ul></div>` : ''}
    <div class="g-nav"><a class="btn" ${n > 1 ? `href="#/learn/${doc.id}/${n - 1}"` : 'aria-disabled="true"'}>이전</a>
      ${nx ? `<a class="btn pri" href="#/learn/${doc.id}/${n + 1}">다음: ${esc(nx.short)}</a>` : `<button class="btn pri" id="to-after">면접 질문 보기</button>`}</div>
    <p class="keys"><kbd>←</kbd><kbd>→</kbd> 단계 이동${s.view ? '' : ' · <kbd>R</kbd> 다시 재생 · <kbd>Space</kbd> 일시정지'}</p>`, doc);
  if ($('#unlock')) $('#unlock').onclick = () => $('.lesson').classList.remove('locked');
  g.classList.remove('in'); void g.offsetWidth; g.classList.add('in');
  if (!nx) $('#to-after').onclick = () => $('#after').scrollIntoView({ behavior: 'smooth' });
  // 진도
  const max = store.get('max', {});
  max[doc.id] = Math.max(max[doc.id] || 0, n); store.set('max', max);
  $$('#goals li').forEach(li => li.classList.toggle('on', +li.dataset.step <= max[doc.id]));
  store.set('last', { id: doc.id, step: n });
  store.set('recent', [doc.id, ...store.get('recent', []).filter(x => x !== doc.id)].slice(0, 6));
  if (n === N && !done().has(doc.id)) { store.set('done', [...done(), doc.id]); renderTree(doc.id); }
}

// 레슨 파일이 없는 문서는 글 그대로 보여준다
function openDoc(doc) {
  leaveLesson();
  $('#main').innerHTML = `<div class="page"><header class="hero"><div class="crumb">${esc(doc.cat)}</div><h1>${esc(doc.title)}</h1><p>${esc(doc.desc)}</p></header><article class="mdx" id="art"></article></div>`;
  put($('#art'), doc.error ? `<p>문서를 불러오지 못했다: ${esc(doc.error)}</p>` : md(doc.body, doc), doc);
  document.title = `${doc.title} · study`;
}

// ---------- 연습 ----------
function cards() {
  return lessons().flatMap(d => [...sectionsOf(d.sections.get('면접 질문') || '', 2)].map(([q, a]) => ({ key: d.id + '::' + q, q, a, doc: d })));
}
let pr = { filter: '', i: 0, open: false };
function practice() {
  leaveLesson(); setTab('practice'); renderTree();
  const st = store.get('cards', {}), rank = c => ({ unknown: 0, known: 2 }[st[c.key]] ?? 1);
  const all = cards(), deck = all.filter(c => !pr.filter || c.doc.id === pr.filter).sort((a, b) => rank(a) - rank(b));
  const known = deck.filter(c => st[c.key] === 'known').length;
  if (pr.i >= deck.length) pr.i = 0;
  const c = deck[pr.i];
  $('#main').innerHTML = `<div class="page narrow"><header class="hero"><h1>연습</h1><p>질문을 보고 소리 내어 답한 뒤 답을 확인한다. 몰랐던 카드가 먼저 다시 나온다.</p></header>
    <div class="pr-bar"><select id="pf"><option value="">모든 레슨</option>${cats.map(k => `<optgroup label="${esc(k.title)}">${k.ids.filter(id => docs.get(id).lesson).map(id => `<option value="${id}" ${pr.filter === id ? 'selected' : ''}>${esc(docs.get(id).title)}</option>`).join('')}</optgroup>`).join('')}</select><span>알고 있는 카드 ${known} / ${deck.length}</span></div>
    ${c ? `<div class="flash-card ${pr.open ? 'open' : ''}"><div class="fc-meta"><a href="#/learn/${c.doc.id}">${esc(c.doc.title)}</a><span>${st[c.key] === 'known' ? '알았던 카드' : st[c.key] === 'unknown' ? '몰랐던 카드' : '새 카드'} · ${pr.i + 1} / ${deck.length}</span></div>
      <h2>${esc(c.q)}</h2>
      ${pr.open ? `<div class="mdx" id="ans"></div><div class="fc-nav"><button class="btn" id="no">몰랐다</button><button class="btn pri" id="yes">알았다</button></div>` : `<div class="fc-nav"><button class="btn pri" id="show">답 보기</button></div>`}</div>` : '<p class="empty">아직 면접 질문이 있는 레슨이 없다.</p>'}</div>`;
  $('#pf').onchange = e => { pr = { filter: e.target.value, i: 0, open: false }; practice(); };
  if (!c) return;
  if (pr.open) {
    put($('#ans'), md(c.a, c.doc), c.doc);
    const mark = v => { st[c.key] = v; store.set('cards', st); pr.open = false; if (v === 'known') pr.i = 0; else pr.i = Math.min(pr.i + 1, deck.length - 1); practice(); };
    $('#no').onclick = () => mark('unknown'); $('#yes').onclick = () => mark('known');
  } else $('#show').onclick = () => { pr.open = true; practice(); };
  document.title = '연습 · study';
}

// ---------- 치트시트 ----------
let sheetCat = '';
function cheats() {
  leaveLesson(); setTab('cheatsheets'); renderTree();
  const parts = ['한 줄 정의', '핵심 용어', '외워둘 숫자'];
  const ds = [...docs.values()].filter(d => (!sheetCat || d.cat === sheetCat) && parts.some(p => d.sections?.get(p)));
  $('#main').innerHTML = `<div class="page"><header class="hero"><h1>치트시트</h1><p>레슨마다 한 화면 요약. 회의나 면접 직전에 훑어본다.</p></header>
    <div class="pr-bar"><select id="sf" aria-label="분류"><option value="">모든 분류</option>${cats.map(k => `<option ${k.title === sheetCat ? 'selected' : ''}>${esc(k.title)}</option>`).join('')}</select><span>${ds.length}개</span></div>
    ${ds.map((d, i) => `<article class="sheet"><header><h2><a href="#/learn/${d.id}">${esc(d.title)}</a></h2>${isStale(d) ? '<span class="chip warn">점검 필요</span>' : ''}</header>
      <div class="sheet-grid">${parts.filter(p => d.sections.get(p)).map(p => `<section class="${p === '한 줄 정의' ? 'wide' : ''}"><h4>${p}</h4><div class="mdx" data-s="${i}:${p}"></div></section>`).join('')}</div></article>`).join('') || '<p class="empty">아직 요약이 있는 레슨이 없다.</p>'}</div>`;
  ds.forEach((d, i) => parts.forEach(p => { const n = $(`[data-s="${i}:${p}"]`); if (n) put(n, md(d.sections.get(p), d), d); }));
  $('#sf').onchange = e => { sheetCat = e.target.value; cheats(); };
  document.title = '치트시트 · study';
}

// ---------- 검색 ----------
const plain = s => String(s || '').replace(/\[\^[^\]]+\]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`#>]/g, '');
let index = null;
function buildIndex() {
  index = [];
  for (const d of docs.values()) {
    index.push({ kind: '레슨', title: d.title, text: d.desc, href: `#/learn/${d.id}` });
    const terms = new Set();
    (d.lesson?.steps || []).forEach((s, i) => {
      const text = plain((s.body || []).join(' ') + ' ' + (s.callout?.text || ''));
      index.push({ kind: '단계', title: s.title, text, sub: `${d.title} · ${i + 1}단계`, href: `#/learn/${d.id}/${i + 1}` });
      for (const m of ((s.body || []).join(' ')).matchAll(/\*\*([^*]+)\*\*/g)) if (!terms.has(m[1])) { terms.add(m[1]); index.push({ kind: '용어', title: m[1], text: '', sub: `${d.title} · ${i + 1}단계`, href: `#/learn/${d.id}/${i + 1}` }); }
    });
    [...sectionsOf(d.sections?.get('전체 정리') || '', 2)].forEach(([t, a], i) => index.push({ kind: '전체 정리', title: t, text: plain(a), sub: d.title, href: `#/learn/${d.id}/t${i + 1}` }));
    for (const [q, a] of sectionsOf(d.sections?.get('면접 질문') || '', 2)) index.push({ kind: '면접 질문', title: q, text: plain(a), sub: d.title, href: `#/learn/${d.id}` });
  }
}
function hl(s, q) {
  const i = s.toLowerCase().indexOf(q);
  if (i < 0) return esc(s.slice(0, 90));
  const a = Math.max(0, i - 30);
  return (a ? '…' : '') + esc(s.slice(a, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length, i + 90));
}
function runSearch() {
  const q = $('#q').value.trim().toLowerCase(), box = $('#results');
  let rows;
  if (!q) {
    const rec = store.get('recent', []).map(id => docs.get(id)).filter(Boolean);
    rows = [...rec.map(d => ({ kind: '최근', title: d.title, text: d.desc, href: `#/learn/${d.id}/${store.get('max', {})[d.id] || 1}` })), ...index.filter(r => r.kind === '레슨')];
  } else rows = index.filter(r => (r.title + ' ' + r.text).toLowerCase().includes(q)).slice(0, 40);
  box.innerHTML = rows.length ? rows.map((r, i) => `<a href="${r.href}" class="${i ? '' : 'sel'}"><span class="kind">${r.kind}</span><div><b>${q ? hl(r.title, q) : esc(r.title)}</b>${r.sub ? `<small>${esc(r.sub)}</small>` : ''}${r.text ? `<p>${q && !r.title.toLowerCase().includes(q) ? hl(r.text, q) : esc(r.text.slice(0, 90))}</p>` : ''}</div></a>`).join('') : '<p class="empty">찾은 것이 없다.</p>';
}
function toggleSearch(open) {
  const m = $('#search');
  m.hidden = !open;
  if (open) { if (!index) buildIndex(); $('#q').value = ''; runSearch(); $('#q').focus(); }
}

// ---------- 이동 ----------
function route() {
  toggleSearch(false); document.body.classList.remove('tree-open');
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'practice') return practice();
  if (parts[0] === 'cheatsheets') return cheats();
  if (parts[0] === 'learn') {
    const topic = /^t\d+$/.test(parts[parts.length - 1]) ? parts.pop() : ''; // t3 = 전체 정리의 3번째, t0 = 맨 위
    const step = /^\d+$/.test(parts[parts.length - 1]) ? +parts.pop() : 0;
    const doc = docs.get(parts.slice(1).join('/'));
    if (doc) {
      openLesson(doc, step || (cur?.doc === doc ? cur.step : 1));
      const to = topic && ($('#' + topic) || $('#all'));
      if (to) { if (to.tagName === 'DETAILS') to.open = true; to.scrollIntoView({ block: 'start' }); }
      return;
    }
  }
  home();
}

addEventListener('hashchange', route);
addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); return toggleSearch($('#search').hidden); }
  if (!$('#search').hidden) {
    const rows = $$('#results a'), i = rows.findIndex(r => r.classList.contains('sel'));
    if (e.key === 'Escape') toggleSearch(false);
    else if (e.key === 'Enter' && rows[i]) { location.hash = rows[i].getAttribute('href'); toggleSearch(false); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const j = Math.max(0, Math.min(rows.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)));
      rows[i]?.classList.remove('sel'); rows[j]?.classList.add('sel'); rows[j]?.scrollIntoView({ block: 'nearest' });
    }
    return;
  }
  if (!cur || e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  const N = cur.doc.lesson.steps.length;
  if (e.key === 'ArrowRight' && cur.step < N) location.hash = `#/learn/${cur.doc.id}/${cur.step + 1}`;
  else if (e.key === 'ArrowLeft' && cur.step > 1) location.hash = `#/learn/${cur.doc.id}/${cur.step - 1}`;
  else if (e.key.toLowerCase() === 'r') replay();
  else if (e.key === ' ' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A' && e.target.tagName !== 'SUMMARY' && !cur.doc.lesson.steps[cur.step - 1].view) { e.preventDefault(); $('#pause').click(); }
});
$('#search-btn').onclick = () => toggleSearch(true);
$('#search').onclick = e => { if (e.target.id === 'search') toggleSearch(false); };
$('#q').oninput = runSearch;
$('#menu-btn').onclick = () => document.body.classList.toggle('tree-open');
$('#scrim').onclick = () => document.body.classList.remove('tree-open');
$('#theme-btn').onclick = () => {
  const el = document.documentElement;
  const dark = el.dataset.theme ? el.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  el.dataset.theme = dark ? 'light' : 'dark';
  store.set('theme', el.dataset.theme);
};

boot().then(route).catch(err => { $('#main').innerHTML = `<p class="loading">위키를 불러오지 못했다: ${esc(err.message)}</p>`; });
