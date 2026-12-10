'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Pagination from '@/components/ui/pagination';
import FilterBar from '@/components/ui/filter-bar';
import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import { MAGAZINE_PAGE as P } from '@/lib/data/magazines';
import { SEC, Head } from '@/components/sections/magazine/magazine-ui';
import { IssueCover } from '@/components/sections/magazine/magazine-cover';
import { issueHash } from '@/components/sections/magazine/magazine-actions';
import { CARD as G_CARD, FRAME as G_FRAME, GO as G_GO, SHADE as G_SHADE } from '@/components/ui/download-grid';

// The archive (user 2026-12-05, "I am still not seeing download, share and view options, and I am not able to see the filtering
// and sorting options"; replaces the year tabs and one-link cards): after the team's Figma archive, built from the site's own
// pieces. The shared FilterBar of /courses and /answer-sheets (sticky dropdowns, the phone filter sheet), without its search box where the cards are months alone (Yojana, whose cards carry topics, has it: `search`, 2026-12-10)
// (user 2026-12-05, "we don't need a typed search, maybe a month dropdown": every issue is a month, so two pickers find any one in
// two taps and nothing can be mistyped): Year (All years or one), Month (All months or one; with All years it lists that month in
// every year) and Sort (newest or oldest first; its default is the bar's "all", so Clear filters puts it back). A status line counts what shows; 20 cards at a time, then Show more. Each card is the GS Mains Probable cover card (EditionCard, below). The Figma's grid / list switch is left out.

const PAGE = 20;
const GRID = 'cu:grid cu:grid-cols-5 cu:gap-6 cu:m-0 cu:p-0 cu:list-none cu:max-[1180px]:grid-cols-4 cu:max-[860px]:grid-cols-3 cu:max-[560px]:grid-cols-2 cu:max-[560px]:gap-3';
// the count ("Showing 20 of 90 issues", "11 booklets") is read out but not shown (user 2026-12-08, "11 booklets not needed", then
// "Showing 20 of 90 issues no need to show"); it was a visible line 40px under the bar, as on /answer-sheets
const STATUS_QUIET = 'cu:sr-only';
const AFTER_BAR = 'cu:mt-10 cu:max-[1023px]:mt-4'; // under 1024px 16px plus the bar's own 8px foot: the cards 24px under the pill (--hd-gap)
// the edition card's View PDF: on a card under 180px (two across on a 320-360px phone,
// where the button was the card's own width and its label ran under the disc; page-pass 2026-12-08) the disc alone, the accessible
// name keeping the words; w-auto: the system makes every disc button full width up to 640px, this one sits on a cover
// the View PDF button: the white sm button with its arrow disc, as every other CTA, so it rolls its label and swaps the arrow on hover
// (user 2026-12-09, "increase the view pdf button size and make the hover effect of the button same as all other button"; was xs, no disc)
const DL_BTN = String.raw`cu:@max-[180px]:[&_.btn\_\_label]:hidden! cu:@max-[180px]:flex! cu:@max-[180px]:p-1! cu:w-auto!`;
// the latest: a soft pill laid over the cover's top left corner (user 2026-12-07, "make it overlay the image", after it sat above
// the cover, which pushed that card's cover down; the earlier "no UI over cover art" rule gives way here) (user 2026-12-07, "I need
// something like this for the latest tag", a task card's "High" priority pill: a pale tint, an icon and the word in one colour,
// rounded): brand on #FFF1E6 (5.2:1, AA for 13px 600 text; the pill is opaque, so the art behind never touches the text), a small
// sparkle for "new". On a pale cover the tint alone hardly parts from the art (about 1.1:1 on white), so the pill takes a brand
// hairline and a soft dark shadow to hold its edge on any cover (user: "if there is an accessibility issue then make the colour
// adjustment"). It replaced, the same day, a brand caps label (chosen from three previews), which itself replaced the fee card's
// "Current selection" pill on the top edge with a brand ring (user 2026-12-05), read as a selected card.
// Since user 2026-12-08 ("make it our cta orange and white text"): the primary button's fill, `--btn-brand-grad` (#F06A2C to
// #C2410C), white text with the button's soft text shadow, no hairline (the orange holds its own edge on any cover). White on the
// gradient runs from about 3:1 at its light end to 5.2:1 at its dark end, the same as every primary button on the site.
// Since user 2026-12-08 ("remove the icon of the latest and keep the text and maybe increase the fontsize and keep the text centre
// aligned"): no sparkle, the word alone at 600 15px (13px on two-up phone cards) in a 32px (28px) pill, centred; 2px of top padding
// puts the ink in the middle (Mukta sits high in a 1 line box: 8.5px above and 10.5px below it before).
// Since user 2026-12-08 (a teammate's note, relayed: "Latest is not clear, move offset it"): the pill sits off the cover's top left corner,
// half on the page cream, half on the cover (out of the frame, which clips), so it no longer competes with the cover art (it sat beside
// the V&R logo); a 3px page-cream ring parts it from the cover, and it lifts with the cover on hover (the frame's -6px, same timing).
// Since user 2026-12-09 ("the latest tag is still not working we need something indian and highlighting"; chosen from three: the
// cartouche, a toran ribbon, a gold frame): the site's own eyebrow cartouche, the shared SectionLabel itself (brand orange, its
// scalloped ends, white caps), so it reads as the brand's Indian mark; placed off the cover's top left corner as the pill was, a
// cream halo and a soft shadow parting it from any cover, lifting with the cover on hover. The pill classes above are history.
// Since user 2026-12-09 ("the latest tag is still not getting enough attention but the design is good maybe a colour or position issue"):
// the cartouche's dark tone (#2B1206, the Toppers eyebrow's), since every cover is red, maroon and orange at that corner and the brand
// orange melted into it; 15% larger (`scale`, its own property, so the hover's transform still composes)
// Since user 2026-12-09 ("this feels like the eyebrow so this design wont work, need to work on this, take better reference"): no
// cartouche (it is the eyebrow's own shape, caps and all). The corner tab of streaming and magazine apps (Netflix's "Recently added",
// the newsstand apps' "New" flag): a solid brand tab set into the cover's top left corner, inside the frame, so the frame's corner
// clips its outer corner and it lifts with the cover; its inner corner rounded, a 2px page-cream edge on its two inner sides parting
// it from any cover (The Recitals' red masthead included) and a soft shadow; sentence case "Latest" alone (the brand diamond in
// front of it removed, user 2026-12-10, "remove that Dimond icon from the latest tag"), the same padding each side, white on #C2410C, 5.2:1. The cover link is hidden from assistive tech, so the month's h3 says it (sr-only).
const LATEST_TAG = 'cu:absolute cu:left-0 cu:top-0 cu:z-[2] cu:inline-flex cu:items-center cu:px-4 cu:pt-[9px] cu:pb-[8px] cu:bg-(--brand) cu:text-white cu:[font:600_14px/1_var(--f)] cu:tracking-[.01em] cu:rounded-br-[12px] cu:shadow-[2px_2px_0_#FFFAF3,0_8px_16px_-8px_rgba(45,18,4,.5)] cu:pointer-events-none cu:max-[560px]:px-3 cu:max-[560px]:pt-[7px] cu:max-[560px]:pb-[6px] cu:max-[560px]:text-[12.5px]';

