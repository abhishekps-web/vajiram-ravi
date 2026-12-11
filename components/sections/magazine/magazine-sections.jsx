import { FaqList } from '@/components/ui/faq';
import ReasonCards, { initReasonDots } from '@/components/ui/reason-cards';
import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import Resources from '@/components/sections/home/resources';
import { photoSrcSet } from '@/lib/photo';
import { SEC, Head, H2, LEAD_K, Diamond, VideoFacade, Linked } from '@/components/sections/magazine/magazine-ui';
// the shared 36px FAQ title (FAQ_TITLE_36) at Kevin's 1.08 line height, as his /study-materials FAQ (user 2026-12-11)
const FAQ_TITLE_MAG = 'cu:[font:500_clamp(26px,2.8vw,40px)/1.08_var(--f-title,Newsreader,Georgia,serif)]! cu:tracking-[-.01em]!';
import { MAGAZINE_PAGE as P } from '@/lib/data/magazines';
import { ReadMoreButton } from '@/components/sections/magazine/magazine-hero';
import { T_BODY, T_H3, T_ITEM, T_SMALL, T_META, T_FIG, T_CAPS } from '@/components/ui/type';

// The body sections after the archive, in the client artifact's IA (9soKXEEPHSmZGgv66aMChA; user 2026-12-05, "follow this exact
// IA"): How to use (#method), What's inside (#inside), Why monthly (#why), then Read alongside and the FAQs. Each block copies one the
// delivered pages have: How to use, the course method's paper cards; What's inside, the course page's Who it's for panel; Why monthly,
// the homepage's "Why Vajiram & Ravi" photograph beside the story with the hero's figures strip; Read alongside, the homepage's Free
// resources; the FAQs, the homepage FAQ's centred pattern. Nothing that isn't a link has a hover.

// the type roles (components/ui/type.js), each the value the delivered block it copies uses
const P_BODY = T_BODY;

const CELL_P = `cu:mt-2 cu:mb-0 cu:text-pretty ${T_SMALL}`;

// What's inside: the course page's "Who it's for" (course-fit.jsx), the title and lead over one warm panel, the five sections two to a
// row, each a brand line icon beside its title and line; an odd last one sits in the left column (user 2026-12-05: spanning the row it read wider than the rest)
export function MagazineInside({ v, wrap }) {
  const s = v.inside;
  return (
    <SectionWrapper id="inside" labelledBy="insideH" {...wrap} className={SEC}>
      <Head id="insideH" title={s.title} lead={s.lead} width={s.leadWidth} />
      {s.table ? <Compare t={s.table} /> : <Panel items={s.items} icons={s.icons} divide={s.divide} />}
      <Note note={s.note} />
    </SectionWrapper>
  );
}

// a closing line under a block, its bold lead-in first (The Recitals' time budget, the summaries' "Or both" and "The summary")
// a note (Or both, The summary, Time budget) runs the column's full width on every magazine page (user 2026-12-10, Kurukshetra's "Or
// both", then Yojana's, then "this updates should be reflected in the following pages also"; was 48em)
function Note({ note }) {
  if (!note) return null;
  return (
    <p className={`rv cu:mt-6 cu:mb-0 cu:max-w-none cu:text-pretty ${note.label ? T_SMALL : LEAD_K}`} style={{ '--d': '0.3s' }}>
      {/* no label: a closing paragraph in the note's place (GS Mains Probable's "With more enrichment …", user 2026-12-11) */}
      {note.label && <><b className="cu:font-semibold cu:text-(--ink)">{note.label}{note.sep || '.'}</b> </>}{note.link ? <NoteText note={note} /> : note.text}
    </p>
  );
}

// a note's linked words (Kurukshetra's "Yojana summaries", user 2026-12-11), in the article pages' inline link (article-page.jsx LINK)
const NOTE_LINK = 'cu:text-(--brand) cu:font-semibold cu:underline cu:decoration-[rgba(194,65,12,.3)] cu:decoration-1 cu:underline-offset-[3px] cu:[transition:text-decoration-color_.25s_var(--ease),color_.25s_var(--ease)] cu:fine:hover:decoration-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:focus-visible:rounded-[2px]';
function NoteText({ note }) {
  const [a, b] = note.text.split(note.link.text);
  // another site's page opens in a new tab, as the article pages' links (Economic Survey's "Also Check" links to vajiramandravi.com)
  const ext = /^https?:/.test(note.link.href);
  return <>{a}<a className={NOTE_LINK} href={note.link.href} {...(ext ? { target: '_blank', rel: 'noopener' } : {})}>{note.link.text}{ext && <span className="cu:sr-only"> (opens in a new tab)</span>}</a>{b}</>;
}

// three passes (The Recitals) or four reasons (the summaries): four take the course method's four-up grid, two up from 1280px
const USE_3 = 'cu:grid cu:grid-cols-3 cu:gap-3 cu:mt-(--hd-gap) cu:mb-0 cu:p-0 cu:list-none cu:max-[1024px]:grid-cols-1 cu:max-[1024px]:max-w-[640px]';
const USE_4 = 'cu:grid cu:grid-cols-4 cu:gap-3 cu:mt-(--hd-gap) cu:mb-0 cu:p-0 cu:list-none cu:max-[1280px]:grid-cols-2 cu:max-[640px]:grid-cols-1';

