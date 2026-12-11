'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import FilterBar from '@/components/ui/filter-bar';
import { T_BODY } from '@/components/ui/type';
import Button from '@/components/ui/button';
import ReasonCards, { initReasonDots } from '@/components/ui/reason-cards';
import { initMagazineIntro } from '@/components/sections/magazine/magazine-hero';
import { DL_DISC, DL_ROLL, fileName } from '@/components/sections/magazine/magazine-actions';
import { GO as G_GO, SHADE as G_SHADE } from '@/components/ui/download-grid';
import { MAGAZINE_PAGE as M } from '@/lib/data/magazines';
import '@/app/tailwind-sections.css';

// The UPSC previous year question papers page's body (app/upsc-previous-year-papers; user 2026-12-08, "we need to create a new page
// for previous year question paper"), from the official page. Filter (user 2026-12-08, "find a better way to show the filter, refer
// some archival website", type tabs and Year / Subject dropdowns; then user 2026-12-08, "change tab as years just like in the toppers
// section and move subjects to the left like in the course index page"): /courses' layout, a left index picked the paper type or an
// optional subject (since user 2026-12-11 a Paper dropdown in the bar, see PyqPage); the course finder's sticky bar holds a search, the
// Paper and Year dropdowns (user 2026-12-08; were the Toppers section's year tabs). The papers: a year heading over a grid of
// test booklet covers in the magazine archive's layout (see PaperCard), Download the only action. Then the
// official introduction and the benefits (the related posts were removed, user 2026-12-11, "remove this"). Papers open in a new tab (V&R's storage sends no download header).

// phones (760px and narrower): the Paper and Year dropdowns stay in the bar (course-finder.css hides them there for /courses' filter
// sheet), Clear filters does not; the search on its own row, the two dropdowns sharing the row under it (user 2026-12-11: with the
// Paper dropdown the three ran 16px past a 375px screen)
// a pinned bar stepping away: it fades and slides up out of view (visibility after the fade, so it leaves the tab order too)
const AWAY = 'cu:[transition:opacity_.25s_var(--ease,ease),translate_.35s_var(--ease,ease),visibility_0s_linear_0s] cu:data-[away]:opacity-0 cu:data-[away]:[translate:0_-100%] cu:data-[away]:invisible cu:data-[away]:[transition:opacity_.25s_var(--ease,ease),translate_.35s_var(--ease,ease),visibility_0s_linear_.35s]';
const P_TXT = `cu:mt-4 cu:mb-0 ${T_BODY} cu:max-w-[72ch]`;
// the benefit cards' icons (ReasonCards' 48px grid, brand stroke 3), by the points' order: a question paper with its pattern, a target
// for strengths and weaknesses, a stopwatch for time, a rising line for confidence
const ICONS = {
  paper: (<><rect x="10" y="5" width="28" height="38" rx="3" /><path d="M16 14h16M16 21h16M16 28h10" /><circle cx="31" cy="34" r="3" /></>),
  target: (<><circle cx="24" cy="24" r="17" /><circle cx="24" cy="24" r="10" /><circle cx="24" cy="24" r="3" /></>),
  clock: (<><circle cx="24" cy="27" r="16" /><path d="M24 18v9l6 4M20 5h8M24 5v6M37 13l3-3" /></>),
  rise: (<><path d="M6 40h36M10 32l9-9 7 6 13-14" /><path d="M31 15h8v8" /></>),
};
const BENEFIT_ICONS = ['paper', 'target', 'clock', 'rise'];
// the introduction's band and its picture (see PyqPage)
const BAND = 'cu:grid cu:grid-cols-[minmax(0,1fr)_minmax(0,420px)] cu:gap-14 cu:items-center cu:mt-[calc(var(--sec-y)*.65)] cu:py-[calc(var(--sec-y)*.65)] cu:px-(--px) cu:bg-(--hero-beige,#F3E8D6) cu:text-(--ink) cu:[&_.cf-group\\_\\_head]:mt-0 cu:max-[1024px]:grid-cols-1 cu:max-[1024px]:gap-(--hd-gap)';
const BAND_IMG = 'cu:block cu:w-full cu:h-auto cu:max-[1024px]:max-w-[320px]! cu:max-[1024px]:mx-auto! cu:[filter:drop-shadow(0_18px_24px_rgba(60,30,5,.18))]';
const LINK = 'cu:font-semibold cu:text-(--brand) cu:no-underline cu:pb-[2px] cu:[box-decoration-break:clone] cu:[background:linear-gradient(currentColor,currentColor)_0_calc(100%_-_5px)/0_1.5px_no-repeat] cu:[transition:background-size_.4s_var(--btn-pop)] cu:hover:bg-size-[100%_1.5px] cu:focus-visible:bg-size-[100%_1.5px] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-sm';

