import ReasonCards, { initReasonDots } from '@/components/ui/reason-cards';
import { ICONS as HOME_ICONS } from '@/components/sections/home/why-choose';
import { ICONS as FIT_ICONS } from '@/components/sections/course/course-fit';
import SectionHead from '@/components/ui/section-head';
import { T_H2_COURSE } from '@/components/ui/type';

// "Why choose this programme" (client fixes 2026-12-07, point 4): after How we compare, the approved course page's six reasons
// (claude.ai/artifact/SqALrcEb4oUzYnd17zuFqw). Laid out as the homepage's "Why Vajiram & Ravi" reasons, the shared `ReasonCards`
// (paper cards, an icon disc beside the title, the line under both; two across in the course column, where three squeezed the titles to three or four lines; a swipe row with dots on phones), on the page's
// own ground (user 2026-12-07, "this ui is not blending the page": it was a full-bleed dark brown band). Icons from the homepage
// reasons and Who it's for (the third field of each item in `FAMILY_WHY`).
// Each reason's own icon (user 2026-12-08, "icon should match the context"): the borrowed ones said other things (a building for the
// syllabus, two people for one fee, a play screen for revision). Drawn on the set's 48px grid, 3px round stroke, the spark at the top
// right: the syllabus read through a lens; Prelims and Mains as two parallel tracks from one start; an answer being written; replay
// (revision classes and recordings); one paid pass (a ticket with its tear line and a tick). Twenty years keeps the medal.
const WHY_ICONS = {
  syllabus: (
    <>
      <path d="M31 21V8a3 3 0 0 0-3-3H8a3 3 0 0 0-3 3v28a3 3 0 0 0 3 3h13" />
      <path d="M11 13h14M11 19.5h14M11 26h7" />
      <circle cx="31" cy="31" r="8" />
      <path d="M37 37l6 6" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
  together: (
    <>
      <circle cx="8.5" cy="26" r="3.5" />
      <path d="M12 26c5 0 5-8 11-8h17M12 26c5 0 5 8 11 8h17" />
      <path d="M35 13l5 5-5 5M35 29l5 5-5 5" />
      <path d="M40 6l2.5-2.5M43 11l3.5-.5" />
    </>
  ),
  answer: (
    <>
      <path d="M34 14V8a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v32a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3v-2" />
      <path d="M12 13h14M12 20h12M12 27h6" />
      <path d="M38 16l5 5-15 15-6.5 1.5L23 31Z" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
  replay: (
    <>
      <path d="M38 25a15 15 0 1 1-4.4-10.6" />
      <path d="M33 7.4l.6 7-7 .6" />
      <path d="M19.5 18.5v13l11-6.5Z" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
  pass: (
    <>
      <path d="M5 13h36v8.5a4 4 0 0 0 0 8V38H5v-8.5a4 4 0 0 0 0-8Z" />
      <path d="M31 17.5v2.5M31 24.5v2.5M31 31.5v2.5" />
      <path d="M11.5 25.5l4 4 8-8.5" />
      <path d="M40 6l2.5-2.5M43 11l3.5-.5" />
    </>
  ),
};
export const ICONS = { ...HOME_ICONS, ...FIT_ICONS, ...WHY_ICONS };

// the icon disc on the left, the title and the line both beside it (the category pages' "Who should join" too)
export const BESIDE = 'cu:min-[641px]:[&_h3]:text-[20px]! cu:min-[641px]:[&_article]:items-start! cu:min-[641px]:[&_article]:gap-x-4! cu:min-[641px]:[&_article>span]:row-span-2 cu:min-[641px]:[&_article>span]:self-start cu:min-[641px]:[&_h3]:pt-1 cu:min-[641px]:[&_article_p]:col-span-1! cu:min-[641px]:[&_article_p]:col-start-2 cu:min-[641px]:[&_article_p]:mt-2!';

export default function CourseWhy({ v }) {
  if (!v.why) return null;
  const w = v.why;
  return (
    <div id="why-choose" className="rv cu:pt-8 cu:first:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} aria-labelledby="whyChooseH">
      <SectionHead titleFont={T_H2_COURSE} id="whyChooseH" title={w.title} lead={w.lead} />
      <div className="cu:mt-(--hd-gap)">
        <ReasonCards id="whyChooseCards" items={w.items.map(([t, d, icon]) => ({ t, d, icon }))} icons={ICONS} className={`cu:min-[641px]:grid-cols-2! cu:min-[641px]:[&_article]:content-center! ${BESIDE}`} />
      </div>
    </div>
  );
}

export function initCourseWhy() {
  initReasonDots('whyChooseCards');
}
