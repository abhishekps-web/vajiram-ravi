import SectionWrapper from '@/components/ui/section-wrapper';
import ReasonCards from '@/components/ui/reason-cards';
import FaqSection from '@/components/ui/faq';
import { SHEETS_WHY as W, SHEETS_FAQ as F } from '@/lib/data/answer-sheets';
import '@/app/tailwind-sections.css';

// drawn like the homepage's reason icons (why-choose.jsx ICONS): a 48 grid, one line, round ends, two small rays at the top right
export const SHEET_ICONS = {
  clock: (
    <>
      <circle cx="23" cy="26" r="16" />
      <path d="M23 16v10l7 4.5" />
      <path d="M19 6h8" />
      <path d="M39 6l2.5-2.5M43 11l3.5-.5" />
    </>
  ),
  diagram: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="2.5" />
      <rect x="27" y="10" width="14" height="10" rx="2.5" />
      <rect x="16" y="34" width="14" height="10" rx="2.5" />
      <path d="M12 20v6.5h22V20M23 26.5V34" />
      <path d="M39 4l2.5-2.5M43.5 8l3-.5" />
    </>
  ),
  checked: (
    <>
      <path d="M33 21V8a3 3 0 0 0-3-3H11a3 3 0 0 0-3 3v32a3 3 0 0 0 3 3h13" />
      <path d="M14 14h13M14 21h13M14 28h7" />
      <path d="M28 36l4.5 4.5L43 30" />
      <path d="M39 6l2.5-2.5M43 11l3.5-.5" />
    </>
  ),
};

export function SheetsWhy() {
  return (
    // flat beige, no jaali pattern, and no eyebrow, so the title starts the section (user 2026-12-05, "remove the eyebro and the pattern";
    // was cu:ground-beige and a "Why it works" SectionLabel)
    // title at the GS postal books block-title size (500 30px, 24px on phones) and the card titles 18px, as "What's in every book" (user 2026-12-05)
    // the title on one line from 641px and the intro in two balanced lines, 600px wide (user 2026-12-05, "make the heading a single line and the subhead as 2 lines")
    // the three cards held to 1000px from 1001px, so each is narrower and taller (user 2026-12-05, "reduce the width of the card a increase the height"; they ran the full 1320px column)
    <SectionWrapper id="sheetsWhy" labelledBy="sheetsWhyH" compact className="cu:bg-(--hero-beige)">
      <h2 id="sheetsWhyH" className="h2 h2--sec rv cu:mt-0! cu:text-center! cu:mx-auto! cu:max-w-none! cu:text-balance cu:min-[641px]:whitespace-nowrap cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title)]! cu:tracking-[-.01em]!" style={{ '--d': '.12s' }}>{W.title}</h2>
      <p className="intro rv cu:max-w-[600px]! cu:mx-auto! cu:text-center! cu:text-balance" style={{ '--d': '.2s' }}>{W.intro}</p>
      <div className="cu:mt-(--hd-gap) cu:max-[640px]:mt-[calc(var(--hd-gap)+14px)] cu:[&_h3]:text-[18px]! cu:min-[1001px]:max-w-[1000px] cu:mx-auto">
        <ReasonCards id="sheetsWhyCards" items={W.points} icons={SHEET_ICONS} dotsLabel={W.dots} />
      </div>
    </SectionWrapper>
  );
}

export function SheetsFaq() {
  // no intro line under the title (user 2026-12-05, "remove this": "Still unsure how to use these? …")
  return <FaqSection title={F.title} intro={null} items={F.items} cta={false} />;
}
