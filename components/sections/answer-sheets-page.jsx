'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import FilterBar from '@/components/ui/filter-bar';
import CardRail from '@/components/ui/card-rail';
import Dialog from '@/components/ui/dialog';
import Button from '@/components/ui/button';
import CarouselDots from '@/components/ui/carousel-dots';
import { SHEET_TOPPERS, SHEET_EXAMS, SHEETS_PAGE as P, PAPERS, EXAM_FILTER, SHEET_PAPERS, SHEET_SINGLE } from '@/lib/data/answer-sheets';

const PORTRAIT = '/assets/img/toppers/portrait/placeholder-topper.webp';
const EXAM = Object.fromEntries(SHEET_EXAMS.map(e => [e.id, e]));

// a PDF file: the page with its folded corner and a "PDF" band across its foot, the band in the tile's colour and its letters in
// --pdf-ink (white; brand while the tile turns brand on hover) (user 2026-12-09, "use pdf icon here"; was a plain page)
const PDF = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M6 11V5a2 2 0 0 1 2-2h6.2a1 1 0 0 1 .7.3l4.8 4.8a1 1 0 0 1 .3.7V11M6 19v.5A1.5 1.5 0 0 0 7.5 21h11a1.5 1.5 0 0 0 1.5-1.5V19" />
    <path d="M14 3v5h6" />
    <rect x="2.5" y="11.5" width="19" height="7.5" rx="1.6" fill="currentColor" stroke="none" />
    <text x="12" y="17.3" textAnchor="middle" fill="var(--pdf-ink,#fff)" stroke="none" style={{ font: '700 6.2px/1 var(--f), sans-serif', letterSpacing: '.04em' }}>PDF</text>
  </svg>
);

