'use client';
import { useEffect, useMemo, useState } from 'react';
import FilterBar from '@/components/ui/filter-bar';
import Button from '@/components/ui/button';
import { MAGAZINE_PAGE as P } from '@/lib/data/magazines';
import { BOX, Head } from '@/components/sections/magazine/magazine-ui';
import { IssueCover } from '@/components/sections/magazine/magazine-cover';
import { READ_I, DOWNLOAD_I, SHARE_I, issueHash, fileName } from '@/components/sections/magazine/magazine-actions';

// The archive (user 2026-12-05, "I am still not seeing download, share and view options, and I am not able to see the filtering
// and sorting options"; replaces the year tabs and one-link cards): after the team's Figma archive, built from the site's own
// pieces. The shared FilterBar of /courses and /answer-sheets (sticky dropdowns, the phone filter sheet), without its search box
// (user 2026-12-05, "we don't need a typed search, maybe a month dropdown": every issue is a month, so two pickers find any one in
// two taps and nothing can be mistyped): Year (All years or one), Month (All months or one; with All years it lists that month in
// every year) and Sort (newest or oldest first; its default is the bar's "all", so Clear filters puts it back). A status line counts what shows; 20 cards at a time, then Show more. Each card is the Figma's: the cover,
// the month and size, a hairline, then Read and the download and share icon buttons (magazine-actions.jsx); the cover repeats Read
// for the pointer but is out of the tab order, as the infographics cards' cover is. The Figma's grid / list switch is left out.

const PAGE = 20;
const GRID = 'cu:grid cu:grid-cols-5 cu:gap-6 cu:m-0 cu:p-0 cu:list-none cu:max-[1180px]:grid-cols-4 cu:max-[860px]:grid-cols-3 cu:max-[560px]:grid-cols-2 cu:max-[560px]:gap-3';
// the fee card's paper (white, the #EADBC4 hairline), a soft brand ring while a shared link has just brought you to it
const CARD = 'cu:relative cu:flex cu:flex-col cu:h-full cu:p-3 cu:rounded-(--r-card) cu:bg-white cu:border cu:border-solid cu:border-[#EADBC4] cu:shadow-[0_10px_24px_-22px_rgba(45,18,4,.35)] cu:[transition:box-shadow_.6s_var(--ease)] cu:data-[flash]:shadow-[0_0_0_3px_rgb(194_65_12/.35)] cu:max-[560px]:p-2';
const STATUS = 'cu:mt-5 cu:mb-5 cu:[font:400_var(--small-fs)/var(--small-lh)_var(--f)] cu:text-(--body)';
const ICON_BTN = 'cu:[--btn-bg:#fff]';
// Read keeps its label from 561px; on two-up phone cards it is the eye alone, so the three buttons fit a 150px card
// (the button sheet's own width, padding and gap beat a plain utility, hence the `!`; String.raw keeps the `\_` escapes in the
// class name the browser gets, as a JSX attribute string would, so it matches the rule Tailwind builds from this source)
const READ_BTN = String.raw`cu:max-[560px]:w-(--btn-h)! cu:max-[560px]:px-0! cu:max-[560px]:gap-0! cu:max-[560px]:justify-center cu:max-[560px]:[&_.btn\_\_label]:hidden!`;
// the latest: a soft pill laid over the cover's top left corner (user 2026-12-07, "make it overlay the image", after it sat above
// the cover, which pushed that card's cover down; the earlier "no UI over cover art" rule gives way here) (user 2026-12-07, "I need
// something like this for the latest tag", a task card's "High" priority pill: a pale tint, an icon and the word in one colour,
// rounded): brand on #FFF1E6 (5.2:1, AA for 13px 600 text; the pill is opaque, so the art behind never touches the text), a small
// sparkle for "new". On a pale cover the tint alone hardly parts from the art (about 1.1:1 on white), so the pill takes a brand
// hairline and a soft dark shadow to hold its edge on any cover (user: "if there is an accessibility issue then make the colour
// adjustment"). It replaced, the same day, a brand caps label (chosen from three previews), which itself replaced the fee card's
// "Current selection" pill on the top edge with a brand ring (user 2026-12-05), read as a selected card.
const LATEST_LBL = 'cu:absolute cu:top-2 cu:left-2 cu:z-1 cu:inline-flex cu:items-center cu:gap-1.5 cu:h-7 cu:px-2.5 cu:rounded-full cu:bg-[#FFF1E6] cu:border cu:border-solid cu:border-[rgb(194_65_12/.28)] cu:shadow-[0_2px_8px_-2px_rgba(45,18,4,.35)] cu:text-(--brand) cu:[font:600_13px/1_var(--f)] cu:[&>svg]:size-3.5 cu:max-[560px]:top-1.5 cu:max-[560px]:left-1.5 cu:max-[560px]:h-6 cu:max-[560px]:px-2 cu:max-[560px]:gap-1 cu:max-[560px]:[font:600_12px/1_var(--f)] cu:max-[560px]:[&>svg]:size-3';
const SPARK = <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2.5c.5 4.6 2.4 6.9 7 7.5-4.6.6-6.5 2.9-7 7.5-.5-4.6-2.4-6.9-7-7.5 4.6-.6 6.5-2.9 7-7.5Z" /><path d="M19 15.5c.25 1.9 1 2.75 2.75 3-1.75.25-2.5 1.1-2.75 3-.25-1.9-1-2.75-2.75-3 1.75-.25 2.5-1.1 2.75-3Z" /></svg>;