// The Recitals' passes are a sequence over the month, laid out as the course page's 11-month structure (user 2026-12-05, "use this
// layout", course-schedule.jsx): a vertical track whose brand fill grows with the scroll and turns each dot solid as it is reached
// (`data-tl` / `data-tl-fill`, run by `initCourseTimeline`, which the site-wide `initCourseContent` already calls), each pass its caps
// label, a 25px serif title and its line (58ch), the same class strings as that timeline (change both together). The page keeps its
// cream ground (the course timeline's beige band would sit two sections above Why monthly's). The time budget follows in the
// homepage Programmes help card (programmes.tsx, "Not sure which programme is right for you?"; user 2026-12-05, "time budget can be
// shown like the layout I gave"): white, the #EADBC4 border and an inset brand line, the 64px burnt disc (here the clock), the 26px
// serif title over the body text; no button, there is nothing to do. The summaries' reasons are not a sequence and keep the cards.
const CLOCK = <svg viewBox="0 0 24 24" width={30} height={30} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3.2 2" /></svg>;
const HELP_CARD = "rv cu:relative cu:flex cu:w-full cu:items-center cu:gap-7 cu:mt-12 cu:rounded-[8px] cu:border cu:border-solid cu:border-[#eadbc4] cu:bg-white/85 cu:py-7 cu:pr-8 cu:pl-7 cu:shadow-[0_8px_20px_-14px_rgba(77,31,8,.18)] cu:before:pointer-events-none cu:before:absolute cu:before:inset-[6px] cu:before:rounded-[4px] cu:before:border cu:before:border-solid cu:before:border-[rgb(225_120_60/.55)] cu:before:content-[''] cu:max-[1100px]:flex-wrap cu:max-[900px]:gap-5 cu:max-[900px]:p-6 cu:max-[640px]:flex-col cu:max-[640px]:items-start cu:max-[640px]:mt-10";
const BUDGET_FIGS = 'cu:m-0 cu:p-0 cu:list-none cu:grid cu:grid-cols-3 cu:shrink-0 cu:self-stretch cu:items-center cu:pl-8 cu:border-0 cu:border-l cu:border-solid cu:border-[#EADBC4] cu:max-[1100px]:basis-full cu:max-[1100px]:pl-0 cu:max-[1100px]:pt-5 cu:max-[1100px]:border-l-0 cu:max-[1100px]:border-t cu:max-[640px]:grid-cols-1 cu:max-[640px]:w-full cu:max-[640px]:pt-1';
const BUDGET_FIG = 'cu:min-w-0 cu:px-6 cu:border-0 cu:border-l cu:border-solid cu:border-[#EADBC4] cu:first:border-l-0 cu:first:pl-0 cu:last:pr-0 cu:max-[640px]:flex cu:max-[640px]:items-baseline cu:max-[640px]:justify-between cu:max-[640px]:gap-4 cu:max-[640px]:px-0 cu:max-[640px]:py-3 cu:max-[640px]:border-l-0 cu:max-[640px]:border-t cu:max-[640px]:first:border-t-0 cu:max-[640px]:last:pb-0';

