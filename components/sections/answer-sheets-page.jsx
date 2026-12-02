'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import FilterBar from '@/components/ui/filter-bar';
import CardRail from '@/components/ui/card-rail';
import Dialog from '@/components/ui/dialog';
import { SHEET_TOPPERS, SHEET_EXAMS, SHEETS_PAGE as P, PAPERS, EXAM_FILTER, SHEET_PAPERS, SHEET_SINGLE } from '@/lib/data/answer-sheets';

const PORTRAIT = '/assets/img/toppers/portrait/placeholder-topper.webp';
const EXAM = Object.fromEntries(SHEET_EXAMS.map(e => [e.id, e]));

const PDF = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M7 21h10a2 2 0 0 0 2-2V9.4a1 1 0 0 0-.3-.7l-4.4-4.4a1 1 0 0 0-.7-.3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2z" />
    <path d="M13 3v6h6" />
  </svg>
);

const STACK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M9 17h9a2 2 0 0 0 2-2V7.4a1 1 0 0 0-.3-.7l-3.4-3.4a1 1 0 0 0-.7-.3H9a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" />
    <path d="M4 8v11a2 2 0 0 0 2 2h9" />
  </svg>
);

const SLOTS = 4;
const CARD = 'cf-card cu:gap-3 cu:pb-3!';
const HEAD = 'cu:flex cu:items-center cu:gap-3.5 cu:px-1 cu:pt-1';
const FACE = [
  'cu:shrink-0 cu:relative cu:size-14 cu:overflow-hidden cu:rounded-full cu:bg-(--hero-beige)',
  'cu:shadow-[0_0_0_3px_#fff,0_0_0_4px_rgba(194,65,12,.16)]',
].join(' ');
const FACE_IMG = 'cu:absolute cu:inset-x-0 cu:bottom-0 cu:w-full cu:h-[92%] cu:object-cover cu:object-top cu:[transition:transform_.7s_var(--ease)] cu:fine:group-hover:[transform:scale(1.06)] cu:motion-reduce:transition-none';
const WHO = 'cu:min-w-0 cu:flex-1 cu:flex cu:flex-col cu:justify-center cu:min-h-[70px] cu:max-[560px]:min-h-[88px]';
const NAME = 'cu:m-0 cu:line-clamp-2 cu:[font:500_20px/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--ink) cu:text-pretty';
const META = 'cu:mt-1 cu:mb-0 cu:truncate cu:max-[560px]:whitespace-normal cu:max-[560px]:line-clamp-2 cu:[font:500_13.5px/1.35_var(--f)] cu:text-(--muted)';
const RANK = 'tab__n cu:shrink-0 cu:self-start cu:whitespace-nowrap cu:px-2.5! cu:py-[5px]! cu:tracking-[.04em]';
const RANK_TINT = 'cu:bg-[rgba(194,65,12,.1)]! cu:text-(--brand)!';
const COUNT = 'cu:mt-auto cu:-mb-1 cu:flex cu:justify-between cu:items-baseline cu:gap-3 cu:pt-3 cu:[border-top:1px_solid_rgba(45,18,4,.08)] cu:m-0 cu:px-1 cu:[font:600_11.5px/1.2_var(--f)] cu:uppercase cu:tracking-[.08em] cu:text-[#8A776A]';
const FILES = 'cu:grid cu:grid-cols-2 cu:gap-1.5 cu:m-0 cu:p-0 cu:list-none';
const SLOT_ROWS = 'cu:grid-rows-[repeat(2,1fr)]';
const DLG_FILES = 'cu:p-5! cu:pt-4! cu:max-[560px]:grid-cols-1';
const MORE_TILE = 'cu:w-full cu:text-left cu:cursor-pointer cu:font-[inherit] cu:bg-[rgba(194,65,12,.08)]! cu:shadow-none! cu:fine:hover:bg-[rgba(194,65,12,.14)]! cu:[&_b]:text-(--brand)! cu:[&>span:first-child]:bg-white! cu:[&>span:first-child]:text-(--brand)!';
const FILE = [
  'cu:group/file cu:relative cu:z-[2] cu:grid cu:grid-cols-[32px_minmax(0,1fr)_auto] cu:items-center cu:gap-2.5 cu:h-full cu:p-2 cu:pr-2.5 cu:rounded-lg cu:no-underline cu:border-0 cu:max-[560px]:grid-cols-[28px_minmax(0,1fr)] cu:max-[560px]:gap-1.5 cu:max-[560px]:px-1.5',
  'cu:bg-[#FAF5EE] cu:[transition:background-color_.25s_var(--ease),box-shadow_.3s_var(--ease),transform_.3s_var(--ease)]',
  'cu:fine:hover:bg-white cu:fine:hover:shadow-[0_0_0_1px_rgba(194,65,12,.28),0_10px_18px_-12px_rgba(122,42,10,.45)] cu:fine:hover:[transform:translateY(-2px)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:motion-reduce:transition-none',
].join(' ');
const FILE_IC = 'cu:grid cu:place-items-center cu:size-8 cu:max-[560px]:size-7 cu:rounded-md cu:bg-white cu:text-[#9A6B4F] cu:shadow-[0_1px_2px_rgba(45,18,4,.06)] cu:[&_svg]:size-4 cu:[transition:background-color_.25s_var(--ease),color_.25s_var(--ease)] cu:fine:group-hover/file:bg-(--brand) cu:fine:group-hover/file:text-white';
const FILE_T = 'cu:block cu:[font:600_14px/1.25_var(--f)] cu:text-(--ink) cu:truncate';
const FILE_S = 'cu:block cu:mt-0.5 cu:[font:500_12.5px/1.25_var(--f)] cu:text-(--muted) cu:truncate cu:max-[560px]:[font-size:11.5px]';
const FILE_GO = 'cu:size-[14px] cu:text-[#B9A595] cu:[transition:color_.25s_var(--ease),transform_.3s_var(--ease)] cu:fine:group-hover/file:text-(--brand) cu:fine:group-hover/file:[transform:translate(2px,-2px)] cu:max-[560px]:hidden';
const GO = <svg className={FILE_GO} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M5 11 11 5M6 5h5v5" /></svg>;
const copyLabel = s => (s.t.includes(' · ') ? s.t.split(' · ').slice(1).join(' · ') : SHEET_SINGLE);const STATUS = 'cf-rise cu:mt-0 cu:mb-6 cu:[font:500_15px/1.4_var(--f)] cu:text-(--body)';

