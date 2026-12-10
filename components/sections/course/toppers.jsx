import Stylesheet from '@/components/ui/stylesheet';
import Tabs, { initTabs } from '@/components/ui/tabs';
import { recordWithPhotos, isCutout } from '@/components/sections/home/toppers-record';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import SectionHead from '@/components/ui/section-head';
import { T_H2_COURSE } from '@/components/ui/type';

// Rank holders (client fixes 2026-12-07, point 5, "Only CSE 2025 is shown and the first card is cut off at the left. Add year tabs
// (2025, 2024 and so on) so the record for every year can be seen, and fix the cut card"; user 2026-12-08, a screenshot of the
// earlier shield row, "use this same design and add a year tab switcher from our component", then "remove the control arrow and make
// the toppers running but make sure the running only starts after the user reaches this section and hold and start running"):
// the shared `Tabs` (as What's included) over one row of the homepage's shields per year, AIR 1 to 10. The row runs on its own
// as the old reel did, but it waits: it stands still on AIR 1 at the column's left edge (so the first card is whole, the client's
// "cut card") until the row is on screen, holds there (HOLD), and only then starts to move, looping through a second, hidden copy
// of the year's shields. It stops while the pointer is over it, while it has focus, while a finger is on it (and a moment after),
// off screen, and under reduced motion; a year whose shields all fit does not run. Picking a year starts that year from AIR 1 with
// the same hold. No fade at the edges (user 2026-12-08, "no need the fade effect"). It replaces the 2026-12-07 grid of the 2025 top ten
// plus the homepage's year record. 2025 shows the cut-out portraits rising over the shield; earlier years their archive photos,
// boxed in the shield's panel (the record's `.is-boxed`), and a missing photo the placeholder cut-out. Years whose names are only
// placeholders ("Rank holder 1", 2015 in the data) are left out: no dummy content. Shields are sized from the body column
// (`@container`, `--dw` in cqw): the fee card leaves the column only 513-852px from 1101 to 1440.
const SHOW = 10;
const YEARS = recordWithPhotos(SHOW).filter((y) => !y.people.every((p) => /^Rank holder \d+$/.test(p.n)));

const BOXED = 'cu:top-[calc(var(--dh)*.43)]! cu:w-[calc(var(--dw)*.911)]! cu:h-[calc(var(--dh)*.92)]! cu:object-cover cu:object-[50%_12%]';
// no edge fade (user 2026-12-08, "no need the fade effect"); `data-back` / `data-more` are still set by the behaviour
const ROW = 'cu:[&:not([hidden])]:flex cu:m-0 cu:p-0 cu:pt-[calc(var(--dh)*.45)] cu:pb-2 cu:list-none cu:overflow-x-auto cu:overflow-y-hidden cu:overscroll-x-contain cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:focus-visible:[outline:2px_solid_var(--brand)] cu:focus-visible:outline-offset-4 cu:rounded-sm';