// a card's name (the year heading says the year): "UPSC Mains GS Paper 1" -> "GS Paper 1", "UPSC Essay Paper 2026" -> "Essay Paper",
// "Question Paper I" -> "Paper I"
const short = label => label.replace(/^UPSC (Mains )?/, '').replace(/ \d{4}$/, '').replace(/^Question /, '');
const size = b => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);
export const paperKey = (set, y, n) => `${set}-${y}-${n}`;

// each paper is a UPSC test booklet's cover on a stack of sheets (user 2026-12-10: "take the idea of stacked papers" with a reference of a
// folder on loose sheets, then "make it look like question papers", "remove some contents from it like the max mark time roll no",
// "remove the clip pin too", then a UPSC General Studies test booklet's cover, "take this as a reference and redesign the question
// paper"), laid out and run as the Yojana archive's cards (user 2026-12-11, "see how the books are arranged in a layout, let's follow the
// same style"; magazine-archive.jsx's EditionCard): the cover alone, the name and year under it, Download (the white sm button with the
// download disc, `DL_DISC` / `DL_ROLL`; "there should only be download option", user 2026-12-08) shown near its foot over the infographics
// shade on hover or keyboard focus, a tap on the cover downloads on touch screens; initMagazineActions (site-wide) runs both. The cover is
// A4 (210:297), plain white (user 2026-12-11, "change the papers color to white"; was the cream #FFFDF8 with the paper grain), with two
// white sheets under it, each turned a little and offset right and down, fanning out on hover; it lifts 6px. Its
// printing is drawn in container units (the card is the container), so it scales as one drawing from a two-up phone card to five across:
// the booklet's warning line in bold italic caps between a heavy rule and a thin one; the exam and year in small caps and the paper's name
// in bold caps (an optional's paper under it), with the series letter in a heavy box at the right; a double rule; INSTRUCTIONS over four
// numbered instructions drawn as grey lines of text. The printing is decoration: the heading under the card carries the name and year.
// The grid is the archive's: 5 / 4 / 3 / 2 across (1180, 860, 560px), 24px apart, 12px on phones
const GRID = 'cu:grid cu:grid-cols-5 cu:gap-6 cu:m-0 cu:p-0 cu:list-none cu:max-[1180px]:grid-cols-4 cu:max-[860px]:grid-cols-3 cu:max-[560px]:grid-cols-2 cu:max-[560px]:gap-3';
const MOVE = 'cu:[transition:transform_.5s_var(--spring,cubic-bezier(.34,1.56,.64,1))] cu:motion-reduce:transition-none';
const COVER = 'cu:relative cu:block cu:aspect-[210/297] cu:cursor-pointer cu:[-webkit-tap-highlight-color:transparent]';
const SHEET = `cu:absolute cu:inset-0 cu:right-[4cqw] cu:bottom-[3cqw] cu:rounded-[3px] cu:bg-white cu:shadow-[0_0_0_1px_rgba(60,40,10,.12),0_8px_18px_-12px_rgba(60,30,5,.4)] ${MOVE}`;
const SHEET_BACK = `${SHEET} cu:[transform:translate(4cqw,3cqw)_rotate(2deg)] cu:fine:group-hover:[transform:translate(5cqw,1cqw)_rotate(3.4deg)]`;
const SHEET_MID = `${SHEET} cu:[transform:translate(2cqw,1.6cqw)_rotate(-1.2deg)] cu:[transition-delay:.04s] cu:fine:group-hover:[transform:translate(2.4cqw,-.6cqw)_rotate(-2.4deg)]`;
const PAPER = [
  'cu:absolute cu:inset-0 cu:right-[4cqw] cu:bottom-[3cqw] cu:flex cu:flex-col cu:overflow-hidden cu:px-[6cqw] cu:pt-[5.5cqw] cu:rounded-[3px]',
  'cu:bg-white cu:text-[#1F1A14]',
  'cu:shadow-[0_0_0_1px_rgba(60,40,10,.12),0_2px_3px_rgba(60,30,5,.12),0_20px_30px_-20px_rgba(60,30,5,.45)]',
  'cu:[transition:transform_.4s_var(--ease),box-shadow_.4s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:group-hover:[transform:translateY(-6px)] cu:fine:group-hover:shadow-[0_0_0_1px_rgba(60,40,10,.12),0_28px_44px_-24px_rgba(45,18,4,.55)]',
].join(' ');
const B_WARN = 'cu:block cu:truncate cu:py-[1cqw] cu:text-center cu:[border-top:2px_solid_currentColor] cu:[border-bottom:1px_solid_currentColor] cu:[font:italic_700_3.1cqw/1.3_var(--f-title)] cu:uppercase cu:tracking-[-.01em]';
const B_HEAD = 'cu:grid cu:grid-cols-[minmax(0,1fr)_auto] cu:gap-[4cqw] cu:items-center cu:mt-[5cqw]';
const B_EXAM = 'cu:block cu:line-clamp-2 cu:[font:700_4cqw/1.3_var(--f-title)] cu:uppercase cu:tracking-[.03em] cu:text-[#4A3F33]';
const B_NAME = 'cu:block cu:mt-[1.2cqw] cu:line-clamp-2 cu:[font:700_7.4cqw/1.15_var(--f-title)] cu:uppercase cu:text-balance cu:[overflow-wrap:anywhere]';
const B_DESC = 'cu:block cu:mt-[1.2cqw] cu:truncate cu:[font:700_4.6cqw/1.3_var(--f-title)] cu:uppercase cu:tracking-[.04em]';
const B_SERIES = 'cu:grid cu:place-items-center cu:size-[19cqw] cu:[border:1cqw_solid_currentColor] cu:[font:900_14cqw/1_var(--f)]';
const B_RULE = 'cu:block cu:h-[2cqw] cu:mt-[5cqw] cu:[border-top:2px_solid_currentColor] cu:[border-bottom:1px_solid_currentColor]';
const B_INSTR = 'cu:block cu:mt-[3.4cqw] cu:text-center cu:[font:700_4cqw/1.3_var(--f-title)] cu:uppercase cu:tracking-[.06em]';
const B_Q = 'cu:grid cu:grid-cols-[5cqw_1fr] cu:gap-x-[1.5cqw] cu:gap-y-[1.6cqw] cu:mt-[3cqw] cu:[font:700_3.8cqw/1.6cqw_var(--f-title)]';
const B_BAR = 'cu:col-start-2 cu:h-[1.6cqw] cu:rounded-full cu:bg-[rgba(31,26,20,.16)]';
// each instruction's two lines of text, in % of the line: the second is shorter, as a paragraph's last line; the cover clips what does not fit
const LINES = [[100, 72], [100, 54], [96, 80], [100, 38], [100, 66], [94, 50], [100, 84], [100, 44]];
// the archive card's hover button: the disc alone on a card under 180px (320-360px phones), as the edition cards
const DL_BTN = String.raw`cu:@max-[180px]:[&_.btn\_\_label]:hidden! cu:@max-[180px]:flex! cu:@max-[180px]:p-1! cu:w-auto!`;
// the archive card's heading: the name in 600 16px ink, the exam and year on a quieter 14px line, both in the heading so it reads
// "GS Paper, UPSC CSE 2026 Prelims" (user 2026-12-10, "the name and the year should be displayed under the answer sheet like this")
const P_H = 'cu:mt-3.5 cu:mb-0 cu:[font:600_16px/1.3_var(--f)] cu:text-(--body) cu:max-[560px]:mt-2.5 cu:max-[560px]:text-[15px]';
const P_H_SUB = 'cu:block cu:mt-0.5 cu:[font:400_14px/1.35_var(--f)] cu:text-(--body) cu:max-[560px]:text-[13px]';

