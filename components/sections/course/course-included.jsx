import Tabs, { initTabs } from '@/components/ui/tabs';

// What's included (user 2026-12-08, a screenshot of the 2026-12-04 layout, "use this same approch for whats included and add a
// slight bg colour"; it undoes the paper cards of 2026-12-07): one box per tab of rows, the figure in a 150px column (serif number,
// caps unit under it), the title, the line and the sub-points beside it, #EADBC4 hairlines, as /course-detail-v2/. The box is filled
// #F6EDE0 (user 2026-12-08, "add a bit more to the bg colour to get a separation"; was #FBF6EE), the warm ground of the course
// image viewer, a step under the page's #FFFBF5 so the box reads as a panel without a new colour.
// Over it the How it helps cards' paper stock without their colour (`--paper-grain`, app/tailwind-sections.css: a soft white sheen and a
// fine fibre grain; user 2026-12-08, "use the texture of How will the ... help you? cards but not the same colour"; it replaced the jaali
// lattice tried first). The schedule's box (course-schedule.jsx) has no texture: it takes the toggle sand #F9F0E4.
// Sub-points take the brand diamond (the one list marker), not v2's checks.
export default function CourseIncluded({ v }) {
  const inc = v.included;
  if (!inc) return null;
  return (
    <div id="included" className="rv cu:max-w-[920px] cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} data-course-inc>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{inc.title}</h2>
      <Tabs className="cu:mt-(--hd-gap) cu:max-w-full" label={inc.label} items={inc.tabs.map((t) => ({ id: t.id, label: t.label, domId: `incT-${t.id}` }))} />
      {inc.tabs.map((t, ti) => (
        <ul key={t.id} id={`inc-${t.id}`} role="tabpanel" aria-labelledby={`incT-${t.id}`} hidden={ti > 0 || undefined} data-inc-panel={t.id} className="cu:mt-6 cu:mb-0 cu:px-7 cu:py-0 cu:list-none cu:[background:var(--paper-grain),#F6EDE0] cu:border cu:border-solid cu:border-[#EADBC4] cu:rounded-(--r-card,20px) cu:max-[640px]:px-[18px]">
          {t.items.map(([n, unit, title, text, points]) => (
            <li key={title} className="cu:grid cu:grid-cols-[150px_minmax(0,1fr)] cu:gap-x-6 cu:gap-y-3.5 cu:py-6 cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:last:border-b-0 cu:max-[640px]:py-5 cu:max-[560px]:grid-cols-1">
              <p className="cu:m-0 cu:flex cu:flex-col cu:gap-1">
                {/* the figure in brand orange (user 2026-12-08, "use this color for number", a shot of these figures in the brand rust; was ink): #C2410C on the #F6EDE0 box is about 4.4:1, fine at 30-38px */}
                <b className="cu:[font:400_clamp(30px,3vw,38px)/1_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--brand)">{n}</b>
                <span className="cu:[font:700_11.5px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-(--body)">{unit}</span>
              </p>
              <div>
                <h3 className="cu:m-0 cu:[font:700_16px/1.35_var(--f)] cu:text-(--ink)">{title}</h3>
                <p className="cu:mt-1.5 cu:mb-0 cu:[font:400_14.5px/1.6_var(--f)] cu:text-(--body)">{text}</p>
                {points && (
                  <ul className="cu:grid cu:gap-1.5 cu:mt-2.5 cu:mb-0 cu:p-0 cu:list-none">
                    {points.map((q) => (
                      <li key={q} className="cu:flex cu:items-start cu:gap-2.5 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body)">
                        <span aria-hidden="true" className="cu:shrink-0 cu:mt-[.5em] cu:size-[7px] cu:rotate-45 cu:bg-(--brand)" />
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
  initTabs(box.querySelector('.tabs'), {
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
