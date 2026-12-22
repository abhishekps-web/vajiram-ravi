import Button from '@/components/ui/button';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import { notifyBatch } from '@/components/sections/course/fee-card';
import CourseTabs, { TABS_BG } from './course-tabs';

export default function CourseBar({ v, chapters }) {
  const C = P.chapters;
  return (
    // no bottom line: this bar only shows in the sticky state (phones and tablets), where the line goes and the soft shadow stays, as on the
    // desktop tabs (Raiboy, relayed by the user 2026-12-08, "the sticky bar issue is also for mobile")
    <div className="cu:fixed cu:inset-x-0 cu:z-30 cu:top-(--cbar-top,76px) cu:bg-[#FFFAF3] cu:text-(--ink) cu:shadow-[0_10px_24px_-18px_rgba(60,25,5,.35)] cu:[transform:translateY(-12px)] cu:opacity-0 cu:invisible cu:pointer-events-none cu:[transition:transform_.35s_var(--ease,ease),opacity_.25s_var(--ease,ease),visibility_0s_.35s] cu:motion-reduce:transition-none cu:data-[on]:[transform:none] cu:data-[on]:opacity-100 cu:data-[on]:visible cu:data-[on]:pointer-events-auto cu:data-[on]:[transition:transform_.35s_var(--ease,ease),opacity_.25s_var(--ease,ease),visibility_0s]" data-course-bar>
      <div className="cu:flex cu:min-[1101px]:hidden cu:max-[640px]:hidden cu:items-center cu:gap-6 cu:px-(--px,24px) cu:py-3">
        <div className="cu:flex-1 cu:min-w-0">
          <p className="cu:m-0 cu:truncate cu:[font:700_17px/1.3_var(--f)] cu:max-[640px]:text-[15px]" lang={v.lang}>{v.title}</p>
          {v.rating && (
            <p className="cu:flex cu:flex-wrap cu:items-center cu:gap-x-2.5 cu:gap-y-0.5 cu:mt-1 cu:mb-0 cu:[font:500_13px/1.3_var(--f)] cu:text-(--body)">
              <a className="cu:inline-flex cu:items-center cu:gap-1.5 cu:text-inherit cu:no-underline cu:hover:text-(--brand)" href="#reviews" data-local="">
                <span className="cu:sr-only">{v.rating.sr}</span>
                <b className="cu:[font:700_13.5px/1_var(--f)] cu:text-[#B4690E]" aria-hidden="true">{v.rating.value}</b>
                <span className="cu:relative cu:inline-flex cu:text-[rgba(45,18,4,.16)] cu:[&_svg]:size-[13px]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg></span>)}
                  <span className="cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#B4690E] cu:[&_svg]:size-[13px] cu:[&_svg]:shrink-0" style={{ width: `${(parseFloat(v.rating.value) / 5) * 100}%` }}>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg></span>)}</span>
                </span>
                <span aria-hidden="true">{v.rating.label}</span>
              </a>
            </p>
          )}
        </div>
        <div className="cu:flex cu:items-center cu:gap-4 cu:shrink-0 cu:min-[1101px]:hidden cu:max-[640px]:hidden" data-bar-end>
          {v.price && <b className="cu:[font:700_18px/1_var(--f)] cu:max-[480px]:hidden">{v.price.fig}</b>}
          {v.notify
            ? <Button href="/#contact" size="sm" iconEnd="arrow" data-talk="notify" data-prog={v.title} data-batch={notifyBatch(v)}>{P.card.notify}</Button>
            : <Button href="/#contact" size="sm" iconEnd="arrow" data-talk="">{P.card.primary}</Button>}
        </div>
      </div>
      {chapters.length > 1 && (
        <nav className="cu:bg-(--tabs-bg)" style={{ '--tabs-bg': TABS_BG }} aria-label={C.label}>
          <CourseTabs chapters={chapters} variant="bar" />
        </nav>
      )}
    </div>
  );
}