// Every issue's card (all the magazine pages since user 2026-12-08, "we have to make changes we done in this gs mains probable to this
// pages also", "use the same template"; the monthly magazines had the Figma's white card with Read, Download and Share, now the
// GS Mains Probable one). First built for a yearly booklet's edition (GS Mains Probable; Hrishikesh, relayed by the user 2026-12-08: "use the same card style as the
// infographics page, while retaining the month as the title. The card's action should allow users to view the PDF"): the
// infographics card itself (download-grid.jsx's pieces: the cover alone, lifting and zooming on hover, the dark shade rising from
// its foot with a white "View PDF" button over it, the button also shown on keyboard focus; on touch a tap on the cover opens the
// PDF), with the Latest pill on the cover and the book's name and edition ("GS Mains Probable 2026 Part 1", user 2026-12-10) as the title under it. One action: the size is in the
// button's name; Download and Share are not on these cards.
// a cover still loading shows a skeleton, not the frame's plain sand (user 2026-12-11, "while switching the pagination there is a slight
// loading, add a skeleton for loading in front of the plain colour"): a soft light band sweeps across the sand until the image is in,
// then the cover fades in over it (.3s) and the sweep goes; a cover already in the cache (or loaded before hydration) shows at once.
// The sand stays still under reduced motion. Drawn covers have nothing to load and get none.
const SKEL = 'cu:pointer-events-none cu:absolute cu:inset-0 cu:bg-[linear-gradient(100deg,transparent_30%,rgba(255,250,243,.6)_50%,transparent_70%)] cu:bg-no-repeat cu:[background-size:220%_100%] cu:animate-[magSkel_1.3s_linear_infinite] cu:motion-reduce:animate-none cu:[transition:opacity_.3s_var(--ease)] cu:data-[in]:opacity-0 cu:data-[in]:animate-none';
function CoverImg({ src, a4, eager }) {
  const ref = useRef(null);
  const [inn, setIn] = useState(false);
  useEffect(() => { const im = ref.current; if (im?.complete && im.naturalWidth) setIn(true); }, [src]);
  return (
    <>
      <span className={SKEL} data-in={inn ? '' : undefined} aria-hidden="true" />
      <img ref={ref} className="cu:relative cu:block cu:size-full cu:object-cover cu:object-top cu:opacity-0 cu:data-[in]:opacity-100 cu:[transition:opacity_.3s_var(--ease),transform_.7s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.05)]" data-in={inn ? '' : undefined} src={src} alt="" width="480" height={a4 ? 679 : 621} loading={eager ? 'eager' : 'lazy'} decoding="async" onLoad={() => setIn(true)} onError={() => setIn(true)} />
    </>
  );
}

