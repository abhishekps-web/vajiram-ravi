import SectionWrapper from '@/components/ui/section-wrapper';
import { PAGE_INDEX_PAGE as P, PAGE_GROUPS } from '@/lib/data/page-index';

const GROUP = 'rv cu:mt-12 cu:first:mt-0 cu:max-[640px]:mt-9';
const HEAD = 'cu:flex cu:items-baseline cu:justify-between cu:gap-4 cu:pb-3 cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4]';
const H2 = 'cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title)] cu:tracking-[-.01em] cu:text-(--ink)';
const COUNT = 'cu:flex-none cu:[font:600_13px/1_var(--f)] cu:tracking-[.06em] cu:uppercase cu:text-[#E57512]';
const GRID = 'cu:grid cu:grid-cols-3 cu:gap-3 cu:mt-(--hd-gap) cu:m-0 cu:p-0 cu:list-none cu:max-[1100px]:grid-cols-2 cu:max-[640px]:grid-cols-1 cu:max-[640px]:gap-2.5';
const CARD = [
  'cu:group cu:relative cu:flex cu:items-center cu:gap-4 cu:h-full cu:min-h-[84px] cu:px-5 cu:py-4 cu:rounded-(--r-card) cu:bg-white cu:border cu:border-solid cu:border-[#EADBC4]',
  'cu:no-underline cu:text-(--ink) cu:shadow-[0_10px_24px_-22px_rgba(60,15,0,.35)]',
  'cu:[transition:translate_.35s_var(--ease),box-shadow_.35s_var(--ease),border-color_.35s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:-translate-y-1 cu:fine:hover:border-(--brand) cu:fine:hover:shadow-[0_18px_32px_-22px_rgba(60,15,0,.45)]',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:max-[640px]:min-h-0 cu:max-[640px]:px-4 cu:max-[640px]:py-3.5',
].join(' ');
const NAME = 'cu:block cu:[font:600_17px/1.3_var(--f)] cu:text-(--ink) cu:[transition:color_.25s_var(--ease)] cu:fine:group-hover:text-(--brand)';
const PATH = 'cu:block cu:mt-1 cu:[font:400_13px/1.4_var(--f)] cu:text-[#7A6A58] cu:truncate';
const NOTE = 'cu:inline-block cu:mt-2 cu:px-2.5 cu:py-[3px] cu:rounded-full cu:bg-[#FFF1E6] cu:[font:600_12px/1.3_var(--f)] cu:text-(--brand)';
const GO = 'cu:grid cu:place-items-center cu:flex-none cu:size-9 cu:ml-auto cu:rounded-full cu:bg-[#FBF6EE] cu:text-(--brand) cu:[transition:background-color_.3s_var(--ease),color_.3s_var(--ease)] cu:fine:group-hover:bg-(--brand) cu:fine:group-hover:text-white';
const ARROW = 'cu:size-4 cu:[transition:transform_.3s_var(--ease)] cu:fine:group-hover:translate-x-0.5';

export default function PageIndex() {
  return (
    <SectionWrapper id="pageIndex" labelledBy="pageIndexHeroH" tight>
      {PAGE_GROUPS.map((g) => (
        <section key={g.id} className={GROUP} aria-labelledby={`pi-${g.id}`}>
          <div className={HEAD}>
            <h2 id={`pi-${g.id}`} className={H2}>{g.t}</h2>
            <span className={COUNT}>{P.count(g.pages.length)}</span>
          </div>
          <ul className={GRID}>
            {g.pages.map((pg, i) => (
              <li key={pg.href} className="rv cu:min-w-0" style={{ '--d': `${(i % 3) * 0.06}s` }}>
                <a href={pg.href} className={CARD} data-local="">
                  <span className="cu:min-w-0">
                    <span className={NAME}>{pg.name}</span>
                    <span className={PATH}>{pg.href}</span>
                    {pg.note && <span className={NOTE}>{pg.note}</span>}
                  </span>
                  <span className={GO} aria-hidden="true">
                    <svg viewBox="0 0 16 16" className={ARROW} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </SectionWrapper>
  );
}
