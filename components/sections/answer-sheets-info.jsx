import SectionWrapper from '@/components/ui/section-wrapper';
import FaqSection from '@/components/ui/faq';
import ReasonCards from '@/components/ui/reason-cards';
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
const BODY = 'cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body,#4A4A4A) cu:text-pretty';
export function SheetsMains() {
  return (
    // noTop: the sheets above already end with one section space (--sec-y) under their last cards; with this section's own top padding
    // too there were 149px between the cards and the title (user 2026-12-09, "fix the spacing between the card and the upsc toppers answersheet")
    // no bottom padding on phones (user 2026-12-09, "check for padding issue"): with the FAQ section's own top padding the gap above
    // its heading was 85px against about 44px between the other blocks; now it is the FAQ's 42px alone
    <SectionWrapper id="sheetsMains" labelledBy="sheetsMainsH" compact noTop noBottom className="cu:overflow-x-clip">
      {/* on the darker beige (user 2026-12-10, "add a dark beige bg for this section"): the study materials page's Sources band, --hero-beige
          #F3E8D6, full bleed behind this block only; the Importance block stays on
          the cream. Every gap the study materials page's one compact space, .65 of --sec-y (user 2026-12-10, "make the padding consistent
          refer the current affairs 2026 study materials page"; were 90px): inside the band above and below, and from it to Importance; no
          bottom padding at any width (was phones only), so the FAQs' own top padding is the one space over them (117px before) */}
      <div className="cu:relative cu:isolate cu:py-[calc(var(--sec-y)*.65)] cu:before:absolute cu:before:inset-y-0 cu:before:left-[calc(50%-50vw)] cu:before:w-screen cu:before:-z-1 cu:before:bg-(--hero-beige,#F3E8D6)">
      {/* the photo at the left, the title and the two paragraphs at the right, the photo the larger share of a 1240px row, 6fr / 5fr ("make the image a bit more bigger", twice; was 5fr / 7fr, then 1fr / 1fr in 1120px), from 900px; stacked, photo first, below
          (user 2026-12-09, "for this section use a image at the left and content to right, use diamond to address the points"; then "use the same content as this no need for diamond": the official text) */}
      <div className="cu:grid cu:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] cu:gap-x-12 cu:items-center cu:max-w-[1240px] cu:mx-auto cu:max-[900px]:grid-cols-1 cu:max-[900px]:gap-y-8">
        {/* the same height, narrower (user 2026-12-09, "let the height of the image be the same, reduce the width"): 5fr of the row and
            10:9, about 540 x 490px at 1440 (was 6fr and 4:3, 650 x 490px); 4:3 again once it stacks */}
        <img className="rv cu:block cu:w-full cu:h-auto cu:aspect-[10/9] cu:object-cover cu:rounded-(--r-card,16px) cu:max-[900px]:aspect-[4/3]" src={M.photo.src} alt={M.photo.alt} width={M.photo.width} height={M.photo.height} loading="lazy" decoding="async" style={{ '--d': '.05s' }} />
        {/* on phones the first three lines, the rest behind Read more (user 2026-12-10, "add a read more button in mobile"): the fee
            structure page's Read more, its markup and initMagazineIntro (site-wide), which eases the text open and turns the chevron.
            From 761px both paragraphs show and the button is hidden */}
        <div id="sheetsMainsText" data-mag-intro="" className="cu:group/intro">
          <h2 id="sheetsMainsH" className={`${H2} cu:text-left! cu:mx-0!`} style={{ '--d': '.12s' }}>{M.title}</h2>
          <div data-mag-intro-text="">
            {M.paras.map((p, i) => (
              <p key={i} className={`rv ${i ? 'cu:mt-4 cu:max-[760px]:hidden cu:group-data-[open]/intro:block' : 'cu:mt-(--hd-in) cu:max-[760px]:line-clamp-3 cu:group-data-[open]/intro:line-clamp-none'} cu:mb-0 ${BODY}`} style={{ '--d': `${0.18 + i * 0.08}s` }}>{p}</p>
            ))}
          </div>
          <button type="button" data-mag-intro-btn="" data-more={M.more} data-less={M.less} aria-expanded="false" aria-controls="sheetsMainsText" className="cu:group cu:hidden cu:max-[760px]:inline-flex cu:mt-2 cu:min-h-7 cu:items-center cu:gap-1 cu:py-0 cu:px-1.5 cu:-mx-1.5 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:600_14px/20px_var(--f)] cu:text-(--brand) cu:rounded-md cu:focus-visible:outline-2 cu:focus-visible:outline-offset-0 cu:focus-visible:outline-(--brand) cu:[&_svg]:size-4 cu:[&_svg]:[transition:rotate_.6s_cubic-bezier(.45,0,.2,1)] cu:motion-reduce:[&_svg]:transition-none cu:aria-expanded:[&_svg]:rotate-180">
            <span className="cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:group-hover:[background-size:100%_1px] cu:group-focus-visible:[background-size:100%_1px]">{M.more}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>
          </button>
        </div>
      </div>
      </div>
      <h2 id="sheetsImportanceH" className={`${H2} cu:pt-[calc(var(--sec-y)*.65)]`} style={{ '--d': '.12s' }}>{I.title}</h2>
      <p className="intro rv cu:max-w-[600px]! cu:mx-auto! cu:text-center! cu:text-balance" style={{ '--d': '.2s' }}>{I.intro}</p>
      {/* the shared ReasonCards, the cards of the magazines' "Why should you read Yojana Magazine?" (user 2026-12-09, "need to update the
          cards take a look at the cards in the why should read yojana section"): the icon disc beside the title, the line under both, 3 / 2
          across, a swipe row with its own dots on phones (bound by initReasonDots in answer-sheets-page.jsx) */}
      <div className="rv cu:mt-(--hd-gap) cu:max-w-[1120px] cu:mx-auto" style={{ '--d': '0.1s' }}>
        <ReasonCards id="sheetsImpRow" items={I.items} icons={ICON} dotsLabel={I.title} />
      </div>
    </SectionWrapper>
  );
}

export function SheetsFaq() {
  // no intro line under the title (user 2026-12-05, "remove this": "Still unsure how to use these? …")
  return <FaqSection title={F.title} intro={null} items={F.items} cta={false} small />;
}
