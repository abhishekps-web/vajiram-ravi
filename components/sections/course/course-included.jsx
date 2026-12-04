import Tabs, { initTabs } from '@/components/ui/tabs';

export default function CourseIncluded({ v }) {
  if (!v.included) return null;
  return (
    <div id="included" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} data-course-inc>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)" id="includedH">{v.included.title}</h2>
      <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty">{v.included.lead}</p>
      <Tabs
        className="cu:mt-6 cu:max-w-full"
        label={v.included.label}
        items={v.included.tabs.map((t) => ({ id: t.id, label: t.label, domId: `incT-${t.id}` }))}
      />
      {v.included.tabs.map((t, ti) => (
        <ul key={t.id} id={`inc-${t.id}`} role="tabpanel" aria-labelledby={`incT-${t.id}`} className="cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.08)]" data-inc-panel={t.id} hidden={ti > 0 || undefined}>
          {t.items.map(([n, u, h, x, pts]) => (
            <li key={h} className="cu:grid cu:grid-cols-[150px_minmax(0,1fr)] cu:gap-x-6 cu:gap-y-2 cu:py-5 cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:last:border-b-0 cu:max-[560px]:grid-cols-1" data-inc-row>
              <p className="cu:m-0 cu:flex cu:flex-col cu:gap-1"><b className="cu:[font:400_clamp(30px,3vw,38px)/1_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--ink)">{n}</b><span className="cu:[font:700_11.5px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-(--body)">{u}</span></p>
              <div>
                <h3 className="cu:m-0 cu:[font:700_16px/1.35_var(--f)] cu:text-(--ink)">{h}</h3>
                <p className="cu:mt-1.5 cu:mb-0 cu:[font:400_14.5px/1.6_var(--f)] cu:text-(--body)">{x}</p>
                {pts && <ul className="cu:grid cu:gap-1.5 cu:mt-2.5 cu:mb-0 cu:p-0 cu:list-none">{pts.map((q) => <li key={q} className="cu:flex cu:items-start cu:gap-2.5 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body) cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:mt-[.2em] cu:[&_svg]:text-(--brand) cu:[&_svg]:[stroke-width:2.2]">{<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7" /></svg>}<span>{q}</span></li>)}</ul>}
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
      panels.forEach((p) => { p.hidden = p.dataset.incPanel !== id; });
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      box.querySelectorAll(`[data-inc-panel="${id}"] > [data-inc-row]`).forEach((r, i) => {
        r.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 60, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
      });
    },
  });
}
