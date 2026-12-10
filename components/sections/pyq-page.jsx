'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import SearchBox from '@/components/ui/search-box';
import Dropdown from '@/components/ui/dropdown';
import { T_BODY } from '@/components/ui/type';
import Button from '@/components/ui/button';
import { DL_DISC, DL_ROLL, fileName } from '@/components/sections/magazine/magazine-actions';
import { MAGAZINE_PAGE as M } from '@/lib/data/magazines';
import '@/app/tailwind-sections.css';

// The UPSC previous year question papers page's body (app/upsc-previous-year-papers; user 2026-12-08, "we need to create a new page
// for previous year question paper"), from the official page. Filter (user 2026-12-08, "find a better way to show the filter, refer
// some archival website", type tabs and Year / Subject dropdowns; then user 2026-12-08, "change tab as years just like in the toppers
// section and move subjects to the left like in the course index page"): /courses' layout, the left index (its .cf-side / .cf-topic,
// the course finder's chip row on phones) picks the paper type, or under "Optional subjects" a subject, each with its number of
// papers; the course finder's sticky bar holds a search and a Year dropdown (user 2026-12-08; were the Toppers section's year tabs). The papers are the magazine archive's cards (user 2026-12-08, "for the pdf card use a design like this", The Recitals' card): a
// year heading over a grid of cards, each a drawn cover, the paper's name and size, and Download (the only action). Then the
// official introduction, the benefits and the related posts. Papers open in a new tab (V&R's storage sends no download header).

// phones (760px and narrower): the Year dropdown and Clear filters stay in the bar (course-finder.css hides them there for /courses'
// filter sheet), the search taking the rest of the row
const PHONE_DD = 'cu:max-[760px]:[&_.cf-dd]:flex! cu:max-[760px]:[&_.cf-dd]:shrink-0 cu:max-[760px]:[&_.cf-clear]:hidden!';
// a pinned bar stepping away: it fades and slides up out of view (visibility after the fade, so it leaves the tab order too)
const AWAY = 'cu:[transition:opacity_.25s_var(--ease,ease),translate_.35s_var(--ease,ease),visibility_0s_linear_0s] cu:data-[away]:opacity-0 cu:data-[away]:[translate:0_-100%] cu:data-[away]:invisible cu:data-[away]:[transition:opacity_.25s_var(--ease,ease),translate_.35s_var(--ease,ease),visibility_0s_linear_.35s]';
const AWAY_PHONE = 'cu:max-[1024px]:[transition:opacity_.25s_var(--ease,ease),translate_.35s_var(--ease,ease),visibility_0s_linear_0s] cu:max-[1024px]:data-[away]:opacity-0! cu:max-[1024px]:data-[away]:[translate:0_-100%] cu:max-[1024px]:data-[away]:invisible cu:max-[1024px]:data-[away]:[transition:opacity_.25s_var(--ease,ease),translate_.35s_var(--ease,ease),visibility_0s_linear_.35s]';
// the index's group label (Optional subjects) over its subjects, as the storybook's .cf-side__g; hidden in the phone chip row
const GROUP = 'cu:block cu:mb-1 cu:pl-[18px] cu:[font:700_12px/1.2_var(--f)] cu:tracking-[.06em] cu:uppercase cu:text-[#707070] cu:max-[1024px]:hidden';   // the index items' grey (#4A4A4A), lighter (user 2026-12-08; was the brand caps orange), 4.8:1 on the cream
// the related posts' box: the course page's What's included panel (staging, user 2026-12-08, "use a bg colour like this"): the paper
// grain over #F6EDE0, the #EADBC4 hairline, the card radius
const BOX = 'cu:mx-0 cu:mb-0 cu:p-0 cu:list-none cu:overflow-hidden cu:rounded-(--r-card,8px) cu:border cu:border-solid cu:border-[#EADBC4] cu:[background:var(--paper-grain),#F6EDE0]';
const YEAR = 'cu:m-0 cu:[font:500_26px/1.2_var(--f-title,var(--f))] cu:text-(--ink) cu:[font-variant-numeric:tabular-nums] cu:max-[640px]:text-[22px]';
const P_TXT = `cu:mt-4 cu:mb-0 ${T_BODY} cu:max-w-[72ch]`;
const LINK = 'cu:font-semibold cu:text-(--brand) cu:no-underline cu:pb-[2px] cu:[box-decoration-break:clone] cu:[background:linear-gradient(currentColor,currentColor)_0_calc(100%_-_5px)/0_1.5px_no-repeat] cu:[transition:background-size_.4s_var(--btn-pop)] cu:hover:bg-size-[100%_1.5px] cu:focus-visible:bg-size-[100%_1.5px] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-sm';

