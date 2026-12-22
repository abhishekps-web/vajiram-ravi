'use client';
import { useEffect, useRef, useState } from 'react';
import SectionWrapper from '@/components/ui/section-wrapper';
import SideIndex from '@/components/ui/side-index';
import { FaqList } from '@/components/ui/faq';
import { T_BODY } from '@/components/ui/type';
import Button from '@/components/ui/button';
import ShareArticle from '@/components/ui/share-article';
import SearchBox from '@/components/ui/search-box';
import Dropdown from '@/components/ui/dropdown';
import { FAQ_PAGE, FAQ_SECTION } from '@/lib/data/faq';
import { FEE_UPDATES as U } from '@/lib/data/fee-structure';
import '@/app/tailwind-sections.css';

// The fee structure page's body (app/fee-structure), reworked to the official page vajiramandravi.com/ias-fees-structure (user
// 2026-12-08, "use table itself", "this is the table of content"): its four sections, in its order and words, each a section here:
// the fee structure (its introduction), the offline fees (a table), the online fees (a table) and the FAQs; the side index (/courses'
// and /faqs' SideIndex, no counsellor card: user 2026-12-08, "remove this") is the official table of contents. Laid out as /faqs (faq-page.jsx): the `#faq`
// shell, so the FAQ cards keep their homepage look; each section a /courses group heading.
// It replaces the 2026-12-07/08 version (a search and mode bar over the course finder's categories, each a rail of fee cards, then
// a table per category); the search and mode filter went with it: the official page has neither, and its tables are short.
// (A search and Offline / Online tabs bar came back on 2026-12-08 and was removed again on 2026-12-09; a search and Mode filter is back over
// the one fee table since 2026-12-18, at the client's request; on the table itself, with one Enquire button, since 2026-12-21: FeeTools.)
// The table takes the course pages' comparison-table look (course-compare.jsx: white, a #EADBC4 border, 12px corners, hairlines), the
// head row in the brand orange with white caps; a course with a page of ours links to it (the name turns brand on hover, its underline
// sweeping in as the link Button's does, user 2026-12-08).
// The fee table (user 2026-12-21, "the online and offline fee structure should be in 2 columns, and lets combine duration with course
// name … take out the enquiry button from the table … add the search and filter to the table and … make the header of the table
// sticky"): three columns, Course Name (the duration under it, with the course cards' hourglass), Offline fee and Online fee. Each fee
// cell lists that mode's amounts with what each covers ("GS + CSAT"); "Not offered" where the course does not run in that mode, "Fee on
// request" where it has no figure. A duration that differs by mode shows both, labelled. The Mode filter on Offline or Online keeps the
// courses run in that mode and shows only its column. The head row sticks under the header (and, below 1024px, under the section tabs)
// while the table scrolls past: the frame clips (overflow: clip, not a scroll box, which would hold the sticky row inside it), and the
// table fits the column at every width, so nothing scrolls sideways (it did on phones, at 600px, from 2026-12-10).
// Before: one Fee Structure column with a line per mode, a Duration column and an Enquire button per row (2026-12-18).
// the head row keeps its shape while it sticks (user 2026-12-21, "do not change the shape of this when scrolling both in mobile as well as
// desktop"): its outer cells paint their top corners round (the frame's 11px inner radius) on the page ground, so the stuck row looks as
// it does at rest; at rest the frame's own rounded clip hides those corners
const TH_ENDS = 'cu:first:[background:radial-gradient(circle_at_100%_100%,var(--brand)_10.5px,#FFFAF3_11px)_0_0/11px_11px_no-repeat,var(--brand)]! cu:last:[background:radial-gradient(circle_at_0_100%,var(--brand)_10.5px,#FFFAF3_11px)_100%_0/11px_11px_no-repeat,var(--brand)]!';
const TH = 'cu:sticky cu:z-[2] cu:top-[calc(var(--fee-head-top)+var(--fee-tools-h,0px))] cu:px-5 cu:max-[1100px]:px-4 cu:max-[640px]:px-3 cu:py-3 cu:text-left cu:bg-(--brand) cu:border-0 cu:[font:600_12px/1.2_var(--f)] cu:tracking-[.1em] cu:max-[640px]:tracking-[.06em] cu:uppercase cu:text-white cu:whitespace-nowrap';
const TD = 'cu:px-5 cu:max-[1100px]:px-4 cu:max-[640px]:px-3 cu:py-4 cu:align-top cu:[font:400_15.5px/1.45_var(--f)] cu:text-(--body)';
const SR = 'cu:sr-only';
const NAME = 'cu:[font:600_16px/1.4_var(--f)] cu:max-[640px]:text-[15px] cu:text-(--ink) cu:[&:lang(hi)]:[font-family:var(--f-hi,var(--f))]';
// the text runs the column's full width, to the tables' right edge (user 2026-12-10, "make the content fill in the right side there is
// space"; was 72ch, 683px, beside 956px tables at 1440): about 125 characters a line at 1440
const P_TXT = `cu:mt-4 cu:mb-0 ${T_BODY} cu:max-w-none!`;
// a small grey label: what a fee covers ("GS + CSAT"), the duration line
const TAG = 'cu:[font:400_13px/1.4_var(--f)] cu:text-[#6B5A4E]';
// the duration icon of the course page's stats (course/hero.jsx FACT_ICON.dur: its stroke, size and brand colour; user 2026-12-21, "use
// the same icon as the icon in the stats of the course detail page"; a filled hourglass before)
const HOURGLASS = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="cu:size-4 cu:shrink-0 cu:text-(--brand) cu:translate-y-[-1px]"><path d="M6.5 3h11M6.5 21h11M7.5 3c0 4.5 4.5 5.5 4.5 9s-4.5 4.5-4.5 9M16.5 3c0 4.5-4.5 5.5-4.5 9s4.5 4.5 4.5 9" /></svg>;