const FACE_IMG = 'cu:absolute cu:inset-x-0 cu:bottom-0 cu:w-full cu:h-[92%] cu:object-cover cu:object-top cu:[transition:transform_.7s_var(--ease)] cu:fine:group-hover:[transform:scale(1.06)] cu:motion-reduce:transition-none';
const FILES = 'cu:grid cu:grid-cols-2 cu:gap-1.5 cu:m-0 cu:p-0 cu:list-none';
const DLG_FILES = 'cu:p-5! cu:pt-4! cu:max-[560px]:grid-cols-1';
// (VAR audit 2026-12-05) the tile is the image-well ground (§4.2 #F9F0E4; was #FAF5EE, off the palette); on hover the soft-card ring (§7) and the
// warm hover shadow with the card lift (§7, §9: -3px, 0 14px 30px -22px rgba(60,25,5,.45); was -2px and an unlisted shadow)
// (user 2026-12-05, "fix the colour") on the paper card the beige tile read muddy, so it is a soft white wash with the paper card's hairline ring
const FILE = [
  'cu:group/file cu:relative cu:z-[2] cu:grid cu:grid-cols-[32px_minmax(0,1fr)_auto] cu:items-center cu:gap-2.5 cu:h-full cu:p-2 cu:pr-2.5 cu:rounded-lg cu:no-underline cu:border-0 cu:max-[560px]:grid-cols-[28px_minmax(0,1fr)_auto] cu:max-[560px]:gap-1.5 cu:max-[560px]:pl-1.5',
  'cu:bg-[rgba(255,255,255,.62)] cu:shadow-[0_0_0_1px_rgba(120,95,55,.12)] cu:[transition:background-color_.25s_var(--ease),box-shadow_.3s_var(--ease),transform_.3s_var(--ease)]',
  'cu:fine:hover:bg-white cu:fine:hover:shadow-[0_0_0_1px_rgba(194,65,12,.14),0_14px_30px_-22px_rgba(60,25,5,.45)] cu:fine:hover:[transform:translateY(-3px)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:motion-reduce:transition-none',
].join(' ');
// (VAR audit 2026-12-05) icon and arrow in the warm label colour (§4.1 #8A776A; were #9A6B4F and #B9A595), the icon well ringed with the hairline (§4.3);
// the copy name is the Meta value (§2: Mukta 600 16px/1.15; was 600 14px/1.25), the line under it Fine print (§2, §4.1: Mukta 400 12.5px/1.4 #6B5A4E
// on every width; was 500 12.5px muted, 11.5px on phones, under the 12px floor)
// no fill on hover (user 2026-12-10, "the icon fill while hovering is not needed keep the download icon the same"; it turned brand with a white
// glyph): the PDF icon stays as at rest, the row's lift and the download arrow's nudge (FILE_GO) are the hover
const FILE_IC = 'cu:grid cu:place-items-center cu:size-8 cu:max-[560px]:size-7 cu:rounded-md cu:bg-white cu:text-[#8A776A] cu:shadow-[0_0_0_1px_rgba(45,18,4,.08)] cu:[&_svg]:size-[22px] cu:max-[560px]:[&_svg]:size-5 cu:text-(--brand)!';
const FILE_T = 'cu:block cu:[font:600_16px/1.15_var(--f)] cu:text-(--ink) cu:truncate';
const FILE_S = 'cu:block cu:mt-0.5 cu:[font:400_12.5px/1.4_var(--f)] cu:text-[#6B5A4E] cu:truncate';
// the download arrow keeps its colour on hover (user 2026-12-10, "i can still see download icon color changing while hovering, that is not
// needed"; it turned brand): only its 2px nudge down. Shown on phones too (user 2026-12-10, "download icon is missing": it was hidden up to 560px)
const FILE_GO = 'cu:size-4 cu:text-[#8A776A] cu:[transition:transform_.3s_var(--ease)] cu:fine:group-hover/file:[transform:translateY(2px)]';
// a download mark (arrow into a tray), nudging down on hover (user 2026-12-09, "change the arrow to download icon"; was a north-east arrow)
const GO = <svg className={FILE_GO} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M8 2.5v7.5M4.8 6.8 8 10l3.2-3.2M2.5 11v1.5a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V11" /></svg>;
const copyLabel = s => (s.t.includes(' · ') ? s.t.split(' · ').slice(1).join(' · ') : SHEET_SINGLE);
// (VAR audit 2026-12-05) the result line is Small (§2: Mukta 400 --small-fs/--small-lh, --body; was 500 15px/1.4, not on the scale)
const STATUS = 'cf-rise cu:mt-0 cu:mb-6 cu:[font:400_var(--small-fs)/var(--small-lh)_var(--f)] cu:text-(--body)';

const filesOf = (t, paper) => SHEET_PAPERS.filter(([p]) => paper === 'all' || p === paper)
  .flatMap(([p, label]) => t.sheets.filter(s => s.p === p).map(s => ({ ...s, label })));

function FileTile({ s, name }) {
  return (
    <li>
      <a className={FILE} href={s.href} target="_blank" rel="noopener" aria-label={P.open(s.t, name)}>
        <span className={FILE_IC} aria-hidden="true">{PDF}</span>
        <span className="cu:min-w-0"><b className={FILE_T}>{s.label}</b><span className={FILE_S}>{copyLabel(s)}</span></span>
        {GO}
      </a>
    </li>
  );
}

