import Stylesheet from '@/components/ui/stylesheet';
import Button from '@/components/ui/button';
import ToppersRecord, { initToppersRecord } from '@/components/sections/home/toppers-record';
import { TOPPERS_2025 } from '@/lib/data/toppers';
import { COURSE_PAGE as P } from '@/lib/data/course-details';

// Rank holders (client fixes 2026-12-07, point 5, "Add year tabs (2025, 2024 and so on) so the record for every year can be seen, and
// fix the cut card"; user 2026-12-07, "layout need to be improved and not following the ui style"): the homepage Toppers section's
// two parts in the course body: the CSE 2025 top ten as its shields (cut-out portraits rising over the shield, #pdPhotoTall), in a
// still grid (5 / 3 / 2 across; the drifting reel cut the first card), then the homepage's year record itself (`ToppersRecord`: the
// year tabs, the framed list of names with the shield beside it; `photos` gives each topper's own photo, `inPage` left-aligns it).
// `data-tp-host` lets podium.css's #toppers record rules apply here.
// Both parts are sized from the body column, not the screen (`@container` on this section; user 2026-12-07, a 1200px screenshot of
// the record running under the fee card): podium.css sizes a shield from the viewport (`--dw: clamp(100px, 7.6vw, 120px)`), which is
// right on the homepage, where the reel has the whole page, and wrong here, where a fixed 420px fee card leaves the column only
// 529-853px from 1101 to 1440. `--dw` is re-read in `cqw` at the same size it had at 1440 (12.8cqw of an 853px column = 109px,
// against 7.6vw = 109px), so the five shields fit at every width, and the grid drops to three below 600px of column.
// The record's own frame follows in toppers-record.jsx (`inPage`).
const TOP = TOPPERS_2025.filter((t) => t.rank <= 10).sort((a, b) => a.rank - b.rank);

export default function CourseToppers() {
  const T = P.toppers;
  return (
    <div id="rank-holders" data-tp-host="" className="rv cu:@container cu:pt-8 cu:first:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} aria-labelledby="rankH" data-course-ranks>
      <Stylesheet href="/css/podium.css" />
      <svg width="0" height="0" aria-hidden="true" focusable="false" className="cu:absolute">
        <clipPath id="pdPhoto" clipPathUnits="objectBoundingBox">
          <path d="M-.4 -.4H1.4V.07054H.95555V.61698C.95555 .68779 .77906 .84233 .49904 .94408C.21903 .84233 .04445 .68779 .04445 .61698V.07054H-.4Z" />
        </clipPath>
        <clipPath id="pdPhotoTall" clipPathUnits="objectBoundingBox">
          <path d="M-.4 0H1.4V.33610H.95555V.72641C.95555 .77699 .77906 .88738 .49904 .96006C.21903 .88738 .04445 .77699 .04445 .72641V.33610H-.4Z" />
        </clipPath>
      </svg>
      <h2 id="rankH" className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance">{T.title}</h2>
      <p className="cu:mt-(--hd-in) cu:mb-0 cu:max-w-[62ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{T.lead}</p>
      <div className="dr cu:!mx-0 cu:!mt-(--hd-gap) cu:[--dw:clamp(84px,12.8cqw,120px)]! cu:max-[640px]:[--dw:92px]!">
        <ul className="cu:grid cu:grid-cols-[repeat(5,max-content)] cu:justify-center cu:gap-y-7 cu:m-0 cu:p-0 cu:pt-[calc(var(--dh)*.3)] cu:list-none cu:@max-[600px]:grid-cols-[repeat(3,max-content)] cu:max-[1023px]:grid-cols-[repeat(3,max-content)]! cu:max-[640px]:grid-cols-2!" aria-label={T.label}>
          {TOP.map((t, i) => (
            <li key={t.rank} className="dr__item rv" style={{ '--d': `${0.05 + (i % 5) * 0.05}s` }}>
              <div className={`dr__fig ${i % 2 ? 'dr__fig--pre' : 'dr__fig--gs'}`}>
                <span className="dr__gem" aria-hidden="true"><i></i></span>
                <span className="dr__pic"><img src={t.photo.replace(/\.webp$/, '-460.webp')} alt="" width="460" height="621" loading="lazy" decoding="async" /></span>
              </div>
              <p className="dr__n" aria-hidden="true"><small>AIR</small> {t.rank}</p>
              <h3 className="dr__name">{t.name}<span className="cu:sr-only">, {T.sr(t.rank, 2025)}</span></h3>
              <p className="dr__prog">UPSC CSE 2025{t.programmes.length ? ` · ${t.programmes.slice(0, 2).join(' · ')}${t.programmes.length > 2 ? ` ${T.more(t.programmes.length - 2)}` : ''}` : ''}</p>
            </li>
          ))}
        </ul>
      </div>
      <h3 className="cu:mt-10 cu:mb-0 cu:[font:600_18px/1.3_var(--f)] cu:text-(--ink) cu:text-center">{T.record}</h3>
      <div className="cu:mt-4">
        <ToppersRecord photos inPage />
      </div>
      <p className="rv cu:mt-8 cu:mb-0 cu:text-center" style={{ '--d': '0.2s' }}><Button href={T.allHref} variant="outline" iconEnd="arrow">{T.all}</Button></p>
    </div>
  );
}

export function initCourseToppers() {
  const box = document.querySelector('[data-course-ranks]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '';
  document.querySelectorAll('body > .tp-sheet').forEach((s) => s.remove());
  initToppersRecord(box.querySelector('.tp-record'));
}
