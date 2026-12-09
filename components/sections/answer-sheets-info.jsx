import SectionWrapper from '@/components/ui/section-wrapper';
import FaqSection from '@/components/ui/faq';
import CarouselDots from '@/components/ui/carousel-dots';
import { SHEETS_FAQ as F, SHEETS_MAINS as M, SHEETS_IMPORTANCE as I } from '@/lib/data/answer-sheets';
import '@/app/tailwind-sections.css';

// the benefits' icons, drawn like the homepage reason icons (why-choose.jsx): a 48 grid, one 3px line, round ends, two small rays
// at the top right where the drawing leaves room (user 2026-12-09, "can we add icons instead of numbers"); sized as the homepage
// reason cards (reason-cards.jsx: 30px in a 56px white disc, 44px on phones) so the line weight matches (user 2026-12-09, "check the icon weight")
const ICON = {
  structure: (<><rect x="7" y="7" width="30" height="8" rx="2.5" /><rect x="7" y="20" width="30" height="12" rx="2.5" /><rect x="7" y="37" width="18" height="6" rx="2.5" /><path d="M41 6l2.5-2.5M44.5 11l3-.5" /></>),
  key: (<><circle cx="15" cy="32" r="9" /><path d="M21.5 25.5L40 7M34 13l5 5M29 18l4 4" /></>),
  diagram: (<><rect x="5" y="10" width="14" height="10" rx="2.5" /><rect x="27" y="10" width="14" height="10" rx="2.5" /><rect x="16" y="34" width="14" height="10" rx="2.5" /><path d="M12 20v6.5h22V20M23 26.5V34" /><path d="M39 4l2.5-2.5M43.5 8l3-.5" /></>),
  clock: (<><circle cx="23" cy="26" r="16" /><path d="M23 16v10l7 4.5" /><path d="M19 6h8" /><path d="M39 6l2.5-2.5M43 11l3.5-.5" /></>),
  bulb: (<><path d="M22 5a13 13 0 0 0-7.5 23.6V34h15v-5.4A13 13 0 0 0 22 5z" /><path d="M16 40h12M18 45h8" /><path d="M40 6l2.5-2.5M43.5 11l3-.5" /></>),
  checked: (<><path d="M33 21V8a3 3 0 0 0-3-3H11a3 3 0 0 0-3 3v32a3 3 0 0 0 3 3h13" /><path d="M14 14h13M14 21h13M14 28h7" /><path d="M28 36l4.5 4.5L43 30" /><path d="M39 6l2.5-2.5M43 11l3.5-.5" /></>),
  scales: (<><path d="M24 8v32M15 42h18M9 14h30" /><path d="M9 14L4 26a5 5 0 0 0 10 0zM39 14l-5 12a5 5 0 0 0 10 0z" /></>),
  medal: (<><circle cx="22" cy="31" r="11" /><path d="M15.5 22L10 5h8l4 9 4-9h8l-5.5 17" /><path d="M22 26v10" /><path d="M40 8l2.5-2.5M43.5 13l3-.5" /></>),
  pen: (<><path d="M31 7l10 10-23 23H8V30z" /><path d="M26 12l10 10" /></>),
};

