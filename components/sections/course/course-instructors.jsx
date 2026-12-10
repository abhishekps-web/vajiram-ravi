import Button from '@/components/ui/button';
import CarouselDots, { bindCarouselDots } from '@/components/ui/carousel-dots';
import { COURSE_PAGE as P } from '@/lib/data/course-details';

const PEOPLE = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="9" cy="8.5" r="3.2" /><path d="M3 19.5c.7-3 3-4.7 6-4.7s5.3 1.7 6 4.7" /><path d="M15.5 5.5a3 3 0 0 1 0 6M17.5 14.9c1.9.6 3.1 2.2 3.5 4.6" /></svg>;

const MAX_DOTS = 7;

export default function CourseInstructors({ v }) {
  if (!v.instructors.length) return null;
  return (
    <div id="instructors" className="rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} data-inst>
      <div className="cu:flex cu:items-start cu:justify-between cu:gap-4 cu:flex-wrap">
        <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{P.instructorsTitle(v.instructors.length)}</h2>
        <p className="cu:inline-flex cu:items-center cu:gap-2 cu:mt-2 cu:mb-0 cu:[font:500_15px/1.3_var(--f)] cu:text-(--body) cu:[&_svg]:size-5 cu:[&_svg]:text-[#A98B73] cu:[&_svg]:[stroke-width:1.6]">{PEOPLE}<span>{P.instructorsCount(v.instructors.length)}</span></p>
      </div>
      <p className="cu:mt-(--hd-in) cu:mb-0 cu:max-w-[68ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{P.instructorsIntro}</p>
      <div className="cu:relative cu:min-[1024px]:has-[[data-inst-nav]:not([hidden])]:mb-6">
      <ul className="cu:flex cu:[justify-content:safe_center] cu:gap-5 cu:mt-2 cu:mb-0 cu:-mx-2 cu:px-2 cu:pt-4 cu:pb-10 cu:-mb-7 cu:list-none cu:overflow-x-auto cu:overflow-y-hidden cu:snap-x cu:snap-mandatory cu:scroll-px-2 cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)" tabIndex={0} aria-label={P.instructorsTitle(v.instructors.length)} id="instTrack" data-inst-track>
        {v.instructors.map((t) => (
          <li key={t.name} className="cu:group cu:relative cu:shrink-0 cu:snap-start cu:basis-[calc((100%-40px)/3)] cu:max-[900px]:basis-[calc((100%-20px)/2)] cu:max-[640px]:basis-[78%] cu:aspect-square cu:overflow-hidden cu:rounded-[8px] cu:bg-[#ead9c2] cu:shadow-[0_14px_30px_-22px_rgba(60,25,5,.55)] cu:[transition:transform_.4s_var(--ease),box-shadow_.4s_var(--ease)] cu:motion-reduce:transition-none cu:fine:hover:[transform:translateY(-4px)] cu:fine:hover:shadow-[0_22px_40px_-24px_rgba(60,25,5,.6)]">
            <img className="cu:absolute cu:inset-0 cu:block cu:size-full cu:object-cover cu:object-top cu:[transition:transform_.6s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.04)]" src={t.photo} alt="" width="300" height="300" loading="lazy" decoding="async" />
            <span className="cu:absolute cu:inset-x-0 cu:bottom-0 cu:h-1/2 cu:pointer-events-none cu:[background:linear-gradient(to_top,rgb(20_8_2/.78),rgb(20_8_2/.35)_45%,transparent)]" aria-hidden="true" />
            <div className="cu:absolute cu:inset-x-0 cu:bottom-0 cu:flex cu:flex-col cu:gap-0.5 cu:px-4 cu:pb-4 cu:text-left">
              <h3 className="cu:m-0 cu:[font:500_22px/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-white cu:[text-shadow:0_1px_12px_rgb(20_8_2/.35)] cu:max-[640px]:text-[19px]"><a className="cu:text-inherit cu:no-underline cu:after:absolute cu:after:inset-0 cu:after:content-[''] cu:after:rounded-[8px] cu:focus-visible:outline-none cu:focus-visible:after:outline-2 cu:focus-visible:after:outline-offset-2 cu:focus-visible:after:outline-solid cu:focus-visible:after:outline-(--brand)" href={P.faculty.href}>{t.name}</a></h3>
              <p className="cu:m-0 cu:[font:600_13px/1.3_var(--f)] cu:tracking-[.02em] cu:text-[#FFD9A8]">{t.focus}</p>
              {t.years && <p className="cu:m-0 cu:[font:400_13px/1.4_var(--f)] cu:text-white/80">{t.years}</p>}
            </div>
          </li>
        ))}
      </ul>
      <div className="cu:flex cu:items-center cu:justify-center cu:gap-3 cu:mt-5 cu:[&[hidden]]:hidden cu:min-[1024px]:absolute cu:min-[1024px]:inset-x-[-22px] cu:min-[1024px]:top-4 cu:min-[1024px]:bottom-3 cu:min-[1024px]:z-2 cu:min-[1024px]:m-0 cu:min-[1024px]:items-center cu:min-[1024px]:justify-between cu:min-[1024px]:pointer-events-none cu:min-[1024px]:[&>*]:pointer-events-auto cu:min-[1024px]:[&_.btn]:[--btn-bg:#fff] cu:min-[1024px]:[&_.btn]:[--btn-shadow:0_8px_18px_-10px_rgba(60,25,5,.45)] cu:min-[1024px]:[&_.btn:disabled]:opacity-0 cu:[&_.btn]:[transition:opacity_.3s_var(--ease)]" data-inst-nav hidden>
        <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label={P.instructorsPrev} className="cu:max-[640px]:hidden!" data-inst-prev="" />
        <CarouselDots id="instDots" tone="light" label={P.instructorsDots} labels={Array.from({ length: Math.min(v.instructors.length, MAX_DOTS) }, (_, k) => P.instructorsDot(k + 1, Math.min(v.instructors.length, MAX_DOTS)))} active={0} controls="instTrack" className="cu:min-[1024px]:absolute cu:min-[1024px]:left-1/2 cu:min-[1024px]:top-[calc(100%+12px)] cu:min-[1024px]:-translate-x-1/2" />
        <Button variant="outline" size="sm" iconOnly iconStart="arrow" label={P.instructorsNext} className="cu:max-[640px]:hidden!" data-inst-next="" />
      </div>
      </div>
    </div>
  );
}

export function initCourseInstructors() {
  const box = document.querySelector('[data-inst]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '';
  const track = box.querySelector('[data-inst-track]');
  const nav = box.querySelector('[data-inst-nav]');
  const prev = box.querySelector('[data-inst-prev]');
  const next = box.querySelector('[data-inst-next]');
  const syncDots = bindCarouselDots(track, box.querySelector('#instDots'), P.instructorsDot, MAX_DOTS);
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const step = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
  const sync = () => {
    const max = track.scrollWidth - track.clientWidth;
    nav.hidden = max <= 2;
    track.tabIndex = max <= 2 ? -1 : 0;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
    syncDots();
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth() }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth() }));
  track.addEventListener('keydown', (e) => { if (e.target !== track) return; if (e.key === 'ArrowRight') next.click(); if (e.key === 'ArrowLeft') prev.click(); });
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  track.addEventListener('transitionend', sync);
  addEventListener('resize', sync, { passive: true });
  sync();
}
