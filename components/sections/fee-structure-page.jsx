'use client';
import { useState } from 'react';
import SectionWrapper from '@/components/ui/section-wrapper';
import SideIndex from '@/components/ui/side-index';
import { FaqList } from '@/components/ui/faq';
import { T_BODY } from '@/components/ui/type';
import Button from '@/components/ui/button';
import ShareArticle from '@/components/ui/share-article';
import FilterBar from '@/components/ui/filter-bar';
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
// the one fee table since 2026-12-18, at the client's request, with an Enquire button per course: see FilterBar in the page and FeeTable.)
// The tables take the course pages' comparison-table look (course-compare.jsx: white, a #EADBC4 border, 12px corners, hairlines),
// the head row in the brand orange with white caps; a course with a page of ours links to it (no arrow, user 2026-12-08, "remove
// the arrow mark"; the name turns brand on hover, and its underline sweeps in as the link Button's does, user 2026-12-08). On phones the
// table is the desktop one, at least 600px wide, scrolling sideways in its frame (user 2026-12-10, "change table to a inline scroll
// table use the same table as in the desktop"; each row stacked into a card before, the price in dark orange).
// the head row as the article pages' tables (article-page.jsx, the syllabus page; user 2026-12-08, "use a colour like this for the heading
// of table"): #FBF6EE ground, a #EADBC4 rule under it, warm-grey 600 12px caps (was white caps on the brand orange)
const TH = 'cu:px-5 cu:max-[1100px]:px-4 cu:py-3 cu:text-left cu:bg-(--brand) cu:border-0 cu:[font:600_12px/1.2_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-white cu:whitespace-nowrap';
const TD = 'cu:px-5 cu:max-[1100px]:px-4 cu:py-4 cu:align-top cu:[font:400_15.5px/1.45_var(--f)] cu:text-(--body)';
const SR = 'cu:sr-only';
const NAME = 'cu:[font:600_16px/1.4_var(--f)] cu:text-(--ink) cu:[&:lang(hi)]:[font-family:var(--f-hi,var(--f))]';
// the text runs the column's full width, to the tables' right edge (user 2026-12-10, "make the content fill in the right side there is
// space"; was 72ch, 683px, beside 956px tables at 1440): about 125 characters a line at 1440
const P_TXT = `cu:mt-4 cu:mb-0 ${T_BODY} cu:max-w-none!`;

// On phones (640px and under) the table shows every row at full height and scrolls only sideways (it is at least 600px wide; user
// 2026-12-10, "no vertical scroll show full table"; it scrolled down inside a 70svh frame with a pinned head row before, and showed its
// first 8 courses and a Show all button before that).
// the table's scrollbars are the Toppers record list's (podium.css, user 2026-11-21 / 2026-11-23; the site's one designed in-box scrollbar):
// a slim rounded brand thumb, no track, darker on hover and while held; Firefox the thin bar in the same colour. The vertical one starts
// under the pinned head row (user 2026-12-10, "the scroll bar looks undesigned fix it"), and the vertical bar's gutter beside that row is
// painted the row's brand orange (38.4px: 12px caps at 1.2 plus 12px above and below), so the head runs to the frame's edge and its
// corner (user 2026-12-10, "there looks like there is a clipping fix it": it stopped 10px short, a white notch in the corner).
const SCROLL = 'cu:[scrollbar-width:thin] cu:[scrollbar-color:rgba(194,65,12,.55)_transparent] cu:supports-[selector(::-webkit-scrollbar)]:[scrollbar-width:auto] cu:supports-[selector(::-webkit-scrollbar)]:[scrollbar-color:auto] cu:[&::-webkit-scrollbar]:w-[10px] cu:[&::-webkit-scrollbar]:h-[10px] cu:[&::-webkit-scrollbar-track]:bg-transparent cu:[&::-webkit-scrollbar-track]:[margin:44px_6px_6px] cu:[&::-webkit-scrollbar-corner]:bg-transparent cu:[&::-webkit-scrollbar:vertical]:[background:linear-gradient(var(--brand)_0_38.4px,transparent_0)] cu:[&::-webkit-scrollbar-thumb]:min-h-10 cu:[&::-webkit-scrollbar-thumb]:min-w-10 cu:[&::-webkit-scrollbar-thumb]:rounded-full cu:[&::-webkit-scrollbar-thumb]:bg-[rgba(194,65,12,.55)] cu:[&::-webkit-scrollbar-thumb]:[border:3px_solid_transparent] cu:[&::-webkit-scrollbar-thumb]:bg-clip-padding cu:[&::-webkit-scrollbar-thumb:hover]:bg-[rgba(194,65,12,.8)] cu:[&::-webkit-scrollbar-thumb:active]:bg-(--brand)';
// no sideways bounce (overscroll none, not contain): a swipe past either end on a phone pulled the table off its edge and showed the
// frame's white behind it (user 2026-12-11, "if i swipe to the right the table shows some white space")
// a small grey label after a figure: what a fee covers ("GS + CSAT") and, where the modes differ, its mode
const TAG = 'cu:[font:400_13px/1.4_var(--f)] cu:text-[#6B5A4E]';
// (a long label wraps under its figure where the column is narrow, a phrase never split, so the course names keep their width on phones)
// one mode's fees: each amount on its own line with what it covers and its mode ("Offline & online" when the fee is the same in both),
// "Fee on request" when there is no figure
function Fees({ fees, T, mode }) {
  if (!fees[0][0]) return <span className="cu:block"><span className="cu:text-[#8A776A] cu:whitespace-nowrap">{T.noFee}</span>{mode && <>{' '}<span className={`${TAG} cu:whitespace-nowrap`}>{mode}</span></>}</span>;
  return fees.map(([m, l]) => {
    const tag = [l, mode].filter(Boolean);
    return (
      <span key={m} className="cu:block">
        <b className="cu:[font:600_17px/1.4_var(--f)] cu:text-(--ink) cu:whitespace-nowrap">₹{m}</b>
        {tag.length > 0 && <>{' '}<span className={TAG}>{tag.map((t, i) => <span key={t}>{i > 0 && ' · '}<span className="cu:whitespace-nowrap">{t}</span></span>)}</span></>}
      </span>
    );
  });
}

