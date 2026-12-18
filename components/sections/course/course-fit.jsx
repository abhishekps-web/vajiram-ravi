import SectionHead from '@/components/ui/section-head';
import { T_H2_COURSE } from '@/components/ui/type';
// Who it's for: one warm #FDF1E4 panel of six icon rows, two across (2026-12-03/04). Restored 2026-12-08 (user, "why did you change
// this section it was not on the requirement", then "Yes, restore it"): the 2026-12-07 ReasonCards version was built off the client
// PDF's general line, not a numbered point, and was never asked for. Keep this layout unless the user asks for a change.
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
  // the CSAT pages' five (user 2026-12-16): the shortcuts, the marks a wrong answer costs, the time, safe or risky, the choices eliminated and kept
  bulb: (
    <>
      <path d="M14 33c0-4.5-6-7.5-6-15a14 14 0 0 1 28 0c0 7.5-6 10.5-6 15Z" />
      <path d="M15 38.5h14M18 43.5h8" />
      <path d="M22 33V22M17.5 18.5 22 22l4.5-3.5" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
  minus: (
    <>
      <path d="M34 21V8a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v32a3 3 0 0 0 3 3h12" />
      <path d="M13 14h14M13 21.5h10M13 29h5" />
      <circle cx="33" cy="34" r="9" />
      <path d="M29 34h8" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="22" cy="26" r="17" />
      <path d="M22 15v11l7 5" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
  shield: (
    <>
      <path d="M22 6 7 12v11c0 10 6.5 16.5 15 20 8.5-3.5 15-10 15-20V12Z" />
      <path d="M15.5 24l5 5 9-10" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
  choose: (
    <>
      <circle cx="11" cy="14" r="7" />
      <path d="M8.5 11.5l5 5M13.5 11.5l-5 5" />
      <path d="M25 14h10" />
      <circle cx="11" cy="35" r="7" />
      <path d="M7.8 35.2l2.4 2.4 4.2-4.6" />
      <path d="M25 35h18" />
      <path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
};

// the panel alone, for the category pages' "Why choose" (user 2026-12-17)
export const FitPanel = ({ items, icons = ICONS }) => (
  <ul className="rv cu:grid cu:grid-cols-2 cu:gap-x-10 cu:gap-y-[26px] cu:mx-0 cu:mb-0 cu:mt-(--hd-gap) cu:py-[30px] cu:px-8 cu:list-none cu:rounded-(--r-card,16px) cu:paper-card cu:max-[640px]:grid-cols-1 cu:max-[640px]:gap-5 cu:max-[640px]:py-[22px] cu:max-[640px]:px-5" style={{ '--d': '0.12s' }}>
    {items.map(([icon, t, p], i) => (
      <li key={t} className="rv cu:group cu:flex cu:items-start cu:gap-4" style={{ '--d': `${0.16 + (i % 2) * 0.06 + Math.floor(i / 2) * 0.06}s` }}>
        <svg className="cu:shrink-0 cu:size-7 cu:mt-px cu:text-(--brand) cu:[transition:transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translateY(-3px)_rotate(-4deg)]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{icons[icon]}</svg>
        <div>
          <h3 className="cu:m-0 cu:[font:600_17px/1.3_var(--f)] cu:text-(--ink)">{t}</h3>
          <p className="cu:mt-1 cu:mb-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{p}</p>
        </div>
      </li>
    ))}
  </ul>
);

export default function CourseFit({ v }) {
  if (!v.fit) return null;
  const x = v.fit;
  return (
    <div id="fit" className="rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <SectionHead titleFont={T_H2_COURSE} title={x.title} lead={x.lead} />
      <FitPanel items={x.items} />
    </div>
  );
}