// one mode's fees: each amount on its own line, what it covers beside it (under it where the column is narrow)
function Fees({ fees, T }) {
  if (!fees) return <span className="cu:text-[#8A776A] cu:[font:400_14px/1.45_var(--f)]">{T.notOffered}</span>;
  // no figure: a dash, as the live page shows it (it was "Fee on request", which the live page does not say)
  if (!fees[0][0]) return <><span aria-hidden="true" className="cu:text-[#8A776A]">{T.none}</span><span className={SR}>{T.noneSr}</span></>;
  // a note under its amount ("with evaluation") makes each pair two lines, so the pairs sit 10px apart, not 4px
  const below = l => l && !/^GS\b/.test(l);
  const gap = fees.some(([, l]) => below(l)) ? 'cu:[&+&]:mt-2.5' : 'cu:[&+&]:mt-1';
  return fees.map(([m, l]) => (
    <span key={m} className={`cu:block ${gap}`}>
      <b className="cu:[font:600_17px/1.4_var(--f)] cu:max-[640px]:text-[15.5px] cu:text-(--ink) cu:whitespace-nowrap">₹{m}</b>
      {/* the papers a fee covers ("GS", "GS + CSAT") beside the amount; every other note ("15% discount", "with evaluation", "Premium",
          "Self-evaluation") is its own line under it at every width (user 2026-12-21, "this can be added as a second line", then "these
          as well") */}
      {l && <>{' '}<span className={`${TAG} ${below(l) ? 'cu:block' : 'cu:max-[640px]:block'}`}>{l}</span></>}
    </span>
  ));
}

// the duration under the name: one value, or each mode's where they differ (that mode's only under the Mode filter)
function Duration({ c, T, mode }) {
  const both = c.dur.length > 1;
  const parts = mode !== 'all' && both ? [[c.dur[mode === 'off' ? 0 : 1]]]
    : both ? c.dur.map((d, i) => [d || T.none, i ? T.onShort : T.offShort]) : [[c.dur[0]]];
  if (!parts.some(([d]) => d && d !== T.none)) return null;
  return (
    <span className={`cu:flex cu:items-center cu:gap-1.5 cu:mt-1.5 ${TAG}`}>
      {HOURGLASS}<span className={SR}>{T.durSr}: </span>
      <span>{parts.map(([d, m], i) => <span key={i}>{i > 0 && ' · '}<span className="cu:whitespace-nowrap">{d}{m && ` ${m.toLowerCase()}`}</span></span>)}</span>
    </span>
  );
}

