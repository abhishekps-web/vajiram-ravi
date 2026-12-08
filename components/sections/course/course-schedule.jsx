const VENUE_ARROW = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

// How the 11 months are structured (user 2026-12-08, "we are using a section separation with a bg, but in the overall pages in the
// website we are not using this separation"): no full-bleed band any more; the section sits in the body column like the others, and
// the timeline is held in a box in What's included's shape (#EADBC4 border, --r-card), filled #F9F0E4, the fee card's mode toggle
// sand (user 2026-12-08, "use the live online bg for the How the 11 months are structured bg and no need of texture"), the hollow
// dots filled to match.
export default function CourseSchedule({ v }) {
  if (!v.schedule) return null;
  const s = v.schedule;
  const now = v.modes?.find((m) => m.current);
  const alt = v.modes?.find((m) => !m.current);
  const ven = now && alt && s.venue[now.key];
  return (
    <div id="schedule" className="rv cu:relative cu:pt-8 cu:first:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{s.title}</h2>
      <p className="cu:mt-(--hd-in) cu:mb-0 cu:max-w-[62ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{s.lead}</p>
      <div className="cu:grid cu:gap-7 cu:mt-(--hd-gap) cu:px-7 cu:py-8 cu:bg-[#F9F0E4] cu:border cu:border-solid cu:border-[#EADBC4] cu:rounded-(--r-card,20px) cu:max-[640px]:px-[18px] cu:max-[640px]:py-6">
        <div className="cu:relative" data-tl>
        <span className="cu:absolute cu:z-1 cu:left-[10px] cu:top-[9px] cu:w-px cu:h-0 cu:bg-(--brand) cu:[transition:height_.3s_var(--ease)] cu:motion-reduce:transition-none" aria-hidden="true" data-tl-fill />
        <ol className="cu:m-0 cu:pl-[34px] cu:list-none">
          {s.phases.map(([w, h, x], i) => (
            <li key={h} className="rv cu:relative cu:pb-10 cu:last:pb-0 cu:after:absolute cu:after:left-[-24px] cu:after:top-[9px] cu:after:-bottom-[9px] cu:after:w-px cu:after:bg-[rgba(45,18,4,.12)] cu:after:content-[''] cu:last:after:hidden cu:before:absolute cu:before:z-2 cu:before:left-[-29px] cu:before:top-[3.5px] cu:before:size-[11px] cu:before:box-border cu:before:rounded-full cu:before:bg-[#F9F0E4] cu:before:border-[1.5px] cu:before:border-solid cu:before:border-[rgba(45,18,4,.22)] cu:before:content-[''] cu:before:[transition:background-color_.3s_var(--ease),border-color_.3s_var(--ease)] cu:data-[on]:before:bg-(--brand) cu:data-[on]:before:border-(--brand) cu:motion-reduce:before:transition-none" style={{ '--d': `${0.1 + i * 0.06}s` }}>
              <p className="cu:m-0 cu:[font:700_12px/1.2_var(--f)] cu:tracking-[.06em] cu:uppercase cu:text-[#E57512]">{w}</p>
              <h3 className="cu:mt-1 cu:mb-0 cu:[font:400_25px/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:max-[640px]:text-[22px]">{h}</h3>
              <p className="cu:mt-2 cu:mb-0 cu:max-w-[58ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{x}</p>
            </li>
          ))}
        </ol>
        </div>
        {!s.dayHidden && (
        <aside className="rv cu:pt-7" style={{ '--d': '0.1s' }} aria-label={s.dayTitle}>
          <div className="cu:flex cu:flex-wrap cu:items-end cu:justify-between cu:gap-x-6 cu:gap-y-3 cu:mb-6">
            <div>
              <h3 className="cu:mt-1.5 cu:mb-0 cu:[font:500_24px/1.2_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.01em] cu:text-(--ink) cu:mt-0!">{s.dayTitle}</h3>
              <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty cu:mt-1.5!">{s.daySub}</p>
            </div>
            {ven && (
              <a className="cu:group cu:inline-flex cu:flex-wrap cu:items-center cu:gap-x-1.5 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:no-underline cu:rounded-sm cu:min-[641px]:whitespace-nowrap cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)" href={alt.href} data-course-mode="">
                <span>{ven.k}</span>
                <span className="cu:font-semibold cu:text-(--brand) cu:underline cu:decoration-transparent cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:fine:group-hover:decoration-current cu:group-focus-visible:decoration-current">{ven.link}</span>
                <span className="cu:inline-flex cu:text-(--brand) cu:[&_svg]:size-4 cu:[transition:transform_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translateX(3px)]">{VENUE_ARROW}</span>
              </a>
            )}
          </div>
          <div className="cu:grid cu:grid-cols-3 cu:gap-x-8 cu:m-0 cu:p-0 cu:list-none cu:max-[900px]:grid-cols-1 cu:max-[900px]:gap-6">
            {s.day.map((g, gi) => (
              <div key={g.k} className="cu:min-w-0">
                <h4 className="cu:m-0 cu:mb-1 cu:[font:600_12px/1.3_Geist,var(--f),sans-serif] cu:tracking-[.08em] cu:uppercase cu:text-[#326F66]">{g.k}</h4>
                <ul className="cu:m-0 cu:p-0 cu:list-none">
                  {g.items.map((t, i) => (
                    <li key={t} className="rv cu:mt-2 cu:mb-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty" style={{ '--d': `${0.16 + gi * 0.1 + i * 0.05}s` }}>{t}</li>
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

let tlRaf = 0;
let tlBound = false;

const tlRun = () => {
  tlRaf = 0;
  const box = document.querySelector('[data-tl]');
  const fill = box?.querySelector('[data-tl-fill]');
  const items = box ? [...box.querySelectorAll('ol > li')] : [];
  if (!fill || !items.length) return;
  const top = box.getBoundingClientRect().top;
  const line = innerHeight * 0.6;
  const dots = items.map((li) => li.getBoundingClientRect().top - top + 9);
  fill.style.height = `${Math.max(0, Math.min(line - top - 9, dots[dots.length - 1] - 9))}px`;
  items.forEach((li, i) => li.toggleAttribute('data-on', top + dots[i] <= line));
};

const tlOn = () => { if (!tlRaf) tlRaf = requestAnimationFrame(tlRun); };

export function initCourseTimeline() {
  if (!tlBound) {
    tlBound = true;
    addEventListener('scroll', tlOn, { passive: true });
    addEventListener('resize', tlOn);
    new MutationObserver(tlOn).observe(document.body, { childList: true, subtree: true });
  }
  tlOn();
}