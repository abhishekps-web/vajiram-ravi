import Button from '@/components/ui/button';
import CourseCard from '@/components/ui/course-card';
import ReasonCards from '@/components/ui/reason-cards';
import SectionWrapper from '@/components/ui/section-wrapper';
import DATA from '@/lib/data/course-finder.json';
import { GS_BOOKS_INSIDE as W, GS_BOOKS_PROGRAMMES as R } from '@/lib/data/gs-postal-books';
import '@/app/tailwind-sections.css';

const ICONS = {
  subject: <><path d="M8 40V10a3 3 0 0 1 3-3h7v33" /><path d="M18 7h9v33h-9" /><path d="m30 12 7-2 6 28-7 2Z" /><path d="M5 40h38" /></>,
  expert: <><path d="m30 6 12 12-20 20-12 2 2-12Z" /><path d="m26 10 12 12" /><path d="m10 38 9-9" /><circle cx="21" cy="27" r="2.5" /></>,
  visual: <><circle cx="24" cy="24" r="6" /><circle cx="8" cy="10" r="4" /><circle cx="40" cy="10" r="4" /><circle cx="8" cy="38" r="4" /><circle cx="40" cy="38" r="4" /><path d="m11 13 8 6m18-6-8 6m-18 16 8-6m18 6-8-6" /></>,
  pyq: <><path d="M12 4h17l9 9v31H12Z" /><path d="M29 4v9h9" /><path d="M20 22a5 5 0 1 1 7 4.6c-1.6.7-2 1.6-2 3.4" /><path d="M25 36v.5" /></>,
  update: <><path d="M40 18A17 17 0 0 0 9 15" /><path d="M8 6v9h9" /><path d="M8 30a17 17 0 0 0 31 3" /><path d="M40 42v-9h-9" /></>,
  exams: <><path d="M6 18 24 7l18 11Z" /><path d="M10 22v14m9-14v14m10-14v14m9-14v14" /><path d="M5 40h38" /><path d="M4 44h40" /></>,
};

const BUILT = new Date();
const TITLE = 'h2 h2--sec rv cu:mt-0! cu:text-center! cu:mx-auto! cu:max-w-none! cu:text-balance';

export function GsBooksInside() {
  return (
    <SectionWrapper id="inside" labelledBy="gsbInsideH" compact className="cu:bg-[#FFFAF3]">
      <h2 id="gsbInsideH" className={`${TITLE} cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title)]! cu:tracking-[-.01em]!`} style={{ '--d': '.12s' }}>{W.title}</h2>
      <div className="rv cu:mt-(--hd-gap) cu:max-[640px]:mt-[calc(var(--hd-gap)+14px)] cu:[&_h3]:text-[18px]!" style={{ '--d': '.24s' }}>
        <ReasonCards id="gsbInsideCards" items={W.points} icons={ICONS} dotsLabel={W.dots} />
      </div>
    </SectionWrapper>
  );
}

export function GsBooksProgrammes() {
  const cards = R.ids.map(id => DATA.items.find(it => it.id === id)).filter(Boolean);
  return (
    <SectionWrapper id="programmes" labelledBy="gsbPrgH" compact className="cu:bg-(--hero-beige)" data-gsb-prg>
      <h2 id="gsbPrgH" className={`${TITLE} cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title)]! cu:tracking-[-.01em]!`} style={{ '--d': '.08s' }}>{R.title}</h2>
      <p className="intro rv cu:mx-auto! cu:text-center! cu:text-balance" style={{ '--d': '.16s' }}>{R.intro}</p>
      <div className="rv cu:relative cu:mt-(--hd-gap)" style={{ '--d': '.24s' }}>
        <ul id="gsbPrgTrack" data-gsb-prg-track tabIndex={0} role="region" aria-roledescription="carousel" aria-label={R.label}
          className="cu:flex cu:gap-5 cu:m-0 cu:-mx-6 cu:px-6 cu:pt-4 cu:pb-8 cu:max-[1023px]:-mx-(--px) cu:max-[1023px]:px-(--px) cu:list-none cu:overflow-x-auto cu:overflow-y-hidden cu:snap-x cu:snap-mandatory cu:scroll-px-6 cu:max-[1023px]:scroll-px-(--px) cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:min-[1181px]:justify-center cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)">
          {cards.map(it => (
            <li key={it.id} className="cu:shrink-0 cu:snap-start cu:flex cu:basis-[calc((100%-60px)/4)] cu:max-[1180px]:basis-[calc((100%-20px)/2)] cu:max-[560px]:basis-[86%] cu:[&>*]:w-full"><CourseCard it={it} now={BUILT} /></li>
          ))}
        </ul>
        <div className="cu:flex cu:items-center cu:justify-center cu:gap-3 cu:mt-2 cu:max-[760px]:hidden! cu:[&[hidden]]:hidden" data-gsb-prg-nav hidden>
          <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label={R.prev} data-gsb-prg-prev="" />
          <Button variant="outline" size="sm" iconOnly iconStart="arrow" label={R.next} data-gsb-prg-next="" />
        </div>
      </div>
      <p className="rv cu:flex cu:justify-center cu:mt-(--hd-gap) cu:mb-0" style={{ '--d': '.3s' }}>
        <Button variant="outline" href={R.allHref} iconEnd="arrow">{R.all}</Button>
      </p>
    </SectionWrapper>
  );
}
