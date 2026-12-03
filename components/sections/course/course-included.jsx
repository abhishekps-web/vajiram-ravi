import Tabs, { initTabs } from '@/components/ui/tabs';
import { BOX, BOX_H, ANCHOR, INC_LEAD, INC_TABS, CHECK, d } from './shared';

const INC_LIST = 'cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.08)]';
const INC_ROW = [
  'cu:grid cu:grid-cols-[150px_minmax(0,1fr)] cu:gap-x-6 cu:gap-y-2 cu:py-5 cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:last:border-b-0',
  'cu:max-[560px]:grid-cols-1',
].join(' ');
const INC_FIG = 'cu:m-0 cu:flex cu:flex-col cu:gap-1';
const INC_N = 'cu:[font:400_clamp(30px,3vw,38px)/1_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--ink)';
const INC_U = 'cu:[font:700_11.5px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-(--body)';
const INC_T = 'cu:m-0 cu:[font:700_16px/1.35_var(--f)] cu:text-(--ink)';
const INC_P = 'cu:mt-1.5 cu:mb-0 cu:[font:400_14.5px/1.6_var(--f)] cu:text-(--body)';
const INC_PTS = 'cu:grid cu:gap-1.5 cu:mt-2.5 cu:mb-0 cu:p-0 cu:list-none';
const INC_PT = 'cu:flex cu:items-start cu:gap-2.5 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body) cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:mt-[.2em] cu:[&_svg]:text-(--brand) cu:[&_svg]:[stroke-width:2.2]';

export default function CourseIncluded({ v }) {
  if (!v.included) return null;
  return (
    <div id="included" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)} data-course-inc>
      <h2 className={BOX_H} id="includedH">{v.included.title}</h2>
      <p className={INC_LEAD}>{v.included.lead}</p>
      <Tabs
        className={INC_TABS}
        label={v.included.label}
        items={v.included.tabs.map((t) => ({ id: t.id, label: t.label, domId: `incT-${t.id}` }))}
      />
      {v.included.tabs.map((t, ti) => (
        <ul key={t.id} id={`inc-${t.id}`} role="tabpanel" aria-labelledby={`incT-${t.id}`} className={INC_LIST} data-inc-panel={t.id} hidden={ti > 0 || undefined}>
          {t.items.map(([n, u, h, x, pts]) => (
            <li key={h} className={INC_ROW} data-inc-row>
              <p className={INC_FIG}><b className={INC_N}>{n}</b><span className={INC_U}>{u}</span></p>
              <div>
                <h3 className={INC_T}>{h}</h3>
                <p className={INC_P}>{x}</p>
                {pts && <ul className={INC_PTS}>{pts.map((q) => <li key={q} className={INC_PT}>{CHECK}<span>{q}</span></li>)}</ul>}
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