function EditionCard({ it, name, latest, flash, i, a4, topics }) {
  // the action is View PDF (user 2026-12-09, "change download pdf to view pdf"; Download PDF with the download glyph from 2026-12-08):
  // a plain link to the file in a new tab with the button's own arrow disc; every host these PDFs are on serves them as application/pdf
  // (checked 2026-12-09), so the browser shows them and its viewer can save them
  const view = `${P.viewLabel(topics && it.topic ? `${it.topic}, ${it.title}` : it.title, it.mb)} (${P.newTab})`;
  return (
    <li id={issueHash(it.key)} className="cu:group cu:@container cu:scroll-mt-[calc(var(--hdr-h,76px)+24px)]" aria-labelledby={`${issueHash(it.key)}-h`}>
      <div className="cu:relative">
        <a className={G_CARD} href={it.pdf} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
          <span className={`${G_FRAME} cu:[transition:transform_.4s_var(--ease),box-shadow_.6s_var(--ease)] cu:data-[flash]:shadow-[0_0_0_3px_rgb(194_65_12/.35)]`} data-flash={flash ? '' : undefined} style={{ aspectRatio: a4 ? '480 / 679' : '480 / 621' }}>
            {it.cover
              ? <CoverImg key={it.cover} src={it.cover} a4={a4} eager={i < 5} />
              : <IssueCover issue={it} name={name} a4={a4} />}
            <span className={G_SHADE} />
            {latest && <span className={LATEST_TAG}>{P.latestTag}</span>}
          </span>
        </a>
        {/* the tone that parts from the cover under it: dark on the real covers (red and orange at that corner), brand orange on a drawn
            cover, whose header bar is the dark brown (Kurukshetra, Economic Survey, The Analyst; user 2026-12-09, "reflect the same changes") */}
        <span className={G_GO}>
          <Button variant="white" size="sm" iconEnd="arrow" className={DL_BTN} href={it.pdf} target="_blank" ariaLabel={view}>{P.viewPdf}</Button>
        </span>
      </div>
      <h3 id={`${issueHash(it.key)}-h`} className="cu:mt-3.5 cu:mb-0 cu:[font:600_16px/1.3_var(--f)] cu:text-(--body) cu:max-[560px]:mt-2.5 cu:max-[560px]:text-[15px]">{topics && it.topic
        /* the issue's topic (Yojana), the month on a quieter line under it: both in the heading, so a screen reader and the search read
           "Citizen Empowerment, August 2026" (user 2026-12-10); a long topic wraps, never clipped; the month 2px under the topic (user
           2026-12-10, "may be a little in between space can be reduced": was 4px) */
        ? <><span className="cu:block cu:text-(--ink) cu:text-balance">{it.topic}</span><span className="cu:block cu:mt-0.5 cu:[font:400_14px/1.35_var(--f)] cu:text-(--body) cu:max-[560px]:text-[13px]"><span className="cu:sr-only">, </span>{it.title}</span></>
        : it.title}{latest && <span className="cu:sr-only">, {P.latestTag.toLowerCase()}</span>}</h3>
    </li>
  );
}