function FeeTable({ rows, T, caption, mode = 'all' }) {
  const cols = mode === 'all' ? ['off', 'on'] : [mode];
  return (
    <div role="region" aria-label={caption} className="cu:mb-[-38px] cu:[overflow:clip] cu:rounded-xl cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white" style={{ '--d': '.08s' }}>
      <table className="cu:w-full cu:border-separate cu:border-spacing-0 cu:[font-variant-numeric:tabular-nums]">
        <caption className={SR}>{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={`${TH} ${TH_ENDS} ${mode === 'all' ? 'cu:w-[52%] cu:max-[640px]:w-[44%]' : 'cu:w-[64%]'}`}>{T.course}</th>
            {cols.map((k) => <th key={k} scope="col" className={`${TH} ${TH_ENDS}`}>{k === 'off' ? T.offFee : T.onFee}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.name} className="cu:group/row cu:[transition:background-color_.25s] cu:fine:hover:bg-[#FFF8F0] cu:[&:not(:first-child)>*]:border-0 cu:[&:not(:first-child)>*]:border-t cu:[&:not(:first-child)>*]:border-solid cu:[&:not(:first-child)>*]:border-[#EADBC4]">
              <th scope="row" className={`${TD} cu:text-left cu:font-normal`}>
                {c.href
                  ? <a href={c.href} lang={c.lang} className={`${NAME} cu:no-underline cu:pb-[2px] cu:[box-decoration-break:clone] cu:[background:linear-gradient(currentColor,currentColor)_0_calc(100%_-_5px)/0_1.5px_no-repeat] cu:[&:lang(hi)]:[background-position:0_100%] cu:[transition:color_.25s,background-size_.4s_var(--btn-pop)] cu:hover:bg-size-[100%_1.5px] cu:focus-visible:bg-size-[100%_1.5px] cu:group-hover/row:text-(--brand) cu:focus-visible:text-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-sm`}>{c.name}</a>
                  : <span lang={c.lang} className={NAME}>{c.name}</span>}
                <Duration c={c} T={T} mode={mode} />
              </th>
              {cols.map((k) => (
                <td key={k} className={TD}>
                  <span className={SR}>{k === 'off' ? T.offFee : T.onFee}: </span>
                  <Fees fees={c[k]} T={T} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// The table's own bar, where the count was ("40 of 40 courses", gone): the course finder's search box and Mode dropdown (as in its
// filter bar, which this page no longer draws under the hero), and one Enquire button at the end (the outline Button, sm), which
// opens the Talk to us pop-up titled for an enquiry, no course chosen. Phones (under 640px) one 56px row (user 2026-12-21, "find a way to
// make this compact"; two rows, 120px, before): the search takes what is left, Mode is a 40px round filter button (user 2026-12-21, "this
// can be made as a filter button", then "use the same" icon as the course listing: its two sliders, alone; its name "Mode" for screen
// readers; the listing's count badge, "1", while Offline or Online is on; its list opens under it, to the left), and Enquire is the xs button, without its arrow disc (`TOOLS_PHONE`).
// Under the bar, 11px of the page ground over the frame's two 1px side borders (`after`): once the head row sticks, its rounded corners
// sit just inside those borders, which showed as a line beside each corner (user 2026-12-21, "there can be seen a bit of line fix it").
// Sticky with the table's head row (user 2026-12-21, "make this sticky too"): the bar sticks where the head row did, on the page ground
// with 12px above and below, and the head row under it; its height (one row, or two where it wraps) is measured into `--fee-tools-h` on
// the section, which the head row's sticky top adds. Both let go where the table's section ends.
// the search box's insides on phones: the magnifier 12px in, the text 34px in, and no room kept for the clear button until there is text
// to clear, so "Search" fits the 94px box at 320px (user 2026-12-22, "fix this")
const TOOLS_PHONE = String.raw`cu:max-[640px]:[&_.cf-search>svg]:left-3 cu:max-[640px]:[&_.cf-search_input]:ps-[34px] cu:max-[640px]:[&_.cf-search_input:placeholder-shown]:pe-2.5 cu:max-[640px]:gap-2 cu:max-[640px]:py-2 cu:max-[640px]:flex-nowrap cu:max-[640px]:[&_.cf-search]:flex-[1_1_auto] cu:max-[640px]:[&_.cf-search]:min-w-0 cu:max-[640px]:[&_.cf-dd\_\_t]:hidden cu:max-[640px]:[&_.cf-dd\_\_btn>svg]:hidden cu:max-[640px]:[&_.cf-dd\_\_i]:grid cu:max-[640px]:[&_.cf-dd\_\_i]:place-items-center cu:max-[640px]:[&_.cf-dd\_\_i_svg]:size-5 cu:max-[640px]:[&_.cf-dd\_\_btn]:min-w-0 cu:max-[640px]:[&_.cf-dd\_\_btn]:size-10 cu:max-[640px]:[&_.cf-dd\_\_btn]:p-0 cu:max-[640px]:[&_.cf-dd\_\_btn]:justify-center cu:max-[640px]:[&_.cf-dd\_\_btn]:text-(--brand)`;
// the course listing's filter icon (filter-bar.jsx, its phone Filters button: two sliders), and its count badge (`.cf-fbtn__n`)
const SLIDERS = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" focusable="false"><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></svg>;
// a sort icon for Sort's phone button: lines shortening downwards beside a down arrow
const SORT_I = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M4 6h9M4 12h6M4 18h3M17 5v14M14 16l3 3 3-3" /></svg>;
const EDGE = "cu:after:content-[''] cu:after:absolute cu:after:inset-x-0 cu:after:top-full cu:after:h-[11px] cu:after:pointer-events-none cu:after:[background:linear-gradient(90deg,#FFFAF3_1px,transparent_1px,transparent_calc(100%-1px),#FFFAF3_calc(100%-1px))]";
function FeeTools({ T, query, setQuery, mode, setMode, modes, sort, setSort, sorts }) {
  const bar = useRef(null);
  // on phones the search box is 94-143px wide beside the two icon buttons and Enquire, so its prompt is "Search" (user 2026-12-22, "fix
  // this": "Search courses" was cut to "Search cou"); its name stays "Search courses"
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = matchMedia('(max-width: 640px)');
    const set = () => setNarrow(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);
  useEffect(() => {
    const el = bar.current, sec = el?.parentElement;
    if (!el || !sec) return;
    const set = () => sec.style.setProperty('--fee-tools-h', `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={bar} className={`rv cu:sticky cu:z-[3] cu:top-[var(--fee-head-top)] cu:mt-3 cu:py-3 cu:bg-[#FFFAF3] cu:flex cu:flex-wrap cu:items-center cu:gap-3 cu:[&_.cf-search]:max-w-[420px] cu:max-[640px]:[&_.cf-search]:max-w-none ${TOOLS_PHONE} ${EDGE}`} style={{ '--d': '.06s' }}>
      <SearchBox value={query} onChange={setQuery} label={T.search} placeholder={narrow ? T.searchShort : T.search} />
      <span className="cu:relative cu:flex cu:shrink-0">
        <Dropdown label={T.mode} value={mode} onChange={setMode} items={modes} icon={SLIDERS} />
        {mode !== 'all' && <span className="cf-fbtn__n cu:pointer-events-none cu:min-[640px]:hidden" aria-hidden="true">1</span>}
      </span>
      {/* Sort, the course name A to Z or Z to A (user 2026-12-21, "we need to add a sort to filter from A - Z and vice versa"): the course
          listing's dropdown as Mode is, "Sort: Default order" first (the page's own order, by programme); on phones a 40px round icon
          button like Mode's, its list opening under it */}
      <span className="cu:relative cu:flex cu:shrink-0">
        <Dropdown label={T.sort} value={sort} onChange={setSort} items={sorts} icon={SORT_I} />
      </span>
      <Button variant="outline" size="sm" href="/#contact" data-talk="enquire" ariaLabel={T.enquireLabel} iconEnd="arrow" className="btn--fit cu:mt-0! cu:ml-auto! cu:whitespace-nowrap cu:max-[640px]:hidden!">{T.enquire}</Button>
      <Button variant="outline" size="xs" href="/#contact" data-talk="enquire" ariaLabel={T.enquireLabel} className="btn--fit cu:mt-0! cu:shrink-0 cu:whitespace-nowrap cu:min-[640px]:hidden!">{T.enquire}</Button>
    </div>
  );
}

// A paragraph of the introduction: a string, or an array of strings, bold runs ({b}) and links ({a, href}). A link is brand 600
// with the course names' hover underline (the link Button's 1.5px line sweeping in).
const LINK = 'cu:font-semibold cu:text-(--brand) cu:no-underline cu:pb-[2px] cu:[box-decoration-break:clone] cu:[background:linear-gradient(currentColor,currentColor)_0_calc(100%_-_5px)/0_1.5px_no-repeat] cu:[transition:background-size_.4s_var(--btn-pop)] cu:hover:bg-size-[100%_1.5px] cu:focus-visible:bg-size-[100%_1.5px] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-sm';
function Rich({ p }) {
  if (typeof p === 'string') return p;
  return p.map((r, i) => (typeof r === 'string' ? r
    : r.a ? (/^https?:/.test(r.href)
      ? <a key={i} href={r.href} className={LINK} target="_blank" rel="noopener">{r.a}<span className="vh"> (opens in a new tab)</span></a>
      : <a key={i} href={r.href} className={LINK}>{r.a}</a>)
    : <b key={i} className="cu:font-semibold cu:text-(--ink)">{r.b}</b>));
}

// the section titles at weight 500, as the article pages' titles (user 2026-12-09, "make the fee structure title weight 500")
const TITLE = 'cf-group__t cu:font-medium! cu:[font-size:clamp(26px,2.8vw,40px)]!';   // 36px on desktop (user 2026-12-09)

function Head({ id, label, d = '0s' }) {
  return (
    <header className="cf-group__head rv" style={{ '--d': d }}>
      <h2 id={`feeh-${id}`} className={TITLE}>{label}</h2>
    </header>
  );
}

// "Latest UPSC Exam 2027 Updates" (user 2026-12-09, "this section is missing add this section back"; the official page's box, its
// copy FEE_UPDATES), above the FAQs (user 2026-12-09, "this section should be on top of faq"): a section like the others, its title
// the page's section heading (user 2026-12-09, "use a proper heading"; it was a brand pill inside the card) and an entry in On this
// page ("add this section to the content rail as well"); the heading inside a paper card (user 2026-12-09, "move the heading in
// side the box") (#FBF6EE, the #EADBC4 hairline, card corners) with a
// clock and the last-updated line, then each update on its own line led by the system 7px brand diamond (user 2026-12-09, "use
// diamonds instead of arrow"); its links are the page's (semibold brand, the underline sweeping in).
const CLOCK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
const DIAMOND = <span className="cu:block cu:size-[7px] cu:mt-[calc(.5lh-3.5px)] cu:ml-0.5 cu:bg-(--brand) cu:rotate-45" aria-hidden="true" />;
const UPD_LI = `cu:grid cu:grid-cols-[12px_minmax(0,1fr)] cu:gap-3 cu:m-0 ${T_BODY} cu:max-w-none!`;
function Updates({ s }) {
  return (
    <section id={`fee-${s.id}`} className="cf-group" aria-labelledby={`feeh-${s.id}`}>
      <div className="rv cu:p-8 cu:max-[640px]:p-4 cu:rounded-(--r-card,16px) cu:bg-[#FBF6EE] cu:border cu:border-[#EADBC4]">
        <Head id={s.id} label={s.label} />
        <p className="cu:mt-3 cu:mb-0 cu:flex cu:items-center cu:gap-2 cu:[font:500_14px/1.4_var(--f)] cu:text-[#6B5A4E] cu:[&_svg]:size-4 cu:[&_svg]:shrink-0">{CLOCK}{U.updated}</p>
        <ul className="cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:grid cu:gap-3.5">
          {U.items.map((it, i) => <li key={i} className={UPD_LI}>{DIAMOND}<span><Rich p={it} /></span></li>)}
        </ul>
      </div>
    </section>
  );
}

// the search: every word typed must be in the course's name or what a fee covers ("GS + CSAT"); "gs" also finds General Studies
const words = q => q.toLowerCase().normalize('NFKC').split(/[\s,]+/).filter(Boolean);
const hay = c => [c.name, ...[c.off, c.on].flatMap(f => (f || []).map(([, l]) => l || ''))].join(' ').toLowerCase().replace(/general studies/g, '$& gs');
const match = (c, q, mode) => (mode === 'all' || (mode === 'off' ? c.off : c.on)) && words(q).every(w => hay(c).includes(w));

// The search and Mode filter (client feedback, user 2026-12-18) are on the table since 2026-12-21 (`FeeTools`); they were the course
// finder's FilterBar under the hero, and a sticky row over the table before that. How many courses are shown is read out as it changes.

export default function FeeStructurePage({ page: P, tables, faq }) {
  const T = P.table;
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('all');
  const [sort, setSort] = useState('all');
  // A to Z by the course name (letters only, case and accents ignored, numbers in order: "2027" before "2028"); the default keeps the
  // page's order
  const byName = new Intl.Collator('en', { sensitivity: 'base', numeric: true });
  const found = tables.filter(c => match(c, query, mode));
  const shownRows = sort === 'all' ? found : [...found].sort((a, b) => byName.compare(a.name, b.name) * (sort === 'za' ? -1 : 1));
  const clear = () => { setQuery(''); setMode('all'); };
  const modes = [{ id: 'all', label: T.modeAll }, { id: 'off', label: T.offShort }, { id: 'on', label: T.onShort }];
  const sorts = [{ id: 'all', label: T.sortDefault }, { id: 'az', label: T.sortAz }, { id: 'za', label: T.sortZa }];
  const [structure, fees, faqs] = P.toc;
  // The fee table (one for both modes, user 2026-12-18; an offline and an online section before, user 2026-12-09), then the
  // introduction and the FAQs, each its own section and entry in On this page. No counts in the index.
  const panels = [[fees, tables, P.fees]];
  // on phones and tablets the contents are a chip row: each chip a short name (`P.chips`), so more than one fits on the screen (user
  // 2026-12-09, "optimize the 3 pages for mobile"; the official titles made each chip 250-345px wide on a 375px phone)
  const chip = (s) => ({ ...s, label: <><span className="cu:max-[1023px]:hidden">{s.label}</span><span className="cu:min-[1024px]:hidden">{P.chips[s.id]}</span></> });
  const updates = { id: 'updates', label: U.title };
  // the related posts row after the page is not in the index (user 2026-12-09, "remove related post from the content rail and on the mobile too")
  const index = [fees, structure, faqs, updates].map(chip);

  return (
    <>
    {/* no filter bar under the hero (`--cf-bar-h` 0): the side index sticks under the header; the table's head row under the header band
        (`--fee-head-top`), below 1024px under the section tabs (49px) */}
    <SectionWrapper id="faq" labelledBy="feeHeroH" compact className="sheet sheet--pad sheet--gap faq cu:bg-transparent! cu:overflow-clip! cu:pt-10! cu:max-[1023px]:pt-0! cu:[--cf-bar-h:0px]! cu:[--cf-top:calc(var(--hdr-h,76px)+6px)] cu:max-[1023px]:[--cf-top:calc(var(--hdr-h,76px)+var(--hdr-gap,14px))]! cu:[--fee-head-top:calc(var(--hdr-h,76px)+var(--hdr-gap,14px))] cu:max-[1023px]:[--fee-head-top:calc(var(--cf-top)+49px)]">
      <div className="cu:w-full cu:text-left cu:grid cu:grid-cols-[300px_minmax(0,1fr)] cu:items-start cu:gap-16 cu:max-[1180px]:gap-10 cu:max-[1180px]:grid-cols-[260px_minmax(0,1fr)] cu:max-[1023px]:grid-cols-1 cu:max-[1023px]:gap-0">
        <div className="cf-main">
          {panels.map(([s, rows, copy], i) => (
            <section key={s.id} id={`fee-${s.id}`} className={`cf-group ${i ? '' : 'cu:mt-0!'}`} aria-labelledby={`feeh-${s.id}`}>
              <Head id={s.id} label={s.label} />
              <p className={`${P_TXT} rv`} style={{ '--d': '.04s' }}>{copy.lead}</p>
              {copy.note && <p className="cu:mt-3 cu:mb-0 cu:[font:600_14px/1.5_var(--f)] cu:text-[#6B5A4E] rv" style={{ '--d': '.06s' }}>{copy.note}</p>}
              {/* the bar's sticky box (user 2026-12-21, "when switching the tabs the space should be fixed like i could see the rest of the
                  table"): it ends one head row (38px) before the table does (the table runs 38px into this box's bottom padding: padding, which keeps the gap to the next section, as a margin would not), so the bar
                  and the head row under it leave together with the last row; the bar held on to the section's end before, and the head
                  row, pushed up by the table's end, showed as an orange sliver under it; a flex column, so the two margins do not collapse into each other */}
              <div className={shownRows.length ? 'cu:flex cu:flex-col cu:pb-[38px]' : ''}>
                <FeeTools T={T} query={query} setQuery={setQuery} mode={mode} setMode={setMode} modes={modes} sort={sort} setSort={setSort} sorts={sorts} />
                <p role="status" className={SR}>{T.count.replace('{n}', shownRows.length).replace('{t}', rows.length)}</p>
                {shownRows.length
                  ? <FeeTable rows={shownRows} T={T} caption={s.label} mode={mode} />
                  : <p className="cf-none cu:mt-4">{T.noMatch} <button type="button" className="cf-clear" onClick={clear}>{T.clear}</button></p>}
              </div>
            </section>
          ))}

          <section id={`fee-${structure.id}`} className="cf-group" aria-labelledby={`feeh-${structure.id}`}>
            <Head id={structure.id} label={structure.label} />
            {/* every paragraph shown, no Read more on any screen (user 2026-12-11, "remove the read more for this page both on desktop and
                mobile"; it showed the first three lines, user 2026-12-10) */}
            <div className="rv" style={{ '--d': '.04s' }}>
              {P.structure.map((p, i) => <p key={i} className={P_TXT}><Rich p={p} /></p>)}
            </div>
          </section>

          {/* the share row right under the FAQs (user 2026-12-10, "move this below the faq"; it closed the page under the updates
              box): 32px under the last question (28px on phones), the updates section keeps its section space below it */}

          <section id={`fee-${faqs.id}`} className="cf-group" aria-labelledby={`feeh-${faqs.id}`}>
            <Head id={faqs.id} label={faqs.label} />
            <FaqList items={faq.items} reveal className="cu:[#faq_&]:mt-5! cu:[#faq_&]:mx-0! cu:[#faq_&]:w-full! cu:[#faq_&]:max-w-none!" />
          </section>
          <ShareArticle className="cu:mt-8 cu:max-[640px]:mt-7" />

          <Updates s={updates} />
          {/* (the chip row pins at the foot of the header's cream band, 11px + the list's 2px above and below the chips, as on /faqs;
              user 2026-12-09, "fix the spacing issue the padding on top of the chip": it pinned 8px higher, 4px under the band) */}
          {/* phones and tablets, as the disclaimer (user 2026-12-08, "optimize accommodation and fees structure page for mobile"): the
              contents are the course finder's chip row under the hero (user 2026-12-08, "update this tab to chip"; underline tabs,
              .cf-side--tabs, before), which hides the side card, so the Talk to us card closes the page instead */}
          <div className="cf-help cu:mt-10 cu:max-[1023px]:grid! cu:min-[1024px]:hidden!">
            <p className="cf-help__k">{FAQ_PAGE.help.k}</p>
            <p className="cf-help__t">{FAQ_PAGE.help.t}</p>
            <p className="cf-help__p">{FAQ_PAGE.help.p}</p>
            <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="expert">{FAQ_SECTION.cta}</Button>
          </div>
        </div>
        <SideIndex title={P.sideTitle} items={index} prefix="fee-" hashKey="toc" menu style={{ '--d': '.2s' }}>
          {/* the /faqs Talk to us card under the contents, word for word (user 2026-12-08, "add a banner under the table of contents";
              brings back the card removed earlier the same day) */}
          <div className="cf-help">
            <p className="cf-help__k">{FAQ_PAGE.help.k}</p>
            <p className="cf-help__t">{FAQ_PAGE.help.t}</p>
            <p className="cf-help__p">{FAQ_PAGE.help.p}</p>
            <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="expert">{FAQ_SECTION.cta}</Button>
          </div>
        </SideIndex>
      </div>
    </SectionWrapper>
    </>
  );
}