// (user 2026-12-05, folder references, then "remove the glass effect … the texture and colour can be the same as the card in Your preparation
// can begin today") each topper is a manila folder in the homepage Free resources card's paper (public/css/resources.css .rf): the back
// (#ECDABA to #E3CDA6, its tab at the top left) with cream answer sheets standing in it, and the front pocket (#F9EFDA to #EFDFC0, the inset
// highlights and drop shadows of .rf__front, the 12px foot rule), both with the paper grain (grain.png, 200px, soft-light at .45). On the front
// the rank (the .rf__tag caps), the name (the .sm__t serif), the exam and paper count (.sm__d), and under the dashed rule the "Open folder"
// button (the cards' onDark primary with the arrow disc). On hover the front tips forward a little and the sheets rise out; a click anywhere on
// the folder opens the dialog with every copy to download. Earlier versions: scratchpad answer-sheets-page.v2.jsx (paper card, file tiles),
// .v3.jsx (folder-tab card), .v4.jsx (glass folder).
const F_CARD = 'cf-card cu:group cu:relative cu:h-[318px] cu:max-[560px]:h-[324px] cu:p-0! cu:gap-0! cu:border-0! cu:bg-transparent! cu:shadow-none! cu:cursor-pointer cu:[-webkit-tap-highlight-color:transparent] cu:[perspective:1100px] cu:fine:hover:[translate:0_-4px]!';
const F_GRAIN = 'cu:before:absolute cu:before:inset-0 cu:before:rounded-[inherit] cu:before:bg-[url(/assets/img/patterns/grain.png)] cu:before:bg-[length:200px_auto] cu:before:opacity-45 cu:before:mix-blend-soft-light cu:before:pointer-events-none';
const F_BACK = [
  'cu:absolute cu:inset-x-0 cu:top-[22px] cu:bottom-0 cu:rounded-[6px] cu:rounded-tl-none cu:[background:linear-gradient(#ECDABA,#E3CDA6_70%)]',
  'cu:shadow-[inset_0_1px_0_rgba(255,245,225,.55),inset_0_0_0_1px_rgba(110,66,18,.2),0_1px_2px_rgba(60,30,5,.18)]',
  F_GRAIN,
].join(' ');
const F_BACK_TAB = [
  'cu:absolute cu:left-0 cu:top-[-22px] cu:w-[38%] cu:h-[30px] cu:rounded-t-[8px] cu:bg-[#ECDABA] cu:shadow-[inset_0_1px_0_rgba(255,245,225,.55),inset_1px_0_0_rgba(110,66,18,.2),inset_0_1px_0_rgba(110,66,18,.12)]',
  'cu:after:absolute cu:after:top-0 cu:after:right-[-20px] cu:after:w-[70px] cu:after:h-full cu:after:bg-[#ECDABA] cu:after:rounded-tr-[10px] cu:after:origin-top-left cu:after:[transform:skewX(36deg)] cu:after:-z-[1]',
].join(' ');
const F_SHEETS = 'cu:absolute cu:z-0 cu:inset-x-[9%] cu:top-[44px] cu:h-[150px]';
const F_SHEET = [
  'cu:absolute cu:top-0 cu:h-full cu:rounded-[3px] cu:bg-[#F8F3E8] cu:shadow-[0_0_0_1px_rgba(60,40,10,.08),0_6px_12px_-8px_rgba(60,30,5,.3)] cu:p-[11px] cu:grid cu:content-start cu:overflow-hidden',
  'cu:[transition:transform_.55s_var(--spring,cubic-bezier(.34,1.56,.64,1))] cu:motion-reduce:transition-none',
].join(' ');
const F_SHEET_A = 'cu:z-[3] cu:left-0 cu:w-[58%] cu:[transform:rotate(-2deg)] cu:fine:group-hover:[transform:translate(-6px,-24px)_rotate(-6deg)]';
const F_SHEET_B = 'cu:z-[2] cu:left-[30%] cu:w-[44%] cu:top-[6px]! cu:[transform:rotate(1.5deg)] cu:[transition-delay:.04s] cu:fine:group-hover:[transform:translateY(-30px)_rotate(1deg)]';
const F_SHEET_C = 'cu:right-0 cu:w-[36%] cu:top-[14px]! cu:[transform:rotate(4deg)] cu:[transition-delay:.08s] cu:fine:group-hover:[transform:translate(8px,-22px)_rotate(8deg)]';
// each sheet is a miniature question paper (user 2026-12-05, "for the question paper use a template like this", a printed exam paper): a thin
// ink frame, the exam and paper as a centred serif title, the time and marks row, a rule, a boxed section heading and numbered answer lines.
// The sheets name the topper's own papers (up to three; an answer booklet fills the rest). Decorative: the folder's button carries the content.
const Q_FRAME = 'cu:absolute cu:inset-[5px] cu:rounded-[1px] cu:[border:1px_solid_rgba(42,32,22,.55)] cu:pointer-events-none';
const Q_T = 'cu:relative cu:block cu:text-center cu:truncate cu:[font:700_8px/1.25_var(--f-title)] cu:uppercase cu:tracking-[.03em] cu:text-[#2A2016]';
const Q_S = 'cu:relative cu:block cu:mt-[2px] cu:text-center cu:truncate cu:[font:600_7px/1.25_var(--f-title)] cu:text-[#2A2016]';
const Q_ROW = 'cu:relative cu:flex cu:justify-between cu:gap-1 cu:mt-[5px] cu:pb-[4px] cu:[border-bottom:1px_solid_rgba(42,32,22,.6)] cu:[font:600_5.5px/1.2_var(--f-title)] cu:text-[#2A2016] cu:whitespace-nowrap cu:overflow-hidden';
const Q_SEC = 'cu:relative cu:justify-self-center cu:mt-[5px] cu:px-[5px] cu:py-[1px] cu:[border:1px_solid_rgba(42,32,22,.55)] cu:[font:700_5.5px/1.3_var(--f-title)] cu:uppercase cu:tracking-[.04em] cu:text-[#2A2016] cu:whitespace-nowrap';
const Q_Q = 'cu:relative cu:flex cu:items-end cu:gap-[4px] cu:mt-[6px] cu:[font:600_5.5px/1_var(--f-title)] cu:text-[#2A2016]';
const Q_LINE = 'cu:flex-1 cu:h-0 cu:[border-bottom:1px_solid_rgba(42,32,22,.35)]';
const F_FRONT = [
  'cu:absolute cu:inset-x-0 cu:bottom-0 cu:top-[96px] cu:flex cu:flex-col cu:p-[26px] cu:max-[560px]:py-[22px] cu:max-[560px]:px-5 cu:rounded-[6px] cu:rounded-t-[2px]',
  'cu:[background:linear-gradient(178deg,#F9EFDA,#F5E8CE_30%,#EFDFC0)]',
  'cu:shadow-[inset_0_1px_0_rgba(255,250,235,.9),inset_0_2px_0_rgba(110,66,18,.12),inset_0_0_0_1px_rgba(110,66,18,.2),0_-8px_12px_-8px_rgba(60,30,5,.45),0_2px_3px_rgba(60,30,5,.18),0_24px_34px_-22px_rgba(60,30,5,.5)]',
  F_GRAIN,
  'cu:after:absolute cu:after:inset-x-px cu:after:bottom-3 cu:after:h-0 cu:after:border-t cu:after:border-[rgba(110,66,18,.2)] cu:after:shadow-[0_1px_0_rgba(255,250,235,.6)]',
  'cu:origin-bottom cu:[transition:transform_.55s_var(--spring,cubic-bezier(.34,1.56,.64,1))] cu:fine:group-hover:[transform:rotateX(-9deg)] cu:motion-reduce:transition-none',
].join(' ');
// the topper's portrait on the front, left of the rank and name, ringed in the pocket's cream and its hairline (user 2026-12-05, "need to add
// toppers image too"); the placeholder cut-out for everyone for now, as the old card
const F_HEAD = 'cu:relative cu:flex cu:items-center cu:gap-3.5';
const F_FACE = 'cu:shrink-0 cu:relative cu:size-16 cu:max-[560px]:size-14 cu:overflow-hidden cu:rounded-full cu:bg-(--hero-beige) cu:shadow-[0_0_0_3px_#FBF3E2,0_0_0_4px_rgba(110,66,18,.22),0_6px_12px_-6px_rgba(60,30,5,.35)]';
const F_TAG = 'cu:relative cu:block cu:[font:700_12px/1.2_var(--f)] cu:uppercase cu:tracking-[.06em] cu:text-[#E57512]';
const F_NAME = 'cu:relative cu:mt-1.5 cu:mb-0 cu:line-clamp-2 cu:min-[561px]:line-clamp-1 cu:[font:600_22px/1.2_var(--f-title)] cu:tracking-[-.015em] cu:text-[#2A2016] cu:text-pretty';
const F_DESC = 'cu:relative cu:mt-1 cu:mb-0 cu:truncate cu:[font:400_14.5px/1.5_var(--f)] cu:text-[#5A4632]';
// the homepage Free resources card's spacing (user 2026-12-10, "use the same card spacing", after two passes the same day at an even
// 18px and 24px step): the front's 26px padding (22px 20px on phones), the 1.5px dashed rule, 18px from it to the button, 26px under the
// button; the card 318px from 561px (was 298), so the text sits 31px over the rule as on the resource card; 324px on phones (was 312), so a two-line name keeps 18px over the rule (it had 6)
const F_STUB = 'cu:relative cu:mt-auto cu:pt-[18px] cu:[border-top:1.5px_dashed_#C9A98C]';
const Sheet = ({ cls, title, sub }) => (
  <span className={`${F_SHEET} ${cls}`} aria-hidden="true">
    <span className={Q_FRAME} />
    <b className={Q_T}>{title}</b>
    <span className={Q_S}>{sub}</span>
    <span className={Q_ROW}><span>{P.sheet.time}</span><span>{P.sheet.marks}</span></span>
    <span className={Q_SEC}>{P.sheet.section}</span>
    {[1, 2, 3, 4, 5].map(i => <span key={i} className={Q_Q}>{i}.<span className={Q_LINE} /></span>)}
  </span>
);

