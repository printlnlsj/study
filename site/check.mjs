// 위키와 레슨 점검: node site/check.mjs  (오류가 있으면 종료 코드 1)
import { readFileSync as read, existsSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { homedir } from 'node:os';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from './vendor/js-yaml.mjs';
import { checkView } from './views.mjs';

process.chdir(join(dirname(fileURLToPath(import.meta.url)), '..'));
const errs = [], warns = [];
const err = (f, m) => errs.push(`${f}: ${m}`), warn = (f, m) => warns.push(`${f}: ${m}`);
const CHAPTERS = ['background', 'problem', 'solution', 'technique', 'tradeoff', 'summary'];
const TYPES = ['block', 'db', 'crowd', 'device', 'zone', 'card'];
const COLORS = ['indigo', 'teal', 'coral', 'amber', 'violet', 'sky', 'slate', 'pink'];
const KINDS = ['request', 'response', 'fail', 'cache', 'write', 'static'];
const TONES = ['ok', 'warn', 'bad', 'info', 'neutral'];

// ---------- 글자 겹침 (iso.js의 배치 계산과 같은 식) ----------
const TW = 52, TH = 30, SIZE = { block: [1, 1, 44], db: [0.9, 0.9, 50], crowd: [1.5, 1.5, 8], device: [1, 0.8, 5], zone: [2, 2, 0], card: [0, 0, 0] };
const textW = (s, px) => [...String(s)].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e7f ? px : px * 0.6), 0);
function boxes(e) {
  const s = SIZE[e.type] || SIZE.block, w = e.w ?? s[0], d = e.d ?? s[1], h = e.h ?? s[2];
  const cx = (e.x - e.y) * TW, cy = (e.x + e.y) * TH, r = (w + d) / 2 * TH, out = [];
  const add = (what, x, y, bw, bh) => out.push({ id: e.id, what, x0: x - bw / 2, x1: x + bw / 2, y0: y, y1: y + bh });
  if (e.type === 'card') {
    const n = (e.lines || []).length, bh = (e.title ? 24 : 8) + n * 19 + 12;
    add('카드', cx, cy - bh, Math.max(textW(e.title || '', 11) + 8, ...(e.lines || []).map(l => textW(l.t ?? l, 12.5))) + 28, bh);
    return out;
  }
  if (e.type === 'zone') return out;
  if (e.label) add('이름', cx, cy + r + 9, textW(e.label, 13.5), 14);
  if (e.sub) add('보조 이름', cx, cy + r + 26, textW(e.sub, 11.5), 12);
  const hasLoad = typeof e.load === 'number';
  if (e.pill || hasLoad) {
    const ph = hasLoad ? 31 : 23, top = e.type === 'device' ? h + 46 : e.type === 'crowd' ? h + 24 : h;
    add('딱지', cx, cy - top - r - ph - 8, Math.max(textW(e.pill || `${e.load}%`, 12) + 22, hasLoad ? 62 : 0), ph);
  }
  return out;
}
const hit = (a, b) => Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > 3 && Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) > 3;