let barBound = false;
export function initCourseBar() {
  if (barBound || !document.getElementById('course')) return;
  barBound = true;
  let tick = false;
  const update = () => {
    tick = false;
    const bar = document.querySelector('[data-course-bar]');
    const h1 = document.getElementById('courseH');
    if (!bar || !h1) return;
    const nav = document.getElementById('nav');
    const gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr-gap')) || 0;
    const top = nav ? Math.max(0, nav.getBoundingClientRect().bottom + gap) : 0;
    bar.style.setProperty('--cbar-top', `${top}px`);
    const pin = document.querySelector('[data-page-chaps]');
    const wide = (innerWidth > 1100 || innerWidth <= 640) && pin;
    if (pin) {
      pin.style.setProperty('--cbar-top', `${top}px`);
      const stuck = wide && pin.getBoundingClientRect().top <= (parseFloat(getComputedStyle(pin).top) || top) + 1;
      if (stuck !== pin.hasAttribute('data-stuck')) pin.toggleAttribute('data-stuck', stuck);
      const h = wide ? `${pin.offsetHeight}px` : null;
      if (h && document.documentElement.style.getPropertyValue('--cbar-h') !== h) document.documentElement.style.setProperty('--cbar-h', h);
    }
    const course = document.getElementById('course');
    const on = !wide && (pin || h1).getBoundingClientRect().bottom < top && (!course || course.getBoundingClientRect().bottom > top + bar.offsetHeight);
    const line = top + bar.offsetHeight + 56;
    let cur = null;
    let best = -Infinity;
    bar.querySelectorAll('[data-chap]').forEach((a) => {
      const el = document.getElementById(a.dataset.chap);
      const y = el && el.getBoundingClientRect().top;
      if (el && y <= line && y > best) { best = y; cur = a.dataset.chap; }
    });
    // the first tab is the selected one until a section is reached, so the row reads as tabs from the first look
    cur ??= pin?.querySelector('[data-chap]')?.dataset.chap;
    document.querySelectorAll('#course [data-chap]').forEach((a) => {
      const now = a.dataset.chap === cur;
      if (now !== (a.getAttribute('aria-current') === 'true')) {
        a.setAttribute('aria-current', String(now));
        if (now) { const row = a.parentElement; row.scrollTo({ left: a.offsetLeft - (row.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' }); }
      }
    });
    document.querySelectorAll('#course [data-chap-ind]').forEach((ind) => {
      const a = cur && ind.parentElement.querySelector(`[data-chap="${cur}"]`);
      if (!a) { ind.removeAttribute('data-on'); return; }
      ind.style.width = `${a.offsetWidth}px`;
      ind.style.transform = `translateX(${a.offsetLeft}px)`;
      if (!ind.hasAttribute('data-on')) requestAnimationFrame(() => ind.setAttribute('data-on', ''));
    });
    if (on !== bar.hasAttribute('data-on')) {
      bar.toggleAttribute('data-on', on);
      bar.inert = !on;
      if (!wide) document.documentElement.style.setProperty('--cbar-h', on ? `${bar.offsetHeight}px` : '0px');
    }
  };
  const queue = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('course:swap', update);
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[data-chap], #course a[data-local][href^="#"]');
    const el = a && document.getElementById(a.dataset.chap || a.getAttribute('href').slice(1));
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.detail) a.blur();
    const bar = document.querySelector('[data-course-bar]');
    const pin = (innerWidth > 1100 || innerWidth <= 640) && document.querySelector('[data-page-chaps]');
    const off = parseFloat(bar?.style.getPropertyValue('--cbar-top')) + ((pin || bar)?.offsetHeight || 0) + 32;
    const y = el.getBoundingClientRect().top + scrollY - off;
    if (window.__lenis) window.__lenis.scrollTo(y);
    else scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, true);
  update();
}
