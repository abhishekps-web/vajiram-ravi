import Tabs, { initTabs } from '@/components/ui/tabs';

// What's included (user 2026-12-08, a screenshot of the 2026-12-04 layout, "use this same approch for whats included and add a
// slight bg colour"; it undoes the paper cards of 2026-12-07): one box per tab of rows, the figure in a 150px column (serif number,
// caps unit under it), the title, the line and the sub-points beside it, #EADBC4 hairlines, as /course-detail-v2/. The box is filled
// #F6EDE0 (user 2026-12-08, "add a bit more to the bg colour to get a separation"; was #FBF6EE), the warm ground of the course
// image viewer, a step under the page's #FFFBF5 so the box reads as a panel without a new colour.
// Over it the How it helps cards' paper stock without their colour (`--paper-grain`, app/tailwind-sections.css: a soft white sheen and a
// fine fibre grain; user 2026-12-08, "use the texture of How will the ... help you? cards but not the same colour"; it replaced the jaali
// lattice tried first). The schedule's box (course-schedule.jsx) has no texture: it takes the toggle sand #F9F0E4.
// No fill or texture since user 2026-12-10 ("remove the bg color"): the box is its #EADBC4 border on the page ground.
// The box runs the body column's full width, edge to edge with How it helps above and Curriculum below (user 2026-12-08, "there is
// also an alignment issue with the What's included section"; it was capped at 920px, as the Overview's text, from 2026-12-04).
// Sub-points take the brand check (user 2026-12-04: what the fee includes or unlocks is the one exception to the diamond list
// marker; 01d245f swapped them for diamonds by mistake, restored user 2026-12-08, "the bullet points should be check marks like early"). Since user 2026-12-10 ("use the same icon used in the table")
// each is How we compare's tick (course-vs.jsx): a 20px disc in the Enrol now gradient with a white tick; change both together.
export default function CourseIncluded({ v }) {
  const inc = v.included;
  if (!inc) return null;
  return (
    <div id="included" className="rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} data-course-inc>
      <h2 className="cu:m-0 cu:[font:500_clamp(26px,2.8vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{inc.title}</h2>
      {inc.lead && <p className="cu:mt-(--hd-in) cu:mb-0 cu:max-w-[76ch] cu:text-pretty cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body)">{inc.lead}</p>}
      {/* one tab alone has no bar (user 2026-12-18, "this tab is not needed", Postal Course): its rows stand under the heading */}
      {inc.tabs.length > 1 && <Tabs className="cu:mt-(--hd-gap) cu:max-w-full" label={inc.label} items={inc.tabs.map((t) => ({ id: t.id, label: t.label, domId: `incT-${t.id}` }))} />}
      {inc.tabs.map((t, ti) => (
        <ul key={t.id} id={`inc-${t.id}`} role={inc.tabs.length > 1 ? "tabpanel" : undefined} aria-labelledby={inc.tabs.length > 1 ? `incT-${t.id}` : undefined} hidden={ti > 0 || undefined} data-inc-panel={t.id} className="cu:mt-6 cu:mb-0 cu:p-0 cu:list-none cu:overflow-hidden cu:border cu:border-solid cu:border-[#EADBC4] cu:rounded-(--r-card,20px) cu:[background:linear-gradient(90deg,#F9F0E4_0,#F9F0E4_159px,#EADBC4_159px,#EADBC4_160px,#fff_160px)] cu:max-[640px]:[background:linear-gradient(90deg,#F9F0E4_0,#F9F0E4_149px,#EADBC4_149px,#EADBC4_150px,#fff_150px)] cu:max-[560px]:[background:#fff]">
          {t.items.map(([n, unit, title, text, points], ri) => (
            <li key={`${ri}-${title}`} className="cu:grid cu:grid-cols-[120px_minmax(0,1fr)] cu:gap-x-9 cu:max-[640px]:gap-x-8 cu:gap-y-3.5 cu:px-7 cu:py-6 cu:max-[640px]:px-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:last:border-b-0 cu:max-[640px]:py-5 cu:max-[560px]:grid-cols-1">
              <p className="cu:m-0 cu:flex cu:flex-col cu:gap-1 cu:self-center cu:items-center cu:text-center cu:-ml-7 cu:w-[159px] cu:max-[640px]:-ml-[18px] cu:max-[640px]:w-[149px] cu:max-[560px]:m-0 cu:max-[560px]:w-auto cu:max-[560px]:self-start cu:max-[560px]:items-start cu:max-[560px]:text-left">
                {/* the figure in brand orange (user 2026-12-08, "use this color for number", a shot of these figures in the brand rust; was ink): #C2410C on the #F6EDE0 box is about 4.4:1, fine at 30-38px */}
                {/* a figure that is a long word (the category pages, user 2026-12-18: "Dedicated", "Comprehensive") steps down so it stays in its column */}
                <b className={`cu:[font:400_clamp(30px,3vw,38px)/1_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--brand) cu:px-2 cu:[overflow-wrap:anywhere] ${String(n).length > 10 ? "cu:text-[21px]!" : String(n).length > 7 ? "cu:text-[26px]!" : ""}`}>{n}</b>
                <span className="cu:[font:700_11.5px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-(--body)">{unit}</span>
              </p>
              <div>
                <h3 className="cu:m-0 cu:[font:700_16px/1.35_var(--f)] cu:text-(--ink)">{title}</h3>
                <p className="cu:mt-1.5 cu:mb-0 cu:text-pretty cu:[font:400_14.5px/1.6_var(--f)] cu:text-(--body)">{text}</p>
                {points && (
                  <ul className="cu:grid cu:gap-2.5 cu:mt-3 cu:mb-0 cu:p-0 cu:list-none">
                    {points.map((q) => (
                      <li key={q} className="cu:flex cu:items-start cu:gap-2.5 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body)">
                        <span className="cu:grid cu:place-items-center cu:size-5 cu:shrink-0 cu:mt-px cu:rounded-full cu:bg-[linear-gradient(135deg,#F06A2C_0%,#E85020_45%,#C2410C_100%)] cu:text-white cu:shadow-[0_3px_8px_-3px_rgb(194_65_12/.55)]" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="cu:size-3.5"><path d="M4.5 8.2l2.3 2.3 4.7-5" /></svg></span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function initCourseIncluded() {
  const box = document.querySelector('[data-course-inc]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '';
  const panels = [...box.querySelectorAll('[data-inc-panel]')];
  const bar = box.querySelector('.tabs');
  if (!bar) return;
  initTabs(bar, {
    onSelect: (id) => {
      const panel = panels.find((p) => p.dataset.incPanel === id);
      panels.forEach((p) => { p.hidden = p !== panel; });
      if (!panel || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      [...panel.children].forEach((row, i) => {
        row.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 60, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
      });
    },
  });
}