// One table for both modes (client feedback, user 2026-12-18, "Combine the offline and online tables into a single table by merging
// common columns and eliminating redundant information"): the official three columns, Course Name, Fee Structure and Duration, with a
// course run in both modes as one row. A fee the two modes share is one line labelled "Offline & online" (user 2026-12-18, "mention if
// these are online or offline"), a fee that differs a line per mode, labelled Offline or Online; the duration one value when the modes
// agree, a line per mode where they differ; a course run in one mode only says so ("Online only"). An Offline Fee and an Online Fee column, a shared
// fee centred across both, were tried the same day and dropped ("fix this its confusing").
// With the Mode filter on Offline or Online (client feedback, user 2026-12-18, "Add a search or filter functionality to the course
// table"), each row shows that mode's fee and duration only, still labelled. The last column is an Enquire button per course (client
// feedback the same day, "Add an 'Enquire' button to the table"): it opens the site's Talk to us pop-up, the course already chosen in
// its programme list and the pop-up titled for an enquiry; its head is for screen readers only.
// the button: the outline Button, xs (36px), without the 24px top margin the FAQ shell gives a .btn; on phones it sits under the course's
// name (the table scrolls sideways there, and a last column would be out of sight), from 641px in its own last column, on the name's line
function Enquire({ c, T, className = '' }) {
  return <Button variant="outline" size="xs" href="/#contact" data-talk="enquire" data-prog={c.name} ariaLabel={`${T.enquire}: ${c.name}`} className={`cu:mt-0! cu:whitespace-nowrap ${className}`}>{T.enquire}</Button>;
}

