import Button from '@/components/ui/button';
import PageHero from '@/components/ui/page-hero';
import { T_H2, T_CAPS, T_BODY } from '@/components/ui/type';
import { MAGAZINE_PAGE as P } from '@/lib/data/magazines';
import { IssueCover } from '@/components/sections/magazine/magazine-cover';
import { DOWNLOAD_I, SHARE_I, fileName } from '@/components/sections/magazine/magazine-actions';

// The hero is the study-material pages' own (user 2026-12-05, "we followed the same course detail pattern in the magazine pages, it
// is not good for this, we need a separate feel in the hero"): the shared PageHero that /answer-sheets, /upsc-study-materials/infographics and
// /gs-postal-books open with (the beige ground, the monuments at the sides, breadcrumb, title and lede centred), so the magazines
// read as study materials, not as a course. The latest issue follows as a publisher's "current issue" card hung over the hero's
// edge: the cover with the next two issues fanned behind it, the official intro, the one action, and the three figures.

export const CHEVRON = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>;
export const BACK_T = 'cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:group-hover:[background-size:100%_1px] cu:group-focus-visible:[background-size:100%_1px]';
// the latest cover centred, the previous issue peeking out on its right and the one before on its left (user 2026-12-05, "align
// it in the middle, instead of showing the back books at the right, show one at the right and one at the left"); they spread a
// little on hover
const STACK_R = 'cu:[transform:translateX(25%)_rotate(4deg)] cu:fine:group-hover:[transform:translateX(29%)_rotate(5deg)]';
const STACK_L = 'cu:[transform:translateX(-25%)_rotate(-4deg)] cu:fine:group-hover:[transform:translateX(-29%)_rotate(-5deg)]';
// the course fee card's paper (white, the #EADBC4 hairline, its light shadow), three columns: cover, copy, figures
const CARD = [
  'cu:grid cu:grid-cols-[300px_minmax(0,1fr)_220px] cu:gap-x-12 cu:items-center cu:p-8 cu:pr-10 cu:rounded-(--r-card) cu:bg-white',
  'cu:border cu:border-solid cu:border-[#EADBC4] cu:shadow-[0_14px_32px_-22px_rgba(45,18,4,.22)]',
  'cu:max-[1100px]:grid-cols-[200px_minmax(0,1fr)] cu:max-[1100px]:gap-x-8 cu:max-[760px]:grid-cols-[minmax(0,1fr)] cu:max-[760px]:p-6 cu:max-[640px]:px-5',
].join(' ');
const FIGS = [
  'cu:m-0 cu:p-0 cu:list-none cu:self-stretch cu:flex cu:flex-col cu:justify-center cu:pl-10 cu:border-0 cu:border-l cu:border-solid cu:border-[#EADBC4]',
  // below 1101px a row of three across the card's foot, two by two on phones
  'cu:max-[1100px]:col-span-2 cu:max-[1100px]:grid cu:max-[1100px]:grid-cols-3 cu:max-[1100px]:mt-7 cu:max-[1100px]:pt-6 cu:max-[1100px]:pl-0 cu:max-[1100px]:border-l-0 cu:max-[1100px]:border-t',
  'cu:max-[760px]:col-span-1 cu:max-[640px]:grid-cols-2 cu:max-[640px]:gap-y-5',
].join(' ');
const FIG = [
  'cu:min-w-0 cu:py-4 cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4] cu:first:border-t-0 cu:first:pt-0 cu:last:pb-0',
  'cu:max-[1100px]:py-0 cu:max-[1100px]:border-t-0 cu:max-[1100px]:px-6 cu:max-[1100px]:border-l cu:max-[1100px]:first:pl-0 cu:max-[1100px]:first:border-l-0',
  'cu:max-[640px]:pl-0 cu:max-[640px]:pr-4 cu:max-[640px]:border-l-0 cu:max-[640px]:even:pl-5 cu:max-[640px]:even:pr-0 cu:max-[640px]:even:border-l',
].join(' ');

