// Copies one page of the client's Claude artifact (Mrw1Hp9huAz1UbANTpKiAF, its Final version) into public/review/<page>/page/, for the
// comment tool in public/review/review.js (user 2026-12-31). Run: node scripts/review-page.mjs courses
// Their own rv.js puts the Final version together from <page>-present.html + <page>-mix.json and the choices in final.json.
import fs from 'fs';
const B = 'https://a8ef7feb-d4df-4532-96e5-fb11d679459c.frame.claudeusercontent.com/_f/current/';
const id = process.argv[2]; if (!/^[\w-]+$/.test(id || '')) throw Error('Which page? e.g. courses');
const OUT = `public/review/${id}/page/`; fs.mkdirSync(OUT, { recursive: true });
const get = async (f) => { const r = await fetch(B + f); if (!r.ok) throw Error(`${f} ${r.status}`); return r; };
const text = async (f) => (await get(f)).text();
const [shell, pages, present, mixText, rv] = await Promise.all([text(''), text('pages.json').then(JSON.parse), text(`${id}-present.html`), text(`${id}-mix.json`), text('rv.js')]);
const blocks = pages.find((p) => p.id === id).blocks;
const choices = { ...JSON.parse(shell.match(/let C=FIN\?(\{.*?\}\}):get\(/)[1])[id], _fill: 'p' };
// the Claude viewer's own runtime has no place on our host, nor its build chunk
const html = present.replace(/<script>window\.__FRAME_PREAMBLE[\s\S]*?<\/script>/, '').replace(/<script>\(function\(\)\{"use strict";function e\(\)\{if\(!\("GestureEvent"in[\s\S]*?<\/script>/, '')
  .replace(/<link[^>]*_next\/static[^>]*>/g, '').replace(/<link[^>]*data-fixes-font[^>]*>/g, '').replace('<head>', '<head><meta name="robots" content="noindex,nofollow">');
// Variations 3 and 4 come as whole pages: keep the sections the Final uses, or drop the variation when it uses none
const mix = JSON.parse(mixText), extra = {};
for (const [n, key] of [['3', 'three'], ['4', 'four']]) {
  const used = blocks.filter((b) => choices[b.k] === n).flatMap((b) => b[n]?.i || []).map(String);
  if (!mix[key] || !used.length) { delete mix[key]; continue; }
  const v = await text(`${id}-${n}.html`); extra[`${id}-${n}.html`] = { v, used };
}
const files = { [`${id}-present.html`]: html, [`${id}-mix.json`]: JSON.stringify(mix), 'rv.js': rv };
for (const [f, { v }] of Object.entries(extra)) files[f] = v;
for (const m of html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([\w.-]+\.css)"/g)) files[m[1]] ??= await text(m[1]);
const names = new Set(), root = new Set(), bad = [];
for (const [f, t] of Object.entries(files)) {
  for (const m of t.matchAll(/(?<![\w/-])([\w-]+\.(?:webp|png|jpe?g|svg|avif|gif|mp4|woff2?))/g)) names.add(m[1]);
  for (const m of t.matchAll(/["'(](\/assets\/[^"')\s?#\\]+)/g)) root.add(m[1]);
}
const list = [...names];
await Promise.all(Array.from({ length: 12 }, async () => { for (let n; (n = list.pop());) { const r = await fetch(B + n); if (r.ok) fs.writeFileSync(OUT + n, Buffer.from(await r.arrayBuffer())); else bad.push(`${n} ${r.status}`); } }));
for (const [f, t] of Object.entries(files)) fs.writeFileSync(OUT + f, t);
fs.writeFileSync(OUT + 'final.json', JSON.stringify({ blocks: blocks.map((b) => ({ k: b.k, t: b.t, p: b.p, at1: b.at1, at2: b.at2, ...Object.fromEntries([1, 2, 3, 4].filter((n) => b[n]).map((n) => [n, { i: b[n].i }])) })), choices }));
const size = fs.readdirSync(OUT).reduce((s, f) => s + fs.statSync(OUT + f).size, 0);
console.log({ files: fs.readdirSync(OUT).length, MB: +(size / 1e6).toFixed(1), choices, extra: Object.fromEntries(Object.entries(extra).map(([k, v]) => [k, v.used])), notServed: bad, siteAssetsMissing: [...root].filter((x) => !fs.existsSync('public' + x)) });
