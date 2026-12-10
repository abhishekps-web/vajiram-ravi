// Every behaviour on the page, in the order it runs. Each section keeps its own logic next to its component
// (components/sections/<Section>/*.js); this list is the one place that decides the order, which matters:
// e.g. the GS book hover binds before Programmes renders its books, custom-select defines window.enhanceSelect before
// the contact form uses it, page-motion enhances the "Let's talk" label, and Lenis
// must exist before scroll.js starts. Loaded in the browser only, after hydration (components/layout/site-behaviour.jsx).
import '@/lib/vendor/lenis.min.js';   // defines globalThis.Lenis (used by lib/motion/scroll.js)

import { initPreloader } from '@/components/layout/preloader';
import { initPageCurtain } from '@/components/layout/page-curtain';
import initCustomSelect from '@/components/ui/custom-select';
import { initNavMenus, initNavScrolled, initNavMore, initNavCurrent, initLangSwitch } from '@/components/layout/navigation-bar';
import { initHeroCarousel } from '@/components/sections/home/hero-banner';
import { initHeroStats } from '@/components/sections/home/hero-intro';
import { initStories } from '@/components/sections/home/stories';
import { initBatchTickets } from '@/components/sections/home/batches';
import { initResourceLinks, initResourceCards, initResourceFloat, initResourceDots } from '@/components/sections/home/resources';
import { initWhyDots } from '@/components/sections/home/why-choose';
import { initTalkToUs } from '@/components/sections/home/talk-to-us';
import { initContactForm } from '@/components/sections/contact-page';
import { initCourseContent, initCourseModes, initCourseBar } from '@/components/sections/course-detail';
import { initRelatedPosts } from '@/components/sections/related-posts';
import { initMagazineActions, initMagazineIntro, initMagazineVideo, initMagazineUse } from '@/components/sections/magazine/magazine-page';
import { initCourseShare, initCourseCard } from '@/components/sections/course/fee-card';
import { initWhatsApp } from '@/components/layout/whatsapp-button';
import { initTalkModal } from '@/components/layout/talk-modal';
import initRails from '@/components/ui/rail';
import initRise from '@/lib/motion/rise';
import initWordFill from '@/lib/motion/word-fill';
import initHeroKit from '@/lib/motion/hero-kit';
import initScroll from '@/lib/motion/scroll';
import initPageMotion from '@/lib/motion/page-motion';
import { initLifeGallery } from '@/components/sections/home/life-gallery';
import initAccordion from '@/components/ui/accordion';
import { initStars, initDiamondReel, initToppersRecord } from '@/components/sections/home/toppers';
import { initFooterCurtain, initBackToTop } from '@/components/layout/footer';
import { initBackLink } from '@/components/ui/back-link';
import { initDotWindows } from '@/components/ui/carousel-dots';
import initOffscreenPause from '@/lib/motion/offscreen-pause';

const SEQUENCE = [
  initPreloader,        // logo intro overlay
  initPageCurtain,      // page-to-page curtain (cover on an internal link; the boot script lifts it on the next page)
  initCustomSelect,     // window.enhanceSelect
  // the data-driven sections and their interactions
  initNavMenus, initNavMore, initNavCurrent, initHeroStats,
  initStories, initBatchTickets, initResourceLinks, initResourceCards, initResourceFloat, initResourceDots, initWhyDots,
  initTalkToUs, initContactForm, initCourseShare, initCourseContent, initMagazineActions, initMagazineIntro, initMagazineVideo, initMagazineUse, initRelatedPosts, initCourseModes, initCourseBar, initCourseCard, initTalkModal, initWordFill, initNavScrolled, initRails, initRise,
  // motion and the remaining section behaviours
  initHeroKit, initScroll, initHeroCarousel, initPageMotion, initWhatsApp, initStars, initDiamondReel, initToppersRecord, initLifeGallery, initAccordion,
  initFooterCurtain, initBackToTop, initBackLink, initDotWindows, initLangSwitch,
  initOffscreenPause,   // last: pauses the CSS animations of sections that are off screen (every section exists by now)
];

// Off the homepage (the course pages, app/courses/[slug], and the 404) only the site-wide behaviours run, in the same order:
// the header, footer, intro, scrolling and reveals. The rest work on the homepage's sections.
const SITE_WIDE = new Set([initPageCurtain, initResourceCards, initResourceFloat, initResourceDots, initPreloader, initCustomSelect, initBatchTickets, initNavMenus, initNavMore, initNavCurrent, initContactForm, initCourseShare, initCourseContent, initMagazineActions, initMagazineIntro, initMagazineVideo, initMagazineUse, initRelatedPosts, initCourseModes, initCourseBar, initCourseCard, initTalkModal, initWordFill, initNavScrolled, initRise, initWhatsApp,
  initScroll, initAccordion, initFooterCurtain, initBackToTop, initBackLink, initDotWindows, initLangSwitch, initOffscreenPause]);

// Yield to the browser between behaviours (performance audit 2026-11-16): run back to back they made one task of about a second on
// a mid-range phone, blocking input. The order is unchanged; once a batch has run for SLICE ms the loop lets the browser handle input
// and paint, then carries on with the next behaviour.
const SLICE = 40;
const yieldToMain = () => (globalThis.scheduler?.yield ? globalThis.scheduler.yield() : new Promise(r => setTimeout(r, 0)));

let started = false;
export async function start() {
  if (started) return;   // React Strict Mode runs effects twice in development
  started = true;
  const home = !!document.getElementById('dlPin');
  let t0 = performance.now();
  for (const init of home ? SEQUENCE : SEQUENCE.filter(f => SITE_WIDE.has(f))) {
    if (performance.now() - t0 > SLICE) { await yieldToMain(); t0 = performance.now(); }
    // one failing behaviour must not stop the rest (each used to be its own <script>)
    try { init(); } catch (e) { console.error(`[site] ${init.name} failed`, e); }
  }
  // off the homepage, the header's, drawer's and footer's in-page links (#toppers …) lead back to those sections on the homepage
  if (!home) document.querySelectorAll('a[href^="#"]:not([data-local])').forEach(a => { const h = a.getAttribute('href'); if (h.length > 1) a.setAttribute('href', '/' + h); });
}