export default function MagazineArchive({ wrap, issues, years, latestKeys, name, unit, title, lead, edition, a4, plain, empty, filter, topics, search, compact }) {
  // Year and Month hold several values (user 2026-12-10, "what if the user needs to select multiple year"): [] is all
  const [year, setYear] = useState([]);
  // a typed search where the cards carry topics (Yojana; user 2026-12-10, "add a search option like the course detail page in mob and
  // desktop"): the shared FilterBar's SearchBox, as on /courses, beside the pickers on desktop and beside the Filters button on phones;
  // it matches the topic, the month and the year, every word in any order
  const [query, setQuery] = useState('');
  const [month, setMonth] = useState([]);
  // a yearly booklet filters by part in place of month (user 2026-12-08, "we could add a filter to filter the year and part")
  const [part, setPart] = useState('all');
  const [sort, setSort] = useState('all');
  // numbered pages of PAGE cards (user 2026-12-09, "we have lot of pages … show more wont work we need a pagination in our style";
  // was a Show more button adding 20 at a time): the shared Pagination under the grid; a filter or sort change goes back to page 1,
  // and a new page swaps the cards in place: the view does not move (user 2026-12-09, "when i change the page selection the view also
  // change not good"; it scrolled to the grid's top), Pagination keeps itself where it was on screen
  const [page, setPage] = useState(1);
  const [flash, setFlash] = useState(null);
  const noun = P.units[unit] || P.units.issue;

  const list = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const hit = issues.filter((it) => (!year.length || year.includes(it.year)) && (!month.length || month.includes(it.key.slice(5, 7))) && (part === 'all' || it.part === part)
      && (!words.length || words.every((w) => `${it.topic || ''} ${it.title}`.toLowerCase().includes(w))));
    return sort === 'old' ? [...hit].reverse() : hit;
  }, [issues, year, month, part, sort, query]);
  useEffect(() => setPage(1), [year, month, part, sort, query]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const shown = list.slice((page - 1) * PAGE, page * PAGE);

  // a shared link (#issue-YYYY-MM, or a booklet's #issue-YYYY-P) opens that issue's year and brings its card into view, ringed for a moment
  useEffect(() => {
    const go = () => {
      const key = (location.hash.match(/^#issue-([\w-]+)$/) || [])[1];
      const it = key && issues.find((x) => x.key === key);
      if (!it) return;
      setMonth([]);
      setPart('all');
      setQuery('');
      setYear([it.year]);
      setFlash(key);
      setTimeout(() => document.getElementById(issueHash(key))?.scrollIntoView({ block: 'center' }), 60);
      setTimeout(() => setFlash(null), 2400);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, [issues]);

  const clearAll = () => { setYear([]); setMonth([]); setPart('all'); setSort('all'); setQuery(''); };
  // a yearly booklet: Year and Part (its parts, read from the data: Part 1, Part 2; the one-part 2021 booklet shows under All parts)
  const partIds = [...new Set(issues.map((it) => it.part).filter(Boolean))].sort();
  // a yearly report (Economic Survey): Year, named as each file is ("2023-24"), and Sort; no month (user 2026-12-09, "the filter is missing")
  // one year and one month at a time (user 2026-12-11, "multi select no needed we change the approach so make sure it is updated everywhere
  // in month and year"; the 2026-12-10 multi-select is gone): the dropdowns and sheets pick a single value; the state stays a list
  // ([] all, [id] one) for the filtering and the share links
  const one = (v, set) => ({ value: v[0] || 'all', onChange: (id) => set(id === 'all' ? [] : [id]) });
  const filters = filter === 'year' ? [
    { label: P.year, more: 7, noun: 'years', ...one(year, setYear), items: [{ id: 'all', label: P.allYears }, ...issues.map((it) => ({ id: it.year, label: it.lines?.[0] || it.year }))] },
    { label: P.sort, icon: 'sort', first: true, value: sort, onChange: setSort, items: [{ id: 'all', label: P.newest }, { id: 'old', label: P.oldest }] },
  ] : edition ? [
    { label: P.year, more: 7, noun: 'years', ...one(year, setYear), items: [{ id: 'all', label: P.allYears }, ...years.map((y) => ({ id: y, label: y }))] },
    { label: P.partLabel, value: part, onChange: setPart, items: [{ id: 'all', label: P.allParts }, ...partIds.map((n) => ({ id: n, label: P.part(n) }))] },
    // Sort on the booklets too (user 2026-12-11, "mobile not updated properly … several issues of inconsistency"): every archive sorts
    { label: P.sort, icon: 'sort', first: true, value: sort, onChange: setSort, items: [{ id: 'all', label: P.newest }, { id: 'old', label: P.oldest }] },
  ] : [
    { label: P.year, more: 7, noun: 'years', ...one(year, setYear), items: [{ id: 'all', label: P.allYears }, ...years.map((y) => ({ id: y, label: y }))] },
    { label: P.month, ...one(month, setMonth), items: [{ id: 'all', label: P.allMonths }, ...P.months.map((m, i) => ({ id: String(i + 1).padStart(2, '0'), label: m, short: m.slice(0, 3) }))] },
    { label: P.sort, icon: 'sort', first: true, value: sort, onChange: setSort, items: [{ id: 'all', label: P.newest }, { id: 'old', label: P.oldest }] },
  ];
  // `compact` (every monthly archive since 2026-12-11; first Yojana as a trial, user 2026-12-10, "follow an existing pattern layout do not invent"): the phone sheet shows Sort first,
  // then Shopee's month picker (a year stepper over the month grid, FilterBar's MonthPicker) in place of the Year and Month chips;
  // the desktop dropdowns are the same filters, unchanged
  // every monthly archive since 2026-12-11 (user, "using old filter and sort is an issue": The Analyst still had the Year and Month chips;
  // `archive.sheet` is no longer needed)
  if (!filter && !edition) {
    filters[0].picker = filters[1];
    filters[0].has = new Set(issues.map((it) => it.key.slice(0, 7)));
    filters[1].sheetHidden = true;
  }
  // a yearly booklet: the same picker, its parts in place of the months (user 2026-12-11, "why gs mains probable is using a different
  // filter and sort": it had the Year and Part chips)
  if (edition && !filter) {
    filters[0].picker = filters[1];
    filters[0].pickAll = true;
    filters[0].has = new Set(issues.map((it) => it.key));
    filters[1].sheetHidden = true;
  }

  return (
    <SectionWrapper id="issues" labelledBy="issuesH" {...wrap} className={SEC} data-mag-years>
      <Head id="issuesH" title={title} lead={lead} />
      {/* a short list (`plain`: Economic Survey's three PDFs) is the cards alone, no filter bar or count */}
      {plain ? (
        <ul className={`${GRID} cu:gap-y-9 cu:max-[560px]:gap-y-6 cu:mt-(--hd-gap)`}>
          {issues.map((it, i) => <EditionCard key={it.key} it={it} name={name} latest={latestKeys.includes(it.key)} flash={flash === it.key} i={i} a4={a4} />)}
        </ul>
      ) : (<>
      {/* the bar runs the content column's full width, as on /answer-sheets: it and the grid share one box so it sticks while the
          grid scrolls past; a yearly booklet's bar has Year and Part */}
      <div className="cu:mt-[calc(var(--hd-gap)-12px)] cu:max-[760px]:mt-[calc(var(--hd-gap)-8px)] cu:mx-[calc(var(--px)*-1)]">
        <FilterBar drag oneSheet filters={filters} count={list.length} noun={noun} {...(search ? { query, onQuery: setQuery, searchLabel: P.searchLabel } : {})} />
        <div className="cu:px-(--px)">
          {/* the count is read out, never shown (user 2026-12-08, "Showing 20 of 90 issues no need to show"; the booklets' was hidden
              earlier the same day, "11 booklets not needed"): the cards sit under the bar; Show more and the empty line say the rest */}
          <p className={STATUS_QUIET} role="status">{P.showing(page, pages, list.length, list.length === 1 ? noun[0] : noun[1])}</p>
          {list.length > 0 ? (
            /* every magazine: the infographics-style cards (EditionCard), more room between rows for their titles */
            <ul className={`${GRID} cu:gap-y-9 cu:max-[560px]:gap-y-6 ${AFTER_BAR}`}>
              {shown.map((it, i) => (
                <EditionCard key={it.key} it={it} name={name} latest={latestKeys.includes(it.key)} flash={flash === it.key} i={i} a4={a4} topics={topics} />
              ))}
            </ul>
          ) : (
            /* nothing published yet (The Analyst's handouts: the official CMS returned none, 8 Dec 2026): one plain line, no Clear */
            !issues.length && empty
              ? <p className="cf-none">{empty}</p>
              : <p className="cf-none">{query ? P.noneSearch : edition ? P.noneEdition : P.none} <button type="button" className="cf-clear" onClick={clearAll}>{P.clear}</button></p>
          )}
          <Pagination page={page} pages={pages} onChange={setPage} label={P.pages} prev={P.prevPage} next={P.nextPage} pageLabel={P.pageN} className="cu:mt-12 cu:max-[560px]:mt-9" />
        </div>
      </div>
      </>)}
    </SectionWrapper>
  );
}
