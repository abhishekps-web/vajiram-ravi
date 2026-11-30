import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SB_CATALOGUE } from '../lib/data/storybook.js';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i < 0 ? d : argv[i + 1]; };
const url = opt('--url', 'http://localhost:3000/');
const out = path.resolve(import.meta.dirname, '../public/assets/img/storybook');
const W = 1440, H = 900;
const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));
if (!CHROME) { console.error('No Chrome/Edge found; set CHROME=<path>.'); process.exit(2); }

fs.mkdirSync(out, { recursive: true });
const port = 9200 + Math.floor(Math.random() * 700);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'sb-'));
const chrome = spawn(CHROME, ['--headless=new', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const done = code => { try { chrome.kill(); } catch {} setTimeout(() => { try { fs.rmSync(profile, { recursive: true, force: true }); } catch {} process.exit(code); }, 300); };

try {
  let tabs;
  for (let i = 0; i < 60 && !tabs; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(200); } }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => (ws.onopen = r));
  let id = 0; const pend = {};
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => (await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true })).result?.result?.value;

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  await sleep(4000);
  await ev(`dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`);
  await sleep(1500);
  await ev(`(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}scrollTo(0,0);})()`);
  await ev(`(()=>{const s=document.createElement('style');s.textContent='body>:not(main),nextjs-portal{visibility:hidden!important;display:none!important}';document.head.append(s);})()`);
  await sleep(600);

  for (const s of SB_CATALOGUE.items) {
    const box = await ev(`(async()=>{const el=document.getElementById(${JSON.stringify(s.id)});if(!el)return null;el.scrollIntoView({block:'start'});await new Promise(r=>setTimeout(r,3200));const r=el.getBoundingClientRect();return {y:r.top+scrollY,h:el.offsetHeight};})()`);
    if (!box) { console.log(`skip ${s.id}: not on the page`); continue; }
    const r = await send('Page.captureScreenshot', { format: 'webp', quality: 72, clip: { x: 0, y: box.y, width: W, height: Math.min(box.h, H), scale: 0.5 } });
    const file = path.join(out, `${s.id}.webp`);
    fs.writeFileSync(file, Buffer.from(r.result.data, 'base64'));
    console.log('wrote', path.relative(process.cwd(), file));
  }
  done(0);
} catch (e) { console.error(e); done(1); }