function UseSteps({ s }) {
  return (
    <div className="cu:mt-(--hd-gap)">
      {/* held in the course page's box, as its 11-month structure is (course-schedule.jsx; user 2026-12-08, "use the same style as the
          course detail page for this"): #F9F0E4 fill, #EADBC4 border, card corners, the hollow dots filled to match */}
      <div className="cu:px-7 cu:py-8 cu:bg-[#F9F0E4] cu:border cu:border-solid cu:border-[#EADBC4] cu:rounded-(--r-card,20px) cu:max-[640px]:px-[18px] cu:max-[640px]:py-6">
      <div className="cu:relative" data-tl="">
        <span className="cu:absolute cu:z-1 cu:left-[10px] cu:top-[9px] cu:w-px cu:h-0 cu:bg-(--brand) cu:[transition:height_.3s_var(--ease)] cu:motion-reduce:transition-none" aria-hidden="true" data-tl-fill="" />
        <ol className="cu:m-0 cu:pl-[34px] cu:list-none">
          {s.items.map(([w, h, x], i) => (
            <li key={h} className="rv cu:relative cu:pb-10 cu:last:pb-0 cu:after:absolute cu:after:left-[-24px] cu:after:top-[9px] cu:after:-bottom-[9px] cu:after:w-px cu:after:bg-[rgba(45,18,4,.12)] cu:after:content-[''] cu:last:after:hidden cu:before:absolute cu:before:z-2 cu:before:left-[-29px] cu:before:top-[3.5px] cu:before:size-[11px] cu:before:box-border cu:before:rounded-full cu:before:bg-[#F9F0E4] cu:before:border-[1.5px] cu:before:border-solid cu:before:border-[rgba(45,18,4,.22)] cu:before:content-[''] cu:before:[transition:background-color_.3s_var(--ease),border-color_.3s_var(--ease)] cu:data-[on]:before:bg-(--brand) cu:data-[on]:before:border-(--brand) cu:motion-reduce:before:transition-none" style={{ '--d': `${0.1 + i * 0.06}s` }}>
              {w && <p className="cu:m-0 cu:[font:700_12px/1.2_var(--f)] cu:tracking-[.06em] cu:uppercase cu:text-[#E57512]">{w}</p>}
              <h3 className={`${w ? 'cu:mt-1' : 'cu:mt-0'} cu:mb-0 cu:[font:500_25px/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:max-[640px]:text-[22px]`}>{h}</h3>
              <p className="cu:mt-2 cu:mb-0 cu:max-w-[58ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{x}</p>
            </li>
          ))}
        </ol>
      </div>
      </div>
      {s.budget && (
        <aside className={HELP_CARD} style={{ '--d': '0.3s' }} aria-labelledby="useBudgetH">
          <span className="cu:flex cu:size-14 cu:shrink-0 cu:items-center cu:justify-center cu:rounded-full cu:bg-[#FFF1E6] cu:text-(--brand)">{CLOCK}</span>
          <div className="cu:flex cu:min-w-0 cu:flex-1 cu:flex-col cu:gap-1">
            <h3 id="useBudgetH" className="cu:m-0 cu:text-[26px]/[1.2] cu:font-medium cu:tracking-[-.01em] cu:text-ink cu:[font-family:Newsreader,Georgia,serif]">{s.budget.label}</h3>
            <p className="cu:m-0 cu:max-w-[80ch] cu:font-[var(--f)] cu:text-[16.5px]/[1.55] cu:tracking-[-.01em] cu:text-[var(--body)] cu:text-pretty">{s.budget.text}</p>
          </div>
          {/* the paragraph's totals beside it, the Why monthly strip's quieter pair (13px label over a 24px serif value; user 2026-12-09, "now it is very loud": was the hero card's 30px), so the card's right side
              carries them and the line stays readable (user 2026-12-09, "lot of empty space in the right side"); under the text from 1100px,
              label left and value right on phones, as the hero card's */}
          {s.budget.figures && (
            <ul className={BUDGET_FIGS}>
              {s.budget.figures.map(([k, val]) => (
                <li key={k} className={BUDGET_FIG}>
                  {/* the label in the card text's size and colour (user 2026-12-11, "the text size is small use the same text size as the copy in
                      the same container"; was the 14.5px meta type) */}
                  <span className="cu:block cu:font-[var(--f)] cu:text-[16.5px]/[1.55] cu:tracking-[-.01em] cu:text-[var(--body)]">{k}</span>
                  <b className={`cu:block cu:mt-1 cu:max-[640px]:mt-0 cu:shrink-0 cu:whitespace-nowrap ${T_FIG} cu:max-[640px]:text-[22px]`}>{val}</b>
                </li>
              ))}
            </ul>
          )}
        </aside>
      )}
    </div>
  );
}

export function MagazineUse({ v, wrap }) {
  const s = v.use;
  if (s.steps) {
    return (
      <SectionWrapper id="use" labelledBy="useH" {...wrap} className={SEC}>
        <Head id="useH" title={s.title} lead={s.lead} width={s.leadWidth} center={!!s.center} />
        <UseSteps s={s} />
      </SectionWrapper>
    );
  }
  // the summaries' reasons (user 2026-12-09, Hrishikesh: "this section should follow the layout and card style used for the 'Why choose
  // this programme' section on the course detail page"): course-why.jsx's shared ReasonCards, two across, each an icon disc beside its
  // title and the line under both (no caps label: the course cards have none), a swipe row with dots on phones (`initMagazineUse`).
  // Carried to Economic Survey's Importance and The Analyst's Benefits (user 2026-12-10, "the changes must be also reflected here"):
  // four reasons two across, three (the survey's stages) three across so none sits alone on a row; a closing line (The Analyst's
  // conclusion) under the cards in the note's type
  if (s.icons) {
    return (
      <SectionWrapper id="use" labelledBy="useH" {...wrap} className={SEC}>
        <Head id="useH" title={s.title} lead={s.lead} width={s.leadWidth} center={!!s.center} />
        <div className="rv cu:mt-(--hd-gap)" style={{ '--d': '0.1s' }}>
          <ReasonCards id="useCards" items={s.items.map(([, t, d, link], i) => ({ t, d: link ? <NoteText note={{ text: d, link }} /> : d, icon: s.icons[i] }))} icons={ICON} className={s.items.length % 2 ? '' : 'cu:min-[641px]:grid-cols-2!'} />
        </div>
        <Note note={s.budget} />
        {s.closing && <p className={`rv cu:mt-6 cu:mb-0 cu:max-w-none cu:text-pretty ${T_SMALL}`} style={{ '--d': '0.3s' }}>{s.closing}</p>}
      </SectionWrapper>
    );
  }
  return (
    <SectionWrapper id="use" labelledBy="useH" {...wrap} className={SEC}>
      <Head id="useH" title={s.title} lead={s.lead} width={s.leadWidth} center={!!s.center} />
      <ol className={s.items.length === 4 ? USE_4 : USE_3}>
        {s.items.map(([when, t, p], i) => (
          <li key={t} className="rv cu:flex" style={{ '--d': `${0.1 + i * 0.07}s` }}>
            <div className="cu:w-full cu:px-5 cu:py-5 cu:rounded-(--r-card,16px) cu:paper-card">
              {/* no caps label where the title says it (Economic Survey's stages) */}
              {when && <span className={`cu:block ${T_CAPS}`}>{when}</span>}
              <h3 className={`${when ? 'cu:mt-1.5' : 'cu:mt-0'} cu:mb-0 ${T_H3}`}>{t}</h3>
              <p className={CELL_P}>{p}</p>
            </div>
          </li>
        ))}
      </ol>
      <Note note={s.budget} />
    </SectionWrapper>
  );
}