function PaperCard({ p, stage, sheet }) {
  const file = fileName('UPSC', p.full);
  return (
    <li className="cu:group cu:@container" aria-labelledby={`paper-${p.key}`}>
      <div className="cu:relative">
        <span className={COVER} data-mag-dl={p.url} data-mag-file={file} aria-hidden="true">
          <span className={SHEET_BACK} />
          <span className={SHEET_MID} />
          <span className={PAPER}>
            <span className={B_WARN}>{sheet.warn}</span>
            <span className={B_HEAD}>
              <span className="cu:min-w-0 cu:text-center">
                <span className={B_EXAM}>{stage}</span>
                <b className={B_NAME}>{p.title || p.name}</b>
                {p.paper && <span className={B_DESC}>{p.paper}</span>}
              </span>
              <span className={B_SERIES}>{sheet.series}</span>
            </span>
            <span className={B_RULE} />
            <span className={B_INSTR}>{sheet.instr}</span>
            {LINES.map((l, i) => (
              <span key={i} className={B_Q}>
                <span className="cu:row-span-2">{i + 1}.</span>
                {l.map((w, j) => <span key={j} className={B_BAR} style={{ width: `${w}%` }} />)}
              </span>
            ))}
            <span className={G_SHADE} />
          </span>
        </span>
        {/* the size stays in the button's accessible name only (user 2026-12-09, "remove the pdf size form the cards") */}
        <span className={`${G_GO} cu:right-[4cqw]! cu:bottom-[calc(3cqw+14px)]!`}>
          <Button variant="white" size="sm" discIcons={DL_DISC} ariaLabel={`${M.download} ${p.full}, ${M.pdf} ${size(p.bytes)}`}
            className={`${DL_ROLL} ${DL_BTN}`} data-mag-dl={p.url} data-mag-file={file}>{M.download}</Button>
        </span>
      </div>
      <h3 id={`paper-${p.key}`} className={P_H}><span className="cu:block cu:text-(--ink) cu:text-balance">{p.title ? `${p.title}, ${p.paper}` : p.name}</span><span className={P_H_SUB}><span className="cu:sr-only">, </span>{stage}</span></h3>
    </li>
  );
}

