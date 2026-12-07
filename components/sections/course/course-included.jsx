import Tabs, { initTabs } from '@/components/ui/tabs';

// What's included (client fixes 2026-12-07, the PDF's general ask: "content is placed inside plain boxes ... design each section
// individually, the way the homepage sections have been done"; user 2026-12-07, "you coud make changes refereing to homepage",
// which overrides the 2026-12-04 "same as v2" bordered container): each item is a paper card, the homepage's own card ground
// (`paper-card`, as course-method's four cards and the Why Vajiram & Ravi reasons), two to a row in the 920px column. The figure
// and its unit sit on one line as the homepage Free resources tag (.rf__tag in resources.css: 700 12px caps, .06em, #E57512),
// then the 22px serif title, the 14.5px line and the brand diamond sub-points. It replaces one #EADBC4 box of 150px-column rows.
export default function CourseIncluded({ v }) {
  const inc = v.included;
  if (!inc) return null;
  return (
    <div id="included" className="rv cu:max-w-[920px] cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} data-course-inc>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{inc.title}</h2>
      <Tabs className="cu:mt-(--hd-gap) cu:max-w-full" label={inc.label} items={inc.tabs.map((t) => ({ id: t.id, label: t.label, domId: `incT-${t.id}` }))} />
      {inc.tabs.map((t, ti) => (
        <ul key={t.id} id={`inc-${t.id}`} role="tabpanel" aria-labelledby={`incT-${t.id}`} hidden={ti > 0 || undefined} data-inc-panel={t.id} className="cu:mt-6 cu:mb-0 cu:p-0 cu:list-none cu:grid-cols-2 cu:gap-(--card-gap) cu:[&:not([hidden])]:grid cu:max-[640px]:grid-cols-1">
          {t.items.map(([n, unit, title, text, points]) => (
            <li key={title} className="cu:min-w-0">
              <article className="cu:paper-card cu:grid cu:content-start cu:h-full cu:p-[26px] cu:rounded-(--r-card) cu:max-[640px]:p-[20px]">
                <p className="cu:m-0 cu:[font:700_12px/1.2_var(--f)] cu:tracking-[.06em] cu:uppercase cu:text-[#E57512]">{n} {unit}</p>
                <h3 className="cu:mt-2.5 cu:mb-0 cu:[font:600_22px/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.015em] cu:text-balance cu:text-[#2A2016] cu:max-[640px]:text-[20px]">{title}</h3>
                <p className="cu:mt-3 cu:mb-0 cu:[font:400_14.5px/1.5_var(--f)] cu:text-[#5a4632] cu:text-pretty">{text}</p>
                {points && (
                  <ul className="cu:grid cu:gap-1.5 cu:mt-3.5 cu:mb-0 cu:p-0 cu:list-none">
                    {points.map((q) => (
                      <li key={q} className="cu:flex cu:items-start cu:gap-2.5 cu:[font:400_14.5px/1.5_var(--f)] cu:text-[#5a4632]">
                        <span aria-hidden="true" className="cu:shrink-0 cu:mt-[.5em] cu:size-[7px] cu:rotate-45 cu:bg-(--brand)" />
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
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