// a card's name (the year heading says the year): "UPSC Mains GS Paper 1" -> "GS Paper 1", "UPSC Essay Paper 2026" -> "Essay Paper",
// "Question Paper I" -> "Paper I"
const short = label => label.replace(/^UPSC (Mains )?/, '').replace(/ \d{4}$/, '').replace(/^Question /, '');
const size = b => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);
export const paperKey = (set, y, n) => `${set}-${y}-${n}`;

// each paper is the answer sheets page's manila folder (answer-sheets-page.jsx; user 2026-12-08, "lets try a layout like this for the card
// but this can be a bit more compact"; replaces the magazine archive's cover card), shorter: the back with its tab, two cream question
// papers standing in it (each the paper's miniature: the exam and year, the paper, a boxed section and answer lines), and the front pocket
// with the exam and year in the orange caps, the paper's name in the serif, then under the dashed rule its size and the one action,
// Download (user 2026-12-08, "there should only be download option"), run by initMagazineActions (site-wide); a click anywhere on the
// folder downloads too. On hover the front tips forward and the papers rise. Class strings copied from answer-sheets-page.jsx (change
// both together), cut down: no portrait, two smaller sheets, 220px tall (the toppers' folder is 298px), four across (user 2026-12-08, "make the card a bit more compact so each column fits 4 cards").
// columns by the papers column's width (a container: the left index takes 280-384px from 1025px), 4 from 930px of column, about 225px a card
// (phones, under 430px of column: two across too, as the magazine archive's two-up phone cards, each a smaller folder with an icon-only
// Download; user 2026-12-08, "optimize for mobile": one 220px folder per paper filled the screen with two papers)
const GRID = 'cu:grid cu:grid-cols-2 cu:gap-x-3 cu:gap-y-5 cu:@min-[430px]:gap-y-7 cu:@min-[700px]:grid-cols-3 cu:@min-[930px]:grid-cols-4 cu:m-0 cu:p-0 cu:list-none';
const F_CARD = 'cu:group cu:relative cu:block cu:h-[220px] cu:@max-[429px]:h-[206px] cu:cursor-pointer cu:[perspective:1100px] cu:[transition:translate_.4s_var(--ease)] cu:fine:hover:[translate:0_-4px]';
const DL_PHONE = String.raw`cu:@max-[429px]:w-(--btn-h)! cu:@max-[429px]:px-0! cu:@max-[429px]:gap-0! cu:@max-[429px]:justify-center cu:@max-[429px]:[&_.btn\_\_label]:hidden! cu:@max-[429px]:[&_.btn\_\_disc]:m-0! cu:@max-[429px]:[grid-template-columns:auto]! cu:@max-[429px]:place-content-center!`;   // the disc alone, centred, on two-up phone cards
const F_GRAIN = 'cu:before:absolute cu:before:inset-0 cu:before:rounded-[inherit] cu:before:bg-[url(/assets/img/patterns/grain.png)] cu:before:bg-[length:200px_auto] cu:before:opacity-45 cu:before:mix-blend-soft-light cu:before:pointer-events-none';
const F_BACK = [
  'cu:absolute cu:inset-x-0 cu:top-[18px] cu:bottom-0 cu:rounded-[6px] cu:rounded-tl-none cu:[background:linear-gradient(#ECDABA,#E3CDA6_70%)]',
  'cu:shadow-[inset_0_1px_0_rgba(255,245,225,.55),inset_0_0_0_1px_rgba(110,66,18,.2),0_1px_2px_rgba(60,30,5,.18)]',
  F_GRAIN,
].join(' ');
const F_BACK_TAB = [
  'cu:absolute cu:left-0 cu:top-[-18px] cu:w-[36%] cu:h-[26px] cu:rounded-t-[8px] cu:bg-[#ECDABA] cu:shadow-[inset_0_1px_0_rgba(255,245,225,.55),inset_1px_0_0_rgba(110,66,18,.2),inset_0_1px_0_rgba(110,66,18,.12)]',
  'cu:after:absolute cu:after:top-0 cu:after:right-[-18px] cu:after:w-[60px] cu:after:h-full cu:after:bg-[#ECDABA] cu:after:rounded-tr-[10px] cu:after:origin-top-left cu:after:[transform:skewX(36deg)] cu:after:-z-[1]',
].join(' ');
const F_SHEETS = 'cu:absolute cu:z-0 cu:inset-x-[10%] cu:top-[32px] cu:h-[96px]';
const F_SHEET = [
  'cu:absolute cu:top-0 cu:h-full cu:rounded-[3px] cu:bg-[#F8F3E8] cu:shadow-[0_0_0_1px_rgba(60,40,10,.08),0_6px_12px_-8px_rgba(60,30,5,.3)] cu:p-[10px] cu:grid cu:content-start cu:overflow-hidden',
  'cu:[transition:transform_.55s_var(--spring,cubic-bezier(.34,1.56,.64,1))] cu:motion-reduce:transition-none',
].join(' ');
const F_SHEET_A = 'cu:z-[2] cu:left-0 cu:w-[64%] cu:[transform:rotate(-2deg)] cu:fine:group-hover:[transform:translate(-4px,-20px)_rotate(-5deg)]';
const F_SHEET_B = 'cu:z-[1] cu:right-0 cu:w-[52%] cu:top-[8px]! cu:[transform:rotate(3deg)] cu:[transition-delay:.05s] cu:fine:group-hover:[transform:translate(6px,-16px)_rotate(7deg)]';
const Q_FRAME = 'cu:absolute cu:inset-[5px] cu:rounded-[1px] cu:[border:1px_solid_rgba(42,32,22,.55)] cu:pointer-events-none';
const Q_T = 'cu:relative cu:block cu:text-center cu:truncate cu:[font:700_8px/1.25_var(--f-title)] cu:uppercase cu:tracking-[.03em] cu:text-[#2A2016]';
const Q_S = 'cu:relative cu:block cu:mt-[2px] cu:pb-[4px] cu:text-center cu:truncate cu:[font:600_7px/1.25_var(--f-title)] cu:text-[#2A2016] cu:[border-bottom:1px_solid_rgba(42,32,22,.6)]';
const Q_Q = 'cu:relative cu:flex cu:items-end cu:gap-[4px] cu:mt-[7px] cu:[font:600_5.5px/1_var(--f-title)] cu:text-[#2A2016]';
const Q_LINE = 'cu:flex-1 cu:h-0 cu:[border-bottom:1px_solid_rgba(42,32,22,.35)]';
const F_FRONT = [
  'cu:absolute cu:inset-x-0 cu:bottom-0 cu:top-[70px] cu:@max-[429px]:top-[62px] cu:flex cu:flex-col cu:px-[14px] cu:pt-[14px] cu:pb-[18px] cu:@max-[429px]:px-3 cu:@max-[429px]:pt-3 cu:@max-[429px]:pb-4 cu:rounded-[6px] cu:rounded-t-[2px]',
  'cu:[background:linear-gradient(178deg,#F9EFDA,#F5E8CE_30%,#EFDFC0)]',
  'cu:shadow-[inset_0_1px_0_rgba(255,250,235,.9),inset_0_2px_0_rgba(110,66,18,.12),inset_0_0_0_1px_rgba(110,66,18,.2),0_-8px_12px_-8px_rgba(60,30,5,.45),0_2px_3px_rgba(60,30,5,.18),0_24px_34px_-22px_rgba(60,30,5,.5)]',
  F_GRAIN,
  'cu:after:absolute cu:after:inset-x-px cu:after:bottom-2.5 cu:after:h-0 cu:after:border-t cu:after:border-[rgba(110,66,18,.2)] cu:after:shadow-[0_1px_0_rgba(255,250,235,.6)]',
  'cu:origin-bottom cu:[transition:transform_.55s_var(--spring,cubic-bezier(.34,1.56,.64,1))] cu:fine:group-hover:[transform:rotateX(-9deg)] cu:motion-reduce:transition-none',
].join(' ');
const F_TAG = 'cu:relative cu:block cu:[font:700_11px/1.2_var(--f)] cu:uppercase cu:tracking-[.06em] cu:text-[#E57512] cu:@max-[429px]:text-[10px] cu:@max-[429px]:tracking-[.04em]';
const F_NAME = 'cu:relative cu:mt-1 cu:mb-0 cu:line-clamp-2 cu:[font:600_17px/1.25_var(--f-title)] cu:text-pretty cu:tracking-[-.015em] cu:text-[#2A2016] cu:@max-[429px]:text-[15px]';
const F_ROW = 'cu:relative cu:flex cu:items-center cu:justify-start cu:gap-2 cu:mt-auto cu:pt-2.5 cu:[border-top:1px_dashed_#C9A98C]';