const filesOf = (t, paper) => SHEET_PAPERS.filter(([p]) => paper === 'all' || p === paper)
  .flatMap(([p, label]) => t.sheets.filter(s => s.p === p).map(s => ({ ...s, label })));

// the copies a card shows: one per paper first, so the preview covers as many papers as it can
const preview = (files, n) => {
  const seen = new Set();
  const firsts = files.filter(s => !seen.has(s.p) && seen.add(s.p));
  return [...firsts, ...files.filter(s => !firsts.includes(s))].slice(0, n);
};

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

function SheetCard({ t, paper, featured = false, onMore }) {
  const files = filesOf(t, paper);
  const over = files.length > SLOTS;
  const shown = over ? preview(files, SLOTS - 1) : files;
  const exam = EXAM[t.x];
  return (
    <article className={`${CARD} cu:group`} data-featured={featured ? '' : undefined}>
      <header className={HEAD}>
        <span className={FACE}><img className={FACE_IMG} src={PORTRAIT} alt="" width="112" height="112" loading="lazy" decoding="async" /></span>
        <div className={WHO}>
          <h3 className={NAME}>{t.n}</h3>
          <p className={META} title={`${exam.label} · ${t.prog}`}>{exam.label} · {t.prog}</p>
        </div>
        <span className={`${RANK} ${RANK_TINT}`} aria-label={P.rank(t.r)}>AIR {t.r}</span>
      </header>
      <p className={COUNT}><span>{P.tray}</span><span>{plural(files.length, P.copy)}</span></p>
      <ul className={`${FILES} ${SLOT_ROWS}`}>
        {shown.map(s => <FileTile key={s.href} s={s} name={t.n} />)}
        {over && (
          <li>
            <button type="button" className={`${FILE} ${MORE_TILE}`} aria-label={P.moreLabel(files.length, t.n)} aria-haspopup="dialog"
              onClick={e => onMore(t, paper, e.currentTarget)}>
              <span className={FILE_IC} aria-hidden="true">{STACK}</span>
              <span className="cu:min-w-0"><b className={FILE_T}>{P.more(files.length - shown.length)}</b><span className={FILE_S}>{P.moreSub(files.length)}</span></span>
              {GO}
            </button>
          </li>
        )}
      </ul>
    </article>
  );
}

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
      <Dialog id="sheetsDlg" titleId="sheetsDlgH" closeId="sheetsDlgX" title={shown ? P.allTitle(shown.t.n, shown.t.r) : ''}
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
    import('@/components/ui/reason-cards').then(m => m.initReasonDots('sheetsWhyCards'));
    const m = location.hash.match(/^#exam=([\w-]+)/);
    if (m && EXAM[m[1]]) setTimeout(() => document.getElementById(`exam-${m[1]}`)?.scrollIntoView({ block: 'start' }), 0);
  }, []);

  return (
    <div id="sheetLibrary">
      <FilterBar query={query} onQuery={setQuery} searchLabel={P.search} count={toppers} noun={P.noun}
        filters={[{ label: P.exam, value: exam, onChange: setExam, items: EXAM_FILTER }, { label: P.paper, value: paper, onChange: setPaper, items: PAPERS }]} />

      <section className="cf-cols cu:grid-cols-[minmax(0,1fr)]! cu:gap-0!" aria-label={P.catalogue}>
        <div className="cf-main">
          <p className={STATUS} role="status">{P.showing} {plural(toppers, P.noun)} · {plural(copies, P.copy)}</p>

          {!filtering && firsts.length > 0 && (
            <section className="cf-feat" aria-labelledby="sheetsFeatH">
              <h2 id="sheetsFeatH" className="cf-feat__t cf-rise">{P.featured}</h2>
              <div className="cf-feat__car">
                <div className="cf-feat__grid" tabIndex={0} role="region" aria-label={P.featured}>
                  {firsts.map(t => <SheetCard key={keyOf(t)} t={t} paper="all" featured onMore={onMore} />)}
                </div>
              </div>
            </section>
          )}

          <div id="sheetGroups">
            {groups.map(g => (
              <section key={g.id} id={`exam-${g.id}`} className="cf-group" aria-labelledby={`shg-${g.id}`}>
                <header className="cf-group__head cf-rise">
                  <h2 id={`shg-${g.id}`} className="cf-group__t">{g.label}</h2>
                  <p className="cf-group__sub">{g.exam} · {plural(g.items.length, P.noun)} · {plural(g.copies, P.copy)}</p>
                </header>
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
