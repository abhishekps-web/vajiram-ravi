import ReasonCards from '@/components/ui/reason-cards';
import SectionWrapper from '@/components/ui/section-wrapper';
import { GS_BOOKS_INSIDE as W } from '@/lib/data/gs-postal-books';
import '@/app/tailwind-sections.css';

const ICONS = {
  subject: <><path d="M8 40V10a3 3 0 0 1 3-3h7v33" /><path d="M18 7h9v33h-9" /><path d="m30 12 7-2 6 28-7 2Z" /><path d="M5 40h38" /></>,
  expert: <><path d="m30 6 12 12-20 20-12 2 2-12Z" /><path d="m26 10 12 12" /><path d="m10 38 9-9" /><circle cx="21" cy="27" r="2.5" /></>,
  simple: <><path d="M24 6a12 12 0 0 0-7 21.7V33h14v-5.3A12 12 0 0 0 24 6Z" /><path d="M18 38h12" /><path d="M20 43h8" /><path d="M24 15v9m-4.5-4.5h9" /></>,
  visual: <><circle cx="24" cy="24" r="6" /><circle cx="8" cy="10" r="4" /><circle cx="40" cy="10" r="4" /><circle cx="8" cy="38" r="4" /><circle cx="40" cy="38" r="4" /><path d="m11 13 8 6m18-6-8 6m-18 16 8-6m18 6-8-6" /></>,
  pyq: <><path d="M12 4h17l9 9v31H12Z" /><path d="M29 4v9h9" /><path d="M20 22a5 5 0 1 1 7 4.6c-1.6.7-2 1.6-2 3.4" /><path d="M25 36v.5" /></>,
  update: <><path d="M40 18A17 17 0 0 0 9 15" /><path d="M8 6v9h9" /><path d="M8 30a17 17 0 0 0 31 3" /><path d="M40 42v-9h-9" /></>,
  exams: <><path d="M6 18 24 7l18 11Z" /><path d="M10 22v14m9-14v14m10-14v14m9-14v14" /><path d="M5 40h38" /><path d="M4 44h40" /></>,
};

// **bold** and [text](href) in the official copy: bold in ink, links brand and underlined, opening the official site in a new tab
const LINK = 'cu:text-(--brand) cu:underline cu:decoration-[rgba(194,65,12,.35)] cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:hover:decoration-(--brand) cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
function rich(s) {
  return s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).filter(Boolean).map((t, i) => {
    if (t.startsWith('**')) return <b key={i} className="cu:font-semibold cu:text-(--ink,#1E1A17)">{t.slice(2, -2)}</b>;
    const m = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <a key={i} className={LINK} href={m[2]} target="_blank" rel="noopener">{m[1]}<span className="vh"> (opens in a new tab)</span></a>;
    return t;
  });
}
const PARA = 'rv cu:m-0 cu:text-center cu:text-pretty cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body,#4A4A4A) cu:max-[640px]:text-left';

const TITLE = 'h2 h2--sec rv cu:mt-0! cu:text-center! cu:mx-auto! cu:max-w-none! cu:text-balance';

// The official "Benefits of UPSC General Studies Books" (user 2026-12-09, "these section is missing … add this too"): the title, the
// official opening paragraph and the benefits' lead, the seven benefits as the reason cards, then the official closing line. Was "What’s
// in every book", our six-card rewrite of the same points. Copy: GS_BOOKS_INSIDE, verbatim.
export function GsBooksInside() {
  return (
    <SectionWrapper id="inside" labelledBy="gsbInsideH" compact className="cu:bg-[#FFFAF3]">
      <h2 id="gsbInsideH" className={`${TITLE} cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title)]! cu:tracking-[-.01em]! cu:max-[640px]:text-left!`} style={{ '--d': '.12s' }}>{W.title}</h2>
      <div className="cu:mt-(--hd-in-sm) cu:max-w-[820px] cu:mx-auto cu:grid cu:gap-4">
        {W.paras.map((p, i) => <p key={i} className={PARA} style={{ '--d': `${0.18 + i * 0.06}s` }}>{rich(p)}</p>)}
      </div>
      {/* seven cards: four, then three centred, from 1181px; two by two (the last centred) from 641px; a swipe row on phones */}
      <div className="rv cu:mt-(--hd-gap) cu:max-[640px]:mt-[calc(var(--hd-gap)+14px)] cu:[&_h3]:text-[18px]!" style={{ '--d': '.24s' }}>
        <ReasonCards id="gsbInsideCards" items={W.points} icons={ICONS} dotsLabel={W.dots}
          className="cu:min-[641px]:flex! cu:min-[641px]:flex-wrap cu:min-[641px]:justify-center cu:min-[641px]:[&>li]:w-[calc((100%_-_var(--card-gap))/2)] cu:min-[1181px]:[&>li]:w-[calc((100%_-_3*var(--card-gap))/4)]" />
      </div>
      <p className={`${PARA} cu:mt-(--hd-gap) cu:max-w-[820px] cu:mx-auto`} style={{ '--d': '.3s' }}>{rich(W.closing)}</p>
    </SectionWrapper>
  );
}