export default function CourseToppers() {
  const T = P.toppers;
  return (
    <div id="rank-holders" data-tp-host="" className="rv cu:@container cu:relative cu:isolate cu:mt-8 cu:py-14 cu:max-[640px]:mt-0 cu:max-[640px]:py-10 cu:before:absolute cu:before:-z-1 cu:before:inset-y-0 cu:before:-left-[100vw] cu:before:-right-[100vw] cu:before:content-[''] cu:before:[background:var(--ground-beige)] cu:before:[background-size:100%_100%,36px_36px,auto]! cu:before:[background-attachment:fixed,scroll,scroll]! cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} aria-labelledby="rankH" data-course-ranks>
      <Stylesheet href="/css/podium.css" />
      <svg width="0" height="0" aria-hidden="true" focusable="false" className="cu:absolute">
        <clipPath id="pdPhoto" clipPathUnits="objectBoundingBox">
          <path d="M-.4 -.4H1.4V.07054H.95555V.61698C.95555 .68779 .77906 .84233 .49904 .94408C.21903 .84233 .04445 .68779 .04445 .61698V.07054H-.4Z" />
        </clipPath>
        <clipPath id="pdPhotoTall" clipPathUnits="objectBoundingBox">
          <path d="M-.4 0H1.4V.33610H.95555V.72641C.95555 .77699 .77906 .88738 .49904 .96006C.21903 .88738 .04445 .77699 .04445 .72641V.33610H-.4Z" />
        </clipPath>
      </svg>
      <div className="cu:flex cu:flex-wrap cu:items-baseline cu:justify-between cu:gap-x-6 cu:gap-y-2">
        <SectionHead titleFont={T_H2_COURSE} id="rankH" title={T.title} />
        <a href={T.allHref} className="cu:group cu:min-[641px]:ml-auto cu:inline-flex cu:items-center cu:gap-1.5 cu:[font:600_14px/1.5_var(--f)] cu:text-(--brand) cu:no-underline cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)">
          <span className="cu:underline cu:decoration-transparent cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:fine:group-hover:decoration-current">{T.all}</span>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="cu:shrink-0 cu:[transition:transform_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translateX(2px)]"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
        </a>
      </div>
      <Tabs variant="line" className="cu:mt-(--hd-gap) cu:max-w-full" label={T.years} items={YEARS.map((y) => ({ id: String(y.y), label: String(y.y), domId: `rankT-${y.y}` }))} />
      <div className="dr cu:!mx-0 cu:!mt-2 cu:[--dw:clamp(84px,12.8cqw,120px)]! cu:max-[640px]:[--dw:92px]!">
        {YEARS.map((y, yi) => (
          <ul key={y.y} id={`rank-${y.y}`} role="tabpanel" aria-labelledby={`rankT-${y.y}`} aria-label={T.label(y.y)} hidden={yi > 0 || undefined} tabIndex={0} className={ROW} data-rank-row={y.y}>
            {[0, 1].map((copy) => y.people.map((t, i) => (
              <li key={`${copy}-${t.r}`} className="dr__item cu:[&[hidden]]:hidden! cu:px-[var(--tp-pad,calc(var(--dw)*.2))]!" hidden={copy ? true : undefined} aria-hidden={copy ? true : undefined} inert={copy ? true : undefined} data-copy={copy ? '' : undefined}>
                <div className={`dr__fig ${i % 2 ? 'dr__fig--pre' : 'dr__fig--gs'}`}>
                  <span className="dr__gem" aria-hidden="true"><i></i></span>
                  <span className="dr__pic"><img src={t.src.includes('/portrait/2025/') ? t.src.replace(/\.webp$/, '-460.webp') : t.src} alt="" loading="lazy" decoding="async" className={isCutout(t.src) ? undefined : BOXED} /></span>
                </div>
                <p className="dr__n" aria-hidden="true"><small>AIR</small> {t.r}</p>
                <h3 className="dr__name">{t.n}<span className="cu:sr-only">, {T.sr(t.r, y.y)}</span></h3>
                <p className="dr__prog">UPSC CSE {y.y}{t.c ? ` · ${t.c}` : ''}</p>
              </li>
            )))}
          </ul>
        ))}
      </div>
    </div>
  );
}

const HOLD = 1600; // ms the row stands on AIR 1 once it is on screen, before it starts to run
const SPEED = 32; // px a second

