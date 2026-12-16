#!/usr/bin/env node
// Measure one section of the live site for the figma-section-builder agent. Headless Chrome over the DevTools protocol, no npm packages.
// Usage: node .claude/scripts/section-measure.js "<section selector>" [--out <path prefix>] [--width 1440] [--height 900] [--depth 10] [--max 400] [--url http://localhost:3000/]
// Loads the page, scrolls the whole page so every reveal runs, turns transitions off and forces reveals visible, then prints the section's
// DOM as an indented outline (position relative to the section top, size, background, radius, flex/grid gap and padding, shadow, and for
// elements with their own text the text and font). Writes <out>.png: a screenshot of the section at full resolution.
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i < 0 ? d : argv[i + 1]; };
const sel = argv[0] && !argv[0].startsWith('--') ? argv[0] : 'main';
const W = +opt('--width', 1440), H = +opt('--height', 900), depth = +opt('--depth', 10), max = +opt('--max', 400);
const out = opt('--out', path.join(os.tmpdir(), 'section-measure'));
const url = opt('--url', 'http://localhost:3000/');
const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));
if (!CHROME) { console.error('No Chrome/Edge found; set CHROME=<path>.'); process.exit(2); }

const port = 9200 + Math.floor(Math.random() * 700);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'sm-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const done = code => { try { chrome.kill(); } catch {} setTimeout(() => { try { fs.rmSync(profile, { recursive: true, force: true }); } catch {} process.exit(code); }, 300); };

const WALK = (sel, depth, max) => `(() => {
  const sec = document.querySelector(${JSON.stringify(sel)});
  if (!sec) return { error: 'no element for ${sel.replace(/'/g, '')}' };
  const top0 = sec.getBoundingClientRect().top + scrollY;
  const out = [];
  const px = v => v.replace(/(\\d+\\.\\d{2})\\d+/g, '$1');
  const walk = (e, d) => {
    if (d > ${depth} || out.length > ${max}) return;
    const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
    const s = getComputedStyle(e);
    if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return;
    const own = [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim().replace(/\\s+/g, ' ')).join(' ').slice(0, 70);
    let line = '  '.repeat(d) + e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className && !e.className.startsWith('cu:') ? '.' + e.className.split(' ')[0] : '');
    line += ' ' + Math.round(r.x) + ',' + Math.round(r.top + scrollY - top0) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height);
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') line += ' bg:' + s.backgroundColor;
    if (s.backgroundImage !== 'none') line += ' bgi:' + s.backgroundImage.slice(0, 120);
    if (s.borderRadius !== '0px') line += ' r:' + px(s.borderRadius).slice(0, 20);
    if (s.borderTopWidth !== '0px' && s.borderTopStyle !== 'none') line += ' border:' + s.borderTopWidth + ' ' + s.borderTopColor;
    if (/flex|grid/.test(s.display)) line += ' ' + s.display + (s.flexDirection === 'column' ? ' col' : '') + ' gap:' + s.gap + ' pad:' + px(s.padding) + (s.display.includes('grid') ? ' cols:' + px(s.gridTemplateColumns).slice(0, 60) : '');
    else if (s.padding !== '0px') line += ' pad:' + px(s.padding);
    if (s.boxShadow !== 'none' && !/^rgba\\(0, 0, 0, 0\\) 0px 0px 0px 0px(, rgba\\(0, 0, 0, 0\\) 0px 0px 0px 0px)*$/.test(s.boxShadow)) line += ' shadow:' + s.boxShadow.slice(0, 120);
    if (+s.opacity < 1) line += ' op:' + s.opacity;
    if (e.tagName === 'IMG') line += ' src:' + (e.currentSrc || e.src).replace(location.origin, '') + ' fit:' + s.objectFit + ' pos:' + s.objectPosition;
    if (e.tagName === 'svg') line += ' svg';
    if (own) line += ' "' + own + '" [' + s.fontFamily.split(',')[0].replace(/"/g, '') + ' ' + s.fontWeight + ' ' + s.fontSize + '/' + px(s.lineHeight) + ' ls:' + s.letterSpacing + ' ' + s.color + (s.textTransform !== 'none' ? ' ' + s.textTransform : '') + ' ' + s.textAlign + ']';
    out.push(line);
    if (e.tagName !== 'svg') [...e.children].forEach(c => walk(c, d + 1));
  };
  walk(sec, 0);
  const r = sec.getBoundingClientRect();
  return { selector: ${JSON.stringify(sel)}, top: Math.round(top0), height: Math.round(r.height), width: Math.round(r.width), truncated: out.length > ${max}, outline: out.join('\\n') };
})()`;

(async () => {
  let tabs;
  for (let i = 0; i < 60 && !tabs; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(200); } }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => (ws.onopen = r));
  let id = 0; const pend = {};
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => (await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true })).result?.result?.value;

  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  let found = false;
  for (let i = 0; i < 90 && !found; i++) { await sleep(500); found = await ev(`!!document.querySelector(${JSON.stringify(sel)}) && document.readyState === 'complete'`); }
  if (!found) { console.error(`no element for ${sel} after 45s (is the dev server up and the selector right?)`); return done(1); }
  await sleep(1500);
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 2, y: 2 });
  await ev(`(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); })()`);
  await ev(`(async () => { const el = document.querySelector(${JSON.stringify(sel)}); if (el) { scrollTo(0, el.getBoundingClientRect().top + scrollY - 80); } await new Promise(r => setTimeout(r, 2500));
    document.querySelectorAll('.rv').forEach(e => e.classList.add('in'));
    if (el) { el.classList.add('is-in'); el.setAttribute('data-in', ''); el.querySelectorAll('[data-in]').forEach(e => e.setAttribute('data-in', '')); }
    await Promise.all([...document.querySelectorAll(${JSON.stringify(sel)} + ' img')].map(i => { i.loading = 'eager'; return i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 4000); }); }));
    const st = document.createElement('style'); st.textContent = '*{transition:none!important}.fx-on .fx,.fx,.rv{opacity:1!important}.vr-sb{display:none!important}'; document.head.appendChild(st);
    document.getAnimations().forEach(a => { try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); } catch (e) {} });
    await new Promise(r => setTimeout(r, 500)); })()`);
  const res = await ev(WALK(sel, depth, max));
  if (!res || res.error) { console.error(res ? res.error : 'evaluate failed'); return done(1); }
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: res.top, width: W, height: res.height, scale: 1 } });
  if (shot.result?.data) { fs.writeFileSync(out + '.png', Buffer.from(shot.result.data, 'base64')); res.screenshot = out + '.png'; }
  console.log(`# ${res.selector}  ${res.width}x${res.height}  (page top ${res.top})${res.truncated ? '  [outline truncated: raise --max or narrow the selector]' : ''}\n# screenshot: ${res.screenshot || 'none'}\n${res.outline}`);
  done(0);
})().catch(e => { console.error(e); done(1); });