// the section's papers, newest year first, in one grid (user 2026-12-11, the Yojana archive's layout: its cards run on with no year
// headings, the year under each card; the year headings over a row each left most of a five-across row empty, Prelims having two
// papers a year). An optional subject: a card per paper, the subject and the paper in its name
function Papers({ set, rows, P, gid }) {
  const list = rows.flatMap(([y, items]) => {
    const stage = P.stage.replace('{year}', y).replace('{stage}', set.id === 'prelims' ? P.stages.prelims : P.stages.mains);
    const papers = set.subjects
      ? items.flatMap(([sub, ps]) => ps.map(([label, url, bytes], n) => ({ name: `${sub}, ${short(label)}`, title: sub, paper: short(label), full: `${sub} optional ${y}, ${label}`, url, bytes, n })))
      : items.map(([label, url, bytes]) => ({ name: short(label), full: set.id === 'essay' ? label : `UPSC ${set.tab} ${y}, ${short(label)}`, url, bytes }));
    return papers.map((p, i) => ({ ...p, year: y, stage, key: paperKey(gid, y, i) }));
  });
  return (
    <ul className={`${GRID} cu:mt-(--hd-gap)`}>
      {list.map(it => <PaperCard key={it.key} p={it} stage={it.stage} sheet={P.sheet} />)}
    </ul>
  );
}

function Rich({ p }) {
  if (typeof p === 'string') return p;
  return p.map((r, i) => (typeof r === 'string' ? r
    : r.a ? <a key={i} href={r.href} className={LINK}>{r.a}</a>
    : <b key={i} className="cu:font-semibold cu:text-(--ink)">{r.b}</b>));
}

// a paper section's title centred between two lines, as the toppers page's year titles (`.tp-rule`, toppers-page-v2.css; user 2026-12-11,
// "center align the text and add lines on both side, just like in toppers"): a 2px brand line fading in toward the title, up to 200px a
// side and 20px from it (24px and 8px on phones, so the short titles fit one line there: "UPSC Prelims Papers" needs 236px; user 2026-12-11, "can we make this a single line"; was 40px and 12px); the title keeps its own serif type. The text sections' titles stay left
const RULE = 'cu:flex! cu:items-center cu:justify-center cu:gap-5 cu:text-center cu:text-balance cu:before:content-[""] cu:after:content-[""] cu:before:[flex:0_1_200px] cu:after:[flex:0_1_200px] cu:before:h-[2px] cu:after:h-[2px] cu:before:bg-[linear-gradient(90deg,rgb(194_65_12/0),rgb(194_65_12/.55))] cu:after:bg-[linear-gradient(270deg,rgb(194_65_12/0),rgb(194_65_12/.55))] cu:max-[760px]:gap-2 cu:max-[760px]:before:basis-6 cu:max-[760px]:after:basis-6';