export function initCourseToppers() {
  const box = document.querySelector('[data-course-ranks]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '';
  const rows = [...box.querySelectorAll('[data-rank-row]')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const row = () => rows.find((r) => !r.hidden);
  const copies = (r) => [...r.querySelectorAll('[data-copy]')];
  // the width of one set: from the first shield to the first of the copy
  const setW = (r) => { const c = copies(r)[0]; return c && !c.hidden ? c.offsetLeft - r.children[0].offsetLeft : 0; };
  let seen = false, held = 0, hover = false, touch = 0, pos = 0, last = 0, raf = 0, holdT = 0;
  const fits = (r) => { copies(r).forEach((c) => { c.hidden = true; }); const fit = r.scrollWidth - r.clientWidth <= 2; copies(r).forEach((c) => { c.hidden = fit; }); return fit; };
  const fade = (r) => {
    const max = r.scrollWidth - r.clientWidth;
    r.toggleAttribute('data-back', r.scrollLeft > 2);
    r.toggleAttribute('data-more', r.scrollLeft < max - 2);
    r.tabIndex = max > 2 ? 0 : -1;
  };
  const paused = (r) => !seen || !held || hover || touch || still.matches || r.matches(':focus-within');
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const r = row(), dt = Math.min(64, now - (last || now));
    last = now;
    if (!r || r.dataset.fit || paused(r)) return;
    if (Math.abs(r.scrollLeft - pos) > 2) pos = r.scrollLeft; // the reader moved it: carry on from there
    pos += (SPEED * dt) / 1000;
    const w = setW(r);
    if (w && pos >= w) pos -= w;
    r.scrollLeft = pos;
    fade(r);
  };
  // whole shields on first load (user 2026-12-08, "reduce the inbetween gap of the topper cards so maybe we can show the last
  // person completely while showing on the first load"): as many shields as fit the column at no less than .12 of a shield's
  // width either side, the room left shared evenly as each one's side padding (`--tp-pad`, over podium.css's .2), so the row at
  // rest ends on a whole shield (six at 1440, 33px apart, was 44px). Phones keep the swipe row's peek.
  const space = () => {
    const dr = box.querySelector('.dr'), r = row(), li = r?.children[0];
    if (!li || innerWidth <= 640) { dr.style.removeProperty('--tp-pad'); return; }
    const dw = parseFloat(getComputedStyle(li).width), w = r.clientWidth;
    const n = Math.max(1, Math.floor(w / (dw * 1.24)));
    dr.style.setProperty('--tp-pad', `${Math.floor(((w - n * dw) / (2 * n)) * 100) / 100}px`);
  };
  // a year starts on AIR 1 and holds there before it runs
  const start = () => {
    const r = row();
    if (!r) return;
    clearTimeout(holdT);
    held = 0;
    pos = 0;
    r.scrollLeft = 0;
    space();
    if (fits(r)) r.dataset.fit = ''; else delete r.dataset.fit;
    fade(r);
    if (seen) holdT = setTimeout(() => { held = 1; }, HOLD);
  };
  initTabs(box.querySelector('.tabs'), {
    onSelect: (id) => {
      rows.forEach((r) => { r.hidden = r.dataset.rankRow !== id; });
      start();
      const r = row();
      if (!r || still.matches) return;
      [...r.children].slice(0, 7).forEach((li, i) => li.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 50, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }));
    },
  });
  rows.forEach((r) => {
    r.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    r.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hover = false; });
    r.addEventListener('touchstart', () => { clearTimeout(touch); touch = setTimeout(() => { touch = 0; }, 4000); }, { passive: true });
    r.addEventListener('scroll', () => { if (r.dataset.fit !== undefined || touch || hover) fade(r); }, { passive: true });
  });
  // the hold starts only when the row is on screen; off screen it stops, and coming back it holds again
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !seen) { seen = true; clearTimeout(holdT); held = 0; holdT = setTimeout(() => { held = 1; }, HOLD); }
    else if (!e.isIntersecting && seen) { seen = false; held = 0; clearTimeout(holdT); }
  }, { threshold: 0.6 }).observe(box.querySelector('.dr'));
  addEventListener('resize', () => { space(); const r = row(); if (r) { if (fits(r)) r.dataset.fit = ''; else delete r.dataset.fit; fade(r); } }, { passive: true });
  start();
  raf = requestAnimationFrame(frame);
}
