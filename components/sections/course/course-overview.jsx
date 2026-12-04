import SectionLabel from '@/components/ui/section-label';

export default function CourseOverview({ v }) {
  if (!v.overview) return null;
  const [t1, t2] = v.overview.title;
  return (
    <div id="overview" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <SectionLabel reveal={false}>{v.overview.eyebrow}</SectionLabel>
      <h2 className="cu:m-0 cu:mt-(--hd-lbl,16px) cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance">{t1}<br className="cu:max-[640px]:hidden" /> {t2}</h2>
      <div className="rv cu:max-w-[760px]" style={{ '--d': '0.12s' }}>
        <p className="cu:mt-1.5 cu:mb-0 cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty">{v.overview.lead}</p>
        {v.overview.figs && (
          <ul aria-label={v.overview.figsLabel} className="cu:flex cu:flex-wrap cu:gap-y-3 cu:mt-7 cu:mb-0 cu:py-[18px] cu:px-0 cu:list-none cu:border-0 cu:border-y cu:border-solid cu:border-[#EFE3D4] cu:max-[640px]:grid cu:max-[640px]:grid-cols-2 cu:max-[640px]:gap-y-[18px]">
            {v.overview.figs.map(([fig, label], i) => (
              <li key={label} className="rv cu:grid cu:gap-0.5 cu:flex-[1_1_0] cu:min-w-[110px] cu:px-5 cu:first:pl-0 cu:border-0 cu:[&+&]:border-l cu:border-solid cu:border-[#EFE3D4] cu:max-[640px]:min-w-0 cu:max-[640px]:pr-0 cu:max-[640px]:odd:pl-0 cu:max-[640px]:odd:border-l-0" style={{ '--d': `${0.18 + i * 0.05}s` }}>
                <b className="cu:[font:500_24px/1.1_var(--f-title,Newsreader),Georgia,serif] cu:text-(--ink)">{fig.replace(/\+$/, '')}{fig.endsWith('+') && <span className="cu:text-[.6em]">+</span>}</b>
                <span className="cu:[font:400_13.5px/1.35_var(--f)] cu:text-[#6B5A4E]">{label}</span>
              </li>
            ))}
          </ul>
        )}
        <ul className="cu:grid cu:gap-5 cu:mt-6 cu:mb-0 cu:p-0 cu:list-none">
          {v.overview.pillars.map(([b, t], i) => (
            <li key={b} className="rv cu:group cu:relative cu:pl-5" style={{ '--d': `${0.26 + i * 0.07}s` }}>
              <span className="cu:absolute cu:left-0.5 cu:top-[9px] cu:size-[7px] cu:bg-(--brand) cu:rotate-45 cu:[transition:scale_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:scale-135" aria-hidden="true"></span>
              <b className="cu:block cu:[font:600_18px/1.4_var(--f)] cu:text-(--ink)">{b}</b>
              <span className="cu:block cu:mt-1.5 cu:[font:400_14.5px/1.55_var(--f)] cu:text-(--body) cu:text-pretty">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