function PaperCard({ p, stage }) {
  const file = fileName('UPSC', p.full);
  return (
    <li>
      <article className={F_CARD} data-mag-dl={p.url} data-mag-file={file} aria-labelledby={`paper-${p.key}`}>
        <span className={F_BACK} aria-hidden="true"><span className={F_BACK_TAB} /></span>
        <span className={F_SHEETS} aria-hidden="true">
          {[F_SHEET_A, F_SHEET_B].map((cls, i) => (
            <span key={i} className={`${F_SHEET} ${cls}`}>
              <span className={Q_FRAME} />
              <b className={Q_T}>{stage}</b>
              <span className={Q_S}>{p.name}</span>
              {[1, 2, 3, 4].map(n => <span key={n} className={Q_Q}>{n}.<span className={Q_LINE} /></span>)}
            </span>
          ))}
        </span>
        <div className={F_FRONT}>
          <span className={F_TAG}>{p.paper || stage}</span>
          <h3 id={`paper-${p.key}`} className={F_NAME} title={p.name}>{p.title || p.name}</h3>
          {/* no size line: the button alone, at the left (user 2026-12-09, "remove the pdf size form the cards and make the button
              left aligned"); the size stays in the button's accessible name */}
          <div className={F_ROW}>
            {/* the Study material page's card button (user 2026-12-09, "update the cta look the cta in the current affairs 2026 study
                materials"): the white on-dark primary with its disc at the right, here the download glyph rolling down (DL_DISC / DL_ROLL,
                as the magazine hero's Download); xs to fit beside the size in a 225px folder */}
            <Button onDark size="xs" discIcons={DL_DISC} ariaLabel={`${M.download} ${p.full}, ${M.pdf} ${size(p.bytes)}`}
              className={`${DL_ROLL} cu:m-0! cu:w-auto! cu:shrink-0 ${DL_PHONE}`} data-mag-dl={p.url} data-mag-file={file}>{M.download}</Button>
          </div>
        </div>
      </article>
    </li>
  );
}