// the official page's "for UPSC Mains" and "Importance" sections, after the sheets and before the FAQs, as there (user 2026-12-09;
// "What a topper's copy teaches that notes can't", written for this page and not on the official one, removed the same day, "remove it"):
// one section, the two blocks 64px apart (56px on phones), titles 500 24-36px, the nine benefits as paper cards with an icon,
// 3 / 2 / 1 across
const H2 = 'h2 h2--sec rv cu:mt-0! cu:text-center! cu:mx-auto! cu:max-w-[900px]! cu:text-balance cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title)]! cu:tracking-[-.01em]!';
export function SheetsMains() {
  return (
    // noTop: the sheets above already end with one section space (--sec-y) under their last cards; with this section's own top padding
    // too there were 149px between the cards and the title (user 2026-12-09, "fix the spacing between the card and the upsc toppers answersheet")
    // no bottom padding on phones (user 2026-12-09, "check for padding issue"): with the FAQ section's own top padding the gap above
    // its heading was 85px against about 44px between the other blocks; now it is the FAQ's 42px alone
    <SectionWrapper id="sheetsMains" labelledBy="sheetsMainsH" compact noTop className="cu:max-[640px]:pb-0!">
      <h2 id="sheetsMainsH" className={H2} style={{ '--d': '.12s' }}>{M.title}</h2>
      <div className="cu:mt-(--hd-gap) cu:max-w-[760px] cu:mx-auto cu:grid cu:gap-4">
        {M.paras.map((p, i) => (
          <p key={i} className="rv cu:m-0 cu:text-center cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body,#4A4A4A)" style={{ '--d': `${0.2 + i * 0.08}s` }}>{p}</p>
        ))}
      </div>
      <h2 id="sheetsImportanceH" className={`${H2} cu:mt-16! cu:max-[640px]:mt-14!`} style={{ '--d': '.12s' }}>{I.title}</h2>
      <p className="intro rv cu:max-w-[600px]! cu:mx-auto! cu:text-center! cu:text-balance" style={{ '--d': '.2s' }}>{I.intro}</p>
      {/* on phones (640px and under) a swipe row, one card and a peek of the next, with the shared dots under it, as the course page's How it
          helps (course-method.jsx; user 2026-12-09, "in mobile use horizontal scroll for this section"); bound by bindDots in answer-sheets-page.jsx */}
      <ol id="sheetsImpRow" data-imp-row className="cu:list-none cu:p-0 cu:m-0 cu:mt-(--hd-gap) cu:grid cu:gap-4 cu:min-[641px]:grid-cols-2 cu:min-[1024px]:grid-cols-3 cu:max-w-[1120px] cu:mx-auto cu:max-[640px]:flex cu:max-[640px]:gap-3 cu:max-[640px]:overflow-x-auto cu:max-[640px]:overflow-y-hidden cu:max-[640px]:snap-x cu:max-[640px]:snap-mandatory cu:max-[640px]:p-3 cu:max-[640px]:-mx-3 cu:max-[640px]:-mb-3 cu:max-[640px]:mt-[calc(var(--hd-gap)-12px)] cu:max-[640px]:scroll-px-3 cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden" aria-labelledby="sheetsImportanceH">
        {I.items.map((it, i) => (
          <li key={it.t} className="rv cu:group cu:max-[640px]:w-[82%] cu:max-[640px]:shrink-0 cu:max-[640px]:snap-start cu:paper-card cu:rounded-(--r-card,16px) cu:p-6 cu:max-[640px]:p-5 cu:grid cu:content-start cu:gap-2 cu:[transition:transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:hover:[transform:translateY(-3px)]" style={{ '--d': `${0.1 + (i % 3) * 0.08}s` }}>
            <span className="cu:grid cu:place-items-center cu:size-[56px] cu:max-[640px]:size-[44px] cu:mb-2 cu:rounded-full cu:bg-white" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" focusable="false" className="cu:size-[30px] cu:max-[640px]:size-6 cu:text-(--brand) cu:[transition:transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:rotate(-6deg)_scale(1.06)]">{ICON[it.icon]}</svg>
            </span>
            <h3 className="cu:m-0 cu:[font:500_19px/1.25_var(--f-title)] cu:text-(--ink,#2A2016)">{it.t}</h3>
            <p className="cu:m-0 cu:[font:400_15px/1.55_var(--f)] cu:text-(--body,#4A4A4A)">{it.d}</p>
          </li>
        ))}
      </ol>
      <div className="cu:hidden cu:max-[640px]:flex cu:justify-center cu:mt-4">
        <CarouselDots id="sheetsImpDots" tone="light" label={I.title} labels={I.items.map(it => it.t)} active={0} controls="sheetsImpRow" />
      </div>
    </SectionWrapper>
  );
}

export function SheetsFaq() {
  // no intro line under the title (user 2026-12-05, "remove this": "Still unsure how to use these? …")
  return <FaqSection title={F.title} intro={null} items={F.items} cta={false} />;
}
