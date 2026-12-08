// An issue's cover, shared by the hero's cover stack and the archive cards (moved out of magazine-archive.jsx when the archive
// became a client component, user 2026-12-05): the real cover image where there is one, else the drawn summary page.

const FRAME = [
  'cu:relative cu:block cu:overflow-hidden cu:rounded-md cu:bg-[#EADBC4]',
  'cu:shadow-[0_0_0_1px_rgba(45,18,4,.08),0_14px_28px_-22px_rgba(45,18,4,.6)]',
  'cu:[transition:transform_.4s_var(--ease),box-shadow_.4s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:group-hover:[transform:translateY(-4px)] cu:fine:group-hover:shadow-[0_0_0_1px_rgba(45,18,4,.08),0_22px_34px_-22px_rgba(45,18,4,.6)]',
].join(' ');
const BIG = 'cu:shadow-[0_0_0_1px_rgba(255,248,238,.12),0_14px_28px_-18px_rgba(20,6,0,.4)]! cu:fine:group-hover:[transform:translateY(-4px)]';
// the cover's shape: the magazines' 480:621, or A4 for a booklet printed on it (GS Mains Probable, `a4` on its MAGAZINES entry)
const SHAPE = { mag: 'cu:aspect-[480/621]', a4: 'cu:aspect-[480/679]' };
const BACK = 'cu:shadow-[0_0_0_1px_rgba(255,248,238,.1),0_10px_24px_-16px_rgba(20,6,0,.35)]! cu:[filter:brightness(.82)_saturate(.9)]';

// the drawn cover for an issue whose cover is not in yet: the band's brown, the magazine's name and the month, so the grid keeps its rhythm
function DrawnCover({ issue, name }) {
  // the month over the year, or a yearly booklet's part over its year (magazineView's `lines`)
  const [month, year] = issue.lines || issue.label.split(' ');
  return (
    // a cream summary page with a brown header bar, as the Yojana summaries' own first pages are (a white page, a coloured bar,
    // the month at the foot, right, where the fanned covers in the hero still show it), so it stands off the hero's brown band and
    // sits with real covers in the archive (user 2026-12-05, Kurukshetra, whose covers the artifact only drew)
    // its type is sized from the cover's own width (container units), so the cover scales as one drawing, like a cover image: the
    // topic fits the same four lines on a 143px phone cover as on a 200px desktop one
    <span className="cu:@container cu:absolute cu:inset-0 cu:flex cu:flex-col cu:bg-[#FFFBF5]">
      <span className="cu:flex cu:items-center cu:min-h-[18%] cu:px-[9%] cu:py-2 cu:bg-[linear-gradient(160deg,#8A300B_0%,#6A2408_100%)] cu:[font:700_max(8px,5.5cqi)/1.25_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-[#FFD48A]">{name}</span>
      {/* the month's topic, as the real Yojana summary covers print theirs (user 2026-12-05, "instead of keeping it plain") */}
      {issue.topic && (
        <span className="cu:shrink-0 cu:px-[9%] cu:pt-[10%] cu:[font:700_7.5cqi/1.25_var(--f)] cu:tracking-[.02em] cu:uppercase cu:text-(--ink) cu:text-balance cu:line-clamp-4">{issue.topic}</span>
      )}
      <span className="cu:flex cu:flex-1 cu:flex-col cu:items-end cu:justify-end cu:gap-[6cqi] cu:p-[9%] cu:text-right cu:text-(--ink)">
        {/* a video series' cover (The Analyst) carries a play disc in the diamond's place */}
        {issue.play
          ? <span className="cu:grid cu:place-items-center cu:size-[18cqi] cu:rounded-full cu:bg-(--brand) cu:text-white"><svg viewBox="0 0 24 24" className="cu:size-[45%] cu:translate-x-[6%]" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg></span>
          : <span className="cu:size-2 cu:rotate-45 cu:bg-(--brand)" />}
        <span className="cu:[font:500_12cqi/1.05_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em]">{month}{year && <><br />{year}</>}</span>
      </span>
    </span>
  );
}

export function IssueCover({ issue, name, eager = false, big = false, back = false, a4 = false }) {
  return (
    <span className={`${FRAME} ${a4 ? SHAPE.a4 : SHAPE.mag}${big ? ` ${BIG}` : ''}${back ? ` ${BACK}` : ''}`}>
      {issue.cover
        ? <img className="cu:block cu:size-full cu:object-cover cu:object-top" src={issue.cover} alt="" width="480" height={a4 ? 679 : 621} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={big ? 'high' : undefined} />
        : <DrawnCover issue={issue} name={name} />}
    </span>
  );
}