// A yearly booklet in parts (GS Mains Probable, user 2026-12-07): the latest edition is two files, so in place of the one Read button
// each part is a card, side by side once the column has room for both (container queries: 560px and wider; from 440 to 559px, as
// at 1101 to 1365px wide, each a compact row, its text left and its buttons right; stacked below 440px, phones): the course fee
// card's plan cards (fee-card.jsx: 12px corners, the 1.5px warm border; on the paler warm tint, not white, so they stand off the
// white hero card; no radio and no hover, they are not choices), each the part and its size, what it holds (as its cover prints
// it, `partNotes`) and, at its foot, Read and the archive card's download and share icon buttons (magazine-actions.jsx). Read is
// primary in both, the parts being equal (user 2026-12-07, "this part 1 and part 2 designs can be better": they were two hairline
// rows of a name and a size, two identical buttons stacked, with nothing to tell the parts apart).
function PartRows({ v }) {
  return (
    <div className="cu:@container cu:mt-5">
      <ul className="cu:grid cu:grid-cols-1 cu:gap-3 cu:m-0 cu:p-0 cu:list-none cu:@min-[560px]:grid-cols-2">
        {v.parts.map((it) => (
          <li key={it.key} className="cu:flex cu:flex-col cu:min-w-0 cu:px-4 cu:py-3.5 cu:@min-[440px]:@max-[559px]:flex-row cu:@min-[440px]:@max-[559px]:items-center cu:@min-[440px]:@max-[559px]:gap-5 cu:rounded-xl cu:bg-[#FFFAF6] cu:border-[1.5px] cu:border-solid cu:border-[rgba(45,18,4,.14)]">
            <span className="cu:block cu:min-w-0 cu:flex-1">
              <span className="cu:flex cu:items-baseline cu:justify-between cu:gap-3">
                <b className="cu:[font:600_17px/1.3_var(--f)] cu:text-(--ink)">{it.part ? P.part(it.part) : it.label}</b>
                <span className="cu:whitespace-nowrap cu:[font:400_14px/1.4_var(--f)] cu:text-(--body)">{P.pdf}, {it.mb} MB</span>
              </span>
              {it.note && <span className={`cu:block cu:mt-1 cu:text-pretty ${T_BODY}`}>{it.note}</span>}
            </span>
            {/* on phones the button sheet makes an arrow CTA full width; the row spans the card so Read fills what the icons leave */}
            <span className="cu:flex cu:shrink-0 cu:items-center cu:gap-2 cu:mt-auto cu:pt-3 cu:@min-[440px]:@max-[559px]:mt-0 cu:@min-[440px]:@max-[559px]:pt-0">
              <Button href={it.pdf} target="_blank" size="sm" iconEnd="arrow" ariaLabel={`${P.readPart(it.label)}, ${P.pdf} ${it.mb} MB (${P.newTab})`}>{P.readShort}</Button>
              <Button variant="outline" size="sm" shadow={false} iconOnly iconStart={DOWNLOAD_I} ariaLabel={P.downloadLabel(it.label, it.mb)} title={P.download}
                className="cu:[--btn-bg:#fff]" data-mag-dl={it.pdf} data-mag-file={fileName(v.coverName, it.label)} />
              <Button variant="outline" size="sm" shadow={false} iconOnly iconStart={SHARE_I} ariaLabel={P.share(it.label)} title={P.share(it.label)}
                className="cu:[--btn-bg:#fff]" data-mag-share={it.key} data-mag-title={`${v.coverName}, ${it.label}`} data-mag-copied={P.copied} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MagazineHero({ v }) {
  const L = v.latest;
  const month = L.label.split(' ')[0];
  // h1: [before, accent] reads "before: accent" (The Recitals); [before, accent, after] reads as written ("Yojana Magazine Summary
  // PDF for UPSC"); the accent in the brand colour, as on the beige grounds elsewhere
  const [t1, t2, t3] = v.h1;
  const title = <>{t3 === undefined ? <>{t1}: </> : t1}<span className="cu:text-(--brand)">{t2}</span>{t3}</>;
  return (
    <>
      <PageHero id="magHero" crumbs={[['/', P.home], [null, P.crumb], [null, v.name]]} title={title} inner="cu:pb-14 cu:max-[760px]:pb-10">{v.lede}</PageHero>

      <div className="cu:relative cu:z-1 cu:-mt-14 cu:px-(--px) cu:max-[760px]:-mt-10">
        <article className={`rv ${CARD}`} aria-labelledby="magLatestH" style={{ '--d': '0.24s' }}>
          {/* the latest cover, the next two issues fanned behind it (a new one every month, a series); decorative, the button is the link */}
          <a href={L.pdf} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" className="cu:group cu:relative cu:block cu:self-start cu:max-[760px]:hidden">
            <span className="cu:relative cu:block cu:w-[62%] cu:mx-auto">
              {v.issues.slice(1, 3).map((it, k) => (
                <span key={it.key} className={`cu:absolute cu:inset-0 cu:origin-bottom cu:[transition:transform_.5s_var(--spring,ease)] cu:motion-reduce:transition-none ${k ? STACK_L : STACK_R}`}>
                  <IssueCover issue={it} name={v.coverName} back a4={v.a4} />
                </span>
              ))}
              <span className="cu:relative cu:block">
                <IssueCover issue={L} name={v.coverName} eager big a4={v.a4} />
              </span>
            </span>
          </a>

          <div className="cu:min-w-0">
            <p className={`cu:m-0 ${T_CAPS}`}>{v.tag || `${P.latestTag} ${v.unit}`}</p>
            <h2 id="magLatestH" className={`cu:mt-2 cu:mb-0 ${T_H2}`}>{v.edition || L.label}</h2>
            {/* the official intro (verbatim), the first two lines shown and the rest behind Read more (the team's Figma hero;
                user 2026-12-05, "follow this exact IA"); `initMagazineIntro` toggles `data-open` */}
            {v.intro?.length > 0 && (
              <div id="magIntro" data-mag-intro="" className="cu:group/intro cu:mt-(--hd-in)">
                {v.intro.map((p, i) => (
                  <p key={i} className={`${i ? 'cu:hidden cu:mt-3 cu:group-data-[open]/intro:block' : 'cu:m-0 cu:line-clamp-2 cu:group-data-[open]/intro:line-clamp-none'} cu:mb-0 ${T_BODY}`}>{p}</p>
                ))}
                <button type="button" data-mag-intro-btn="" data-more={P.more} data-less={P.less} aria-expanded="false" aria-controls="magIntro" className="cu:group cu:mt-1 cu:inline-flex cu:min-h-7 cu:items-center cu:gap-1 cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:600_14px/20px_var(--f)] cu:text-(--brand) cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand) cu:[&_svg]:size-4 cu:[&_svg]:transition-transform cu:[&_svg]:duration-300 cu:group-data-[open]/intro:[&_svg]:rotate-180">
                  <span className={BACK_T}>{P.more}</span>{CHEVRON}
                </button>
              </div>
            )}
            {/* Read (the primary action), Download and Share, as each archive card has them (user 2026-12-05, after the team's
                Figma); the size stays in Read's accessible name; magazine-actions.jsx runs the two buttons */}
            {v.edition ? <PartRows v={v} /> : (
            <div className="cu:flex cu:flex-wrap cu:items-center cu:gap-3 cu:mt-6">
              <Button href={L.pdf} target="_blank" iconEnd="arrow" ariaLabel={`${P.read(month, v.unit)}, ${P.pdf} ${L.mb} MB (${P.newTab})`}>{P.read(month, v.unit)}</Button>
              <Button variant="outline" shadow={false} iconStart={DOWNLOAD_I} ariaLabel={P.downloadLabel(L.label, L.mb)} data-mag-dl={L.pdf} data-mag-file={fileName(v.coverName, L.label)}>{P.download}</Button>
              <Button variant="outline" shadow={false} iconOnly iconStart={SHARE_I} ariaLabel={P.share(L.label)} title={P.share(L.label)} data-mag-share={L.key} data-mag-title={`${v.coverName}, ${L.label}`} data-mag-copied={P.copied} />
            </div>
            )}
          </div>

          <ul className={FIGS}>
            {v.strip.map(([k, val]) => (
              <li key={k} className={FIG}>
                {/* the course overview figures' pair (30px serif over a 14.5px warm-grey label; 24px on phones), larger than the
                    Why monthly strip's 24px (user 2026-12-05, "increase the size") */}
                <span className="cu:block cu:[font:500_14.5px/1.4_var(--f)] cu:text-[#6B5A4E]">{k}</span>
                <b className="cu:block cu:mt-1.5 cu:whitespace-nowrap cu:[font:500_30px/1.1_var(--f-title,Georgia),serif] cu:tracking-[-.02em] cu:text-(--ink) cu:max-[640px]:text-[24px]">{val}</b>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </>
  );
}

// Read more / Show less on the hero intro; binds once per box
export function initMagazineIntro() {
  document.querySelectorAll('[data-mag-intro]').forEach((box) => {
    if (box.dataset.bound) return;
    box.dataset.bound = '1';
    const btn = box.querySelector('[data-mag-intro-btn]');
    const label = btn?.querySelector('span');
    if (!btn || !label) return;
    // a photograph beside the text (Why monthly) keeps the height it had closed, so opening the rest does not stretch it
    const hold = box.closest('section')?.querySelector('[data-rm-hold]');
    btn.addEventListener('click', () => {
      const open = !box.hasAttribute('data-open');
      if (hold) {
        if (open) { hold.style.height = hold.offsetHeight + 'px'; hold.setAttribute('data-held', ''); }
        else { hold.style.height = ''; hold.removeAttribute('data-held'); }
      }
      box.toggleAttribute('data-open', open);
      btn.setAttribute('aria-expanded', String(open));
      label.textContent = open ? btn.dataset.less : btn.dataset.more;
    });
  });
}