function SheetCard({ t, featured = false, onMore }) {
  const exam = EXAM[t.x];
  const n = t.sheets.length;
  const papers = SHEET_PAPERS.map(([p]) => p).filter(p => t.sheets.some(s => s.p === p));
  const open = e => onMore(t, 'all', e.currentTarget.closest('article')?.querySelector('button') ?? e.currentTarget);
  return (
    <article className={F_CARD} data-featured={featured ? '' : undefined} onClick={e => { if (!e.target.closest('button')) open(e); }}>
      <span className={F_BACK} aria-hidden="true"><span className={F_BACK_TAB} /></span>
      <span className={F_SHEETS} aria-hidden="true">
        {[F_SHEET_A, F_SHEET_B, F_SHEET_C].map((cls, i) => (
          <Sheet key={i} cls={cls} title={P.sheet.title(exam.label)} sub={papers[i] ? P.sheet.papers[papers[i]] : P.sheet.booklet} />
        ))}
      </span>
      <div className={F_FRONT}>
        <div className={F_HEAD}>
          <span className={F_FACE}><img className={FACE_IMG} src={PORTRAIT} alt="" width="112" height="112" loading="lazy" decoding="async" /></span>
          <div className="cu:min-w-0 cu:flex-1">
            <span className={F_TAG}>AIR {t.r}</span>
            <h3 className={F_NAME}>{t.n}</h3>
            <p className={F_DESC}>{exam.label} · {plural(n, P.copy)}</p>
          </div>
        </div>
        <div className={F_STUB}>
          <Button onDark iconEnd="arrow" aria-haspopup="dialog" ariaLabel={`${P.folder}: ${t.n}, AIR ${t.r}, ${plural(n, P.copy)}`} onClick={open}>{P.folder}</Button>
        </div>
      </div>
    </article>
  );
}

