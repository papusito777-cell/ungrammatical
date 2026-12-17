// Full check of the calendar. Never deployed (tools/).
// Usage:  node tools/qa.mjs                 → tests the local copy (site/index.html)
//         node tools/qa.mjs --live          → tests https://pausardasanchez.com/adventMadeleine/ (+ server checks)
// Needs Google Chrome (macOS path below) and Node 22+. Prints PASS / FAIL / WARN lines; exit code 1 on any FAIL.
// The test browser uses its own throwaway profile, so her real progress is never touched.
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import os from 'node:os';
import { spawn, execFileSync } from 'node:child_process'; import { webcrypto as wc } from 'node:crypto';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const LIVE = process.argv.includes('--live');
const LIVE_URL = 'https://pausardasanchez.com/adventMadeleine/';
const BASE = LIVE ? LIVE_URL : 'file://' + path.join(ROOT, 'site/index.html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const HAMLET = 'Doubt thou the stars are fire; doubt that the sun doth move; doubt truth to be a liar; but never doubt I love.'.split(' ');

let fails = 0, warns = 0;
const out = (tag, msg) => { if (tag === 'FAIL') fails++; if (tag === 'WARN') warns++; console.log(`${tag.padEnd(4)} ${msg}`); };
const ok = (cond, msg, tag = 'FAIL') => out(cond ? 'PASS' : tag, msg);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

// ---------- 1. Static checks ----------
console.log('\n== Code and content');
for (const f of ['site/days.js', 'site/app.js']) {
  try { execFileSync(process.execPath, ['--check', path.join(ROOT, f)]); ok(true, `${f} parses`); } catch (e) { ok(false, `${f} has a syntax error`); }
}
const daysSrc = fs.readFileSync(path.join(ROOT, 'site/days.js'), 'utf8');
const siteSrc = ['index.html', 'days.js', 'app.js', 'style.css'].map(f => fs.readFileSync(path.join(ROOT, 'site', f), 'utf8')).join('\n');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(daysSrc + '\n;this.P=PUZZLES;this.D=DAYS;this.S=SLOTS', ctx);
const PUZ = ctx.P, DAYS = ctx.D;
ok(ctx.S === HAMLET.length, `SLOTS = ${ctx.S} matches the hidden sentence (${HAMLET.length} words)`);
const playable = Object.keys(PUZ).map(Number).sort((a, b) => a - b);
console.log(`INFO playable days: ${playable.join(', ')} · not written yet: ${DAYS.map(d => d[0]).filter(d => !PUZ[d]).join(', ') || 'none'}`);

const plan = fs.readFileSync(path.join(ROOT, 'notes/PLAN.md'), 'utf8');
const ANS = {}; for (const m of plan.matchAll(/^## Day \d+ \(Dec (\d+)\)[^\n]*?answer ([^\n]+)$/gm)) ANS[+m[1]] = m[2].trim();
const ROW = {}; for (const m of plan.matchAll(/^\| \w{3} Dec (\d+) \|[^|]*\|[^|]*\| ([^|]+?) \| ([\d–,\- ]+) \|/gm)) {
  const [a, b] = m[3].split(/[–-]/).map(Number); ROW[+m[1]] = { word: m[2].trim(), slots: b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a] };
}
async function decrypt(enc, answer) {
  const b = s => Buffer.from(s, 'base64');
  const base = await wc.subtle.importKey('raw', new TextEncoder().encode(norm(answer)), 'PBKDF2', false, ['deriveKey']);
  const k = await wc.subtle.deriveKey({ name: 'PBKDF2', salt: b(enc.salt), iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  try { return JSON.parse(new TextDecoder().decode(await wc.subtle.decrypt({ name: 'AES-GCM', iv: b(enc.iv) }, k, b(enc.ct)))); } catch { return null; }
}
const REV = {}; const used = {};
for (const d of playable) {
  if (!ANS[d]) { out('FAIL', `Dec ${d}: no "answer" heading in notes/PLAN.md`); continue; }
  const ENC = Array.isArray(PUZ[d].enc) ? PUZ[d].enc[0] : PUZ[d].enc; // a day may accept several answers (enc array); the first is the PLAN answer
  const r = await decrypt(ENC, ANS[d]); REV[d] = r;
  if (!r) { out('FAIL', `Dec ${d}: answer "${ANS[d]}" does NOT unlock the reveal`); continue; }
  const sl = r.slots || [r.slot], ws = r.slots ? String(r.word).split(' ') : [r.word];
  const exp = sl.map(i => HAMLET[i]).join(' ');
  ok(ws.join(' ') === exp, `Dec ${d}: "${ANS[d]}" unlocks "${r.word}" → slot ${sl.join(',')} (sentence has "${exp}" there)`);
  if (ROW[d]) ok(ROW[d].word === r.word && ROW[d].slots.join() === sl.join(), `Dec ${d}: matches the PLAN table (${ROW[d].word}, ${ROW[d].slots.join(',')})`);
  sl.forEach(i => { if (used[i]) out('FAIL', `slot ${i} is filled by both Dec ${used[i]} and Dec ${d}`); used[i] = d; });
  if (r.line && siteSrc.includes(r.line.slice(0, 30))) out('FAIL', `Dec ${d}: reveal line appears in plain text in site/`);
  const wrongTry = await decrypt(ENC, ANS[d] + 'x');
  ok(!wrongTry, `Dec ${d}: a wrong answer does not unlock it`);
}
for (let i = 0; i + 4 <= HAMLET.length; i++) { const run = HAMLET.slice(i, i + 4).join(' '); if (siteSrc.toLowerCase().includes(run.toLowerCase())) out('FAIL', `hidden-sentence words "${run}" appear in site/`); }
ok(!/preview|answer key|PLAN\.md/i.test(fs.readFileSync(path.join(ROOT, 'site/index.html'), 'utf8').replace(/Preview mode|preview/g, '')), 'index.html carries no notes');
// Rule 4: wrong option letters must never spell a real word
let dict = new Set(); try { dict = new Set(fs.readFileSync('/usr/share/dict/words', 'utf8').split('\n').map(w => w.toLowerCase())); } catch {}
for (const d of playable) {
  const items = PUZ[d].items; if (!items || !items.length || !ANS[d]) continue;
  const target = norm(ANS[d]).replace(/ /g, ''); let combos = [''];
  for (const it of items) combos = combos.flatMap(c => it.o.map(([l]) => c + l.toLowerCase()));
  ok(combos.includes(target), `Dec ${d}: the option letters can spell the answer ${target.toUpperCase()}`);
  const bad = combos.filter(c => c !== target && dict.has(c));
  ok(bad.length === 0, `Dec ${d}: no wrong letter combination spells a real word${bad.length ? ' (found: ' + bad.join(', ') + ')' : ''}`, 'WARN');
}

// ---------- 2. Browser ----------
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ugwy-qa-'));
const PORT = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${tmp}`, `--remote-debugging-port=${PORT}`, '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.some(t => t.type === 'page')) break; } catch {} await sleep(200); }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); let mid = 0; const pend = {}; const errs = [];
const send = (method, params = {}) => new Promise(r => { const i = ++mid; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) pend[m.id](m.result || m.error);
  if (m.method === 'Runtime.exceptionThrown') errs.push('exception: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 200));
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errs.push('console.error: ' + m.params.args.map(a => a.value || a.description).join(' ').slice(0, 200));
  if (m.method === 'Network.responseReceived' && m.params.response.status >= 400 && !/favicon/.test(m.params.response.url)) errs.push(`HTTP ${m.params.response.status} ${m.params.response.url}`);
  if (m.method === 'Network.loadingFailed' && !/favicon|net::ERR_ABORTED/.test(m.params.errorText)) errs.push('load failed: ' + m.params.errorText); };
await new Promise(r => ws.onopen = r);
await send('Runtime.enable'); await send('Page.enable'); await send('Network.enable');
const ev = async x => { const r = await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true }); return r.exceptionDetails ? `EVAL-ERR ${r.exceptionDetails.exception?.description?.slice(0, 120)}` : r.result?.value; };
const until = async (x, ms = 8000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(x)) return Date.now() - t; await sleep(60); } return -1; };
const size = (w, h = 900) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
const media = (scheme = 'dark', motion = 'no-preference') => send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }, { name: 'prefers-reduced-motion', value: motion }] });
let clockId = null;
async function go({ preview = false, at = null, clear = true } = {}) {
  if (clockId) { await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: clockId }); clockId = null; }
  if (at) clockId = (await send('Page.addScriptToEvaluateOnNewDocument', { source: `(()=>{const T0=${Date.parse(at)},p0=performance.now(),R=Date;class D extends R{constructor(...a){a.length?super(...a):super(T0+performance.now()-p0)}static now(){return T0+performance.now()-p0}};Date=D})()` })).identifier;
  await send('Page.navigate', { url: BASE }); await sleep(1200);
  await ev(`sessionStorage.clear();${clear ? 'localStorage.clear();' : ''}`);
  await send('Page.navigate', { url: 'about:blank' }); await sleep(150);
  await send('Page.navigate', { url: BASE + (preview ? '#preview-pau' : '') }); await sleep(1500);
  if (preview) { await ev("location.hash=''"); await sleep(200); }
}
const openTiles = () => ev("[...document.querySelectorAll('.tile:not(.locked)')].map(t=>+t.dataset.d).join(',')");
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i).join(',');

console.log('\n== Unlocking by date (Berlin time, simulated clock)');
await size(390); await media();
await go({ at: '2026-12-16T11:00:00Z' });
ok(await openTiles() === '16', 'Dec 16 noon: only Dec 16 is open');
ok(await ev("document.querySelector('.tile.today')?.dataset.d") === '16', 'Dec 16 is marked as today');
ok(await ev("document.querySelector('#pv').hidden && !document.querySelector('#dlg').open"), 'without #preview-pau the preview bar and Encrypt tool stay hidden');
await ev("document.querySelector('.tile[data-d=\"17\"]').click()"); await sleep(300);
ok(await ev("document.querySelector('#view').hidden"), 'tapping a locked tile does nothing');
await ev("location.hash='day-20'"); await sleep(400);
ok(await ev("document.querySelector('#view').hidden && location.hash===''"), 'typing #day-20 into the address bar does not open a locked day');
await go({ at: '2026-12-18T22:59:00Z' });
ok(await openTiles() === range(16, 18), 'Dec 18 23:59 Berlin: Dec 16–18 open, 19 still locked');
await go({ at: '2026-12-18T23:00:20Z' });
ok(await openTiles() === range(16, 19), 'Dec 19 00:00 Berlin: Dec 19 opens at midnight');
await ev("location.hash='day-19'"); await sleep(500);
ok(await ev("[...document.querySelectorAll('[data-h]')].every(b=>b.disabled)"), 'Dec 19 00:00: hints are still locked (they open at 06:00 and 12:00)');
await go({ at: '2026-12-19T11:30:00Z' }); await ev("location.hash='day-19'"); await sleep(500);
ok(await ev("[...document.querySelectorAll('[data-h]')].every(b=>!b.disabled)"), 'Dec 19 12:30: both hints are available');
await go({ at: '2026-12-17T22:59:57Z' });
ok(!(await openTiles()).split(',').includes('18'), 'tab open just before midnight: Dec 18 locked');
await sleep(4500); await ev("location.hash='x'"); await sleep(150); await ev("location.hash=''"); await sleep(300);
ok((await openTiles()).split(',').includes('18'), 'same tab after midnight: Dec 18 unlocks without a reload');
await go({ at: '2027-01-02T12:00:00Z' });
ok(await openTiles() === range(16, 31), 'January: every day open');

console.log('\n== Playing every day (wrong, then right) and the reward moment');
await go({ preview: true }); await size(390, 844);
const timings = [];
async function solveGeneric(d) {
  await ev("location.hash=''"); await sleep(150); await ev(`location.hash='day-${d}'`); await sleep(500);
  if (d === 28) {
    ok(await ev("document.querySelector('#ansPanel').hidden"), 'Dec 28: answer box hidden while the oracle talks');
    for (const t of ['no idea', '2031', 'sand', 'a kiss']) { await ev(`document.querySelector('#orcA').value=${JSON.stringify(t)};document.querySelector('#orcF').requestSubmit()`); await sleep(650); }
    ok(await until("!document.querySelector('#ansPanel').hidden", 9000) >= 0, 'Dec 28: after the three trials the banner shows and the answer box appears');
    ok(/¡INOCENTE!/.test(await ev("document.querySelector('#orcLog').innerText")), 'Dec 28: banner reads ¡INOCENTE!');
  }
  if (d === 24) {
    const place = async (w, i) => { await ev(`[...document.querySelectorAll('#xtTray [data-t]')].find(b=>b.textContent===${JSON.stringify(w)}).click()`); await ev(`document.querySelector('#xt [data-slot="${i}"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))`); };
    for (const [w, i] of [['will', 1], ['kissed', 2], ['me', 3], ['under', 4], ['mistletoe', 6]]) await place(w, i);
    await until("document.querySelector('#msg').classList.contains('no')");
    ok(await ev("document.querySelector('#msg').classList.contains('no') && !document.querySelector('#rv .reveal')"), 'Dec 24: the wrong tree (kissed, me) is rejected');
    for (const i of [2, 3]) await ev(`document.querySelector('#xt [data-slot="${i}"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))`);
    const t0 = Date.now(); await place('kiss', 2); await place('you', 3);
    const ms = await until("document.querySelector('#msg').classList.contains('ok')"); timings.push([d, ms]);
    ok(ms >= 0, `Dec 24: the right tree is accepted (${ms} ms)`);
  } else {
    await ev(`document.querySelector('#a').value='definitely wrong';document.querySelector('#f').requestSubmit()`);
    await until("document.querySelector('#msg').classList.contains('no')");
    ok(await ev("document.querySelector('#msg').classList.contains('no') && document.querySelector('#f').classList.contains('shake')"), `Dec ${d}: wrong answer → "${(await ev("document.querySelector('#msg').textContent")).slice(0, 50)}" + shake`);
    const variant = PUZ[d].items ? ANS[d].toUpperCase().split('').join(' ') : ' ' + ANS[d].toUpperCase().replace(/E/, 'É') + '! ';
    const t0 = Date.now();
    await ev(`document.querySelector('#a').value=${JSON.stringify(variant)};document.querySelector('#f').requestSubmit()`);
    const ms = await until("document.querySelector('#msg').classList.contains('ok')"); timings.push([d, ms]);
    ok(ms >= 0, `Dec ${d}: "${variant.trim()}" is accepted (${ms} ms)`);
  }
  // reward moment
  await sleep(350);
  const burst = await ev("document.querySelectorAll('.burst span').length");
  ok(burst >= 20, `Dec ${d}: celebration burst fires (${burst} hearts/sparkles)`);
  ok(await ev("document.querySelector('#rv .reveal')?.classList.contains('new')"), `Dec ${d}: reveal pops in`);
  ok(/^✓ /.test(await ev("document.querySelector('#msg').textContent")), `Dec ${d}: big "${await ev("document.querySelector('#msg').textContent")}"`);
  await sleep(900);
  ok(await ev("(()=>{const r=document.querySelector('#rv .reveal').getBoundingClientRect();return r.top<innerHeight*0.8 && r.bottom>innerHeight*0.2})()"), `Dec ${d}: page scrolled to the reveal`);
  const lit = await ev("[...document.querySelectorAll('#rv .mini .me')].map(s=>s.textContent).join(' ')");
  ok(lit === REV[d]?.word, `Dec ${d}: the sentence strip in the reveal lights up "${lit}"`);
  ok(await ev(`(${JSON.stringify(REV[d]?.slots || [REV[d]?.slot])}).every(i=>document.querySelectorAll('#bar .slot')[i].classList.contains('on'))`), `Dec ${d}: header sentence filled in`);
  ok(await until("!document.querySelector('.burst')", 4000) >= 0, `Dec ${d}: burst cleans itself up`);
  await ev("location.hash=''"); await sleep(300);
  ok(await ev(`document.querySelector('.tile[data-d="${d}"]').classList.contains('done')`), `Dec ${d}: calendar tile shows ✓`);
  ok(await ev("document.querySelectorAll('#bar .slot.pop').length") === (REV[d]?.slots || [1]).length, `Dec ${d}: back on the calendar, the new word glows in the header`);
}
for (const d of playable) await solveGeneric(d);
console.log(`INFO time from submit to "Correct" (desktop CPU; a phone takes ~2–4×): ${timings.map(([d, ms]) => `Dec ${d} ${ms} ms`).join(', ')}`);
await ev('location.reload()'); await sleep(2000);
ok(await ev("[...document.querySelectorAll('.tile.done')].map(t=>t.dataset.d).join(',')") === playable.join(','), 'after a reload every solved day keeps its ✓');
const sentence = await ev("[...document.querySelectorAll('#bar .slot')].map(s=>s.textContent.trim()||'·').join(' ')");
console.log(`INFO hidden sentence so far: ${sentence}`);
for (const d of playable) { await ev(`location.hash='day-${d}'`); await sleep(350); ok(await ev("!!document.querySelector('#rv .reveal') && !document.querySelector('#rv .reveal.new')"), `Dec ${d}: revisiting shows the reveal again (no replay of the celebration)`); await ev("location.hash=''"); await sleep(120); }
await ev("location.hash='day-24'"); await sleep(400);
ok(await ev("[...document.querySelectorAll('#xt [data-slot] text')].map(t=>t.textContent).join(' ')") === 'I will kiss you under the mistletoe', 'Dec 24: decorated tree is still there on revisit');

console.log('\n== Reduced motion (phones with "Reduce Motion" on)');
await media('dark', 'reduce'); await go({ preview: true });
await ev(`location.hash='day-${playable[0]}'`); await sleep(400);
await ev(`document.querySelector('#a').value=${JSON.stringify(ANS[playable[0]])};document.querySelector('#f').requestSubmit()`);
await until("document.querySelector('#msg').classList.contains('ok')"); await sleep(400);
ok(await ev("!document.querySelector('.burst') && document.querySelector('#msg').classList.contains('ok')"), 'no flying particles, still the big ✓ and the reveal');
ok(await ev("document.getAnimations().filter(a=>a.playState==='running').length") === 0, 'snow and other animations stand still');
await media();

console.log('\n== Layout: phone to desktop, light and dark');
await go({ preview: true });
const layoutIssues = [];
for (const w of [320, 390, 768, 1280]) for (const scheme of ['dark', 'light']) {
  await size(w); await media(scheme);
  for (const d of [0, ...DAYS.map(x => x[0])]) {
    await ev(d ? `location.hash='day-${d}'` : "location.hash=''"); await sleep(d ? 220 : 150);
    const r = await ev(`(()=>{const W=innerWidth,o=[];if(document.documentElement.scrollWidth>W+1)o.push('page scrolls sideways ('+(document.documentElement.scrollWidth-W)+'px)');
      document.querySelectorAll('.panel, .reveal').forEach(p=>{const pr=p.getBoundingClientRect();if(!pr.width)return;p.querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>pr.right+2&&getComputedStyle(e).position!=='absolute')o.push((e.className.baseVal??e.className)||e.tagName)})});
      document.querySelectorAll('.opt').forEach(b=>{if([...b.children].some(c=>c.getBoundingClientRect().bottom>b.getBoundingClientRect().bottom+1))o.push('option text spills')});
      document.querySelectorAll('button:not([hidden]), input').forEach(b=>{const r=b.getBoundingClientRect();if(r.width&&r.height<36&&!b.closest('#pv'))o.push('small tap target: '+(b.textContent||b.id).slice(0,20)+' '+Math.round(r.height)+'px')});
      return [...new Set(o)].slice(0,4).join('; ')})()`);
    if (r) layoutIssues.push(`${w}px ${scheme} ${d ? 'Dec ' + d : 'calendar'}: ${r}`);
  }
}
ok(layoutIssues.length === 0, `no layout problems on ${4 * 2} screen/theme combos × ${DAYS.length + 1} pages${layoutIssues.length ? '\n     ' + layoutIssues.slice(0, 12).join('\n     ') : ''}`);

console.log('\n== Errors');
ok(errs.length === 0, `no script errors, console errors or failed requests${errs.length ? '\n     ' + [...new Set(errs)].slice(0, 10).join('\n     ') : ''}`);

if (LIVE) {
  console.log('\n== Server');
  for (const p of ['notes/PLAN.md', 'CLAUDE.md', 'tools/encrypt.mjs', 'tools/qa.mjs', 'README.md']) { const s = (await fetch(LIVE_URL + p)).status; ok(s === 404 || s === 403, `${p} is not served (${s})`); }
  const h = await fetch(LIVE_URL); ok(/no-cache/.test(h.headers.get('cache-control') || ''), 'pages are sent with no-cache, so updates show up');
  for (const f of ['index.html', 'days.js', 'app.js', 'style.css']) { const live = await (await fetch(LIVE_URL + (f === 'index.html' ? '' : f + '?qa=' + Date.now()))).text(); ok(live === fs.readFileSync(path.join(ROOT, 'site', f), 'utf8'), `live ${f} matches the local copy`); }
}

ws.close(); chrome.kill(); await sleep(500); try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5 }); } catch {}
console.log(`\n${fails ? '✗' : '✓'} ${fails} failed, ${warns} warnings`);
process.exit(fails ? 1 : 0);
