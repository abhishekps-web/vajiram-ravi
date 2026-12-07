// A stylesheet's URL carries a hash of its own bytes, so a deploy that changes a sheet is never served from a browser's or the edge's
// cache under the old name (user 2026-12-07, "why iam i still seeing this": podium.css changed, the HTML was the new one, and the
// cached base.bundle.css went on being used, so the page drew new markup with old rules). The file names never change, so nothing
// else tells a cache the bytes are new. Read once per sheet at build time, from public/css; in development each sheet is its own
// <link> and DevCssReload swaps it live, so there is nothing to bust.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const seen = new Map();

export function cssVersion(name) {
  if (process.env.NODE_ENV === 'development') return '';
  if (seen.has(name)) return seen.get(name);
  let v = '';
  try { v = `?v=${createHash('sha1').update(readFileSync(`public/css/${name}.css`)).digest('hex').slice(0, 10)}`; } catch { v = ''; }
  seen.set(name, v);
  return v;
}

// Only app/layout.jsx uses this. The section sheets (components/ui/stylesheet.jsx) are not versioned: that component is reached from
// client components, and a node:fs import there is pulled into the browser chunk, which the build refuses. A section sheet that needs
// busting can take a hash from scripts/build-css.mjs instead.
