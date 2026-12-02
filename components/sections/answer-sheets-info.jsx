import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import ReasonCards from '@/components/ui/reason-cards';
import { FaqItem } from '@/components/sections/home/faq';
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
    <SectionWrapper id="sheetsWhy" labelledBy="sheetsWhyH" compact className="cu:ground-beige">
      <SectionLabel align="center">{W.eyebrow}</SectionLabel>
      <h2 id="sheetsWhyH" className="h2 h2--sec rv cu:text-center! cu:mx-auto! cu:text-balance" style={{ '--d': '.12s' }}>{W.title}</h2>
      <p className="intro rv cu:max-w-[760px] cu:mx-auto! cu:text-center! cu:text-pretty" style={{ '--d': '.2s' }}>{W.intro}</p>
      <div className="cu:mt-(--hd-gap) cu:max-[640px]:mt-[calc(var(--hd-gap)+14px)]">
        <ReasonCards id="sheetsWhyCards" items={W.points} icons={SHEET_ICONS} dotsLabel={W.dots} />
      </div>
    </SectionWrapper>
  );
}

export function SheetsFaq() {
  return (
    <SectionWrapper id="faq" labelledBy="faqH" compact className="sheet sheet--pad sheet--gap faq">
      <div className="faq__l">
        <h2 id="faqH" className="h2 h2--sec rv cu:mt-0!" style={{ '--d': '.12s' }}>{F.title}</h2>
        <p className="intro rv" style={{ '--d': '.2s' }}>{F.intro}</p>
      </div>
      <div className="qas" id="faqList">
        {F.items.map(it => <FaqItem key={it.q} item={it} />)}
      </div>
    </SectionWrapper>
  );
}
