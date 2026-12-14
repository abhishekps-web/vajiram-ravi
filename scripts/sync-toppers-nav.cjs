// Copies the site header into the static toppers pages (public/toppers/index.html and ifos.html carry their own copy of it).
// Usage, with npm run dev running: node scripts/sync-toppers-nav.cjs [site url, default http://localhost:3000]
// Headless Chrome over the DevTools protocol (no npm packages): loads /faqs/, takes the rendered header (its menus filled, closed, the
// Toppers button marked current) and every CSS rule its cu: and btn classes use, then replaces each page's header block (from the
// nav-band div to the line before <main>) and writes public/toppers/css/site-nav.css. Run it after any change to the header.
const { spawn } = require('child_process'); const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(__dirname, '..'), SITE = (process.argv[2] || 'http://localhost:3000').replace(/\/+$/, '');
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const port = 9200 + Math.floor(Math.random() * 700);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nc-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const PAGE = "(() => {\n  const parts = ['.nav-band', '.notch-shield', '#nav', '#megaScrim'].map(s => document.querySelector(s).cloneNode(true));\n  const all = parts.flatMap(p => [p, ...p.querySelectorAll('*')]);\n  all.forEach(el => { ['data-open', 'data-current', 'aria-current', 'data-mega', 'data-over', 'style'].forEach(a => el.removeAttribute(a)); });\n  all.filter(el => el.matches('[aria-expanded]')).forEach(el => el.setAttribute('aria-expanded', 'false'));\n  const nav = parts[2]; nav.setAttribute('data-top', '');\n  nav.querySelector('#drawer').hidden = true;\n  nav.querySelector('#navMore').hidden = true;\n  nav.querySelectorAll('#moreMenu [data-more]').forEach(li => (li.hidden = true));\n  nav.querySelector('#toppersBtn').setAttribute('data-current', '');\n  const filled = ['#mega', '#megaTp', '#megaSm'].map(s => nav.querySelector(s).children.length).join('/');\n  const classes = new Set(all.flatMap(el => [...el.classList]));\n  const want = sel => { const toks = [...sel.matchAll(/\\.((?:\\\\.|[\\w-])+)/g)].map(m => m[1].replace(/\\\\(.)/g, '$1')); return toks.some(t => classes.has(t) && (t.startsWith('cu:') || t.startsWith('btn'))); };\n  const out = []; let n = 0; const seen = new Set();\n  const walk = (rules, wrap) => {\n    for (const r of rules) {\n      if (r instanceof CSSStyleRule) {\n        const root = /^(:root|:host|\\*|::backdrop)/.test(r.selectorText.trim());\n        if ((root && wrap.some(w => /layer (theme|properties)|@supports/.test(w))) || want(r.selectorText)) {\n          let t = r.cssText; for (let i = wrap.length - 1; i >= 0; i--) t = `${wrap[i]}{${t}}`;\n          if (!seen.has(t)) { seen.add(t); out.push(t); n++; }\n        }\n      } else if (r instanceof CSSPropertyRule || r instanceof CSSKeyframesRule) {\n        const t = r.cssText; if (!seen.has(t)) { seen.add(t); out.push(t); }\n      } else if (r.cssRules) {\n        const head = r instanceof CSSMediaRule ? `@media ${r.conditionText}` : r instanceof CSSSupportsRule ? `@supports ${r.conditionText}` : r instanceof CSSLayerBlockRule ? `@layer ${r.name}` : r instanceof CSSContainerRule ? `@container ${r.conditionText}` : null;\n        if (head) walk(r.cssRules, [...wrap, head]);\n      }\n    }\n  };\n  for (const s of document.styleSheets) { try { walk(s.cssRules, []); } catch (e) {} }\n  const missing = [...classes].filter(c => c.startsWith('cu:')).filter(c => !out.some(t => t.includes(CSS.escape(c)))).slice(0, 30);\n  return { html: parts.map(p => p.outerHTML).join('\\n'), css: out.join('\\n'), n, filled, missing };\n})()";
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let tabs; for (let i = 0; i < 60 && !tabs; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(200); } }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => (ws.onopen = r));
  let id = 0; const pend = {}; ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result?.result?.value; };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: SITE + '/faqs/' });
  await sleep(9000);
  const res = await ev(PAGE);
  if (res.filled.split('/').some(n => n === '0')) throw new Error('the header menus were empty: is the dev server up?');
  const T = path.join(ROOT, 'public/toppers');
  fs.writeFileSync(path.join(T, 'css/site-nav.css'), res.css);
  for (const f of ['index.html', 'ifos.html']) {
    const L = fs.readFileSync(path.join(T, f), 'utf8').split('\n');
    const a = L.findIndex(l => l.startsWith('<div class="nav-band')), b = L.findIndex(l => l.startsWith('<main'));
    if (a < 0 || b < a) throw new Error(f + ': header block not found');
    L.splice(a, b - a, res.html);
    const v = require('crypto').createHash('md5').update(res.css).digest('hex').slice(0, 8);
    for (let i = 0; i < L.length; i++) L[i] = L[i].replace(/css\/site-nav\.css(\?v=[^"']*)?/, `css/site-nav.css?v=${v}`);
    fs.writeFileSync(path.join(T, f), L.join('\n'));
  }
  console.log('html', res.html.length, 'css', res.css.length, 'rules', res.n, 'menus filled', res.filled, 'missing', res.missing.join(' '));
  chrome.kill(); setTimeout(() => process.exit(0), 300);
})().catch(e => { console.error(e); chrome.kill(); process.exit(1); });
