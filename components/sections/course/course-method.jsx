import CarouselDots from '@/components/ui/carousel-dots';
import SectionHead from '@/components/ui/section-head';
import { T_H2_COURSE } from '@/components/ui/type';

// The four cards count the body column, not the screen (user 2026-12-07, a 1366px screenshot of four 185px cards, every line
// breaking after two words): the fee card takes a fixed 420px beside the column, so from 1281 to 1440 the column is only
// 709-853px wide while a viewport breakpoint still reads "wide". `@container` on the section makes the row two across until the
// column can hold four at the size the user signed off at 1440 (853px of column, about 204px a card). The phone swipe row
// (max-[640px]) stays on the screen width: there the column is the screen.
export default function CourseMethod({ v }) {
  const m = v.method;
  if (!m) return null;
  return (
    <div id="method" className="rv cu:@container cu:relative cu:mt-8 cu:py-12 cu:max-[640px]:mt-7 cu:max-[640px]:py-9 cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:inset-y-0 cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:bg-[#FDF1E4] cu:min-[1101px]:before:bg-[linear-gradient(90deg,#FBE3CD_calc(100%_-_100vw_+_48px),#FFFAF3_calc(100%_-_100vw_+_468px))] cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <SectionHead titleFont={T_H2_COURSE} lang={v.lang} title={m.title} lead={m.lead} titleClassName="cu:[text-wrap:pretty]!" leadWidth="" />
      <ul className="cu:grid cu:grid-cols-2 cu:gap-3 cu:mt-(--hd-gap) cu:mb-0 cu:p-0 cu:list-none cu:max-[640px]:flex cu:max-[640px]:gap-3 cu:max-[640px]:overflow-x-auto cu:max-[640px]:overflow-y-hidden cu:max-[640px]:snap-x cu:max-[640px]:snap-mandatory cu:max-[640px]:p-3 cu:max-[640px]:-m-3 cu:max-[640px]:mt-4 cu:max-[640px]:scroll-px-3 cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden" id="methodRow" data-method-row>
        {m.items.map(([, t, p], i) => (
          <li key={t} className="rv cu:flex cu:max-[640px]:w-[82%] cu:max-[640px]:shrink-0 cu:max-[640px]:snap-start" style={{ '--d': `${0.12 + i * 0.07}s` }}>
            <div className="cu:relative cu:grid cu:grid-cols-[auto_minmax(0,1fr)] cu:gap-x-4 cu:content-start cu:w-full cu:box-border cu:before:content-[''] cu:before:absolute cu:before:left-0 cu:before:top-4 cu:before:bottom-4 cu:before:w-[3px] cu:before:rounded-r-full cu:before:bg-(--brand) cu:before:pointer-events-none cu:px-4.5 cu:py-5 cu:rounded-(--r-card,16px) cu:bg-white cu:max-[640px]:p-5">
            <span className="cu:row-span-2 cu:min-w-[2ch] cu:[font:500_26px/1_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--brand) cu:[font-variant-numeric:lining-nums_tabular-nums]" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="cu:m-0 cu:[font:600_18px/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.015em] cu:text-[#2A2016] cu:text-balance">{t}</h3>
            <p className="cu:mt-3 cu:mb-0 cu:[font:400_14.5px/1.5_var(--f)] cu:text-[#5a4632] cu:text-pretty">{p}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="cu:hidden cu:max-[640px]:flex cu:justify-center cu:mt-4">
        <CarouselDots id="methodDots" tone="light" label={m.title} labels={m.items.map(([, t]) => t)} active={0} controls="methodRow" />
      </div>
    </div>
  );
}

export function initCourseMethod() {
  const row = document.querySelector('[data-method-row]');
  if (!row || row.dataset.bound) return;
  row.dataset.bound = '1';
  const dots = [...document.querySelectorAll('#methodDots > button')];
  const step = () => (row.children.length > 1 ? row.children[1].offsetLeft - row.children[0].offsetLeft : row.clientWidth);
  const sync = () => {
    const max = row.scrollWidth - row.clientWidth;
    const on = max > 2 && row.scrollLeft >= max - 2 ? dots.length - 1 : Math.min(dots.length - 1, Math.round(row.scrollLeft / (step() || 1)));
    dots.forEach((b, k) => (k === on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  };
  dots.forEach((b, k) => b.addEventListener('click', () => row.scrollTo({ left: k * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })));
  row.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  sync();
}