// the chosen year's papers as cards under its year heading (Optional: a card per paper, the subject and the paper in its name)
function Papers({ set, rows, P, gid }) {
  return rows.map(([y, items]) => {
    const stage = P.stage.replace('{year}', y).replace('{stage}', set.id === 'prelims' ? P.stages.prelims : P.stages.mains);
    const list = set.subjects
      ? items.flatMap(([sub, papers]) => papers.map(([label, url, bytes], n) => ({ name: `${sub}, ${short(label)}`, title: sub, paper: short(label), full: `${sub} optional ${y}, ${label}`, url, bytes, n })))
      : items.map(([label, url, bytes]) => ({ name: short(label), full: set.id === 'essay' ? label : `UPSC ${set.tab} ${y}, ${short(label)}`, url, bytes }));
    return (
      <div key={y} id={`pyq-y-${gid}-${y}`} data-pyq-year={y} className="cu:mt-(--hd-gap) cu:[&+&]:mt-12">
        <h3 className={YEAR}>{y}</h3>
        <ul className={`${GRID} cu:mt-4`}>
          {list.map((p, i) => {
            const it = { ...p, year: y, key: paperKey(gid, y, i) };
            return <PaperCard key={it.key} p={it} stage={stage} />;
          })}
        </ul>
      </div>
    );
  });
}

function Rich({ p }) {
  if (typeof p === 'string') return p;
  return p.map((r, i) => (typeof r === 'string' ? r
    : r.a ? <a key={i} href={r.href} className={LINK}>{r.a}</a>
    : <b key={i} className="cu:font-semibold cu:text-(--ink)">{r.b}</b>));
}

function Head({ id, label }) {
  return (
    <header className="cf-group__head">
      <h2 id={`pyqh-${id}`} className="cf-group__t cu:font-medium! cu:[font-size:clamp(26px,2.5vw,36px)]!">{label}</h2>
    </header>
  );
}

