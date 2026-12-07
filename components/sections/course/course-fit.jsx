import ReasonCards, { initReasonDots } from '@/components/ui/reason-cards';

// Who it's for (client fixes 2026-12-07, the PDF's general ask: "content is placed inside plain boxes ... design each section
// individually, the way the homepage sections have been done"): the six readers are the homepage's "Why Vajiram & Ravi" reasons,
// the shared `ReasonCards` (paper cards, the icon disc beside the title, the line under both, a swipe row with dots on phones),
// two across in the course column. It replaces the one warm #FDF1E4 panel of icon rows.
export const ICONS = {
  cap: (
    <>
      <path d="M3 18 24 8l21 10-21 10Z" />
      <path d="M12 23.5V32c0 3.2 5.4 6 12 6s12-2.8 12-6v-8.5" />
      <path d="M41 21v12" />
      <path d="M41 33l-1.8 5h3.6Z" />
      <path d="M36 5l2.5-2.5M41 8l4-.5" />
    </>
  ),
  degree: (
    <>
      <rect x="3" y="9" width="32" height="25" rx="3" />
      <path d="M9 17h16M9 23h10" />
      <circle cx="30" cy="31" r="6" />
      <path d="M26.5 36 25 44l5-2.5 5 2.5-1.5-8" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
  target: (
    <>
      <circle cx="21" cy="25" r="16" />
      <circle cx="21" cy="25" r="9.5" />
      <circle cx="21" cy="25" r="3" />
      <path d="M21 25 39 43" />
      <path d="M34 38l1 6.5M34 38l6.5 1M37 41l1 5.5M37 41l5.5 1" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
  pillars: (
    <>
      <path d="M4 17 22 7l18 10Z" />
      <path d="M9 21v14M17 21v14M27 21v14M35 21v14" />
      <path d="M6 39h32M3 43h38" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
  calendar: (
    <>
      <rect x="5" y="10" width="32" height="31" rx="4" />
      <path d="M5 19h32M13 6v8M29 6v8" />
      <path d="M14.5 30l4.5 4.5 8.5-9" />
      <path d="M40 6l2.5-2.5M43 11l3.5-.5" />
    </>
  ),
  people: (
    <>
      <circle cx="15" cy="14" r="6.5" />
      <path d="M3.5 41c0-9.5 5-15 11.5-15s11.5 5.5 11.5 15Z" />
      <circle cx="34" cy="18" r="5" />
      <path d="M28.5 29.5c1.5-.9 3.2-1.4 5.5-1.4 5 0 8.5 4 9 12.9" />
      <path d="M36 5.5l2-3M41 9.5l4-1" />
    </>
  ),
};

export default function CourseFit({ v }) {
  if (!v.fit) return null;
  const x = v.fit;
  return (
    <div id="fit" className="rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{x.title}</h2>
      <p className="cu:mt-(--hd-in) cu:mb-0 cu:max-w-[62ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{x.lead}</p>
      <div className="cu:mt-(--hd-gap)">
        <ReasonCards id="fitCards" items={x.items.map(([icon, t, p]) => ({ t, d: p, icon }))} icons={ICONS} dotsLabel={x.title} className="cu:min-[641px]:grid-cols-2!" />
      </div>
    </div>
  );
}

export function initCourseFit() {
  initReasonDots('fitCards');
}