// line icons in the course page's set (48 grid, 3px stroke, a small spark): How it helps and Who it's for draw the same way
const ICON = {
  target: <><circle cx="21" cy="25" r="16" /><circle cx="21" cy="25" r="9.5" /><circle cx="21" cy="25" r="3" /><path d="M21 25 39 43" /><path d="M34 38l1 6.5M34 38l6.5 1" /><path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" /></>,
  clipboard: <><rect x="8" y="8" width="27" height="35" rx="4" /><path d="M17 8V5.5c0-.8.7-1.5 1.5-1.5h6c.8 0 1.5.7 1.5 1.5V8" /><path d="M14 20l2.5 2.5 4.5-4.5M24.5 20.5h5M14 31l2.5 2.5 4.5-4.5M24.5 31.5h5" /><path d="M39 6l2.5-2.5M42 11l3.5-.5" /></>,
  people: <><circle cx="15" cy="14" r="6.5" /><path d="M3.5 41c0-9.5 5-15 11.5-15s11.5 5.5 11.5 15Z" /><circle cx="34" cy="18" r="5" /><path d="M28.5 29.5c1.5-.9 3.2-1.4 5.5-1.4 5 0 8.5 4 9 12.9" /><path d="M36 5.5l2-3M41 9.5l4-1" /></>,
  pen: <><path d="M31 8l9 9-22 22-11 2 2-11Z" /><path d="M26 13l9 9" /><path d="M9 44h30" /><path d="M40 4l2.5-2M44 8.5l3-.5" /></>,
  pillars: <><path d="M4 17 22 7l18 10Z" /><path d="M9 21v14M17 21v14M27 21v14M35 21v14" /><path d="M6 39h32M3 43h38" /><path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" /></>,
  calendar: <><rect x="5" y="10" width="32" height="31" rx="4" /><path d="M5 19h32M13 6v8M29 6v8" /><path d="M14.5 30l4.5 4.5 8.5-9" /><path d="M40 6l2.5-2.5M43 11l3.5-.5" /></>,
  clock: <><circle cx="24" cy="24" r="17" /><path d="M24 14v10l7 4" /><path d="M24 9.5v2M24 36.5v2M9.5 24h2M36.5 24h2" /></>,
  books: <><rect x="5" y="31" width="38" height="10" rx="2.5" /><rect x="8" y="20.5" width="32" height="9.5" rx="2.5" /><rect x="6" y="10" width="34" height="9.5" rx="2.5" /><path d="M11 36h12M14 25.2h12M12 14.8h12" /><path d="M38 4l2.5-2M43 7.5l3-.5" /></>,
  flag: <><path d="M3 43 17 22l6 8 5-6 16 19Z" /><path d="M17 22V5" /><path d="M17 5h11l-3 4.5 3 4.5H17" /><path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" /></>,
  // drawn for the magazine (user 2026-12-05, "make sure the icon is matching the content"), on the same 48 grid and 3px stroke
  article: <><rect x="5" y="9" width="32" height="33" rx="3" /><rect x="11" y="15" width="10" height="9" rx="1" /><path d="M26 16h6M26 22h6M11 30h20M11 36h14" /><path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" /></>,
  mcq: <><circle cx="11" cy="12" r="4" /><path d="M20 12h18" /><circle cx="11" cy="25" r="4" /><path d="M9 25l1.6 1.6 3-3.2M20 25h18" /><circle cx="11" cy="38" r="4" /><path d="M20 38h12" /><path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" /></>,
  bridge: <><path d="M3 31h40" /><path d="M7 31c0-9 7.5-15 16-15s16 6 16 15" /><path d="M15 21.5V31M23 16v15M31 21.5V31" /><path d="M9 31v10M37 31v10" /><path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" /></>,
  scales: <><path d="M23 8v32M14 42h18M9 14h28" /><circle cx="23" cy="8" r="2.5" /><path d="M9 14 3.5 27M9 14l5.5 13M37 14l-5.5 13M37 14l5.5 13" /><path d="M3 27a6 4 0 0 0 12 0ZM31 27a6 4 0 0 0 12 0Z" /></>,
  // The Recitals' Ethics case study (user 2026-12-09, "the case study icon is not matching the context"; was `scales`, read as law):
  // a case folder under a magnifying glass, a case being examined (a decision fork inside the folder was tried: small, it read as share)
  casefile: <><path d="M23 38H8a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3h8l3.5 4H32a3 3 0 0 1 3 3v4" /><circle cx="32" cy="31" r="7.5" /><path d="M37.5 36.5 43.5 42.5" /><path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" /></>,
  device: <><rect x="12" y="5" width="22" height="38" rx="4" /><path d="M20 37h6" /><path d="M17 14h12M17 20h12M17 26h8" /><path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" /></>,
  layers: <><path d="M23 7 4 16.5 23 26l19-9.5Z" /><path d="M4 24.5 23 34l19-9.5" /><path d="M4 32.5 23 42l19-9.5" /></>,
  sprout: <><path d="M24 44V23" /><path d="M24 27C14.5 27 9 21.5 9 13c8.5 0 15 4.5 15 14Z" /><path d="M24 23c0-8.5 5.5-14 15-14 0 8.5-5.5 14-15 14Z" /><path d="M13 44h22" /><path d="M40 4l2.5-2M44 8.5l3-.5" /></>,
  // Economic Survey's highlights (energy needs, sectoral performance), on the same grid and stroke
  bolt: <><path d="M26 4 9 27h13l-3 17 18-24H24Z" /><path d="M40 6.5l2.5-2.5M43 11.5l3.5-.5" /></>,
  chart: <><path d="M5 43h38" /><rect x="9" y="27" width="7" height="13" rx="1.5" /><rect x="20.5" y="18" width="7" height="22" rx="1.5" /><rect x="32" y="9" width="7" height="31" rx="1.5" /></>,
};
const Icon = ({ name, className }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>{ICON[name]}</svg>
);

