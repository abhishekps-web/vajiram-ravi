import CourseFeeCard, { CourseDock, initCourseShare, initCourseCard, initCourseDock } from '@/components/sections/course/fee-card';
import SectionWrapper from '@/components/ui/section-wrapper';
import { FAQS } from '@/lib/data/faq';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import CourseBar, { initCourseBar } from '@/components/sections/course/course-bar';
import CourseHero, { initCourseBack } from '@/components/sections/course/hero';
import CourseStrip, { initCourseFigs } from '@/components/sections/course/course-strip';
import CourseTabs from '@/components/sections/course/course-tabs';
import CourseOverview, { initCourseOverview } from '@/components/sections/course/course-overview';
import CourseIncluded, { initCourseIncluded } from '@/components/sections/course/course-included';
import CourseMethod, { initCourseMethod } from '@/components/sections/course/course-method';
import CourseCurriculum, { initCourseCurriculum } from '@/components/sections/course/curriculum';
import YellowBooks from '@/components/sections/course/yellow-books';
import CourseReader, { initCourseReader } from '@/components/sections/course/course-reader';
import CourseSchedule, { initCourseTimeline } from '@/components/sections/course/course-schedule';
import CourseLearn from '@/components/sections/course/course-learn';
import CourseIncludes from '@/components/sections/course/course-includes';
import CourseInstructors, { initCourseInstructors } from '@/components/sections/course/course-instructors';
import CourseFit from '@/components/sections/course/course-fit';
import CourseCompare, { initCourseCompare } from '@/components/sections/course/course-compare';
import CourseVs from '@/components/sections/course/course-vs';
import CourseWhy, { initCourseWhy } from '@/components/sections/course/course-why';
import { initReasonDots } from '@/components/ui/reason-cards';
import { initChoiceTabs } from '@/components/sections/course/choice-tabs';
import CourseJoin, { initCourseFees } from '@/components/sections/course/course-join';
import CourseReviews, { initReviewForm, initReviewsDialog, initCourseReviewsRail } from '@/components/sections/course/course-reviews';
import CourseProof, { initCourseProof } from '@/components/sections/course/course-proof';
import CourseToppers, { initCourseToppers } from '@/components/sections/course/toppers';
import CourseMore from '@/components/sections/course/course-more';
import { initCourseRelated } from '@/components/sections/course/course-related';
import BrochureForm, { initBrochureForm } from '@/components/sections/course/brochure-form';
import CourseFaq from '@/components/sections/course/course-faq';
import { initFaqTabs } from '@/components/ui/faq';
import '@/app/tailwind-sections.css';

export { initCourseBar, initCourseFigs, initCourseIncluded, initCourseCurriculum, initCourseTimeline, initCourseInstructors };

const GRID = [
  'cu:grid cu:grid-cols-[minmax(0,1fr)_minmax(0,420px)] cu:gap-x-12 cu:items-start',
  'cu:[grid-template-areas:"hero_card""strip_card""chaps_card""body_card"] cu:grid-rows-[auto_auto_auto_1fr]',
  'cu:max-[1100px]:grid-cols-[minmax(0,1fr)] cu:max-[1100px]:[grid-template-areas:"hero""card""strip""chaps""body"] cu:max-[1100px]:grid-rows-none',
].join(' ');

const BODY = 'cu:[grid-area:body] cu:flex cu:flex-col cu:gap-8 cu:mt-2 cu:max-[640px]:gap-7';

const CARD_PLACE = [
  'cu:[grid-area:card] cu:self-start cu:relative cu:z-30',
  'cu:min-[1101px]:sticky cu:min-[1101px]:top-[calc(var(--hdr-h)+var(--hdr-gap)+24px+var(--cbar-h,0px))] cu:min-[1101px]:row-[1/-1] cu:min-[1101px]:[transition:top_.35s_var(--ease,ease)]',
  'cu:max-[1100px]:max-w-[560px] cu:max-[1100px]:w-full cu:max-[1100px]:-translate-y-4 cu:max-[760px]:hidden',
].join(' ');

export default function CourseDetail({ view: v }) {
  const C = P.chapters;
  const chapters = [
    v.overview ? [1, 'overview', C.overview] : [v.learn.length, 'learn', C.learn], v.included ? [1, 'included', C.included] : [v.includes.length, 'includes', C.includes], [v.content.length, 'content', C.content],
    [v.reviews && v.rating ? 1 : 0, 'reviews', C.reviews], [v.join ? 1 : 0, 'join', C.join], [v.compare ? 1 : 0, 'compare', C.compare], [FAQS.length, 'faq', C.faq],
  ].filter(([n]) => n > 0);
  return (
    <SectionWrapper id="course" labelledBy="courseH" compact className="cu:isolate cu:[overflow-x:clip] cu:min-[0px]:pt-8!">
      <CourseBar v={v} chapters={chapters} />
      <div className={GRID}>
        <CourseHero v={v} />
        <CourseStrip v={v} />
        <div className={BODY}>
          <CourseTabs chapters={chapters} />
          {v.notify ? (
            // the notify page's order (user 2026-12-22, "we need to rearrange the IA as well: overview, who is this for, rankholders,
            // gallery, why choose this, faq"); How will the programme help you is not in it, so it is left out here
            <>
              <CourseOverview v={v} />
              <CourseFit v={v} />
              <CourseToppers />
              <CourseProof />
              <CourseWhy v={v} />
              <CourseFaq v={v} />
            </>
          ) : (<>
          {/* the order (client fixes 2026-12-07, point 3): the 11-month structure right after the Curriculum, Who it's for just
              before the fee, Why choose after How we compare, the sample pages just before the FAQs */}
          <CourseOverview v={v} />
          <CourseLearn v={v} />
          <CourseMethod v={v} />
          <CourseIncluded v={v} />
          <CourseIncludes v={v} />
          <CourseCurriculum v={v} />
          <CourseSchedule v={v} />
          <YellowBooks v={v} />
          <CourseInstructors v={v} />
          <CourseToppers />
          <CourseProof />
          <CourseReviews v={v} />
          <CourseFit v={v} />
          <CourseJoin v={v} />
          <CourseCompare v={v} />
          <CourseVs v={v} />
          <CourseWhy v={v} />
          <CourseReader v={v} />
          <CourseMore v={v} />
          <CourseFaq v={v} />
          </>)}
        </div>

        <div className={CARD_PLACE}>
          <CourseFeeCard course={v} style={{ '--d': '0.2s' }} />
        </div>
      </div>
      <CourseDock v={v} />
      {v.brochure && <BrochureForm course={v.title} />}
    </SectionWrapper>
  );
}