function IssueCard({ it, name, unit, latest, flash, i, a4 }) {
  const read = `${P.read(it.label, unit)}, ${P.pdf} ${it.mb} MB (${P.newTab})`;
  return (
    <li id={issueHash(it.key)} className="cu:scroll-mt-[calc(var(--cf-top)+var(--cf-bar-h)+24px)]" style={{ '--d': `${0.04 + (i % 5) * 0.05}s` }}>
      <article className={CARD} data-flash={flash ? '' : undefined} aria-labelledby={`${issueHash(it.key)}-h`}>
        <div className="cu:relative">
          <a className="cu:group cu:block cu:rounded-md cu:no-underline" href={it.pdf} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
            <IssueCover issue={it} name={name} eager={i < 5} a4={a4} />
          </a>
          {latest && <span className={LATEST_LBL}>{SPARK}{P.latestTag}</span>}
        </div>
        {/* the month and, at its right, the size (user 2026-12-05, "PDF, 29.2 MB show this in the right side"); on a narrow card
            the size wraps under the month */}
        <span className="cu:flex cu:flex-wrap cu:items-baseline cu:justify-between cu:gap-x-2 cu:gap-y-0.5 cu:mt-3 cu:mb-3">
          <h3 id={`${issueHash(it.key)}-h`} className="cu:m-0 cu:[font:600_16px/1.3_var(--f)] cu:text-(--ink)">{it.label}</h3>
          <span className="cu:whitespace-nowrap cu:[font:400_14px/1.4_var(--f)] cu:text-(--body)">{P.pdf}, {it.mb} MB</span>
        </span>
        <span className="cu:flex cu:items-center cu:gap-2 cu:mt-auto cu:pt-3 cu:border-0 cu:border-t cu:border-solid cu:border-[#EFE3D4] cu:max-[560px]:gap-1.5">
          <Button href={it.pdf} target="_blank" variant="outline" size="xs" shadow={false} iconStart={READ_I} ariaLabel={read} className={`${ICON_BTN} ${READ_BTN}`}>{P.readShort}</Button>
          <span className="cu:flex cu:gap-2 cu:ml-auto cu:max-[560px]:gap-1.5">
            <Button variant="outline" size="xs" shadow={false} iconOnly iconStart={DOWNLOAD_I} ariaLabel={P.downloadLabel(it.label, it.mb)} title={P.download}
              className={ICON_BTN} data-mag-dl={it.pdf} data-mag-file={fileName(name, it.label)} />
            <Button variant="outline" size="xs" shadow={false} iconOnly iconStart={SHARE_I} ariaLabel={P.share(it.label)} title={P.share(it.label)}
              className={ICON_BTN} data-mag-share={it.key} data-mag-title={`${name}, ${it.label}`} data-mag-copied={P.copied} />
          </span>
        </span>
      </article>
    </li>
  );
}