function FeeTable({ rows, T, caption, mode = 'all' }) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} data-lenis-prevent="" className={`cu:mt-3 cu:overflow-x-auto cu:overscroll-x-none cu:[-webkit-overflow-scrolling:touch] ${SCROLL} cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-xl cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white`} style={{ '--d': '.08s' }}>
      <table className="cu:w-full cu:max-[640px]:min-w-[600px] cu:border-collapse cu:[font-variant-numeric:tabular-nums]">
        <caption className={SR}>{caption}</caption>
        <thead>
          <tr>
            {/* below 1100px the names give the fee column room (at least 170px), so a fee and its label stay on one or two lines; the cells' sides
                are 16px there (20px above), so the names keep about 190px beside the Enquire column at 1024. Phones: the table is at least 600px */}
            <th scope="col" className={`${TH} cu:w-[44%] cu:max-[1100px]:w-[42%] cu:max-[640px]:w-[46%]`}>{T.course}</th>
            <th scope="col" className={`${TH} cu:min-w-[190px] cu:max-[1100px]:min-w-[170px]`}>{T.fee}</th>
            <th scope="col" className={TH}>{T.duration}</th>
            <th scope="col" className={`${TH} cu:w-px cu:max-[640px]:hidden`}><span className={SR}>{T.enquire}</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => {
            return (
              <tr key={c.name} className={`cu:group/row cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4] cu:first:border-t-0 cu:[transition:background-color_.25s] cu:fine:hover:bg-[#FFF8F0]`}>
                <th scope="row" className={`${TD} cu:text-left cu:font-normal`}>
                  {c.href
                    ? <a href={c.href} lang={c.lang} className={`${NAME} cu:no-underline cu:pb-[2px] cu:[box-decoration-break:clone] cu:[background:linear-gradient(currentColor,currentColor)_0_calc(100%_-_5px)/0_1.5px_no-repeat] cu:[&:lang(hi)]:[background-position:0_100%] cu:[transition:color_.25s,background-size_.4s_var(--btn-pop)] cu:hover:bg-size-[100%_1.5px] cu:focus-visible:bg-size-[100%_1.5px] cu:group-hover/row:text-(--brand) cu:focus-visible:text-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-sm`}>{c.name}</a>
                    : <span lang={c.lang} className={NAME}>{c.name}</span>}
                  <span className="cu:block cu:mt-3 cu:min-[640px]:hidden"><Enquire c={c} T={T} className="cu:w-auto!" /></span>
                </th>
                <td className={TD}>
                  <span className={SR}>{T.fee}: </span>
                  {mode !== 'all'
                    ? <Fees fees={mode === 'off' ? c.off : c.on} T={T} mode={mode === 'off' ? T.offShort : T.onShort} />
                    : c.same
                    ? <Fees fees={c.off} T={T} mode={T.both} />
                    : !c.off || !c.on
                      ? <Fees fees={c.off || c.on} T={T} mode={c.off ? T.offOnly : T.onOnly} />
                      : <><Fees fees={c.off} T={T} mode={T.offShort} /><Fees fees={c.on} T={T} mode={T.onShort} /></>}
                </td>
                <td className={`${TD} cu:whitespace-nowrap`}>
                  <span className={SR}>{T.duration}: </span>
                  {mode !== 'all' && c.dur.length > 1
                    ? c.dur[mode === 'off' ? 0 : 1]
                    : c.dur.length > 1
                    ? c.dur.map((d, i) => <span key={i} className="cu:block">{d || T.none} <span className={TAG}>{i ? T.onShort : T.offShort}</span></span>)
                    : c.dur[0] || <><span aria-hidden="true" className="cu:text-[#8A776A]">{T.none}</span><span className={SR}>{T.noneSr}</span></>}
                </td>
                <td className={`${TD} cu:py-2.5 cu:pl-0 cu:text-right cu:max-[640px]:hidden`}>
                  <Enquire c={c} T={T} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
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

// The search and Mode filter (client feedback, user 2026-12-18): the course finder's own filter bar (FilterBar, as on /courses), full width
// right under the hero (user 2026-12-18, "move the search to some where like in the course index page, just below the hero banner"; it
// was a sticky row of its own between the table's intro and the table): the search box, the Mode dropdown and Clear filters, sticky under
// the header as on /courses; on phones the search and the Filters button with its sheet. The count of courses shown stays over the table,
// read out as it changes.
const COUNT = 'cu:m-0 cu:mt-5 cu:[font:500_14px/1.4_var(--f)] cu:text-[#6B5A4E]';

export default function FeeStructurePage({ page: P, tables, faq }) {
  const T = P.table;
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('all');
  const shownRows = tables.filter(c => match(c, query, mode));
  const clear = () => { setQuery(''); setMode('all'); };
  const modes = [{ id: 'all', label: T.modeAll }, { id: 'off', label: T.offShort }, { id: 'on', label: T.onShort }];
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
    <FilterBar query={query} onQuery={setQuery} searchLabel={T.search} count={shownRows.length} noun={['course', 'courses']} clearLabel={T.clear}
      filters={[{ label: T.mode, value: mode, onChange: setMode, items: modes }]} />
    <SectionWrapper id="faq" labelledBy="feeHeroH" compact className="sheet sheet--pad sheet--gap faq cu:bg-transparent! cu:overflow-clip! cu:pt-10! cu:max-[1023px]:pt-0! cu:[--cf-top:calc(var(--hdr-h,76px)+6px)] cu:max-[1023px]:[--cf-top:calc(var(--hdr-h,76px)+var(--hdr-gap,14px))]!">
      <div className="cu:w-full cu:text-left cu:grid cu:grid-cols-[300px_minmax(0,1fr)] cu:items-start cu:gap-16 cu:max-[1180px]:gap-10 cu:max-[1180px]:grid-cols-[260px_minmax(0,1fr)] cu:max-[1023px]:grid-cols-1 cu:max-[1023px]:gap-0">
        <div className="cf-main">
          {panels.map(([s, rows, copy], i) => (
            <section key={s.id} id={`fee-${s.id}`} className={`cf-group ${i ? '' : 'cu:mt-0!'}`} aria-labelledby={`feeh-${s.id}`}>
              <Head id={s.id} label={s.label} />
              <p className={`${P_TXT} rv`} style={{ '--d': '.04s' }}>{copy.lead}</p>
              {copy.note && <p className="cu:mt-3 cu:mb-0 cu:[font:600_14px/1.5_var(--f)] cu:text-[#6B5A4E] rv" style={{ '--d': '.06s' }}>{copy.note}</p>}
              <p role="status" className={COUNT}>{T.count.replace('{n}', shownRows.length).replace('{t}', rows.length)}</p>
              {shownRows.length
                ? <FeeTable rows={shownRows} T={T} caption={s.label} mode={mode} />
                : <p className="cf-none cu:mt-4">{T.noMatch} <button type="button" className="cf-clear" onClick={clear}>{T.clear}</button></p>}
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
        <SideIndex title={P.sideTitle} items={index} prefix="fee-" hashKey="toc" tabs style={{ '--d': '.2s' }}>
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