export function initCourseContent() {
  initCourseBack();
  initCourseFigs();
  initCourseTimeline();
  initReviewForm();
  initReviewsDialog();
  initBrochureForm();
  initCourseOverview();
  initCourseIncluded();
  initCourseMethod();
  initCourseInstructors();
  initCourseCurriculum();
  initCourseProof();
  initCourseCompare();
  initCourseFees();
  initCourseReader();
  initFaqTabs();
  initCourseRelated();
  initCourseReviewsRail();
  initCourseToppers();
  initCourseWhy();
  initChoiceTabs();   // the category pages' New / Upcoming pills
  ['choiceCards', 'fitCards'].forEach(initReasonDots);   // the category pages' swipe rows
  initCourseDock();
}

export function initCourseModes() {
  if (!document.getElementById('course')) return;
  const cache = new Map();
  const load = (url) => {
    if (!cache.has(url)) {
      cache.set(url, fetch(url).then((r) => (r.ok ? r.text() : Promise.reject(r.status))).then((t) => new DOMParser().parseFromString(t, 'text/html')));
      cache.get(url).catch(() => cache.delete(url));
    }
    return cache.get(url);
  };
  const swap = async (url, push) => {
    let doc;
    // in development the other mode is fetched again on every swap: the copy prefetched at load goes stale as soon as a file is
    // edited, and a swap then showed the old markup (user 2026-12-08, "when i select enroll live only the cta is back to normal
    // width", after the fee buttons went full width). Production keeps the prefetched copy, so the swap stays instant.
    if (process.env.NODE_ENV !== 'production') cache.delete(url);
    try { doc = await load(url); } catch { location.href = url; return; }
    const src = doc.getElementById('course');
    const cur = document.getElementById('course');
    if (!src || !cur) { location.href = url; return; }
    const next = document.importNode(src, true);
    next.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
    next.querySelectorAll('[data-course-fig-n]').forEach((el) => { el.dataset.rolled = ''; });
    const have = new Set([...cur.querySelectorAll('img')].map((img) => img.currentSrc || img.src));
    const fresh = [...next.querySelectorAll('img')].filter((img) => !have.has(img.src) && img.loading !== 'lazy');
    if (fresh.length) await Promise.race([
      Promise.all(fresh.map((img) => { const i = new Image(); i.src = img.src; return i.decode().catch(() => {}); })),
      new Promise((r) => setTimeout(r, 250)),
    ]);
    const keep = (sel, fn) => { const a = cur.querySelector(sel); const b = next.querySelector(sel); if (a && b) fn(a, b); };
    keep('[data-course-card]', (a, b) => b.toggleAttribute('data-scrolled', a.hasAttribute('data-scrolled')));
    keep('[data-course-bar]', (a, b) => { b.toggleAttribute('data-on', a.hasAttribute('data-on')); b.inert = a.inert; b.style.cssText = a.style.cssText; });
    keep('[data-inst-nav]', (a, b) => { b.hidden = a.hidden; });
    const y = scrollY;
    const put = () => {
      cur.replaceWith(next);
      if (Math.abs(scrollY - y) > 1) scrollTo(0, y);
      document.title = doc.title;
      if (push) history.pushState({ course: true, back: (history.state?.back || 0) + 1 }, '', url);
      initCourseShare();
      initCourseCard();
      initCourseContent();
      dispatchEvent(new Event('course:swap'));
      prefetch();
    };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(put);
    else put();
  };
  const prefetch = () => {
    const go = () => document.querySelectorAll('a[data-course-mode]:not([aria-current])').forEach((a) => load(a.href));
    if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 2000 }); else setTimeout(go, 1200);
  };
  prefetch();
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[data-course-mode]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (a.getAttribute('aria-current')) return;
    a.parentElement.querySelectorAll('a[data-course-mode]').forEach((x) => (x === a ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
    swap(a.href, true);
  });
  const warm = (e) => {
    const a = e.target.closest?.('a[data-course-mode]');
    if (a && !a.getAttribute('aria-current')) load(a.href);
  };
  document.addEventListener('pointerover', warm);
  document.addEventListener('focusin', warm);
  addEventListener('popstate', () => swap(location.href, false));
}
