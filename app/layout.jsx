import Script from 'next/script';
import Preloader, { preloaderBoot } from '@/components/layout/preloader';
import SiteBehaviour from '@/components/layout/site-behaviour';
import PageCurtain, { curtainBoot } from '@/components/layout/page-curtain';
import WhatsAppButton from '@/components/layout/whatsapp-button';
import DevCssReload from '@/components/layout/dev-css-reload';
import DevReveal from '@/components/layout/dev-reveal';
import { ENABLE_PRELOADER, INTRO_ONCE_PER_SESSION, ENABLE_PAGE_CURTAIN } from '@/lib/config';
import { BASE_CSS } from '@/lib/css-layers.mjs';
import { cssVersion } from '@/lib/css-version.mjs';

export const metadata = {
  title: 'Best IAS Coaching in Delhi, India | Vajiram & Ravi IAS Institute',
  description: 'Vajiram & Ravi, the best IAS coaching in Delhi since 1976. UPSC CSE classroom and LIVE-Online programmes for Prelims, Mains and Interview.',
  icons: { icon: '/assets/img/brand/emblem.png' },
  openGraph: { type: 'website', siteName: 'Vajiram & Ravi IAS Institute', locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#FFFAF3',
};

const FONTS = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Geist:wght@500&family=Google+Sans:wght@400;500&family=Hanken+Grotesk:wght@400;500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,300;1,6..72,400;1,6..72,500&family=Mukta:wght@400;500;600;700&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap';

// The base stylesheets (buttons.css, then the layers v25 ... v49, in cascade order: lib/css-layers.mjs). In development each is its
// own <link> (DevCssReload swaps an edited one live); in production they are one file, public/css/base.bundle.css, joined by
// scripts/build-css.mjs before `next build` (one render-blocking request instead of ten; performance audit 2026-11-16).
// The bundle's URL carries a hash of its own bytes (user 2026-12-07, "why iam i still seeing this": a deploy changed podium.css, the
// HTML was the new one, and browsers and the edge went on serving the base.bundle.css they already had, so the page rendered new
// markup with old rules). The name never changes, so without this nothing tells a cache the file is new. Read at build time; in
// development each sheet is its own <link> and DevCssReload swaps it, so there is nothing to bust.
const CSS_V = cssVersion('base.bundle');
const BASE_HREFS = process.env.NODE_ENV === 'development'
  ? BASE_CSS.map(n => `/css/${n}.css`)
  : [`/css/base.bundle.css${CSS_V}`];

// Runs before paint: html.js (the CSS's JS-on hooks) and, with the preloader on (ENABLE_PRELOADER, lib/config.js), the intro
// itself (preloaderBoot() in components/layout/preloader.jsx: html.vrv-lock shows the overlay and holds scrolling until it lifts). With the
// preloader off only html.js is set.
const BOOT = (ENABLE_PRELOADER
  ? preloaderBoot({ oncePerSession: INTRO_ONCE_PER_SESSION })
  : "document.documentElement.classList.add('js')") + (ENABLE_PAGE_CURTAIN ? ';' + curtainBoot() : '');

export default function RootLayout({ children }) {
  return (
    // the behaviours set classes (js, vrv-lock, foot-curtain ...) and lang on <html>/<body> before and after hydration
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
        {/* the site stylesheet, served as-is from public/css: the layers v25 -> ... -> v49, linked in cascade order (each its
            own <link>, so they download in parallel; they used to @import each other, a chain that held first paint ~3s on
            phones). Sections add their own sheets after them (components/ui/stylesheet.jsx, precedence "sections"). */}
        {/* the button system (components/ui/button) comes first: placement rules in the layers after it always win, so
            sections position buttons without restyling them */}
        {BASE_HREFS.map(h => <link key={h} rel="stylesheet" href={h} precedence="base" />)}
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body suppressHydrationWarning>
        {ENABLE_PRELOADER && <Preloader />}
        {ENABLE_PAGE_CURTAIN && <PageCurtain />}
        {children}
        <WhatsAppButton />
        <SiteBehaviour />
        <Script src="https://fixh.vercel.app/widget.js" data-key="pk_anEqwTTPagzevIbB" strategy="afterInteractive" />
        {process.env.NODE_ENV === 'development' && <DevReveal />}
        {process.env.NODE_ENV === 'development' && <DevCssReload />}   {/* live-reloads public/css edits (dev only) */}
      </body>
    </html>
  );
}
