
export default function CourseOverview({ v }) {
  if (!v.overview) return null;
  const [t1, t2] = v.overview.title;
  return (
    <div id="overview" className="cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 className="rv cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance">{t1}<br className="cu:max-[640px]:hidden" /> {t2}</h2>
      <div className="cu:max-w-[920px]">
        <p className="rv cu:mt-1.5 cu:mb-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{v.overview.lead}</p>
        <ul className="cu:grid cu:gap-5 cu:mt-6 cu:mb-0 cu:p-0 cu:list-none">
          {v.overview.pillars.map(([b, t], i) => (
            <li key={b} className="rv cu:group cu:relative cu:pl-5" style={{ '--d': `${0.06 + i * 0.06}s` }}>
              <span className="cu:absolute cu:left-0.5 cu:top-[8px] cu:size-[7px] cu:bg-(--brand) cu:rotate-45 cu:[transition:scale_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:scale-135" aria-hidden="true"></span>
              <b className="cu:block cu:[font:600_18px/1.4_var(--f)] cu:text-(--ink)">{b}</b>
              <span className="cu:block cu:mt-1.5 cu:[font:400_14.5px/1.55_var(--f)] cu:text-(--body) cu:text-pretty">{t}</span>
            </li>
          ))}
        </ul>
        {v.overview.figs && (
          <ul aria-label={v.overview.figsLabel} className="cu:relative cu:flex cu:flex-wrap cu:items-center cu:gap-x-(--sg) cu:gap-y-4 cu:mt-6 cu:mb-0 cu:px-0 cu:py-6 cu:list-none cu:[--sg:36px] cu:min-[641px]:after:content-[''] cu:min-[641px]:after:flex-1 cu:min-[641px]:after:min-w-6 cu:min-[641px]:after:h-px cu:min-[641px]:after:ml-[calc(24px-var(--sg))] cu:min-[641px]:after:bg-[linear-gradient(90deg,rgba(194,65,12,.45),rgba(194,65,12,0))] cu:max-[640px]:grid cu:max-[640px]:grid-cols-2 cu:max-[640px]:gap-x-4 cu:max-[640px]:gap-y-8 cu:max-[640px]:py-5 cu:max-[640px]:before:content-[''] cu:max-[640px]:before:absolute cu:max-[640px]:before:left-1/2 cu:max-[640px]:before:top-5 cu:max-[640px]:before:bottom-5 cu:max-[640px]:before:w-px cu:max-[640px]:before:-ml-[.5px] cu:max-[640px]:before:bg-[linear-gradient(180deg,rgba(194,65,12,0),rgba(194,65,12,.45)_50%,rgba(194,65,12,0))] cu:max-[640px]:after:content-[''] cu:max-[640px]:after:absolute cu:max-[640px]:after:top-1/2 cu:max-[640px]:after:left-[8%] cu:max-[640px]:after:right-[8%] cu:max-[640px]:after:h-px cu:max-[640px]:after:bg-[linear-gradient(90deg,rgba(194,65,12,0),rgba(194,65,12,.45)_50%,rgba(194,65,12,0))]">
            {v.overview.figs.map(([fig, label], i) => (
              <li key={label} className="rv cu:group/stat cu:min-[641px]:relative cu:flex cu:items-center cu:gap-2.5 cu:max-[640px]:flex-col cu:max-[640px]:gap-1.5 cu:max-[640px]:text-center cu:max-[640px]:first:after:content-[''] cu:max-[640px]:first:after:absolute cu:max-[640px]:first:after:z-1 cu:max-[640px]:first:after:size-[7px] cu:max-[640px]:first:after:left-1/2 cu:max-[640px]:first:after:top-1/2 cu:max-[640px]:first:after:-ml-[3.5px] cu:max-[640px]:first:after:-mt-[3.5px] cu:max-[640px]:first:after:bg-(--brand) cu:max-[640px]:first:after:rotate-45 cu:max-[640px]:first:after:[box-shadow:0_0_0_3px_rgba(194,65,12,.14)] cu:max-[640px]:first:after:pointer-events-none cu:min-[641px]:not-first:before:content-[''] cu:min-[641px]:not-first:before:absolute cu:min-[641px]:not-first:before:size-[6px] cu:min-[641px]:not-first:before:bg-(--brand) cu:min-[641px]:not-first:before:rotate-45 cu:min-[641px]:not-first:before:[box-shadow:0_0_0_3px_rgba(194,65,12,.14)] cu:min-[641px]:not-first:before:left-[calc(var(--sg)/-2-3px)] cu:min-[641px]:not-first:before:top-1/2 cu:min-[641px]:not-first:before:-mt-[3px] cu:min-[641px]:not-first:before:pointer-events-none" style={{ '--d': `${0.08 + i * 0.06}s` }}>
                <b className="cu:relative cu:inline-block cu:flex-none cu:whitespace-nowrap cu:[font:500_30px/1_var(--f-title,Georgia),serif] cu:tracking-[-.02em] cu:text-(--ink) cu:[font-variant-numeric:lining-nums_tabular-nums] cu:[transition:translate_.35s_cubic-bezier(.22,1,.36,1)] cu:fine:group-hover/stat:[translate:0_-2px] cu:motion-reduce:transition-none cu:after:content-[''] cu:after:absolute cu:after:inset-x-0 cu:after:-bottom-[6px] cu:after:h-[2px] cu:after:bg-(--brand) cu:after:origin-left cu:after:[transform:scaleX(0)] cu:after:[transition:transform_.45s_cubic-bezier(.7,0,.2,1)] cu:fine:group-hover/stat:after:[transform:scaleX(1)] cu:motion-reduce:after:transition-none cu:max-[640px]:after:hidden"><span data-course-fig-n={fig.replace(/\D+$/, '')}>{fig.replace(/\D+$/, '')}</span>{fig.match(/\D+$/)?.[0]}</b>
                <span className="cu:[font:400_14.5px/1.35_var(--f)] cu:text-[#4A4038]">{label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
