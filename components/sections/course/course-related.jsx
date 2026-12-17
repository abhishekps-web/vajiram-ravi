import Button from '@/components/ui/button';
import CarouselDots from '@/components/ui/carousel-dots';
import CourseCard from '@/components/ui/course-card';
import SectionWrapper from '@/components/ui/section-wrapper';
import { COURSE_PAGE as P } from '@/lib/data/course-details';

const BUILT = new Date();
// most dots the indicator shows; with more positions than this each dot stands for a stretch of the rail (as CardRail does)
const MAX_DOTS = 7;
// The row reaches 20px past the column on each side (room for a card's hover lift), the same as the gap between cards, so the
// next card starts exactly where the row is cut off. It was 24px, which left a 4px sliver of the next card at the right edge
// (and of the previous one at the left once scrolled); user 2026-12-08, "fix the last card cut seeing issue".

// `v.related`: another title and lead for the same row (the category pages' "Check our other UPSC courses", which has no lead)
// The cover keeps a least height where the cards are narrow, or a long title (four or five lines) runs past its edge.
export default function CourseRelated({ v }) {
  if (!v.cards?.length) return null;
  const R = { ...P.related, ...v.related };
  return (
    <SectionWrapper id="related" labelledBy="relH" compact className="cu:ground-beige" data-related>
      <h2 id="relH" className="h2 h2--sec rv cu:mx-auto! cu:text-center! cu:text-balance cu:mt-0!" style={{ '--d': '0.05s' }}>{R.title}</h2>
      {R.lead && <p className="intro rv cu:mx-auto! cu:text-center! cu:text-balance" style={{ '--d': '0.1s' }}>{R.lead}</p>}
      <div className="rv cu:relative cu:mt-[calc(var(--hd-gap)-16px)] cu:min-[641px]:has-[[data-related-nav]:not([hidden])]:mb-9" style={{ '--d': '0.16s' }}>
        <ul className="cu:flex cu:gap-5 cu:m-0 cu:-mx-5 cu:px-5 cu:pt-4 cu:pb-8 cu:max-[1023px]:-mx-(--px) cu:max-[1023px]:px-(--px) cu:list-none cu:overflow-x-auto cu:overflow-y-hidden cu:snap-x cu:snap-mandatory cu:scroll-px-5 cu:max-[1023px]:scroll-px-(--px) cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)" tabIndex={0} role="region" aria-roledescription="carousel" aria-label={R.title} id="relTrack" data-related-track>
          {v.cards.map((it) => <li key={it.id} className="cu:shrink-0 cu:snap-start cu:flex cu:basis-[calc((100%-60px)/4)] cu:max-[1180px]:basis-[calc((100%-40px)/3)] cu:max-[860px]:basis-[calc((100%-20px)/2)] cu:max-[560px]:basis-[82%] cu:max-[359px]:[&_.cf-card\_\_pic]:min-h-[184px] cu:min-[561px]:max-[1400px]:[&_.cf-card\_\_pic]:min-h-[170px] cu:[&>*]:w-full"><CourseCard it={it} now={BUILT} /></li>)}
        </ul>
        <div className="cu:flex cu:items-center cu:justify-center cu:gap-3 cu:mt-0 cu:[&[hidden]]:hidden cu:min-[641px]:absolute cu:min-[641px]:inset-x-[-22px] cu:min-[641px]:top-0 cu:min-[641px]:bottom-8 cu:min-[641px]:z-2 cu:min-[641px]:m-0 cu:min-[641px]:items-center cu:min-[641px]:justify-between cu:min-[641px]:pointer-events-none cu:min-[641px]:[&>*]:pointer-events-auto cu:min-[641px]:[&_.btn]:[--btn-bg:#fff] cu:min-[641px]:[&_.btn]:[--btn-shadow:0_8px_18px_-10px_rgba(60,25,5,.45)] cu:min-[641px]:[&_.btn:disabled]:opacity-0 cu:[&_.btn]:[transition:opacity_.3s_var(--ease)]" data-related-nav hidden>
          <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label={R.prev} className="cu:max-[640px]:hidden!" data-related-prev="" />
          {/* carousel indicator (user 2026-12-04, "add a carousel indicator here"): centred under the cards, with the arrows on the rail's
              edges at the cards' middle from 641px, as the /courses rail (user 2026-12-08, "Related courses side arrows are missing", "use
              this same approach" with a shot of /courses' rail; supersedes the same day's 0725ea9, which put them under the cards beside
              the dots because they covered the cards: they sit half over the last card, as on /courses). Phones swipe,
              no arrows. One dot per scroll position, at most MAX_DOTS; the behaviour hides the spare ones */}
          <CarouselDots id="relDots" tone="light" label={R.dots} labels={Array.from({ length: Math.min(v.cards.length, MAX_DOTS) }, (_, k) => R.dot(k + 1, Math.min(v.cards.length, MAX_DOTS), R.title))} active={0}
            controls="relTrack" className="cu:min-[641px]:absolute cu:min-[641px]:left-1/2 cu:min-[641px]:top-[calc(100%+24px)] cu:min-[641px]:-translate-x-1/2" />
          <Button variant="outline" size="sm" iconOnly iconStart="arrow" label={R.next} className="cu:max-[640px]:hidden!" data-related-next="" />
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
  const dots = [...box.querySelectorAll('#relDots > button')];
  const title = box.querySelector('h2').textContent;
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const step = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
  // scroll positions: one per card that can lead the rail (cards minus those in view, plus one), shown on at most MAX_DOTS dots
  const stops = () => {
    const c = track.children;
    if (c.length < 2) return 1;
    const s = step(), gap = s - c[0].getBoundingClientRect().width;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) * 2;
    return Math.max(1, c.length - Math.max(1, Math.floor((track.clientWidth - pad + gap + 1) / s)) + 1);
  };
  const sync = () => {
    const max = track.scrollWidth - track.clientWidth;
    nav.hidden = max <= 2;
    track.tabIndex = max <= 2 ? -1 : 0;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
    const n = stops(), d = Math.min(n, MAX_DOTS);
    const at = track.scrollLeft >= max - 2 ? n - 1 : Math.min(n - 1, Math.round(track.scrollLeft / (step() || 1)));
    const on = n > 1 ? Math.round(at / (n - 1) * (d - 1)) : 0;
    dots.forEach((b, k) => {
      b.hidden = k >= d;
      b.setAttribute('aria-label', P.related.dot(k + 1, d, title));
      if (k === on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  };
  dots.forEach((b, k) => b.addEventListener('click', () => {
    const n = stops(), d = Math.min(n, MAX_DOTS);
    track.scrollTo({ left: (d > 1 ? Math.round(k / (d - 1) * (n - 1)) : 0) * step(), behavior: smooth() });
  }));
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth() }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth() }));
  track.addEventListener('keydown', (e) => { if (e.target !== track) return; if (e.key === 'ArrowRight') next.click(); if (e.key === 'ArrowLeft') prev.click(); });
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  addEventListener('resize', sync, { passive: true });
  sync();
}
