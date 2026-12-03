import { BOX, BOX_H, ANCHOR, INC_LEAD, VENUE_ARROW, d } from './shared';

const OV_K = 'cu:m-0 cu:[font:700_12.5px/1.3_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-(--brand)';
const SCH_GRID = 'cu:grid cu:gap-7 cu:mt-7';
const SCH_TL = 'cu:m-0 cu:pl-[34px] cu:list-none';
const SCH_FILL = 'cu:absolute cu:z-1 cu:left-[10px] cu:top-[9px] cu:w-px cu:h-0 cu:bg-(--brand) cu:[transition:height_.3s_var(--ease)] cu:motion-reduce:transition-none';
const SCH_I = [
  'cu:relative cu:pb-8 cu:last:pb-0',
  'cu:after:absolute cu:after:left-[-24px] cu:after:top-[9px] cu:after:-bottom-[9px] cu:after:w-px cu:after:bg-[rgba(45,18,4,.12)] cu:after:content-[""] cu:last:after:hidden',
  'cu:before:absolute cu:before:z-2 cu:before:left-[-29px] cu:before:top-[3.5px] cu:before:size-[11px] cu:before:box-border cu:before:rounded-full cu:before:bg-(--cream,#FFFAF3) cu:before:border-[1.5px] cu:before:border-solid cu:before:border-[rgba(45,18,4,.22)] cu:before:content-[""]',
  'cu:before:[transition:background-color_.3s_var(--ease),border-color_.3s_var(--ease)] cu:data-[on]:before:bg-(--brand) cu:data-[on]:before:border-(--brand) cu:motion-reduce:before:transition-none',
].join(' ');
const SCH_WHEN = 'cu:m-0 cu:[font:700_12px/1.3_var(--f)] cu:tracking-[.14em] cu:uppercase cu:text-(--brand)';
const SCH_H = 'cu:mt-1.5 cu:mb-0 cu:[font:500_24px/1.2_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.01em] cu:text-(--ink)';
const SCH_P = 'cu:mt-2 cu:mb-0 cu:[font:400_15.5px/1.6_var(--f)] cu:text-(--body) cu:text-pretty';
const DAY = 'cu:pt-7 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)]';
const DAY_HEAD = 'cu:flex cu:flex-wrap cu:items-end cu:justify-between cu:gap-x-6 cu:gap-y-3 cu:mb-6';
const DAY_LIST = 'cu:grid cu:grid-cols-3 cu:gap-x-8 cu:m-0 cu:p-0 cu:list-none cu:max-[900px]:grid-cols-1 cu:max-[900px]:gap-6';
const DAY_G = 'cu:min-w-0';
const DAY_GL = 'cu:m-0 cu:p-0 cu:list-none';
const VENUE_A = [
  'cu:group cu:inline-flex cu:flex-wrap cu:items-center cu:gap-x-1.5 cu:[font:400_15.5px/1.6_var(--f)] cu:text-(--body) cu:no-underline cu:rounded-sm cu:min-[641px]:whitespace-nowrap',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)',
].join(' ');
const VENUE_L = 'cu:font-semibold cu:text-(--brand) cu:underline cu:decoration-transparent cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:fine:group-hover:decoration-current cu:group-focus-visible:decoration-current';
const VENUE_GO = 'cu:inline-flex cu:text-(--brand) cu:[&_svg]:size-4 cu:[transition:transform_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translateX(3px)]';

export default function CourseSchedule({ v }) {
  if (!v.schedule) return null;
  const s = v.schedule;
  const now = v.modes?.find((m) => m.current);
  const alt = v.modes?.find((m) => !m.current);
  const ven = now && alt && s.venue[now.key];
  return (
    <div id="schedule" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <p className={OV_K}>{s.eyebrow}</p>
      <h2 className={`${BOX_H} cu:mt-2`}>{s.title}</h2>
      <p className={INC_LEAD}>{s.lead}</p>
      <div className={SCH_GRID}>
        <div className="cu:relative" data-tl>
        <span className={SCH_FILL} aria-hidden="true" data-tl-fill />
        <ol className={SCH_TL}>
          {s.phases.map(([w, h, x], i) => (
            <li key={h} className={`rv ${SCH_I}`} style={d(0.1 + i * 0.06)}>
              <p className={SCH_WHEN}>{w}</p>
              <h3 className={SCH_H}>{h}</h3>
              <p className={SCH_P}>{x}</p>
            </li>
          ))}
        </ol>
        </div>
        {!s.dayHidden && (
        <aside className={`rv ${DAY}`} style={d(0.1)} aria-label={s.dayTitle}>
          <div className={DAY_HEAD}>
            <div>
              <h3 className={`${SCH_H} cu:mt-0!`}>{s.dayTitle}</h3>
              <p className={`${INC_LEAD} cu:mt-1.5!`}>{s.daySub}</p>
            </div>
            {ven && (
              <a className={VENUE_A} href={alt.href} data-course-mode="">
                <span>{ven.k}</span>
                <span className={VENUE_L}>{ven.link}</span>
                <span className={VENUE_GO}>{VENUE_ARROW}</span>
              </a>
            )}
          </div>
          <div className={DAY_LIST}>
            {s.day.map((g, gi) => (
              <div key={g.k} className={DAY_G}>
                <h4 className={`${SCH_WHEN} cu:mb-1`}>{g.k}</h4>
                <ul className={DAY_GL}>
                  {g.items.map((t, i) => (
                    <li key={t} className={`rv ${SCH_P}`} style={d(0.16 + gi * 0.1 + i * 0.05)}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>
        )}
      </div>
    </div>
  );
}

export function initCourseTimeline() {
  const box = document.querySelector('[data-tl]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '';
  const fill = box.querySelector('[data-tl-fill]');
  const items = [...box.querySelectorAll('ol > li')];
  let raf = 0;
  const run = () => {
    raf = 0;
    if (!box.isConnected) { removeEventListener('scroll', on); removeEventListener('resize', on); return; }
    const top = box.getBoundingClientRect().top;
    const line = innerHeight * 0.6;
    const dots = items.map((li) => li.getBoundingClientRect().top - top + 9);
    fill.style.height = `${Math.max(0, Math.min(line - top - 9, dots[dots.length - 1] - 9))}px`;
    items.forEach((li, i) => li.toggleAttribute('data-on', top + dots[i] <= line));
      };
  const on = () => { if (!raf) raf = requestAnimationFrame(run); };
  addEventListener('scroll', on, { passive: true });
  addEventListener('resize', on);
  run();
}