export default function MagazineArchive({ issues, years, latestKeys, name, unit, title, lead, edition, a4 }) {
  const [year, setYear] = useState('all');
  const [month, setMonth] = useState('all');
  const [sort, setSort] = useState('all');
  const [shown, setShown] = useState(PAGE);
  const [flash, setFlash] = useState(null);
  const noun = P.units[unit] || P.units.issue;

  const list = useMemo(() => {
    const hit = issues.filter((it) => (year === 'all' || it.year === year) && (month === 'all' || it.key.slice(5) === month));
    return sort === 'old' ? [...hit].reverse() : hit;
  }, [issues, year, month, sort]);
  useEffect(() => setShown(PAGE), [year, month, sort]);

  // a shared link (#issue-YYYY-MM, or a booklet's #issue-YYYY-P) opens that issue's year and brings its card into view, ringed for a moment
  useEffect(() => {
    const go = () => {
      const key = (location.hash.match(/^#issue-([\w-]+)$/) || [])[1];
      const it = key && issues.find((x) => x.key === key);
      if (!it) return;
      setMonth('all');
      setYear(it.year);
      setFlash(key);
      setTimeout(() => document.getElementById(issueHash(key))?.scrollIntoView({ block: 'center' }), 60);
      setTimeout(() => setFlash(null), 2400);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, [issues]);

  const clearAll = () => { setYear('all'); setMonth('all'); setSort('all'); };
  const filters = [
    { label: P.year, value: year, onChange: setYear, items: [{ id: 'all', label: P.allYears }, ...years.map((y) => ({ id: y, label: y }))] },
    { label: P.month, value: month, onChange: setMonth, items: [{ id: 'all', label: P.allMonths }, ...P.months.map((m, i) => ({ id: String(i + 1).padStart(2, '0'), label: m }))] },
    { label: P.sort, value: sort, onChange: setSort, items: [{ id: 'all', label: P.newest }, { id: 'old', label: P.oldest }] },
  ];

  return (
    <section id="issues" aria-labelledby="issuesH" className={BOX} data-mag-years>
      <Head id="issuesH" title={title} lead={lead} />
      {/* a yearly booklet (GS Mains Probable, 11 of them): the cards alone in the same grid (six across, to pair a year's parts,
          left Read no room), no filter bar, count or Show more; the hero's lede
          already gives the count */}
      {edition ? (
        <ul className={`${GRID} cu:mt-(--hd-gap)`}>
          {issues.map((it, i) => (
            <IssueCard key={it.key} it={it} name={name} unit={unit} latest={latestKeys.includes(it.key)} flash={flash === it.key} i={i} a4={a4} />
          ))}
        </ul>
      ) : (
      /* the bar runs the content column's full width, as on /answer-sheets: it and the grid share one box so it sticks while the
          grid scrolls past */
      <div className="cu:mt-(--hd-gap) cu:mx-[calc(var(--px)*-1)]">
        <FilterBar filters={filters} count={list.length} noun={noun} />
        <div className="cu:px-(--px)">
          <p className={STATUS} role="status">{P.showing(Math.min(shown, list.length), list.length, list.length === 1 ? noun[0] : noun[1])}</p>
          {list.length > 0 ? (
            <ul className={GRID}>
              {list.slice(0, shown).map((it, i) => (
                <IssueCard key={it.key} it={it} name={name} unit={unit} latest={latestKeys.includes(it.key)} flash={flash === it.key} i={i} a4={a4} />
              ))}
            </ul>
          ) : (
            <p className="cf-none">{P.none} <button type="button" className="cf-clear" onClick={clearAll}>{P.clear}</button></p>
          )}
          {list.length > shown && (
            <div className="cu:flex cu:justify-center cu:mt-8">
              <Button variant="outline" size="sm" shadow={false} iconEnd="chevron" onClick={() => setShown((n) => n + PAGE)}>{P.showMore}</Button>
            </div>
          )}
        </div>
      </div>
      )}
    </section>
  );
}
