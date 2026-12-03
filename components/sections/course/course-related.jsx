import Button from '@/components/ui/button';
import CourseCard from '@/components/ui/course-card';
import SectionWrapper from '@/components/ui/section-wrapper';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import { d } from './shared';

const BUILT = new Date();
const LEAD = 'cu:mt-(--hd-in) cu:mb-0 cu:[font:400_17px/1.6_var(--f)] cu:text-(--body)';
const RAIL = 'cu:relative cu:mt-(--hd-gap)';
const TRACK = [
  'cu:flex cu:gap-5 cu:m-0 cu:-mx-2 cu:px-2 cu:pt-2 cu:pb-6 cu:list-none cu:overflow-x-auto cu:snap-x cu:snap-mandatory cu:scroll-px-2 cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const ITEM = 'cu:shrink-0 cu:snap-start cu:flex cu:basis-[calc((100%-60px)/4)] cu:max-[1180px]:basis-[calc((100%-40px)/3)] cu:max-[860px]:basis-[calc((100%-20px)/2)] cu:max-[560px]:basis-[82%] cu:[&>*]:w-full';
const NAV = [
  'cu:flex cu:justify-center cu:gap-3 cu:mt-2 cu:[&[hidden]]:hidden',
  'cu:min-[1024px]:absolute cu:min-[1024px]:inset-x-[-22px] cu:min-[1024px]:top-0 cu:min-[1024px]:bottom-6 cu:min-[1024px]:z-2 cu:min-[1024px]:m-0 cu:min-[1024px]:items-center cu:min-[1024px]:justify-between cu:min-[1024px]:pointer-events-none cu:min-[1024px]:[&>*]:pointer-events-auto',
  'cu:min-[1024px]:[&_.btn]:[--btn-bg:#fff] cu:min-[1024px]:[&_.btn]:[--btn-shadow:0_8px_18px_-10px_rgba(60,25,5,.45)] cu:min-[1024px]:[&_.btn:disabled]:opacity-0 cu:[&_.btn]:[transition:opacity_.3s_var(--ease)]',
].join(' ');

export default function CourseRelated({ v }) {
  if (!v.cards?.length) return null;
  const R = P.related;
  return (
    <SectionWrapper id="related" labelledBy="relH" data-related>
      <h2 id="relH" className="h2 h2--sec rv" style={d(0.05)}>{R.title}</h2>
      <p className={`rv ${LEAD}`} style={d(0.1)}>{R.lead}</p>
      <div className={`rv ${RAIL}`} style={d(0.16)}>
        <ul className={TRACK} tabIndex={0} role="region" aria-roledescription="carousel" aria-label={R.title} data-related-track>
          {v.cards.map((it) => <li key={it.id} className={ITEM}><CourseCard it={it} now={BUILT} /></li>)}
        </ul>
        <div className={NAV} data-related-nav hidden>
          <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label={R.prev} data-related-prev="" />
          <Button variant="outline" size="sm" iconOnly iconStart="arrow" label={R.next} data-related-next="" />
        </div>
      </div>
    </SectionWrapper>
  );
}

export function initCourseRelated() {
  const box = document.querySelector('[data-related]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '1';
  const track = box.querySelector('[data-related-track]');
  const nav = box.querySelector('[data-related-nav]');
  const prev = box.querySelector('[data-related-prev]');
  const next = box.querySelector('[data-related-next]');
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const step = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
  const sync = () => {
    const max = track.scrollWidth - track.clientWidth;
    nav.hidden = max <= 2;
    track.tabIndex = max <= 2 ? -1 : 0;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth() }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth() }));
  track.addEventListener('keydown', (e) => { if (e.target !== track) return; if (e.key === 'ArrowRight') next.click(); if (e.key === 'ArrowLeft') prev.click(); });
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  addEventListener('resize', sync, { passive: true });
  sync();
}
