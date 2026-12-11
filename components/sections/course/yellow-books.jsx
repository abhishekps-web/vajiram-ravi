import SectionHead from '@/components/ui/section-head';
import { T_H2_COURSE } from '@/components/ui/type';

const FAN = {
  1: [['none', 'none', 1]],
  2: [['translateX(-9%) rotate(-4deg) translateY(2px)', 'translateX(-22%) rotate(-7deg) translateY(6px)', 1], ['none', 'translateX(22%) rotate(6deg) translateY(-4px)', 2]],
  3: [['translateX(-10%) rotate(-4deg) translateY(3px)', 'translateX(-40%) rotate(-11deg) translateY(12px)', 1], ['none', 'translateY(-8px)', 3], ['translateX(10%) rotate(4deg) translateY(3px)', 'translateX(40%) rotate(11deg) translateY(12px)', 2]],
};

const SHOWN = 7;
const COVER = 'cu:relative cu:[grid-area:1/1] cu:w-[68%] cu:aspect-[3/4] cu:rounded-[2px_7px_7px_2px] cu:overflow-hidden cu:bg-[#F6E08A] cu:border cu:border-solid cu:border-[rgba(31,19,16,.12)] cu:[box-shadow:0_8px_18px_rgba(31,19,16,.16),0_20px_42px_rgba(31,19,16,.14)] cu:origin-bottom cu:[transform:var(--r)] cu:[transition:transform_.5s_cubic-bezier(.2,.7,.3,1),box-shadow_.5s_cubic-bezier(.2,.7,.3,1)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translateY(-14px)_var(--t)] cu:fine:group-hover:[box-shadow:0_14px_26px_rgba(31,19,16,.2),0_30px_56px_rgba(31,19,16,.18)] cu:before:absolute cu:before:z-1 cu:before:inset-y-0 cu:before:left-0 cu:before:w-1.5 cu:before:bg-[linear-gradient(90deg,rgba(31,19,16,.22),rgba(31,19,16,0))] cu:before:content-[""] cu:after:absolute cu:after:z-1 cu:after:inset-0 cu:after:bg-[linear-gradient(120deg,rgba(255,255,255,.22),rgba(255,255,255,0)_38%)] cu:after:content-[""] cu:[&_img]:block cu:[&_img]:size-full cu:[&_img]:object-cover';

export default function YellowBooks({ v }) {
  if (!v.books) return null;
  const b = v.books;
  const rest = b.items.slice(SHOWN);
  return (
    <div id="books" className="rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <SectionHead titleFont={T_H2_COURSE} title={b.title} lead={b.lead} />
      <ul className="cu:grid cu:grid-cols-4 cu:gap-x-6 cu:gap-y-10 cu:mt-(--hd-gap) cu:mb-0 cu:p-0 cu:list-none cu:max-[900px]:flex cu:max-[900px]:gap-x-4 cu:max-[900px]:-mx-(--px) cu:max-[900px]:px-(--px) cu:max-[900px]:scroll-px-(--px) cu:max-[900px]:overflow-x-auto cu:max-[900px]:overflow-y-hidden cu:max-[900px]:snap-x cu:max-[900px]:snap-mandatory cu:max-[900px]:[scrollbar-width:none] cu:max-[900px]:[&::-webkit-scrollbar]:hidden cu:max-[900px]:[&>li]:shrink-0 cu:max-[900px]:[&>li]:snap-start cu:max-[900px]:[&>li]:basis-[calc((100%-32px)/2.6)] cu:max-[560px]:[&>li]:basis-[calc((100%-16px)/1.6)]" tabIndex={0} aria-label={b.title}>
        {(rest.length > 1 ? b.items.slice(0, SHOWN) : b.items).map(([slug, title, n, line], i) => (
          <li key={slug} className="rv cu:group cu:min-w-0 cu:text-center" style={{ '--d': `${0.08 + (i % 4) * 0.05}s` }}>
            <span className="cu:grid cu:items-end cu:justify-items-center cu:pt-6 cu:pb-4 cu:max-[640px]:pt-4" aria-hidden="true">
              {FAN[n].map(([r, t, z], k) => (
                <span key={k} className={COVER} style={{ zIndex: z, '--r': r, '--t': t }}>
                  <img src={`/assets/img/books/${slug}-1.webp`} alt="" width="340" height="452" loading="lazy" decoding="async" />
                </span>
              ))}
            </span>
            <b className="cu:block cu:mt-3 cu:[font:700_15px/1.35_var(--f)] cu:text-(--ink) cu:text-balance">{title}</b>
            <span className="cu:block cu:mt-1 cu:[font:400_13px/1.4_var(--f)] cu:text-(--body)">{line}</span>
          </li>
        ))}
        {rest.length > 1 && (
          <li className="rv cu:group cu:min-w-0 cu:text-center" style={{ '--d': `${0.08 + (SHOWN % 4) * 0.05}s` }}>
            <span className="cu:sr-only">{`And ${rest.length} more: ${rest.map((r) => r[1]).join(', ')}`}</span>
            <span className="cu:grid cu:items-end cu:justify-items-center cu:pt-6 cu:pb-4 cu:max-[640px]:pt-4" aria-hidden="true">
              {FAN[2].map(([r, t, z], k) => (
                <span key={k} className={COVER} style={{ zIndex: z, '--r': r, '--t': t }}>
                  {k === 0
                    ? <img src={`/assets/img/books/${rest[0][0]}-1.webp`} alt="" width="340" height="452" loading="lazy" decoding="async" />
                    : (
                      <span className="cu:relative cu:z-2 cu:grid cu:place-content-center cu:justify-items-center cu:gap-1.5 cu:size-full cu:box-border cu:[background:url(/assets/img/patterns/shield-jaali.svg)_center/26px_26px,linear-gradient(150deg,#F06A2C_0%,#E85020_45%,#C2410C_100%)] cu:text-white cu:[box-shadow:inset_0_0_0_6px_rgba(255,255,255,.0),inset_0_0_0_7px_rgba(255,255,255,.4)]">
                        <span className="cu:[font:500_clamp(40px,4vw,56px)/1_var(--f-title,Newsreader,Georgia,serif)] cu:[font-variant-numeric:lining-nums] cu:tracking-[-.02em]">+{rest.length}</span>
                        <span className="cu:[font:600_11px/1.2_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-[rgba(255,255,255,.85)]">more books</span>
                      </span>
                    )}
                </span>
              ))}
            </span>
            <b className="cu:block cu:mt-3 cu:[font:700_15px/1.35_var(--f)] cu:text-(--ink) cu:text-balance" aria-hidden="true">{rest.length} more books</b>
            <span className="cu:block cu:mt-1 cu:[font:400_13px/1.4_var(--f)] cu:text-(--body)" aria-hidden="true">Included in the fee</span>
          </li>
        )}
      </ul>
    </div>
  );
}
