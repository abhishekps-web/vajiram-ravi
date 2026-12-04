
const VENUE_ARROW = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export default function CourseSchedule({ v }) {
  if (!v.schedule) return null;
  const s = v.schedule;
  const now = v.modes?.find((m) => m.current);
  const alt = v.modes?.find((m) => !m.current);
  const ven = now && alt && s.venue[now.key];
  return (
    <div id="schedule" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <p className="cu:m-0 cu:[font:700_12.5px/1.3_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-(--brand)">{s.eyebrow}</p>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:mt-2">{s.title}</h2>
      <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty">{s.lead}</p>
      <div className="cu:grid cu:gap-7 cu:mt-7">
        <div className="cu:relative" data-tl>
        <span className="cu:absolute cu:z-1 cu:left-[10px] cu:top-[9px] cu:w-px cu:h-0 cu:bg-(--brand) cu:[transition:height_.3s_var(--ease)] cu:motion-reduce:transition-none" aria-hidden="true" data-tl-fill />
        <ol className="cu:m-0 cu:pl-[34px] cu:list-none">
          {s.phases.map(([w, h, x], i) => (
            <li key={h} className="rv cu:relative cu:pb-8 cu:last:pb-0 cu:after:absolute cu:after:left-[-24px] cu:after:top-[9px] cu:after:-bottom-[9px] cu:after:w-px cu:after:bg-[rgba(45,18,4,.12)] cu:after:content-[''] cu:last:after:hidden cu:before:absolute cu:before:z-2 cu:before:left-[-29px] cu:before:top-[3.5px] cu:before:size-[11px] cu:before:box-border cu:before:rounded-full cu:before:bg-(--cream,#FFFAF3) cu:before:border-[1.5px] cu:before:border-solid cu:before:border-[rgba(45,18,4,.22)] cu:before:content-[''] cu:before:[transition:background-color_.3s_var(--ease),border-color_.3s_var(--ease)] cu:data-[on]:before:bg-(--brand) cu:data-[on]:before:border-(--brand) cu:motion-reduce:before:transition-none" style={{ '--d': `${0.1 + i * 0.06}s` }}>
              <p className="cu:m-0 cu:[font:700_12px/1.3_var(--f)] cu:tracking-[.14em] cu:uppercase cu:text-(--brand)">{w}</p>
              <h3 className="cu:mt-1.5 cu:mb-0 cu:[font:500_24px/1.2_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.01em] cu:text-(--ink)">{h}</h3>
              <p className="cu:mt-2 cu:mb-0 cu:[font:400_15.5px/1.6_var(--f)] cu:text-(--body) cu:text-pretty">{x}</p>
            </li>
          ))}
        </ol>
        </div>
        {!s.dayHidden && (
        <aside className="rv cu:pt-7 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)]" style={{ '--d': '0.1s' }} aria-label={s.dayTitle}>
          <div className="cu:flex cu:flex-wrap cu:items-end cu:justify-between cu:gap-x-6 cu:gap-y-3 cu:mb-6">
            <div>
              <h3 className="cu:mt-1.5 cu:mb-0 cu:[font:500_24px/1.2_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.01em] cu:text-(--ink) cu:mt-0!">{s.dayTitle}</h3>
              <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty cu:mt-1.5!">{s.daySub}</p>
            </div>
            {ven && (
              <a className="cu:group cu:inline-flex cu:flex-wrap cu:items-center cu:gap-x-1.5 cu:[font:400_15.5px/1.6_var(--f)] cu:text-(--body) cu:no-underline cu:rounded-sm cu:min-[641px]:whitespace-nowrap cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)" href={alt.href} data-course-mode="">
                <span>{ven.k}</span>
                <span className="cu:font-semibold cu:text-(--brand) cu:underline cu:decoration-transparent cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:fine:group-hover:decoration-current cu:group-focus-visible:decoration-current">{ven.link}</span>
                <span className="cu:inline-flex cu:text-(--brand) cu:[&_svg]:size-4 cu:[transition:transform_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translateX(3px)]">{VENUE_ARROW}</span>
              </a>
            )}
          </div>
          <div className="cu:grid cu:grid-cols-3 cu:gap-x-8 cu:m-0 cu:p-0 cu:list-none cu:max-[900px]:grid-cols-1 cu:max-[900px]:gap-6">
            {s.day.map((g, gi) => (
              <div key={g.k} className="cu:min-w-0">
                <h4 className="cu:m-0 cu:[font:700_12px/1.3_var(--f)] cu:tracking-[.14em] cu:uppercase cu:text-(--brand) cu:mb-1">{g.k}</h4>
                <ul className="cu:m-0 cu:p-0 cu:list-none">
                  {g.items.map((t, i) => (
                    <li key={t} className="rv cu:mt-2 cu:mb-0 cu:[font:400_15.5px/1.6_var(--f)] cu:text-(--body) cu:text-pretty" style={{ '--d': `${0.16 + gi * 0.1 + i * 0.05}s` }}>{t}</li>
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
