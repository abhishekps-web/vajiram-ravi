import Tabs, { initTabs } from '@/components/ui/tabs';
import { MAGAZINE_PAGE as P } from '@/lib/data/magazines';
import { BOX, Head } from '@/components/sections/magazine/magazine-ui';

// The archive (user 2026-12-05): every issue, by year. The shared Tabs (sand track, sliding pill) pick the year, opening on the
// latest; each year is a grid of issue cards. A card is one link (cover, month, size) that opens the PDF in a new tab, the only
// action the file host allows (see MAGAZINE_PAGE.read). Search, sort and a grid/list switch were dropped: a year tab over at most
// twelve covers finds any month in one click.

const GRID = 'cu:grid cu:grid-cols-6 cu:gap-x-6 cu:gap-y-9 cu:mt-6 cu:mb-0 cu:p-0 cu:list-none cu:max-[1180px]:grid-cols-4 cu:max-[860px]:grid-cols-3 cu:max-[560px]:grid-cols-2 cu:max-[560px]:gap-x-4 cu:max-[560px]:gap-y-7 cu:[&[hidden]]:hidden!';
const CARD = 'cu:group cu:block cu:no-underline cu:rounded-md cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)';
const FRAME = [
  'cu:relative cu:block cu:overflow-hidden cu:aspect-[480/621] cu:rounded-md cu:bg-[#EADBC4]',
  'cu:shadow-[0_0_0_1px_rgba(45,18,4,.08),0_14px_28px_-22px_rgba(45,18,4,.6)]',
  'cu:[transition:transform_.4s_var(--ease),box-shadow_.4s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:group-hover:[transform:translateY(-4px)] cu:fine:group-hover:shadow-[0_0_0_1px_rgba(45,18,4,.08),0_22px_34px_-22px_rgba(45,18,4,.6)]',
].join(' ');
const BIG = 'cu:shadow-[0_0_0_1px_rgba(255,248,238,.12),0_14px_28px_-18px_rgba(20,6,0,.4)]! cu:fine:group-hover:[transform:translateY(-4px)]';
const BACK = 'cu:shadow-[0_0_0_1px_rgba(255,248,238,.1),0_10px_24px_-16px_rgba(20,6,0,.35)]! cu:[filter:brightness(.82)_saturate(.9)]';

// the drawn cover for an issue whose cover is not in yet: the band's brown, the magazine's name and the month, so the grid keeps its rhythm
function DrawnCover({ issue, name }) {
  const [month, year] = issue.label.split(' ');
  return (
    <span className="cu:absolute cu:inset-0 cu:flex cu:flex-col cu:justify-between cu:p-[9%] cu:bg-[linear-gradient(160deg,#8A300B_0%,#6A2408_60%,#511B06_100%)] cu:text-[#FFF8EE]">
      <span className="cu:[font:700_clamp(9px,.75vw,11px)/1.2_var(--f)] cu:tracking-[.14em] cu:uppercase cu:text-[#FFD48A]">{name}</span>
      <span className="cu:size-2 cu:rotate-45 cu:bg-[#FFD48A]/80" />
      <span className="cu:[font:500_clamp(18px,1.6vw,24px)/1.05_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em]">{month}<br />{year}</span>
    </span>
  );
}

export function IssueCover({ issue, name, eager = false, big = false, back = false }) {
  return (
    <span className={`${FRAME}${big ? ` ${BIG}` : ''}${back ? ` ${BACK}` : ''}`}>
      {issue.cover
        ? <img className="cu:block cu:size-full cu:object-cover cu:object-top" src={issue.cover} alt="" width="480" height="621" loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={big ? 'high' : undefined} />
        : <DrawnCover issue={issue} name={name} />}
    </span>
  );
}

function IssueCard({ it, name, latest, i, eager }) {
  return (
    <li className="rv" style={{ '--d': `${0.04 + (i % 6) * 0.05}s` }}>
      <a className={CARD} href={it.pdf} target="_blank" rel="noopener">
        <span className="cu:relative cu:block">
          <IssueCover issue={it} name={name} eager={eager} />
        </span>
        {/* the cover stays clean (it carries its own logo and art); the latest issue is marked in its caption, a small tag beside
            the month on the warm panel colour (user 2026-12-05: "latest badge is not properly visible", "need a better latest
            badge", "think like a professional"; a badge on the cover fought the cover's logo whatever its colour) */}
        <span className="cu:flex cu:flex-wrap cu:items-center cu:gap-x-2 cu:gap-y-1 cu:mt-3">
          <span className="cu:[font:600_16px/1.3_var(--f)] cu:text-(--ink) cu:[transition:color_.25s_var(--ease)] cu:fine:group-hover:text-(--brand)">{it.label}</span>
          {latest && <span className="cu:inline-flex cu:items-center cu:h-5 cu:px-1.5 cu:rounded cu:bg-[#FDF1E4] cu:shadow-[0_0_0_1px_rgb(194_65_12/.18)] cu:text-(--brand) cu:[font:700_11px/1_var(--f)] cu:tracking-[.08em] cu:uppercase">{P.latestTag}</span>}
        </span>
        <span className="cu:block cu:mt-0.5 cu:[font:400_14px/1.4_var(--f)] cu:text-(--body)">{P.pdf}, {it.mb} MB<span className="cu:sr-only"> ({P.newTab})</span></span>
      </a>
    </li>
  );
}

export default function MagazineArchive({ v }) {
  const latest = v.latest.key;
  return (
    <section id="issues" aria-labelledby="issuesH" className={BOX} data-mag-years>
      <Head id="issuesH" title={v.archive.title} lead={v.archive.lead} />
      <Tabs className="rv cu:mt-6 cu:max-w-full" style={{ '--d': '0.12s' }} label={P.years} items={v.years.map((y) => ({ id: y, label: y, domId: `magT-${y}` }))} />
      {v.years.map((y, n) => (
        <ul key={y} className={GRID} role="tabpanel" id={`magP-${y}`} aria-labelledby={`magT-${y}`} hidden={n > 0 || undefined} data-mag-panel={y}>
          {v.issues.filter((it) => it.year === y).map((it, i) => (
            <IssueCard key={it.key} it={it} name={v.name} latest={it.key === latest} i={i} eager={n === 0 && i < 6} />
          ))}
        </ul>
      ))}
    </section>
  );
}

export function initMagazineArchive() {
  const box = document.querySelector('[data-mag-years]');
  const bar = box && box.querySelector('.tabs');
  if (!bar || bar.dataset.bound) return;
  bar.dataset.bound = '1';
  const panels = [...box.querySelectorAll('[data-mag-panel]')];
  initTabs(bar, {
    onSelect: (id) => {
      const panel = panels.find((p) => p.dataset.magPanel === id);
      panels.forEach((p) => { p.hidden = p !== panel; });
      if (!panel) return;
      // the cards of a hidden year never met the reveal observer: show them, then let them rise in (not under reduced motion)
      panel.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      [...panel.children].forEach((li, i) => {
        li.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: Math.min(i, 6) * 50, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
      });
    },
  });
}
