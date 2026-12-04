import { ICONS } from '@/components/sections/home/why-choose';

export default function CourseFit({ v }) {
  if (!v.fit) return null;
  const x = v.fit;
  return (
    <div id="fit" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{x.title}</h2>
      <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{x.lead}</p>
      <ul className="rv cu:grid cu:grid-cols-2 cu:gap-x-10 cu:gap-y-[26px] cu:mx-0 cu:mb-0 cu:mt-7 cu:py-[30px] cu:px-8 cu:list-none cu:rounded-(--r-card,16px) cu:bg-[#FDF1E4] cu:shadow-[0_0_0_1px_rgb(194_65_12/.14)] cu:max-[640px]:grid-cols-1 cu:max-[640px]:gap-5 cu:max-[640px]:py-[22px] cu:max-[640px]:px-5" style={{ '--d': '0.12s' }}>
        {x.items.map(([icon, t, p], i) => (
          <li key={t} className="rv cu:group cu:flex cu:items-start cu:gap-4" style={{ '--d': `${0.16 + (i % 2) * 0.06 + Math.floor(i / 2) * 0.06}s` }}>
            <svg className="cu:shrink-0 cu:size-7 cu:mt-px cu:text-(--brand) cu:[transition:transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translateY(-3px)_rotate(-4deg)]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{ICONS[icon]}</svg>
            <div>
              <h3 className="cu:m-0 cu:[font:600_17px/1.3_var(--f)] cu:text-(--ink)">{t}</h3>
              <p className="cu:mt-1 cu:mb-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{p}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
