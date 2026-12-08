import CarouselDots from '@/components/ui/carousel-dots';

const ICON = {
  flag: <><path d="M3 43 17 22l6 8 5-6 16 19Z" /><path d="M17 22V5" /><path d="M17 5h11l-3 4.5 3 4.5H17" /><path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" /></>,
  clock: <><circle cx="24" cy="24" r="17" /><path d="M24 14v10l7 4" /><path d="M24 9.5v2M24 36.5v2M9.5 24h2M36.5 24h2" /></>,
  clipboard: <><rect x="8" y="8" width="27" height="35" rx="4" /><path d="M17 8V5.5c0-.8.7-1.5 1.5-1.5h6c.8 0 1.5.7 1.5 1.5V8" /><path d="M14 20l2.5 2.5 4.5-4.5M24.5 20.5h5M14 31l2.5 2.5 4.5-4.5M24.5 31.5h5" /><path d="M39 6l2.5-2.5M42 11l3.5-.5" /></>,
  books: <><rect x="5" y="31" width="38" height="10" rx="2.5" /><rect x="8" y="20.5" width="32" height="9.5" rx="2.5" /><rect x="6" y="10" width="34" height="9.5" rx="2.5" /><path d="M11 36h12M14 25.2h12M12 14.8h12" /><path d="M38 4l2.5-2M43 7.5l3-.5" /></>,
};

// The four cards count the body column, not the screen (user 2026-12-07, a 1366px screenshot of four 185px cards, every line
// breaking after two words): the fee card takes a fixed 420px beside the column, so from 1281 to 1440 the column is only
// 709-853px wide while a viewport breakpoint still reads "wide". `@container` on the section makes the row two across until the
// column can hold four at the size the user signed off at 1440 (853px of column, about 204px a card). The phone swipe row
// (max-[640px]) stays on the screen width: there the column is the screen.
export default function CourseMethod({ v }) {
  const m = v.method;
  if (!m) return null;
  return (
    <div id="method" className="rv cu:@container cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 lang={v.lang} className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance cu:max-w-[620px]">{m.title}</h2>
      <p className="cu:mt-(--hd-in) cu:mb-0 cu:max-w-[62ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{m.lead}</p>
      <ul className="cu:grid cu:grid-cols-2 cu:gap-3 cu:mt-(--hd-gap) cu:@min-[820px]:grid-cols-4 cu:mb-0 cu:p-0 cu:list-none cu:max-[640px]:flex cu:max-[640px]:gap-3 cu:max-[640px]:overflow-x-auto cu:max-[640px]:overflow-y-hidden cu:max-[640px]:snap-x cu:max-[640px]:snap-mandatory cu:max-[640px]:p-3 cu:max-[640px]:-m-3 cu:max-[640px]:mt-4 cu:max-[640px]:scroll-px-3 cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden" id="methodRow" data-method-row>
        {m.items.map(([icon, t, p], i) => (
          <li key={t} className="rv cu:flex cu:max-[640px]:w-[82%] cu:max-[640px]:shrink-0 cu:max-[640px]:snap-start" style={{ '--d': `${0.12 + i * 0.07}s` }}>
            <div className="cu:group cu:grid cu:w-full cu:grid-cols-[auto_minmax(0,1fr)] cu:content-start cu:items-center cu:gap-x-2 cu:px-4.5 cu:py-5 cu:rounded-(--r-card,16px) cu:paper-card cu:[transition:transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:hover:[transform:translateY(-3px)] cu:max-[640px]:p-5">
            <span className="cu:grid cu:place-items-center cu:size-10 cu:rounded-full cu:bg-white" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="cu:size-[22px] cu:text-(--brand) cu:[transition:transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:rotate(-6deg)_scale(1.06)]">{ICON[icon]}</svg>
            </span>
            <h3 className="cu:m-0 cu:translate-y-[2px] cu:[font:600_18px/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.015em] cu:text-[#2A2016] cu:text-balance">{t}</h3>
            <p className="cu:col-span-2 cu:mt-3 cu:mb-0 cu:[font:400_14.5px/1.5_var(--f)] cu:text-[#5a4632] cu:text-pretty">{p}</p>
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