// ---------- 레슨 그림 파일 ----------
function checkLesson(f, sources) {
  let l;
  try { l = JSON.parse(read(f, 'utf8')); } catch (e) { return err(f, `JSON을 읽을 수 없다: ${e.message}`); }
  const metric = new Set((l.metrics || []).map(m => m.id)), legend = new Set((l.legend || []).map(g => g.kind)), used = new Set();
  const N = l.steps.length;
  if (N < 4 || N > 12) err(f, `단계가 ${N}개다 (4~12개)`);
  if (l.steps.every(s => !s.view)) warn(f, '모든 단계가 입체 그림이다. 다른 표현이 더 쉬운 단계가 없는지 본다');
  if (l.steps.at(-1).chapter !== 'summary') err(f, '마지막 단계는 summary여야 한다');
  if (!l.steps.some(s => s.chapter === 'tradeoff')) err(f, 'tradeoff 단계가 없다');
  for (const g of l.goals || []) if (!(g.step >= 1 && g.step <= N)) err(f, `goals의 step ${g.step}이 범위를 벗어난다`);
  for (const [id, e] of Object.entries(l.entities || {})) {
    if (!TYPES.includes(e.type)) err(f, `${id}: 모르는 type ${e.type}`);
    if (e.color && !COLORS.includes(e.color)) err(f, `${id}: 모르는 color ${e.color}`);
  }
  let prev = '';
  l.steps.forEach((s, i) => {
    const at = `${f} ${i + 1}단계`;
    if (!CHAPTERS.includes(s.chapter)) err(at, `모르는 chapter ${s.chapter}`);
    if (/[`*]/.test(s.title + s.short)) err(at, `제목에는 마크다운을 쓰지 않는다: ${s.title}`);
    if (s.callout && !['warn', 'insight', 'tip'].includes(s.callout.kind)) err(at, `모르는 callout ${s.callout.kind}`);
    for (const c of s.changes || []) if (!/^[+~] /.test(c)) err(at, `changes는 "+ " 또는 "~ "로 시작한다: ${c}`);
    for (const k in s.metrics || {}) if (!metric.has(k)) err(at, `선언하지 않은 지표 ${k}`);
    for (const m of ((s.body || []).join(' ') + (s.callout?.text || '') + JSON.stringify(s.view || '')).matchAll(/\[\^([^\]]+)\]/g)) if (!sources.has(m[1])) err(at, `출처에 없는 각주 ${m[1]}`);
    if (s.view) {
      for (const m of checkView(s.view)) err(at, m);
      if (s.show || s.links || s.flows) err(at, 'view와 show를 함께 쓸 수 없다');
      return;
    }
    const show = (s.show || []).map(x => (typeof x === 'string' ? { id: x } : x));
    for (const x of show) {
      if (!l.entities[x.id]) err(at, `없는 개체 ${x.id}`);
      if (x.tone && !TONES.includes(x.tone)) err(at, `모르는 tone ${x.tone}`);
    }
    const ids = new Set(show.map(x => x.id));
    if (ids.size !== show.length) err(at, '같은 개체를 두 번 적었다');
    const pairs = new Set();
    for (const k of s.links || []) {
      const [a, b] = typeof k === 'string' ? k.split('>') : [k.from, k.to];
      if (!ids.has(a) || !ids.has(b)) err(at, `링크 ${a}>${b}의 개체가 이 단계에 없다`);
      pairs.add(a + '>' + b).add(b + '>' + a);
    }
    for (const fl of s.flows || []) {
      const kind = fl.kind || 'request';
      if (!KINDS.includes(kind)) err(at, `모르는 flow ${kind}`);
      used.add(kind);
      if (fl.end !== 'fail' && fl.back !== false) used.add(fl.backKind || 'response');
      for (let j = 0; j < fl.route.length - 1; j++) if (!pairs.has(fl.route[j] + '>' + fl.route[j + 1])) err(at, `흐름 ${fl.route[j]}>${fl.route[j + 1]}에 링크가 없다`);
    }
    const scene = JSON.stringify([s.show, s.links, s.flows]);
    if (scene === prev) err(at, '그림이 앞 단계와 같다');
    prev = scene;
    const bx = show.filter(x => l.entities[x.id]).flatMap(x => boxes({ ...l.entities[x.id], ...x }));
    for (let a = 0; a < bx.length; a++) for (let b = a + 1; b < bx.length; b++)
      if (bx[a].id !== bx[b].id && hit(bx[a], bx[b])) warn(at, `글자가 겹친다: ${bx[a].id} ${bx[a].what} ↔ ${bx[b].id} ${bx[b].what}`);
  });
  for (const k of used) if (!legend.has(k)) warn(f, `범례에 없는 점 색 ${k}`);
}

// ---------- 문서 ----------
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const mds = walk('wiki').filter(f => f.endsWith('.md') && !/(^|\/)(index|log)\.md$/.test(f));
const index = read('wiki/index.md', 'utf8'), incoming = new Map(mds.map(f => [f, 0]));
for (const m of index.matchAll(/^\* \[(.+?)\]\((.+?)\)(?: - (.*))?$/gm)) if (!existsSync(join('wiki', m[2]))) err('wiki/index.md', `없는 문서 ${m[2]}`);
for (const f of mds) {
  const text = read(f, 'utf8'), m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  let fm;
  try { fm = load(m[1]); } catch (e) { err(f, `frontmatter를 읽을 수 없다: ${e.message}`); continue; }
  const body = m[2].replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]+`/g, ''), sources = new Set((fm.sources || []).map(s => s.id)), rel = f.slice(5);
  if (!fm.type) err(f, 'type이 없다');
  if (!index.includes(`(${rel}) - ${fm.description}`)) err(f, 'index.md에 없거나 description이 다르다');
  if (fm.stale_after && new Date(fm.stale_after) <= new Date()) warn(f, 'stale_after가 지났다');
  const defs = new Set([...body.matchAll(/^\[\^([^\]]+)\]:/gm)].map(x => x[1]));
  for (const x of body.matchAll(/\[\^([^\]]+)\](?!:)/g)) {
    if (!sources.has(x[1])) err(f, `출처에 없는 각주 ${x[1]}`);
    if (!defs.has(x[1])) err(f, `각주 설명 줄이 없다: ${x[1]}`);
  }
  for (const x of body.matchAll(/\]\((?!https?:|#)([^)]+\.md)\)/g)) {
    const to = normalize(join(dirname(f), x[1]));
    if (incoming.has(to)) incoming.set(to, incoming.get(to) + 1);
  }
  if (fm['x-study-lesson']) {
    for (const h of ['한 줄 정의', '핵심 용어', '외워둘 숫자', '면접 질문', '최신 동향', '이어지는 레슨']) if (!new RegExp(`^# ${h}$`, 'm').test(body)) err(f, `"# ${h}" 제목이 없다`);
    const all = body.split(/^# /m).find(x => x.startsWith('전체 정리\n')), n = (all?.match(/^## /gm) || []).length, min = fm.type === 'Entity' ? 8 : 5;
    if (n < min) err(f, `"# 전체 정리"의 갈래가 ${n}개다 (${min}개 이상)`);
    checkLesson(join(dirname(f), fm['x-study-lesson']), sources);
  }
}
for (const [f, n] of incoming) if (!n && mds.length > 1) warn(f, '들어오는 링크가 없다');

// ---------- 비공개 단어 (목록은 이 컴퓨터에만 있다) ----------
const list = process.env.PRIVATE_WORDS || join(homedir(), '.claude/skills/study-lesson/private-words.txt');
if (existsSync(list)) {
  const words = read(list, 'utf8').split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#')).map(s => new RegExp(s));
  const sh = c => execSync(c, { encoding: 'utf8' });
  const scan = (name, text) => text.split('\n').forEach((line, i) => words.forEach(w => { if (w.test(line)) err(`${name}:${i + 1}`, `비공개 단어 ${w}`); }));
  for (const f of sh('git -c core.quotepath=off ls-files -co --exclude-standard').trim().split('\n')) if (!f.startsWith('site/vendor/') && existsSync(f)) { scan(f, read(f, 'utf8')); scan('파일 이름', f); }
  scan('커밋 메시지', sh('git log --format=%B'));
} else warn('비공개 단어', `목록이 없어 검사하지 않았다 (${list})`);

// node site/check.mjs redis 처럼 쓰면 이름이 들어간 줄만 보여준다
const only = process.argv[2], pick = a => a.filter(x => !only || x.includes(only));
for (const w of pick(warns)) console.log('경고 ', w);
for (const e of pick(errs)) console.log('오류 ', e);
console.log(`문서 ${mds.length}개 · 오류 ${errs.length}개 · 경고 ${warns.length}개`);
process.exit(errs.length ? 1 : 0);
