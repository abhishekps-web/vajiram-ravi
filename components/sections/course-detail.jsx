import CourseFeeCard, { initCourseShare, initCourseCard } from '@/app/courses/course-fee-card';
import SectionWrapper from '@/components/ui/section-wrapper';
import { FAQS } from '@/lib/data/faq';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import CourseBar, { initCourseBar } from '@/components/sections/course/course-bar';
import CourseHero from '@/components/sections/course/course-hero';
import CourseStrip, { initCourseFigs } from '@/components/sections/course/course-strip';
import CourseTabs from '@/components/sections/course/course-tabs';
import CourseOverview from '@/components/sections/course/course-overview';
import CourseIncluded, { initCourseIncluded } from '@/components/sections/course/course-included';
import CourseMethod from '@/components/sections/course/course-method';
import CourseCurriculum, { initCourseCurriculum } from '@/components/sections/course/course-curriculum';
import YellowBooks from '@/components/sections/course/yellow-books';
import CourseReader, { initCourseReader } from '@/components/sections/course/course-reader';
import CourseSchedule, { initCourseTimeline } from '@/components/sections/course/course-schedule';
import CourseLearn from '@/components/sections/course/course-learn';
import CourseIncludes from '@/components/sections/course/course-includes';
import CourseInstructors, { initCourseInstructors } from '@/components/sections/course/course-instructors';
import CourseFit from '@/components/sections/course/course-fit';
import CourseCompare, { initCourseCompare } from '@/components/sections/course/course-compare';
import CourseVs from '@/components/sections/course/course-vs';
import CourseJoin, { initCourseFees } from '@/components/sections/course/course-join';
import CourseReviews, { initReviewForm, initReviewsDialog } from '@/components/sections/course/course-reviews';
import CourseProof, { initCourseProof } from '@/components/sections/course/course-proof';
import CourseMore from '@/components/sections/course/course-more';
import { initCourseRelated } from '@/components/sections/course/course-related';
import CourseFaq from '@/components/sections/course/course-faq';
import { initFaqTabs } from '@/components/ui/faq';
import '@/app/tailwind-sections.css';

export { initCourseBar, initCourseFigs, initCourseIncluded, initCourseCurriculum, initCourseTimeline, initCourseInstructors };

const GRID = [
  'cu:grid cu:grid-cols-[minmax(0,1fr)_minmax(0,360px)] cu:gap-x-12 cu:items-start',
  'cu:[grid-template-areas:"hero_card""strip_card""chaps_card""body_card"] cu:grid-rows-[auto_auto_auto_1fr]',
  'cu:max-[1100px]:grid-cols-[minmax(0,1fr)] cu:max-[1100px]:[grid-template-areas:"hero""card""strip""chaps""body"] cu:max-[1100px]:grid-rows-none',
].join(' ');

const BODY = 'cu:[grid-area:body] cu:flex cu:flex-col cu:gap-8 cu:mt-2 cu:max-[640px]:gap-7';

const CARD_PLACE = [
  'cu:[grid-area:card] cu:self-start',
  'cu:min-[1101px]:sticky cu:min-[1101px]:top-[calc(var(--hdr-h)+var(--hdr-gap)+24px+var(--cbar-h,0px))] cu:min-[1101px]:row-[1/-1] cu:min-[1101px]:[transition:top_.35s_var(--ease,ease)]',
  'cu:max-[1100px]:max-w-[560px] cu:max-[1100px]:w-full',
].join(' ');

export default function CourseDetail({ view: v }) {
  const C = P.chapters;
  const chapters = [
    v.overview ? [1, 'overview', C.overview] : [v.learn.length, 'learn', C.learn], [v.included ? 1 : 0, 'included', C.included], [v.method ? 1 : 0, 'method', C.method], [v.content.length, 'content', C.content], [v.books ? 1 : 0, 'books', C.books], [v.reader ? 1 : 0, 'reader', C.reader], [v.schedule ? 1 : 0, 'schedule', C.schedule], [v.included ? 0 : v.includes.length, 'includes', C.includes],
    [v.instructors.length, 'instructors', C.instructors], [v.fit ? 1 : 0, 'fit', C.fit], [v.compare ? 1 : 0, 'compare', C.compare], [v.join ? 1 : 0, 'join', C.join], [v.vs ? 1 : 0, 'vs', C.vs], [v.reviews && v.rating ? 1 : 0, 'reviews', C.reviews], [1, 'proof', C.proof], [v.cards ? 0 : v.list.length, 'more', C.more], [FAQS.length, 'faq', C.faq],
  ].filter(([n]) => n > 0);
  return (
    <SectionWrapper id="course" labelledBy="courseH" compact className="cu:isolate cu:[overflow-x:clip]">
      <CourseBar v={v} chapters={chapters} />
      <div className={GRID}>
        <CourseHero v={v} />
        <CourseStrip v={v} />
        <div className={BODY}>
          <CourseTabs chapters={chapters} />
          <CourseOverview v={v} />
          <CourseIncluded v={v} />
          <CourseMethod v={v} />
          <CourseCurriculum v={v} />
          <YellowBooks v={v} />
          <CourseReader v={v} />
          <CourseSchedule v={v} />
          <CourseLearn v={v} />
          <CourseIncludes v={v} />
          <CourseInstructors v={v} />
          <CourseFit v={v} />
          <CourseCompare v={v} />
          <CourseJoin v={v} />
          <CourseVs v={v} />
          <CourseReviews v={v} />
          <CourseProof />
          <CourseMore v={v} />
          <CourseFaq v={v} />
        </div>

        <div className={CARD_PLACE}>
          <CourseFeeCard course={v} style={{ '--d': '0.2s' }} />
        </div>
      </div>
    </SectionWrapper>
  );
}

export function initCourseContent() {
  initCourseFigs();
  initCourseTimeline();
  initReviewForm();
  initReviewsDialog();
  initCourseIncluded();
  initCourseInstructors();
  initCourseCurriculum();
  initCourseProof();
  initCourseCompare();
  initCourseFees();
  initCourseReader();
  initFaqTabs();
  initCourseRelated();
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
    try { doc = await load(url); } catch { location.href = url; return; }
    const next = doc.getElementById('course');
    const cur = document.getElementById('course');
    if (!next || !cur) { location.href = url; return; }
    next.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
    await Promise.race([
      Promise.all([...next.querySelectorAll('img')].map((img) => { const i = new Image(); i.src = img.src; return i.decode().catch(() => {}); })),
      new Promise((r) => setTimeout(r, 600)),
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
      if (push) history.pushState({ course: true }, '', url);
      initCourseShare();
      initCourseCard();
      initCourseContent();
      dispatchEvent(new Event('course:swap'));
    };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(put);
    else put();
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[data-course-mode]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (a.getAttribute('aria-current')) return;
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