// The Why section was a full-bleed beige jaali band with orange hairlines (a copy of the course page's 11-month band); removed with
// that band (user 2026-12-08, "we are not following this section separation design"): it sits in the column on the page's cream as
// its neighbours do (its own column SectionWrapper).

// Yojana vs Kurukshetra (user 2026-12-09, "this can be a table"): the course page's comparison table (course-vs.jsx and
// course-compare.jsx, Kevin's sx-cmp; change them together): white, the #EADBC4 frame and 12px corners, each column headed by the
// magazine's icon, a caps kind and its name (the page's own magazine first, tinted #FFF8F0 with the brand line), row labels in the
// 17px serif, cells in the body type; on phones (860px and under) each row label spans the row above its two answers
const TH = 'cu:text-left cu:align-bottom cu:px-[26px] cu:pt-[24px] cu:pb-[20px] cu:border-0 cu:border-b cu:border-solid cu:border-b-[#EADBC4] cu:border-l cu:border-l-[#EADBC4] cu:max-[860px]:[&:nth-child(2)]:border-l-0 cu:max-[860px]:px-4';
const TD = 'cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-b-[#EADBC4] cu:border-l cu:border-l-[#EADBC4] cu:max-[860px]:[&:nth-child(2)]:border-l-0 cu:[tr:last-child>&]:border-b-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px]';
function Compare({ t }) {
  return (
    <div className="rv cu:mt-(--hd-gap) cu:overflow-hidden cu:border cu:border-solid cu:border-[#EADBC4] cu:rounded-[12px] cu:bg-white" style={{ '--d': '0.12s' }}>
      <table className="cu:w-full cu:border-separate cu:[border-spacing:0] cu:table-fixed cu:max-[860px]:block">
        <caption className="cu:sr-only">{t.caption}</caption>
        <thead className="cu:max-[860px]:block">
          <tr className="cu:max-[860px]:grid cu:max-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <td className="cu:w-[22%] cu:border-0 cu:border-b cu:border-solid cu:border-b-[#EADBC4] cu:max-[860px]:hidden" />
            {t.cols.map(([kind, name, icon], i) => (
              <th key={name} scope="col" className={`${TH} ${i === 0 ? 'cu:bg-[#FFF8F0] cu:shadow-[inset_0_3px_0_var(--brand)]' : ''}`}>
                <span className="cu:block cu:text-(--brand) cu:[&>svg]:size-8 cu:max-[860px]:[&>svg]:size-7"><Icon name={icon} /></span>
                <span className={`cu:block cu:mt-3 cu:[font:600_11px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase ${i === 0 ? 'cu:text-(--brand)' : 'cu:text-[#6B5A4E]'}`}>{kind}</span>
                <span className="cu:block cu:mt-1.5 cu:[font:600_19px/1.3_var(--f)] cu:text-(--ink) cu:max-[860px]:text-[16.5px]">{name}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="cu:max-[860px]:block">
          {t.rows.map(([k, ...cells]) => (
            <tr key={k} className="cu:max-[860px]:grid cu:max-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <th scope="row" className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:pl-[30px] cu:w-[22%] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[tr:last-child>&]:border-b-0 cu:[font:500_17px/1.35_var(--f-title,Newsreader,Georgia),serif] cu:text-(--ink) cu:max-[860px]:w-auto cu:max-[860px]:col-span-full cu:max-[860px]:px-4 cu:max-[860px]:pt-3.5 cu:max-[860px]:pb-2.5 cu:max-[860px]:border-b! cu:max-[860px]:border-b-[#EADBC4] cu:max-[860px]:bg-[#FCF8F2]">{k}</th>
              {cells.map((c, i) => (
                <td key={i} className={`${TD} ${i === 0 ? 'cu:bg-[#FFF8F0] cu:text-(--ink)' : ''}`}><span className="cu:sr-only">{t.cols[i][1]}: </span>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// divide: a hairline between the two columns, the panel's own ring colour, in the middle of the 40px gap (a line across between the
// two on phones, where they stack); opt-in for a two-item panel (GS Mains Probable's Volume 1 / 2; user 2026-12-11, "add a separation
// line in centre"); an odd count would leave a line beside an empty cell
const DIVIDE = "cu:relative cu:before:absolute cu:before:content-[''] cu:before:bg-[rgb(194_65_12/.14)] cu:min-[641px]:before:-left-5 cu:min-[641px]:before:inset-y-0 cu:min-[641px]:before:w-px cu:max-[640px]:before:-top-2.5 cu:max-[640px]:before:inset-x-0 cu:max-[640px]:before:h-px";
function Panel({ items, icons, divide }) {
  return (
    <ul className="rv cu:grid cu:grid-cols-2 cu:gap-x-10 cu:gap-y-[26px] cu:mx-0 cu:mb-0 cu:mt-(--hd-gap) cu:py-[30px] cu:px-8 cu:list-none cu:rounded-(--r-card,16px) cu:bg-[#FDF1E4] cu:shadow-[0_0_0_1px_rgb(194_65_12/.14)] cu:max-[640px]:grid-cols-1 cu:max-[640px]:gap-5 cu:max-[640px]:py-[22px] cu:max-[640px]:px-5" style={{ '--d': '0.12s' }}>
      {items.map(([b, t], i) => (
        <li key={b} className={`rv cu:flex cu:items-start cu:gap-4${divide && i % 2 ? ` ${DIVIDE}` : ''}`} style={{ '--d': `${0.16 + (i % 2) * 0.06 + Math.floor(i / 2) * 0.06}s` }}>
          <span className="cu:shrink-0 cu:mt-px cu:text-(--brand) cu:[&>svg]:size-7"><Icon name={icons?.[i]} /></span>
          <div>
            <h3 className={`cu:m-0 cu:text-balance ${T_ITEM}`}>{b}</h3>
            <p className={`cu:mt-1 cu:mb-0 ${T_BODY}`}><Linked p={t} /></p>
          </div>
        </li>
      ))}
    </ul>
  );
}

// the hero's figures strip (magazine-hero.jsx; user 2026-12-05, "use this style"), on the light band: each a serif figure over its words,
// read as one line ("50%+ of the syllabus is current affairs"; user 2026-12-10, Hrishikesh's "move the large text" comment, the same
// layout inverted, was each label over its figure), a hairline between them, all four on one line, each label on one line (user 2026-12-05, "make it single line"; 24px each
// side of a hairline, so they fit the text column from 1280px and the full width below 901px); two by two where they cannot
// (901 to 1279px, beside the photo, and phones)
function FigureRow({ figures, label }) {
  // an odd count (three: Yojana and Kurukshetra) cannot go two by two without leaving the last alone on its row (user 2026-12-11, "can we
  // have a better approach here"), so where the row folds (phones, and 901 to 1279px beside the photo) each figure is one row, its words
  // left and its value right, hairlines between: the hero card's phone figures (magazine-hero.jsx FIG, user 2026-12-08, "this part needs fix")
  const odd = figures.length % 2 === 1;
  const fold = odd
    ? 'cu:min-[901px]:max-[1279px]:flex-col cu:min-[901px]:max-[1279px]:max-w-[420px] cu:max-[640px]:flex-col'
    : 'cu:min-[901px]:max-[1279px]:grid cu:min-[901px]:max-[1279px]:grid-cols-2 cu:min-[901px]:max-[1279px]:gap-y-6 cu:min-[901px]:max-[1279px]:max-w-[420px] cu:max-[640px]:grid cu:max-[640px]:grid-cols-2 cu:max-[640px]:gap-y-6';
  const item = odd
    // written out whole: Tailwind only builds class names it can read in the source
    ? 'cu:min-[901px]:max-[1279px]:flex-row-reverse cu:min-[901px]:max-[1279px]:items-baseline cu:min-[901px]:max-[1279px]:justify-between cu:min-[901px]:max-[1279px]:gap-4 cu:min-[901px]:max-[1279px]:mr-0 cu:min-[901px]:max-[1279px]:pr-0 cu:min-[901px]:max-[1279px]:py-3 cu:min-[901px]:max-[1279px]:first:pt-0 cu:min-[901px]:max-[1279px]:last:pb-0 cu:min-[901px]:max-[1279px]:border-r-0 cu:min-[901px]:max-[1279px]:border-t cu:min-[901px]:max-[1279px]:first:border-t-0 cu:max-[640px]:flex-row-reverse cu:max-[640px]:items-baseline cu:max-[640px]:justify-between cu:max-[640px]:gap-4 cu:max-[640px]:mr-0 cu:max-[640px]:pr-0 cu:max-[640px]:py-3 cu:max-[640px]:first:pt-0 cu:max-[640px]:last:pb-0 cu:max-[640px]:border-r-0 cu:max-[640px]:border-t cu:max-[640px]:first:border-t-0'
    : 'cu:min-[901px]:max-[1279px]:mr-0 cu:min-[901px]:max-[1279px]:pr-4 cu:min-[901px]:max-[1279px]:even:pr-0 cu:min-[901px]:max-[1279px]:even:pl-5 cu:min-[901px]:max-[1279px]:even:border-r-0 cu:max-[640px]:mr-0 cu:max-[640px]:pr-4 cu:max-[640px]:even:pr-0 cu:max-[640px]:even:pl-5 cu:max-[640px]:even:border-r-0';
  return (
    <ul aria-label={label} className={`rv cu:mt-9 cu:flex cu:flex-nowrap cu:m-0 cu:p-0 cu:list-none cu:max-[760px]:mt-8 ${fold}`} style={{ '--d': '0.28s' }}>
      {figures.map(([n, lines]) => (
        <li key={n + lines[0]} className={`cu:flex cu:flex-col cu:justify-start cu:min-w-0 cu:pr-6 cu:mr-6 cu:border-0 cu:border-r cu:border-solid cu:border-[rgba(122,42,10,.16)] cu:last:pr-0 cu:last:mr-0 cu:last:border-r-0 ${item}`}>
          <b className={`cu:block cu:whitespace-nowrap ${T_FIG} cu:max-[640px]:text-[22px]`}>{n}</b>
          <span className={`cu:block cu:mt-1 cu:text-balance cu:min-[641px]:whitespace-nowrap ${odd ? 'cu:min-[901px]:max-[1279px]:mt-0 cu:max-[640px]:mt-0' : ''} ${T_META}`}>{lines.join(' ')}</span>
        </li>
      ))}
    </ul>
  );
}

// Why monthly (the artifact's #why): on the beige jaali band, the homepage's "Why Vajiram & Ravi" split (why-choose.jsx) at 5fr / 7fr,
// the photograph stretched to the text column, its top on the title's capitals (4px under its line box) and its foot on the figures
// (user 2026-12-05, "the alignment issue"), beside the title, the first paragraph (the rest behind Read more), the actions and the figures in the hero's strip style
export function MagazineWhy({ v, wrap }) {
  const s = v.why;
  const L = v.latest;
  const month = L?.label.split(' ')[0];
  // every paragraph shown, no Read more, on every magazine (user 2026-12-08, "not using the read more idea in this section … why read
  // more when you have enough space"); the photograph keeps its own shape at the top of the column (data-held) instead of stretching
  // down the longer text, and from 901px it sticks 24px under the header while the text scrolls past (user 2026-12-08, "make the
  // image sticky with some top spacing")
  // `more` (Yojana; user 2026-12-10, "add readmore to the text to fit with the container"): the first paragraph and Read more, the rest
  // behind it (the hero intro's box, `initMagazineIntro`). A number shows that many paragraphs first; Yojana shows two (user 2026-12-10,
  // "when i told you to add readmore the image size was perfect only the bottom text needed readmore we can show the 2 paragraphs and
  // add read more"); closed, the photograph stretches to the text column, its foot level with the Read button (user 2026-12-10, "if we
  // increase the image height then we could align it with the read aug cta"), and opened it keeps that height (data-rm-hold)
  const shown = s.more === true ? 1 : s.more || 0;
  // a paragraph may carry a link ({ text, link: { text, href } }, the official page's own; GS Mains Probable's Compilation, 2026-12-11)
  const para = (p) => <Linked p={p} />;
  const more = shown > 0 && s.body.length > shown;
  return (
    <SectionWrapper id="why-monthly" labelledBy="whyH" {...wrap} className={SEC}>
      <div className="cu:grid cu:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] cu:items-stretch cu:gap-x-[clamp(32px,4.5vw,64px)] cu:gap-y-7 cu:max-[900px]:grid-cols-1">
        {/* the official page's embedded video in the photograph's place where it has one (Economic Survey's Videos, user 2026-12-09,
            "youtube embedded video is missing"), sticky as the photograph is */}
        {s.watch?.video ? (
          <div className="rv cu:self-start cu:mt-1 cu:min-[901px]:sticky cu:min-[901px]:top-[calc(var(--hdr-h,68px)+var(--hdr-gap,12px)+24px)] cu:max-[900px]:mt-0" style={{ '--d': '0.05s' }}>
            <VideoFacade id={s.watch.video} title={s.watch.videoTitle} play={P.play} />
          </div>
        ) : (
        <figure data-rm-hold="" data-held={more ? undefined : ''} className="rv cu:m-0 cu:mt-1 cu:min-[901px]:sticky cu:min-[901px]:top-[calc(var(--hdr-h,68px)+var(--hdr-gap,12px)+24px)] cu:min-h-[260px] cu:w-full cu:data-[held]:self-start cu:max-[900px]:mt-0 cu:max-[900px]:h-auto cu:max-[900px]:min-h-0 cu:max-[900px]:aspect-[4/5] cu:overflow-hidden cu:rounded-(--r-card,16px) cu:bg-[#eadbc4] cu:[box-shadow:0_14px_32px_-22px_rgb(80_48_16/.22)] cu:max-[900px]:w-[min(100%,360px)] cu:max-[640px]:w-full cu:max-[640px]:aspect-video" style={{ '--d': '0.05s' }}>
          <img src={s.photo.src} srcSet={photoSrcSet(s.photo.src, s.photo.w)} sizes="(max-width: 900px) 92vw, 38vw" alt={s.photo.alt} width={s.photo.w} height={s.photo.h} loading="lazy" decoding="async" className="cu:block cu:size-full cu:object-cover" style={{ objectPosition: s.photo.pos }} />
        </figure>
        )}
        <div>
          <h2 id="whyH" className={`rv ${H2}`} style={{ '--d': '0.1s' }}>{s.title}</h2>
          <div className="rv" style={{ '--d': '0.14s' }}>
            {more ? (
              <div id="whyBody" data-mag-intro="" className="cu:group/intro">
                <div data-mag-intro-text="">
                  {s.body.map((p, i) => <p key={i} data-rm-extra={i >= shown ? '' : undefined} className={`cu:mb-0 ${!i ? 'cu:mt-(--hd-in-sm)' : 'cu:mt-4'}${i >= shown ? ' cu:hidden cu:group-data-[open]/intro:block' : ''} ${P_BODY}`}>{para(p)}</p>)}
                </div>
                <ReadMoreButton controls="whyBody" className="cu:mt-2" />
              </div>
            ) : s.body.map((p, i) => <p key={i} className={`cu:mb-0 ${!i ? 'cu:mt-(--hd-in-sm)' : 'cu:mt-4'} ${P_BODY}`}>{para(p)}</p>)}
            {/* a list in the body (The Analyst's four benefits), with the brand diamond, then its closing line */}
            {s.points?.length > 0 && (
              <ul className="cu:m-0 cu:mt-4 cu:p-0 cu:list-none cu:flex cu:flex-col cu:gap-3">
                {s.points.map((t) => <li key={t} className={`cu:relative cu:pl-6 ${P_BODY}`}><Diamond />{t}</li>)}
              </ul>
            )}
            {s.closing && <p className={`cu:mb-0 cu:mt-4 ${P_BODY}`}>{s.closing}</p>}
          </div>
          {/* a video series' playlist (Economic Survey's Videos), the section's one action */}
          {s.watch && (
            <div className="rv cu:mt-7 cu:flex" style={{ '--d': '0.22s' }}>
              {/* on phones the button keeps its own width (user 2026-12-10, Hrishikesh, "make the btn content fit in mobile"), left
                  aligned with the text (user 2026-12-10, "cta left aligned"; it was centred) */}
              <Button className="btn--fit" href={s.watch.href} target="_blank" iconEnd="arrow" ariaLabel={`${s.watch.label}: ${s.watch.title} (${P.newTab})`}>{s.watch.label}</Button>
            </div>
          )}
          {/* a yearly booklet (GS Mains Probable) has no actions here: two parts, not one issue to read, and the archive's cards carry
              them; its "Browse all editions" button was removed (user 2026-12-08, "remove this cta") */}
          {L && !v.edition && !v.watch && (
            <div className="rv cu:mt-7 cu:flex cu:flex-wrap cu:items-center cu:gap-x-6 cu:gap-y-3" style={{ '--d': '0.22s' }}>
              {/* Read alone: "Browse all issues" (a link up to #issues, the archive right under the hero) was removed (user 2026-12-09,
                  "not needed because it is redirecting to the same page top section") */}
              <Button className="btn--fit" href={L.pdf} target="_blank" iconEnd="arrow" ariaLabel={`${P.read(month, v.unit)}, ${P.pdf} ${L.mb} MB (${P.newTab})`}>{P.read(month, v.unit)}</Button>
            </div>
          )}
          {s.figures?.length > 0 && <FigureRow figures={s.figures} label={s.figuresLabel} />}
        </div>
      </div>
    </SectionWrapper>
  );
}

// the FAQs in the homepage FAQ's centred pattern (user 2026-12-05, "in the faq also we have a centre aligned pattern"): the title and
// lead centred, the questions under them in a centred 1000px column
export function MagazineFaq({ v }) {
  const s = v.faq;
  return (
    <div id="faq" className="cu:[background:none]! cu:text-center">
      {/* a page section after Read alongside (the artifact's order), so the homepage FAQ's own title and intro (the .h2 and .intro
          of faq.jsx), centred, as Resources above it */}
      <h2 id="faqH" className={`h2 h2--sec rv cu:mt-0! cu:mx-auto ${FAQ_TITLE_MAG}`} style={{ '--d': '0.05s' }}>{s.title}</h2>
      {s.lead && <p className={`intro rv cu:mx-auto cu:max-w-[620px]! cu:text-pretty ${LEAD_K}`} style={{ '--d': '0.1s' }}>{s.lead}</p>}
      <FaqList items={s.items} reveal className="cu:mt-(--hd-gap)! cu:mx-auto! cu:max-w-[1000px]! cu:w-full cu:text-left" />
    </div>
  );
}

// Read alongside: the homepage's Free resources section itself (home/resources.jsx), with this page's cards and heading and no
// eyebrow (the course page's Related courses has none); each card opens the official page in a new tab until ours exist
export function MagazineRelated({ v }) {
  const s = v.related;
  // our own pages open in place; the official site's in a new tab until ours exist
  return <Resources rail={s.items.length > 3} items={s.items.map((it) => (/^https?:/.test(it.href) ? { ...it, target: '_blank' } : it))} label={null} title={s.title} intro={s.lead} titleClass="cu:[font:500_clamp(26px,2.8vw,40px)/1.08_var(--f-title,Newsreader,Georgia,serif)]! cu:tracking-[-.01em]!"
    // on the beige #F3E8D6 (--hero-beige), plain, no jaali (user 2026-12-10, "add a background colour in here", then "pattern no needed"; ! over v49.css's transparent main #resources)
    className="cu:bg-(--hero-beige)! cu:[--hd-in:var(--hd-in-sm)]" />;
}

export function initMagazineUse() {
  initReasonDots('useCards');
}
