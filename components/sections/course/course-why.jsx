import ReasonCards, { initReasonDots } from '@/components/ui/reason-cards';
import { ICONS as HOME_ICONS } from '@/components/sections/home/why-choose';
import { ICONS as FIT_ICONS } from '@/components/sections/course/course-fit';

// "Why choose this programme" (client fixes 2026-12-07, point 4): after How we compare, the approved course page's six reasons
// (claude.ai/artifact/SqALrcEb4oUzYnd17zuFqw). Laid out as the homepage's "Why Vajiram & Ravi" reasons, the shared `ReasonCards`
// (paper cards, an icon disc beside the title, the line under both; two across in the course column, where three squeezed the titles to three or four lines; a swipe row with dots on phones), on the page's
// own ground (user 2026-12-07, "this ui is not blending the page": it was a full-bleed dark brown band). Icons from the homepage
// reasons and Who it's for (the third field of each item in `FAMILY_WHY`).
const ICONS = { ...HOME_ICONS, ...FIT_ICONS };

export default function CourseWhy({ v }) {
  if (!v.why) return null;
  const w = v.why;
  return (
    <div id="why-choose" className="rv cu:pt-8 cu:first:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} aria-labelledby="whyChooseH">
      <h2 id="whyChooseH" className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance">{w.title}</h2>
      <p className="cu:mt-(--hd-in) cu:mb-0 cu:max-w-[62ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{w.lead}</p>
      <div className="cu:mt-(--hd-gap)">
        <ReasonCards id="whyChooseCards" items={w.items.map(([t, d, icon]) => ({ t, d, icon }))} icons={ICONS} className="cu:min-[641px]:grid-cols-2!" />
      </div>
    </div>
  );
}

export function initCourseWhy() {
  initReasonDots('whyChooseCards');
}
