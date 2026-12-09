import { SECTION_CSS } from '@/lib/css-layers.mjs';

const BUNDLED = process.env.NODE_ENV === 'development' ? new Set() : new Set(SECTION_CSS.map(n => `/css/${n}.css`));

const HASHES = JSON.parse(process.env.CSS_HASHES || '{}');

export default function Stylesheet({ href }) {
  if (BUNDLED.has(href)) return null;
  const v = HASHES[href.replace('/css/', '')];
  return <link rel="stylesheet" href={v ? `${href}?v=${v}` : href} precedence="sections" />;
}