// the AIR 1 folders' row with the /courses featured row's dots under it (user 2026-12-10, "carousel indicator missing", on phones): one dot
// per page of cards in view (CourseFinder.jsx's metrics), the current one following the scroll, a dot scrolling to its page; no dots while
// every card is in view
function FeatRail({ children }) {
  const row = useRef(null);
  const [pos, setPos] = useState({ n: 1, i: 0 });
  const metrics = tr => {
    const cs = getComputedStyle(tr);
    const gap = parseFloat(cs.columnGap) || 0;
    const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    const step = (tr.firstElementChild?.getBoundingClientRect().width || tr.clientWidth) + gap;
    const per = Math.max(1, Math.floor((tr.clientWidth - pad + gap + 1) / step));
    return { page: per * step, n: Math.max(1, Math.ceil(tr.children.length / per)), max: tr.scrollWidth - tr.clientWidth };
  };
  const upd = useCallback(() => {
    const tr = row.current;
    if (!tr) return;
    const { page, n, max } = metrics(tr);
    const i = tr.scrollLeft >= max - 2 ? n - 1 : Math.min(n - 1, Math.max(0, Math.round(tr.scrollLeft / page)));
    setPos(p => (p.n === n && p.i === i ? p : { n, i }));
  }, []);
  useEffect(() => {
    upd();
    window.addEventListener('resize', upd);
    return () => window.removeEventListener('resize', upd);
  }, [upd]);
  const go = i => {
    const tr = row.current;
    if (tr) tr.scrollTo({ left: i * metrics(tr).page, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <>
      <div className="cf-feat__car">
        <div className="cf-feat__grid" ref={row} onScroll={upd} tabIndex={0} role="region" aria-label={P.featured}>{children}</div>
      </div>
      {pos.n > 1 && <div className="cf-feat__dots"><CarouselDots tone="hero" label={P.featured} labels={Array.from({ length: pos.n }, (_, k) => `${P.featured}, ${k + 1} of ${pos.n}`)} active={pos.i} onSelect={go} /></div>}
    </>
  );
}

// the topper's portrait beside the name in the dialog's title, the folder card's exam and paper count under it (user 2026-12-09, "add
// this in modal too"), the folder card's face a size down (user 2026-12-09, "add topper image in the
// modal"; the same placeholder portrait as the cards until the toppers' photos are in the data)
const DLG_FACE = 'cu:shrink-0 cu:relative cu:size-12 cu:overflow-hidden cu:rounded-full cu:bg-(--hero-beige) cu:shadow-[0_0_0_3px_#FBF3E2,0_0_0_4px_rgba(110,66,18,.22)]';

// the page dimmed and blurred behind the open folder (user 2026-12-10, "i need the background a dim and blur now blur is missing"): the
// site's modal backdrop, the Let's talk modal's (talk-modal.jsx: rgba(26,10,2,.42) and a 6px blur), over the shared .dlg's plain dim
// (v25.css, which wins without the !)
// No focus ring on the dialog box itself (user 2026-12-10, "remove the dark orange stroke outline, it appears some times"): it takes focus on
// open so screen readers start inside it, and the site-wide :focus-visible ring (v25.css) drew round it whenever the browser counted that as
// keyboard focus; the close button and the PDF rows keep their own rings
const SHEETS_DLG = 'dlg cu:backdrop:bg-[rgba(26,10,2,.42)]! cu:backdrop:backdrop-blur-[6px] cu:focus-visible:outline-none!';
function SheetsDialog({ open, onClose }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(null);
  const closing = useRef(false);
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg || !open) return;
    setShown(open);
    if (dlg.open) return;
    window.__lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
    dlg.focus({ preventScroll: true });
    if (reduce()) return;
    dlg.animate({ opacity: [0, 1], transform: ['translateY(24px) scale(.97)', 'none'] }, { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
    dlg.animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out', pseudoElement: '::backdrop' });
  }, [open]);

  const close = () => {
    const dlg = ref.current;
    if (!dlg?.open || closing.current) return;
    closing.current = true;
    const done = () => {
      closing.current = false;
      dlg.close();
      document.documentElement.style.overflow = '';
      window.__lenis?.start();
      onClose();
    };
    if (reduce()) { done(); return; }
    const a = dlg.animate({ opacity: [1, 0], transform: ['none', 'translateY(16px) scale(.98)'] }, { duration: 220, easing: 'ease-in', fill: 'forwards' });
    const b = dlg.animate({ opacity: [1, 0] }, { duration: 220, easing: 'ease-in', fill: 'forwards', pseudoElement: '::backdrop' });
    a.onfinish = () => { done(); a.cancel(); b.cancel(); };
  };

  useEffect(() => {
    const dlg = ref.current;
    const x = document.getElementById('sheetsDlgX');
    const cancel = e => { e.preventDefault(); close(); };
    const outside = e => { if (e.target === dlg) close(); };
    dlg?.addEventListener('cancel', cancel);
    dlg?.addEventListener('click', outside);
    x?.addEventListener('click', close);
    return () => { dlg?.removeEventListener('cancel', cancel); dlg?.removeEventListener('click', outside); x?.removeEventListener('click', close); };
  }, []);

  const files = shown ? filesOf(shown.t, shown.paper) : [];
  return (
    <div ref={el => { ref.current = el?.querySelector('dialog') ?? null; }} className="cu:contents">
      <Dialog id="sheetsDlg" className={SHEETS_DLG} titleId="sheetsDlgH" closeId="sheetsDlgX" title={shown ? <span className="cu:flex cu:items-center cu:gap-3.5"><span className={DLG_FACE}><img className="cu:absolute cu:inset-x-0 cu:bottom-0 cu:w-full cu:h-[92%] cu:object-cover cu:object-top" src={PORTRAIT} alt="" width="112" height="112" decoding="async" /></span><span className="cu:min-w-0"><span className={`${F_TAG} cu:mb-1`}>AIR {shown.t.r}</span><span className="cu:block">{shown.t.n}</span><span className="cu:block cu:mt-0.5 cu:truncate cu:[font:400_14.5px/1.5_var(--f)] cu:text-[#5A4632]">{EXAM[shown.t.x].label} · {plural(shown.t.sheets.length, P.copy)}</span></span></span> : ''}
        listClass={`${FILES} ${DLG_FILES}`}>
        {shown && files.map(s => <FileTile key={s.href} s={s} name={shown.t.n} />)}
      </Dialog>
    </div>
  );
}

const keyOf = t => `${t.x}-${t.r}-${t.n}`;
const plural = (n, [one, many]) => `${n} ${n === 1 ? one : many}`;

export default function AnswerSheetsPage() {
  const [exam, setExam] = useState('all');
  const [paper, setPaper] = useState('all');
  const [query, setQuery] = useState('');

  const terms = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const filtering = exam !== 'all' || paper !== 'all' || terms.length > 0;

  const groups = useMemo(() => SHEET_EXAMS.map(e => {
    const items = SHEET_TOPPERS.filter(t => t.x === e.id
      && (exam === 'all' || t.x === exam)
      && (paper === 'all' || t.sheets.some(s => s.p === paper))
      && terms.every(w => t.n.toLowerCase().includes(w) || String(t.r) === w.replace(/^air/, '')));
    const copies = items.reduce((n, t) => n + (paper === 'all' ? t.sheets.length : t.sheets.filter(s => s.p === paper).length), 0);
    return { ...e, items, copies };
  }).filter(g => g.items.length > 0), [exam, paper, terms]);

  const toppers = groups.reduce((n, g) => n + g.items.length, 0);
  const copies = groups.reduce((n, g) => n + g.copies, 0);
  const firsts = SHEET_TOPPERS.filter(t => t.r === 1);
  const clearAll = () => { setExam('all'); setPaper('all'); setQuery(''); };
  const [more, setMore] = useState(null);
  const opener = useRef(null);
  const onMore = useCallback((t, p, el) => { opener.current = el; setMore({ t, paper: p }); }, []);
  const onClose = useCallback(() => { setMore(null); opener.current?.focus({ preventScroll: true }); }, []);

  useEffect(() => {
    import('@/components/ui/accordion').then(m => m.default());
    import('@/components/ui/reason-cards').then(m => m.initReasonDots('sheetsImpRow'));
    const m = location.hash.match(/^#exam=([\w-]+)/);
    if (m && EXAM[m[1]]) setTimeout(() => document.getElementById(`exam-${m[1]}`)?.scrollIntoView({ block: 'start' }), 0);
  }, []);

  return (
    <div id="sheetLibrary">
      <FilterBar query={query} onQuery={setQuery} searchLabel={P.search} count={toppers} noun={P.noun}
        filters={[{ label: P.exam, value: exam, onChange: setExam, items: EXAM_FILTER }, { label: P.paper, value: paper, onChange: setPaper, items: PAPERS }]} />

      {/* rows of folders 40px apart (user 2026-12-10, "the spacing issue in the row of cards"): at the grid's 18px the next folder's tab
          nearly touched the pocket above it, its shadow included; the columns stay 18px apart. Show all's rows the same 40px under the first.
          Their clipping box (.cf-extra__in, hidden so it can ease open) has 40px under the cards, not the shared 14px, so the folders' shadow
          (about 36px deep) is not cut off (user 2026-12-10, "the shadow is clipped"); once open it is pulled 26px back up, so the gap to
          Show fewer stays as it was. Its bottom padding the page's one compact space (its top stays 40px, the filter bar to the count, as on the magazine archives), .65 of --sec-y (user 2026-12-10, "make
          the padding consistent refer the current affairs 2026 study materials page"; was 90px) */}
      <section className="cf-cols cu:grid-cols-[minmax(0,1fr)]! cu:gap-0! cu:pb-[calc(var(--sec-y)*.65)]! cu:[&_.cf-grid]:gap-y-10 cu:[&_.cf-extra\_\_in_.cf-grid]:mt-10! cu:[&_.cf-extra\_\_in_.cf-grid]:pb-10! cu:[&_.cf-extra[data-open]_.cf-extra\_\_in]:-mb-[26px]" aria-label={P.catalogue}>
        <div className="cf-main">
          <p className={STATUS} role="status">{P.showing} {plural(toppers, P.noun)} · {plural(copies, P.copy)}</p>

          {!filtering && firsts.length > 0 && (
            <section className="cf-feat cu:mb-10! cu:max-[560px]:mb-8!" aria-labelledby="sheetsFeatH">
              <h2 id="sheetsFeatH" className="cf-feat__t cf-rise cu:[font-size:clamp(26px,2.8vw,40px)]!">{P.featured}</h2>
              <FeatRail>{firsts.map(t => <SheetCard key={keyOf(t)} t={t} paper="all" featured onMore={onMore} />)}</FeatRail>
            </section>
          )}

          {/* the exam sections 40px apart, 32px on phones (user 2026-12-10, "reduce the spacing between sections": were 56px and 44px), the
              same as the rows of folders; the AIR 1 band the same distance over the first */}
          <div id="sheetGroups" className="cu:[&>.cf-group]:mt-10! cu:max-[560px]:[&>.cf-group]:mt-8!">
            {groups.map(g => (
              <section key={g.id} id={`exam-${g.id}`} className="cf-group" aria-labelledby={`shg-${g.id}`}>
                <header className="cf-group__head cf-rise">
                  <h2 id={`shg-${g.id}`} className="cf-group__t cu:font-medium! cu:[font-size:clamp(26px,2.8vw,40px)]!">{g.label}</h2>
                  <p className="cf-group__sub">{g.exam} · {plural(g.items.length, P.noun)} · {plural(g.copies, P.copy)}</p>
                </header>
                {/* phone dots, one per folder (user 2026-12-10, "in order to show more than 65 cards we need to tweak the carousel indicator"):
                    more than eight dots slide in a window of five on phones, initDotWindows in carousel-dots.jsx */}
                <CardRail items={g.items} getKey={keyOf} noun={P.noun} renderItem={t => <SheetCard t={t} paper={paper} onMore={onMore} />} />
              </section>
            ))}
            {groups.length === 0 && <p className="cf-none">{P.none} <button type="button" className="cf-clear" onClick={clearAll}>{P.clear}</button></p>}
          </div>
        </div>
      </section>
      <SheetsDialog open={more} onClose={onClose} />
    </div>
  );
}
