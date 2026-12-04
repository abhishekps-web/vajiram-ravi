import { COURSE_PAGE as P } from '@/lib/data/course-details';

const SEAL = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M12 2.8l2.3 1.7 2.8-.2 1 2.7 2.4 1.5-.6 2.8 1.2 2.6-2.1 1.9-.3 2.8-2.8.6-1.8 2.2-2.6-1.1-2.6 1.1-1.8-2.2-2.8-.6-.3-2.8-2.1-1.9 1.2-2.6-.6-2.8 2.4-1.5 1-2.7 2.8.2z" /><path d="M8.6 12.2l2.3 2.3 4.6-4.8" /></svg>;

export default function CourseStrip({ v }) {
  if (v.strip?.length > 1) return null;
  const StatTag = v.stat.href ? 'a' : 'div';
  return v.stats ? (
    <ul className="rv cu:[grid-area:strip] cu:relative cu:z-1 cu:flex cu:items-stretch cu:overflow-hidden cu:rounded-(--r-box,16px) cu:bg-white cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:shadow-[0_12px_28px_-20px_rgba(122,42,10,.2)] cu:max-[1100px]:mt-6 cu:max-[760px]:flex-col cu:m-0 cu:p-0 cu:list-none cu:grid! cu:grid-cols-5 cu:max-[900px]:grid-cols-3 cu:max-[560px]:grid-cols-2" style={{ '--d': '0.36s' }}>
      {v.stats.map(([fig, suf, label], i) => (
        <li key={label} className={`rv cu:group cu:relative cu:flex cu:flex-col cu:items-start cu:gap-3 cu:px-6 cu:py-5 cu:min-w-0 cu:min-[901px]:not-first:before:content-[""] cu:min-[901px]:not-first:before:absolute cu:min-[901px]:not-first:before:left-[-4px] cu:min-[901px]:not-first:before:top-1/2 cu:min-[901px]:not-first:before:-mt-1 cu:min-[901px]:not-first:before:size-2 cu:min-[901px]:not-first:before:bg-(--brand) cu:min-[901px]:not-first:before:rotate-45 cu:min-[901px]:not-first:before:[box-shadow:0_0_0_3px_rgba(194,65,12,.14)] cu:max-[560px]:px-4`} style={{ '--d': `${0.42 + i * 0.07}s` }}>
          <b className={'cu:relative cu:inline-block cu:whitespace-nowrap cu:[font:500_clamp(32px,2.6vw,40px)/1_var(--f-title,Georgia),serif] cu:tracking-[-.02em] cu:text-(--ink) cu:[font-variant-numeric:lining-nums_tabular-nums] cu:[transition:translate_.35s_cubic-bezier(.22,1,.36,1)] cu:fine:group-hover:[translate:0_-3px] cu:motion-reduce:transition-none cu:after:content-[""] cu:after:absolute cu:after:inset-x-0 cu:after:-bottom-[7px] cu:after:h-[2px] cu:after:bg-(--brand) cu:after:origin-left cu:after:[transform:scaleX(0)] cu:after:[transition:transform_.45s_cubic-bezier(.7,0,.2,1)] cu:fine:group-hover:after:[transform:scaleX(1)] cu:motion-reduce:after:transition-none'}><span data-course-fig-n={fig}>{fig}</span>{suf?.startsWith('+') && '+'}{suf?.replace(/^\+\s*/, '') && <span className="cu:ml-1 cu:[font:500_.5em/1_var(--f-title,Georgia),serif] cu:tracking-normal">{suf.replace(/^\+\s*/, '')}</span>}</b>
          <span className="cu:block cu:[font:400_14.5px/1.35_var(--f)] cu:text-[#4A4038] cu:text-balance cu:line-clamp-2">{label}</span>
        </li>
      ))}
    </ul>
  ) : (
    <div className="rv cu:[grid-area:strip] cu:relative cu:z-1 cu:flex cu:items-stretch cu:overflow-hidden cu:rounded-(--r-box,16px) cu:bg-white cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:shadow-[0_12px_28px_-20px_rgba(122,42,10,.2)] cu:max-[1100px]:mt-6 cu:max-[760px]:flex-col" style={{ '--d': '0.36s' }}>
      <div className="cu:flex cu:flex-col cu:items-center cu:justify-center cu:gap-2 cu:shrink-0 cu:w-[132px] cu:px-4 cu:py-5 cu:bg-(--brand) cu:text-white cu:text-center cu:[font:700_15px/1.2_var(--f)] cu:[&_svg]:size-7 cu:[&_svg]:[transition:transform_.6s_var(--spring,ease)] cu:fine:hover:[&_svg]:[transform:rotate(-12deg)_scale(1.08)] cu:max-[760px]:w-auto cu:max-[760px]:flex-row cu:max-[760px]:py-3">{SEAL}<span>{P.strip.badge}</span></div>
      <p className="cu:flex-1 cu:self-center cu:m-0 cu:px-6 cu:py-5 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:min-w-0">{P.strip.text} <a className="cu:text-(--brand) cu:underline cu:decoration-[rgba(194,65,12,.35)] cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:hover:decoration-(--brand) cu:focus-visible:decoration-(--brand)" href={P.strip.link.href}>{P.strip.link.label}</a></p>
      <div className="cu:flex cu:shrink-0 cu:max-[760px]:border-0 cu:max-[760px]:border-t cu:max-[760px]:border-solid cu:max-[760px]:border-[rgba(45,18,4,.08)]">
        <StatTag className="cu:group cu:flex cu:flex-col cu:items-center cu:justify-center cu:w-[168px] cu:shrink-0 cu:px-4 cu:py-4 cu:text-center cu:no-underline cu:text-(--ink) cu:border-0 cu:border-l cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:max-[760px]:w-auto cu:max-[760px]:flex-1 cu:max-[760px]:first:border-l-0" href={v.stat.href}>
          <b className="cu:block cu:[font:700_30px/1_var(--f-n,var(--f-title,serif))] cu:text-(--brand) cu:[transition:transform_.35s_var(--ease)] cu:fine:group-hover:[transform:translateY(-3px)]">{v.stat.fig}</b>
          <span className="cu:block cu:mt-1.5 cu:[font:500_13px/1.35_var(--f)] cu:text-(--body)">{v.stat.label}</span>
        </StatTag>
        <a className="cu:group cu:flex cu:flex-col cu:items-center cu:justify-center cu:w-[168px] cu:shrink-0 cu:px-4 cu:py-4 cu:text-center cu:no-underline cu:text-(--ink) cu:border-0 cu:border-l cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:max-[760px]:w-auto cu:max-[760px]:flex-1 cu:max-[760px]:first:border-l-0" href={P.strip.rank.href}>
          <b className="cu:block cu:[font:700_30px/1_var(--f-n,var(--f-title,serif))] cu:text-(--brand) cu:[transition:transform_.35s_var(--ease)] cu:fine:group-hover:[transform:translateY(-3px)]">{P.strip.rank.fig}</b>
          <span className="cu:block cu:mt-1.5 cu:[font:500_13px/1.35_var(--f)] cu:text-(--body)">{P.strip.rank.label}</span>
        </a>
      </div>
    </div>
  );
}

export function initCourseFigs() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-course-fig-n]:not([data-rolled])').forEach((el, i) => {
    el.dataset.rolled = '';
    const to = parseFloat(el.dataset.courseFigN);
    if (!Number.isFinite(to) || String(to) !== el.dataset.courseFigN) return;
    el.textContent = '0';
    setTimeout(() => {
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 700);
        el.textContent = String(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 420 + i * 70);
  });
}
