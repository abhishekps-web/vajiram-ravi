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
        <ul className="cu:grid cu:gap-5 cu:mt-6 cu:mb-0 cu:p-0 cu:list-none">
          {v.overview.pillars.map(([b, t], i) => (
            <li key={b} className="rv cu:group cu:relative cu:pl-[34px]" style={{ '--d': `${0.26 + i * 0.07}s` }}>
              <span className="cu:absolute cu:left-0 cu:top-[3px] cu:grid cu:place-items-center cu:size-5 cu:rounded-full cu:bg-[linear-gradient(135deg,#F06A2C_0%,#E85020_45%,#C2410C_100%)] cu:text-white cu:shadow-[0_3px_8px_-3px_rgb(194_65_12/.55)] cu:[&_svg]:size-3.5 cu:[transition:transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.12)]" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 8.2l2.3 2.3 4.7-5" /></svg>
              </span>
              <b className="cu:block cu:[font:600_18px/1.4_var(--f)] cu:text-(--ink)">{b}</b>
              <span className="cu:block cu:mt-1.5 cu:[font:400_14.5px/1.55_var(--f)] cu:text-(--body) cu:text-pretty">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
