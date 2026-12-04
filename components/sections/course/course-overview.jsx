
export default function CourseOverview({ v }) {
  if (!v.overview) return null;
  const [t1, t2] = v.overview.title;
  return (
    <div id="overview" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance">{t1}<br className="cu:max-[640px]:hidden" /> {t2}</h2>
      <div className="rv cu:max-w-[920px]" style={{ '--d': '0.12s' }}>
        <p className="cu:mt-1.5 cu:mb-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{v.overview.lead}</p>
        <ul className="cu:grid cu:gap-5 cu:mt-6 cu:mb-0 cu:p-0 cu:list-none">
          {v.overview.pillars.map(([b, t], i) => (
            <li key={b} className="rv cu:group cu:relative cu:pl-5" style={{ '--d': `${0.26 + i * 0.07}s` }}>
              {/* the diamond's centre on the middle of the title's capitals (11.6px down its 25.2px line), not the line's middle, which
                  sat it about 1px low (user 2026-12-04, "fix the alignment issue of the diamond") */}
              <span className="cu:absolute cu:left-0.5 cu:top-[8px] cu:size-[7px] cu:bg-(--brand) cu:rotate-45 cu:[transition:scale_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:scale-135" aria-hidden="true"></span>
              <b className="cu:block cu:[font:600_18px/1.4_var(--f)] cu:text-(--ink)">{b}</b>
              <span className="cu:block cu:mt-1.5 cu:[font:400_14.5px/1.55_var(--f)] cu:text-(--body) cu:text-pretty">{t}</span>
            </li>
          ))}
        </ul>
        {v.overview.figs && (
          <ul aria-label={v.overview.figsLabel} className="cu:flex cu:flex-wrap cu:items-center cu:gap-x-(--sg) cu:gap-y-4 cu:mt-6 cu:mb-0 cu:px-0 cu:py-6 cu:list-none cu:[--sg:36px] cu:max-[640px]:grid cu:max-[640px]:grid-cols-2 cu:max-[640px]:gap-x-4">
            {v.overview.figs.map(([fig, label], i) => (
              <li key={label} className="rv cu:group/stat cu:relative cu:flex cu:items-center cu:gap-2.5 cu:min-[641px]:not-first:before:content-[''] cu:min-[641px]:not-first:before:absolute cu:min-[641px]:not-first:before:size-[6px] cu:min-[641px]:not-first:before:bg-(--brand) cu:min-[641px]:not-first:before:rotate-45 cu:min-[641px]:not-first:before:[box-shadow:0_0_0_3px_rgba(194,65,12,.14)] cu:min-[641px]:not-first:before:left-[calc(var(--sg)/-2-3px)] cu:min-[641px]:not-first:before:top-1/2 cu:min-[641px]:not-first:before:-mt-[3px] cu:min-[641px]:not-first:before:pointer-events-none" style={{ '--d': `${0.4 + i * 0.07}s` }}>
                <b className="cu:relative cu:inline-block cu:flex-none cu:whitespace-nowrap cu:[font:500_30px/1_var(--f-title,Georgia),serif] cu:tracking-[-.02em] cu:text-(--ink) cu:[font-variant-numeric:lining-nums_tabular-nums] cu:[transition:translate_.35s_cubic-bezier(.22,1,.36,1)] cu:fine:group-hover/stat:[translate:0_-2px] cu:motion-reduce:transition-none cu:after:content-[''] cu:after:absolute cu:after:inset-x-0 cu:after:-bottom-[6px] cu:after:h-[2px] cu:after:bg-(--brand) cu:after:origin-left cu:after:[transform:scaleX(0)] cu:after:[transition:transform_.45s_cubic-bezier(.7,0,.2,1)] cu:fine:group-hover/stat:after:[transform:scaleX(1)] cu:motion-reduce:after:transition-none"><span data-course-fig-n={fig.replace(/\D+$/, '')}>{fig.replace(/\D+$/, '')}</span>{fig.match(/\D+$/)?.[0]}</b>
                <span className="cu:[font:400_14.5px/1.35_var(--f)] cu:text-[#4A4038]">{label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
