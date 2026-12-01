import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));
if (!CHROME) { console.error('og-image: no Chrome found (set CHROME)'); process.exit(1); }

const src = path.resolve(import.meta.dirname, 'og-image.html');
const app = path.resolve(import.meta.dirname, '../app');
const og = path.join(app, 'opengraph-image.png');
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));

const r = spawnSync(CHROME, ['--headless=new', '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files',
  '--virtual-time-budget=8000', '--window-size=1200,630', `--user-data-dir=${profile}`, `--screenshot=${og}`, pathToFileURL(src).href], { stdio: 'inherit' });
fs.rmSync(profile, { recursive: true, force: true });
if (r.status !== 0 || !fs.existsSync(og)) { console.error('og-image: screenshot failed'); process.exit(1); }

fs.copyFileSync(og, path.join(app, 'twitter-image.png'));
console.log(`og-image: wrote app/opengraph-image.png and app/twitter-image.png (${Math.round(fs.statSync(og).size / 1024)} KB)`);