function Head({ id, label, rule, center }) {
  return (
    <header className={`cf-group__head${center ? ' cu:justify-center! cu:text-center' : ''}`}>
      <h2 id={`pyqh-${id}`} className={`cf-group__t cu:font-medium! cu:[font-size:clamp(26px,2.8vw,40px)]! ${rule ? RULE : ''}${center ? ' cu:w-full cu:text-center!' : ''}`}>{label}</h2>
    </header>
  );
}

export default function PyqPage({ page: P, sets, text: X }) {
  // each section lists every year, newest first (user 2026-12-08, "show all the year as well just like showing all the toppers");
  // every paper type and every optional subject is on the page, one section after another. The side index that jumped between them
  // (after /courses, user 2026-12-08) is gone (user 2026-12-11, "remove the side content rail and make it as a drop down"): a Paper
  // dropdown in the filter bar shows all of them or one, and the papers take the column's full width in the Yojana archive's grid
  const [paper, setPaper] = useState('all');
  // the filter (user 2026-12-08, "lets remove the year tab and use a search and a year dropdown"; replaces the year tabs): a search over
  // the papers' names, sets, subjects and years, and a Year dropdown (All years or one); sections with no match drop out
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('all');
  // the year bar (and the phone chip row under it) step away once the papers have scrolled past (user 2026-12-08, "when scrolled
  // through all the cards and reach the UPSC Previous Year Question Paper section the tab can be hidden"), back on the way up
  const [away, setAway] = useState(false);
  const count = rows => rows.reduce((n, [, ps]) => n + ps.length, 0);
  const opt = sets.find(s => s.subjects);
  const optSubs = opt ? [...new Set(opt.subjects.flatMap(([, ss]) => ss.map(([n]) => n)))].sort() : [];
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const groups = [
    ...sets.filter(s => !s.subjects).map(s => ({ id: s.id, label: s.tab, set: s, title: s.title, rows: s.years })),
    // (a subject's rows keep only its own papers; its card count is those papers)
    ...optSubs.map((n, k) => {
      const rows = opt.subjects.map(([y, ss]) => [y, ss.filter(([s]) => s === n)]).filter(([, ss]) => ss.length);
      return { id: `${opt.id}-${slug(n)}`, label: n, group: k === 0 ? opt.tab : undefined, set: opt, title: opt.subjectTitle.replace('{subject}', opt.subjectShort?.[n] || n), sub: opt.tab, rows,
        n: rows.reduce((m, [, ss]) => m + ss.reduce((k2, [, ps]) => k2 + ps.length, 0), 0) };
    }),
  ];
  const allYears = [...new Set(groups.flatMap(g => g.rows.map(([y]) => y)))].sort((a, b) => b - a);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  // each group's rows cut to the chosen year and to the papers whose text (section, subject, paper, year) holds every word searched
  const hit = text => words.every(w => text.includes(w));
  const shown = groups.filter(g => paper === 'all' || g.id === paper).map(g => {
    const rows = g.rows.filter(([y]) => year === 'all' || y === year).map(([y, items]) => {
      const head = `${g.title} ${g.label} ${g.sub || ''} ${y}`.toLowerCase();
      if (g.set.subjects) return [y, items.map(([s, ps]) => [s, ps.filter(([l]) => hit(`${head} ${s} ${l}`.toLowerCase()))]).filter(([, ps]) => ps.length)];
      return [y, items.filter(([l]) => hit(`${head} ${l}`.toLowerCase()))];
    }).filter(([, items]) => items.length);
    const n = g.set.subjects ? rows.reduce((m, [, ss]) => m + ss.reduce((k, [, ps]) => k + ps.length, 0), 0) : count(rows);
    return { ...g, rows, n };
  }).filter(g => g.rows.length);
  // the paper cards are drawn once per filter: the bar's step away re-renders only the bar (re-rendering every
  // folder as the reader scrolled was the scroll's lag; user 2026-12-08, "the have bit of lag when scrolling")
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const sections = useMemo(() => shown.map((g, i) => (
    <section key={g.id} id={`pyq-s-${g.id}`} data-pyq-sec={g.id} className={`cf-group cu:@container ${i ? '' : 'cu:mt-0!'}`} aria-labelledby={`pyqh-${g.id}`}>
      {/* an optional subject: "UPSC Mains Sociology Question Paper" over "Optional subjects" (user 2026-12-08) */}
      <Head id={g.id} label={g.title} rule />
      {g.sub && <p className="cu:mt-2 cu:mb-0 cu:text-center cu:[font:600_15px/1.4_var(--f)] cu:text-(--brand)">{g.sub}</p>}
      <Papers set={g.set} rows={g.rows} P={P} gid={g.id} />
    </section>
  )), [sets, P, year, query, paper]);


  // the Paper dropdown: every paper type, then the optional subjects ("Anthropology (optional)"), from the groups, not the filter
  const papers = [{ id: 'all', label: P.allPapers }, ...groups.map(g => ({ id: g.id, label: g.sub ? P.optLabel.replace('{subject}', g.label) : g.label }))];
  const clearAll = () => { setQuery(''); setYear('all'); setPaper('all'); };

  // the benefit cards' phone dots (ReasonCards' swipe row), and the introduction's Read more: the site-wide run of initMagazineIntro
  // left it unbound here, so it is bound on mount too (it skips a box it has already bound)
  useEffect(() => { initReasonDots('pyqBenefitCards'); initMagazineIntro(); }, []);

  // the bottom of the filter bar once stuck (measured from its sticky top, so it holds before it has pinned)
  const pinned = () => {
    const bar = document.querySelector('.cf-bar');
    return bar ? (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight : 0;
  };

  // the bar steps away once the papers have scrolled past it
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const list = document.getElementById('pyq-papers');
      if (list) setAway(list.getBoundingClientRect().bottom <= pinned());
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const scrollToEl = (el, immediate, done) => {
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - pinned() - 24;
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate, duration: immediate ? undefined : 0.8, onComplete: done });
    else { window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' }); if (done) setTimeout(done, 700); }
  };
  // a new filter brings the list's top back under the bar when the reader had scrolled past it
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const list = document.getElementById('pyq-papers');
    if (list && list.getBoundingClientRect().top < pinned()) scrollToEl(list, true);
    window.dispatchEvent(new Event('scroll'));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, query, paper]);

  return (
    <>
      {/* the shared FilterBar, as the Yojana archive's (user 2026-12-11, "need to work on the filter see how yojana page is doing"):
          the search with Paper and Year beside it from 761px; on phones the search and a Filters button that opens the bottom sheet with
          both lists, a badge counting what is applied; there the papers' twelve pills scroll in a box of their own and the year is one dropdown
          (user 2026-12-11, "lets add a scroll here and make the year as a dropdown"; it had been Yojana's year stepper, then pills).
          Year first, then Paper, in the sheet and the desktop bar alike (user 2026-12-11, "lets show first year then paper"). Its sticky behaviour is its own; the bar still steps away once the papers have
          scrolled past it (AWAY) */}
      <FilterBar query={query} onQuery={setQuery} searchLabel={P.search} count={shown.length} clearLabel={P.clear} className={AWAY} away={away}
        filters={[{ label: P.yearLabel, select: true, value: year, onChange: setYear, items: [{ id: 'all', label: P.allYears }, ...allYears.map(y => ({ id: y, label: y }))] }, { label: P.paperLabel, scroll: true, value: paper, onChange: setPaper, items: papers }]} />
      {/* the filter bar to the first section title 40px at every width, 32px on phones (user 2026-12-11, "add a bit spacing here": the
          course finder's columns drop their 40px from 1024px down, where its side index took the space, so the title met the bar) */}
      <section className="cf-cols cu:grid-cols-1! cu:pb-0! cu:pt-10! cu:max-[760px]:pt-8!" aria-label={P.papers}>
        <div className="cf-main">
          <div id="pyq-papers" aria-live="polite">
            {sections}
            {!shown.length && <p className="cf-none cu:m-0">{P.none} <button type="button" className="cf-clear" onClick={clearAll}>{P.clear}</button></p>}
          </div>
        </div>

      </section>

      {/* the official introduction on a full-bleed band, as the study materials page's sources band (user 2026-12-11, "add a image and
          use a dark beige color just like in the study materials page"; `.fr-band`, current-affairs.css): plain --hero-beige #F3E8D6, the
          site's compact section space inside it above and below and outside it above, the words in a reading column on the left and the
          site's previous year papers illustration (the homepage Resources card's cutout) on the right, centred on them; stacked on
          phones (1024px and narrower), the picture under the words at most 320px */}
      <section id={`pyq-${X.intro.id}`} className={BAND} aria-labelledby={`pyqh-${X.intro.id}`}>
        {/* on phones (760px and narrower) the first three lines, the rest behind Read more (user 2026-12-11, "in mobile add a read more
            button to this section"): /answer-sheets' Mains block's Read more, its markup and initMagazineIntro (site-wide), which eases
            the text open and turns the chevron. From 761px every paragraph shows and the button is hidden */}
        <div id="pyqIntroText" data-mag-intro="" className="cu:min-w-0 cu:group/intro">
          <Head id={X.intro.id} label={X.intro.title} />
          <div data-mag-intro-text="">
            {X.intro.paragraphs.map((p, i) => (
              <p key={i} className={`${P_TXT} ${i ? 'cu:max-[760px]:hidden cu:group-data-[open]/intro:block' : 'cu:max-[760px]:line-clamp-3 cu:group-data-[open]/intro:line-clamp-none'}`}><Rich p={p} /></p>
            ))}
          </div>
          <button type="button" data-mag-intro-btn="" data-more={P.more} data-less={P.less} aria-expanded="false" aria-controls="pyqIntroText" className="cu:group cu:hidden cu:max-[760px]:inline-flex cu:mt-2 cu:min-h-7 cu:items-center cu:gap-1 cu:py-0 cu:px-1.5 cu:-mx-1.5 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:600_14px/20px_var(--f)] cu:text-(--brand) cu:rounded-md cu:focus-visible:outline-2 cu:focus-visible:outline-offset-0 cu:focus-visible:outline-(--brand) cu:[&_svg]:size-4 cu:[&_svg]:[transition:rotate_.6s_cubic-bezier(.45,0,.2,1)] cu:motion-reduce:[&_svg]:transition-none cu:aria-expanded:[&_svg]:rotate-180">
            <span className="cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:group-hover:[background-size:100%_1px] cu:group-focus-visible:[background-size:100%_1px]">{P.more}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>
          </button>
        </div>
        <img className={BAND_IMG} src={X.intro.image} alt="" width="640" height="595" loading="lazy" decoding="async" />
      </section>

      {/* the benefits under the band, the column's full width; its bottom padding the site's one compact section space, .65 of --sec-y
          (user 2026-12-10, "apply the same padding for all the pages"; was the full --sec-y, 90px at 1440) */}
      <div className="cf-cols cu:grid-cols-1! cu:pt-[calc(var(--sec-y)*.65)]! cu:pb-[calc(var(--sec-y)*.65)]!">
        <div className="cf-main">
            <section id={`pyq-${X.benefits.id}`} className="cf-group cu:mt-0!" aria-labelledby={`pyqh-${X.benefits.id}`}>
              {/* the title and its lead centred (user 2026-12-11, "make the heading and the sub centre aligned"); the cards stay as they are */}
              <Head id={X.benefits.id} label={X.benefits.title} center />
              <p className={`${P_TXT} cu:mx-auto cu:text-center cu:text-balance!`}><Rich p={X.benefits.lead} /></p>
              {/* the points as cards (user 2026-12-11, "can we make this section as cards"; were a diamond list): the shared
                  ReasonCards of /answer-sheets' Importance and the homepage Why, the icon disc beside the title, the text under both,
                  two by two (four points: three across left the fourth alone), a swipe row with its own dots on phones (bound by initReasonDots below) */}
              <div className="cu:mt-(--hd-gap)">
                <ReasonCards id="pyqBenefitCards" items={X.benefits.items.map(([t, p], i) => ({ t, d: <Rich p={p} />, icon: BENEFIT_ICONS[i] }))} icons={ICONS} dotsLabel={X.benefits.title} className="cu:grid-cols-2!" />
              </div>
            </section>
        </div>
      </div>
    </>
  );
}