export default function PyqPage({ page: P, sets, text: X }) {
  // each section lists every year, newest first (user 2026-12-08, "show all the year as well just like showing all the toppers");
  // every paper type and every optional subject is on the page, one section after another, as /courses lists every category (user
  // 2026-12-08, "lets show all the subjects as well in scroll … take a look at course index use it as a reference see how the side
  // filter work"): the index jumps to a section and marks the one being read
  const [cur, setCur] = useState(null);
  // the filter (user 2026-12-08, "lets remove the year tab and use a search and a year dropdown"; replaces the year tabs): a search over
  // the papers' names, sets, subjects and years, and a Year dropdown (All years or one); sections and index items with no match drop out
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
      return { id: `${opt.id}-${slug(n)}`, label: n, group: k === 0 ? opt.tab : undefined, set: opt, title: opt.subjectTitle.replace('{subject}', n), sub: opt.tab, rows,
        n: rows.reduce((m, [, ss]) => m + ss.reduce((k2, [, ps]) => k2 + ps.length, 0), 0) };
    }),
  ];
  const allYears = [...new Set(groups.flatMap(g => g.rows.map(([y]) => y)))].sort((a, b) => b - a);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const filtering = year !== 'all' || words.length > 0;
  // each group's rows cut to the chosen year and to the papers whose text (section, subject, paper, year) holds every word searched
  const hit = text => words.every(w => text.includes(w));
  const shown = groups.map(g => {
    const rows = g.rows.filter(([y]) => year === 'all' || y === year).map(([y, items]) => {
      const head = `${g.title} ${g.label} ${g.sub || ''} ${y}`.toLowerCase();
      if (g.set.subjects) return [y, items.map(([s, ps]) => [s, ps.filter(([l]) => hit(`${head} ${s} ${l}`.toLowerCase()))]).filter(([, ps]) => ps.length)];
      return [y, items.filter(([l]) => hit(`${head} ${l}`.toLowerCase()))];
    }).filter(([, items]) => items.length);
    const n = g.set.subjects ? rows.reduce((m, [, ss]) => m + ss.reduce((k, [, ps]) => k + ps.length, 0), 0) : count(rows);
    return { ...g, rows, n };
  }).filter(g => g.rows.length);
  // the paper folders are drawn once per filter: the scroll-spy's section changes re-render only the index (re-rendering every
  // folder as the reader scrolled was the scroll's lag; user 2026-12-08, "the have bit of lag when scrolling")
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const sections = useMemo(() => shown.map((g, i) => (
    <section key={g.id} id={`pyq-s-${g.id}`} data-pyq-sec={g.id} className={`cf-group cu:@container ${i ? '' : 'cu:mt-0!'}`} aria-labelledby={`pyqh-${g.id}`}>
      {/* an optional subject: "UPSC Mains Sociology Question Paper" over "Optional subjects" (user 2026-12-08) */}
      <Head id={g.id} label={g.title} />
      {g.sub && <p className="cu:mt-2 cu:mb-0 cu:[font:600_15px/1.4_var(--f)] cu:text-(--brand)">{g.sub}</p>}
      <Papers set={g.set} rows={g.rows} P={P} gid={g.id} />
    </section>
  )), [sets, P, year, query]);
  const now = shown.find(g => g.id === cur) || shown[0];
  // the index: each paper type, then the optional subjects under their group label (on the first subject left), each with its
  // number of papers for the filter
  const firstSub = shown.find(g => g.sub);
  const index = shown.map(g => ({ id: g.id, label: g.label, group: g === firstSub ? opt.tab : undefined, count: g.n, on: g.id === now?.id }));
  const clearAll = () => { setQuery(''); setYear('all'); };

  // the course finder's sticky bar behaviour (as fee-structure-page.jsx): `--stick` fades its ground and shadow in, `data-stuck` once pinned
  const sentinel = useRef(null);
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return undefined;
    // (`--stick` is set on the bar and the index, its only readers, not on the page: on the page every one of the 336 folders was
    // restyled at each step of the fade, about 80ms a frame; user 2026-12-08, "the have bit of lag when scrolling")
    const bar = el.nextElementSibling, side = document.querySelector('.cf-side'), ramp = 140;
    let raf = 0, last = '';
    const tick = () => {
      raf = 0;
      const top = parseFloat(getComputedStyle(el).getPropertyValue('--cf-top')) || 92;
      const d = el.getBoundingClientRect().top - top;
      const v = Math.min(1, Math.max(0, 1 - d / ramp)).toFixed(3);
      if (v !== last) { last = v; bar.style.setProperty('--stick', v); if (side) side.style.setProperty('--stick', v); }
      bar.toggleAttribute('data-stuck', d <= 0);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  // the phone tab row (1024px and narrower) keeps the chosen paper type or subject in view, centred where it can be
  const sideRef = useRef(null);
  useEffect(() => {
    const list = sideRef.current && sideRef.current.querySelector('.cf-side__list'), on = list && list.querySelector('[aria-current="true"]');
    if (!on || !matchMedia('(max-width: 1024px)').matches) return;
    const max = list.scrollWidth - list.clientWidth;
    if (max > 1) list.scrollTo({ left: Math.max(0, Math.min(max, list.scrollLeft + on.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth - on.offsetWidth) / 2)), behavior: 'smooth' });
  }, [now?.id]);

  // the bottom of what is pinned over the list once stuck (measured from the sticky tops, so it holds before the bars have pinned):
  // the year bar, and on phones (1024px and narrower) the index's chip row under it
  const pinned = () => {
    const bar = document.querySelector('.cf-bar'), side = document.querySelector('.cf-side');
    if (!bar) return 0;
    const b = (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight;
    return side && matchMedia('(max-width: 1024px)').matches ? Math.max(b, (parseFloat(getComputedStyle(side).top) || 0) + side.offsetHeight) : b;
  };

  // scroll-spy: the section being read is the last one whose top has reached the pinned bars
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const line = pinned() + 32;
      const last = (els, at) => { const past = els.filter(e => e.getBoundingClientRect().top <= line); return (at && past.length ? els[els.length - 1] : past[past.length - 1]) || els[0]; };
      const secs = [...document.querySelectorAll('[data-pyq-sec]')];
      const sec = last(secs, false);
      if (sec && !jumping.current) setCur(sec.dataset.pyqSec);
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
  // an index jump: the index goes straight to the item and the spy holds still while the page scrolls there (user 2026-12-08, "when I
  // move from 2020 to 2011 the movement of the tab feels sluggish": it walked through every year in between), in 0.8s; a second
  // timer releases the hold if the scroll is interrupted (a wheel turn cancels Lenis's onComplete)
  const jumping = useRef(false);
  const release = useRef(0);
  const jump = el => {
    jumping.current = true;
    clearTimeout(release.current);
    const done = () => { jumping.current = false; clearTimeout(release.current); };
    release.current = setTimeout(done, 1200);
    scrollToEl(el, false, done);
  };
  // an index item: its section brought under the pinned bars, the index set to it at once
  const pick = id => { setCur(id); jump(document.getElementById(`pyq-s-${id}`)); };
  // a new filter brings the list's top back under the bar when the reader had scrolled past it
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const list = document.getElementById('pyq-papers');
    if (list && list.getBoundingClientRect().top < pinned()) scrollToEl(list, true);
    window.dispatchEvent(new Event('scroll'));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, query]);

  return (
    <>
      <div ref={sentinel} className="cf-bar-sentinel" aria-hidden="true" />
      <div className={`cf-bar ${AWAY}`} data-away={away || undefined} inert={away || undefined}>
        {/* the search and the year left aligned, from the content column's left edge, level with the index, as on /courses (user
            2026-12-09, "the search bar and the dropdown should be left aligned"; they sat over the papers' column from 1025px);
            on phones the year stays in the bar beside the search (the course finder hides its dropdowns there for a filter sheet) */}
        <div className={`cf-bar__in ${PHONE_DD}`}>
          <SearchBox value={query} onChange={setQuery} label={P.search} />
          <Dropdown label={P.yearLabel} value={year} onChange={setYear} items={[{ id: 'all', label: P.allYears }, ...allYears.map(y => ({ id: y, label: y }))]} />
          {filtering && <button type="button" className="cf-clear" onClick={clearAll}>{P.clear}</button>}
        </div>
      </div>
      <section className="cf-cols cu:pb-0!" aria-label={P.papers}>
        <div className="cf-main">
          <div id="pyq-papers" aria-live="polite">
            {sections}
            {!shown.length && <p className="cf-none cu:m-0">{P.none} <button type="button" className="cf-clear" onClick={clearAll}>{P.clear}</button></p>}
          </div>
        </div>

        <aside ref={sideRef} className={`cf-side rv ${AWAY_PHONE}`} aria-label={P.setsLabel} style={{ '--d': '.2s' }} data-away={away || undefined}>
          <p className="cf-side__k">{P.setsLabel}</p>
          <ul className="cf-side__list" data-lenis-prevent>
            {index.map(i => (
              <li key={i.id} className={i.group ? 'cu:mt-5 cu:max-[1024px]:mt-0' : undefined}>
                {i.group && <span className={GROUP}>{i.group}</span>}
                <button type="button" className="cf-topic cu:w-full cu:border-0 cu:bg-transparent cu:text-left cu:cursor-pointer cu:font-[inherit]" aria-current={i.on ? 'true' : undefined} onClick={() => pick(i.id)}>
                  <span>{i.label}</span>
                  <b>{i.count}</b>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {/* the official text, under the papers' column (an empty first column keeps it there): a block of its own, so the index's
          sticky run ends with the last card and it scrolls up with it (user 2026-12-08, "the Question papers can also be scrolled
          with the parent after the last card") */}
      {/* its bottom padding the site's one compact section space, .65 of --sec-y (user 2026-12-10, "apply the same padding for all
          the pages"; was the full --sec-y, 90px at 1440) */}
      <div className="cf-cols cu:pt-0! cu:pb-[calc(var(--sec-y)*.65)]!">
        <div className="cf-main">
            <section id={`pyq-${X.intro.id}`} className="cf-group" aria-labelledby={`pyqh-${X.intro.id}`}>
              <Head id={X.intro.id} label={X.intro.title} />
              {X.intro.paragraphs.map((p, i) => <p key={i} className={P_TXT}><Rich p={p} /></p>)}
            </section>

            <section id={`pyq-${X.benefits.id}`} className="cf-group" aria-labelledby={`pyqh-${X.benefits.id}`}>
              <Head id={X.benefits.id} label={X.benefits.title} />
              <p className={P_TXT}><Rich p={X.benefits.lead} /></p>
              {/* each point a heading (course-fit's item title: 600 17px ink) over its text, the brand diamond on the heading's line,
                  its centre 11.5px down: between the capitals' middle (11px) and the lowercase middle (12px) of the 17px heading */}
              <ul className="cu:mt-(--hd-gap) cu:mb-0 cu:p-0 cu:list-none cu:grid cu:gap-6 cu:max-w-[72ch]">
                {X.benefits.items.map(([h, p]) => (
                  <li key={h} className="cu:relative cu:pl-6 cu:before:absolute cu:before:left-1 cu:before:top-[8px] cu:before:size-[7px] cu:before:rotate-45 cu:before:bg-(--brand) cu:before:content-['']">
                    <h3 className="cu:m-0 cu:[font:600_17px/1.4_var(--f)] cu:text-(--ink) cu:text-balance">{h}</h3>
                    <p className={`cu:mt-1.5 cu:mb-0 ${T_BODY}`}><Rich p={p} /></p>
                  </li>
                ))}
              </ul>
            </section>

            <section id={`pyq-${X.related.id}`} className="cf-group" aria-labelledby={`pyqh-${X.related.id}`}>
              <Head id={X.related.id} label={X.related.title} />
              {/* three columns (user 2026-12-08, "can we show this as a 3 row"), two below 760px of column, one below 480px: each link
                  draws its right and bottom hairline and the list sits 1px past the box's right and bottom edge, so the outer ones
                  are clipped whatever the column count */}
              <div className={`${BOX} cu:mt-(--hd-gap) cu:@container`}>
              <ul className="cu:m-0 cu:mr-[-1px] cu:mb-[-1px] cu:p-0 cu:list-none cu:grid cu:grid-cols-1 cu:@min-[480px]:grid-cols-2 cu:@min-[760px]:grid-cols-3">
                {X.related.links.map(([label, href]) => (
                  <li key={label} className="cu:border-0 cu:border-r cu:border-b cu:border-solid cu:border-[#EADBC4]">
                    <span className="cu:block cu:px-5 cu:py-3.5"><a href={href} className={`${LINK} cu:text-(--ink)! cu:hover:text-(--brand)! cu:[transition:color_.25s,background-size_.4s_var(--btn-pop)]`}>{label}</a></span>
                  </li>
                ))}
              </ul>
              </div>
            </section>
        </div>
        <div className="cu:order-[-1] cu:max-[1024px]:hidden" aria-hidden="true" />
      </div>
    </>
  );
}
