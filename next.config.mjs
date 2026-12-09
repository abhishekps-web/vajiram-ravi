import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';
import { readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// A hash of each stylesheet in public/css, for the page sheets' URLs (components/ui/stylesheet.jsx; user 2026-12-09, "the staging link
// is not properly updated why": /about drew the new markup with the about.css the browser had cached for its hour, max-age 3600, as
// base.bundle.css did on 2026-12-07). Read here, at build time, and inlined as CSS_HASHES, since Stylesheet is reached from client
// components and cannot read files itself. In development each sheet is its own link and DevCssReload swaps it, so none is used.
const cssHashes = () => Object.fromEntries(readdirSync('public/css').filter(f => f.endsWith('.css')).map(f => [f, createHash('sha1').update(readFileSync('public/css/' + f)).digest('hex').slice(0, 10)]));

/** @type {import('next').NextConfig} */
const base = {
  output: 'export',
  images: { unoptimized: true },
  // inline the bundler CSS (the Tailwind sheets of Programmes and Success stories, ~13 KB) into the HTML: one render-blocking request
  // fewer (performance audit 2026-11-16)
  experimental: { inlineCss: true },
  turbopack: { root: import.meta.dirname },
};

// The static pages in public/ (the course finder) are served by Cloudflare as folder/index.html. The dev server does not do that, so
// in development /coursefinder, /toppers and /course-detail-v2 go to their folder/ (trailing slashes, so the pages' relative css/ and js/ links resolve) and that to its index.html.
const devStatic = {
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.16.*.*'],
  trailingSlash: true,
  async rewrites() { return ['coursefinder', 'toppers', 'course-detail-v2'].map(p => ({ source: `/${p}/`, destination: `/${p}/index.html` })); },
};

export default phase => (phase === PHASE_DEVELOPMENT_SERVER ? { ...base, ...devStatic } : { ...base, env: { CSS_HASHES: JSON.stringify(cssHashes()) } });
