import Stylesheet from '@/components/ui/stylesheet';
import Button from '@/components/ui/button';
import { TOPPERS_2025 } from '@/lib/data/toppers';
import { COURSE_PAGE as P } from '@/lib/data/course-details';

const TOP = TOPPERS_2025.filter((t) => t.rank <= 10).sort((a, b) => a.rank - b.rank);

export default function CourseToppers() {
  const T = P.toppers;
  return (
    <div id="rank-holders" className="rv cu:pt-8 cu:first:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} aria-labelledby="rankH">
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
      <div className="dr cu:!mx-0 cu:!mt-(--hd-gap,24px) cu:[--dh:calc(var(--dw)*1.24089)]" data-course-reel>
        <div className="dr__view cu:!mt-0" role="region" aria-label={T.label}>
          <ul className="dr__track">
            {TOP.map((t, i) => (
              <li key={t.rank} className="dr__item cu:after:content-none!">
                <div className={`dr__fig ${i % 2 ? 'dr__fig--pre' : 'dr__fig--gs'}`}>
                  <span className="dr__gem cu:[filter:none]!" aria-hidden="true"><i></i></span>
                  <span className="dr__pic"><img src={t.photo.replace(/\.webp$/, '-460.webp')} alt="" width="360" height="360" loading="lazy" decoding="async" /></span>
                </div>
                <p className="dr__n cu:mt-0.5! cu:[background-image:linear-gradient(180deg,#E0661F_0%,#C2410C_55%,#9A3412_100%)]! cu:[filter:none]!" aria-hidden="true"><small>AIR</small> {t.rank}</p>
                <h3 className="dr__name cu:text-(--ink)!">{t.name}<span className="cu:sr-only">, {T.sr(t.rank)}</span></h3>
                <p className="dr__prog cu:text-[#6b5d50]! cu:[text-shadow:none]!">UPSC CSE 2025{t.programmes.length ? ` · ${t.programmes.slice(0, 2).join(' · ')}${t.programmes.length > 2 ? ` +${t.programmes.length - 2} more` : ''}` : ''}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="rv cu:flex cu:justify-center cu:max-w-[848px] cu:mt-8 cu:mb-0 cu:max-[1023px]:max-w-[504px] cu:max-[640px]:max-w-none" style={{ '--d': '0.2s' }}><Button href={T.allHref} variant="outline" iconEnd="arrow">{T.all}</Button></p>
    </div>
  );
}

