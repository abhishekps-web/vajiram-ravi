// The search and the All / New / Upcoming pills over a category page's course cards. The pills (user 2026-12-18, "the user should understand
// which courses are new, upcoming with a tab as in the listing page"): the listing page's own (/courses, card-rail.jsx: `.cf-tabs` / `.cf-tab`
// in course-finder.css, a count in each), the same split (Upcoming while a batch date is still ahead, else New; NOT_UPCOMING stays New), here
// worked out when the page is built, as the cards' own "Notify me" is. As on the listing page, a tab with no course is left out (a category
// with no upcoming batch shows All and New), so the pills always say which kind each course is.
// The search before them (user 2026-12-21, "need to add search here"): the course finder's search box (`.cf-search`, its look and clear
// button), at most 320px, on its own line on phones; every word typed must be in a card's text ("gs" also finds General Studies), together
// with the pill chosen; the pills' counts follow the search, and when nothing matches the cards give way to a "No courses match" line with
// Clear search (`ChoiceNone`, under the cards).
// Below 1024px the title and line over them are in the page head (course-category.jsx `Head`), so they sit right under the section tabs.
// `initChoiceTabs` filters the server-drawn grid (`#choiceCards`, each card's `data-status`) and its phone dots, which follow the cards.

const SEARCH_ICON = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>;

import Button from '@/components/ui/button';

// tabs: [[key, label], …]; counts: { all, new, upcoming }; copy: { label, search, clear }
export default function ChoiceTabs({ tabs, counts, copy, controls, none }) {
  const shown = tabs.filter(([k]) => k === 'all' || counts[k] > 0);
  return (
    <div className="rv cu:mt-5 cu:max-[1023px]:mt-0! cu:flex cu:flex-wrap cu:items-center cu:gap-3" data-choice-tabs={controls} data-choice-none={none} style={{ '--d': '.06s' }}>
      <form className="cf-search cu:max-w-[320px]! cu:max-[640px]:max-w-none! cu:max-[640px]:basis-full" role="search" data-choice-search="">
        {SEARCH_ICON}
        <input type="search" placeholder={copy.search} aria-label={copy.search} aria-controls={controls} autoComplete="off" />
        <button type="button" className="cf-search__x" aria-label={copy.clear} hidden><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg></button>
      </form>
      {shown.length > 1 && (
        <div className="cf-tabs cu:mt-0!" role="group" aria-label={copy.label}>
          {shown.map(([k, t]) => (
            <button key={k} type="button" className="cf-tab" aria-pressed={k === 'all' ? 'true' : 'false'} aria-controls={controls} data-tab={k}>{t}<small>{counts[k]}</small></button>
          ))}
        </div>
      )}
    </div>
  );
}

// The empty state in the cards' place when the search finds nothing (user 2026-12-22, "we need a better empty state for this refer some
// screens in mobbin": a one-line "No courses match your search." before). From Uxcel's and Gusto's no-results screens a centred icon and
// a heading that repeats what was typed ("No courses match “fdg”", read out as it changes), a tip and one button, Clear search (outline
// sm), and below 1024px "Not sure which course fits? Talk to a counsellor". On the page's own ground, no box (user 2026-12-22, "lets try
// to remove the white bg"; a white box with the cards' #EADBC4 hairline before), 32px above and below it, rising in as it shows. No list of this page's courses under it (user 2026-12-22, "we can remove this"; Codecademy's pattern, for a turn).
// A magnifying glass drawn to look real (user 2026-12-22, "add a 3d magnifying glass 3d or that look real"; a flat icon on a sand disc
// before), in the site's colours: a gold rim lit from the top left (the brand gold #FEAA1C to a deep bronze), a glass lens with a faint
// warm tint, a curved sheen and a glint, a brand-orange handle shaded round as a cylinder with a gold collar, and a soft shadow on the
// ground under it. It floats (`.cf-mag__glass` / `.cf-mag__shadow`, course-finder.css). One per page, so its gradient ids are fixed.
const MAGNIFIER = (
  <svg viewBox="0 0 120 120" width="104" height="104" aria-hidden="true" focusable="false" className="cu:block cu:mx-auto cu:overflow-visible">
    <defs>
      <linearGradient id="mgRim" x1="20" y1="14" x2="82" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#FFE7A8" /><stop offset=".28" stopColor="#FEAA1C" /><stop offset=".62" stopColor="#C77A12" /><stop offset=".85" stopColor="#8A4B0A" /><stop offset="1" stopColor="#D9932A" />
      </linearGradient>
      <linearGradient id="mgRimIn" x1="78" y1="76" x2="24" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#FFD27A" /><stop offset=".5" stopColor="#A5600F" /><stop offset="1" stopColor="#6B3A08" />
      </linearGradient>
      <radialGradient id="mgLens" cx="40" cy="36" r="34" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity=".7" /><stop offset=".5" stopColor="#FFF6EC" stopOpacity=".32" /><stop offset=".86" stopColor="#F1D2B0" stopOpacity=".42" /><stop offset="1" stopColor="#D9A877" stopOpacity=".75" />
      </radialGradient>
      <linearGradient id="mgHandle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#7A2A08" /><stop offset=".3" stopColor="#E06A2C" /><stop offset=".5" stopColor="#F08A4E" /><stop offset=".75" stopColor="#C2410C" /><stop offset="1" stopColor="#6A2408" />
      </linearGradient>
      <linearGradient id="mgCollar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8A4B0A" /><stop offset=".4" stopColor="#FFE1A0" /><stop offset=".65" stopColor="#FEAA1C" /><stop offset="1" stopColor="#7A400A" />
      </linearGradient>
      <filter id="mgBlur" x="-40%" y="-300%" width="180%" height="700%"><feGaussianBlur stdDeviation="4.5" /></filter>
      <filter id="mgDrop" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#5A1F06" floodOpacity=".28" /></filter>
    </defs>
    {/* the ground shadow, soft (user 2026-12-22, "the shadow can be a bit softer": blur 4.5, .13; was 2.6, .22) */}
    <ellipse className="cf-mag__shadow" cx="62" cy="112" rx="36" ry="5" fill="#5A1F06" opacity=".13" filter="url(#mgBlur)" />
    <g className="cf-mag__glass" filter="url(#mgDrop)">
      <g transform="rotate(-45 85 85)">
        <rect x="78.5" y="82" width="13" height="36" rx="6.5" fill="url(#mgHandle)" />
        <rect x="80.5" y="86" width="2.2" height="28" rx="1.1" fill="#FFFFFF" opacity=".35" />
        <rect x="77" y="71" width="16" height="13" rx="3" fill="url(#mgCollar)" />
        <rect x="77" y="76.5" width="16" height="1.6" fill="#6B3A08" opacity=".45" />
      </g>
      <circle cx="50" cy="48" r="30.5" fill="none" stroke="url(#mgRim)" strokeWidth="7" />
      <circle cx="50" cy="48" r="26.6" fill="none" stroke="url(#mgRimIn)" strokeWidth="1.8" />
      <circle cx="50" cy="48" r="25.8" fill="url(#mgLens)" />
      <circle cx="50" cy="48" r="26" fill="none" stroke="#FFFFFF" strokeOpacity=".55" strokeWidth="1" />
      <path d="M31 44c1.5-10 9-17.5 19-19" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity=".9" />
      <path d="M33.5 53c.4 2 1.1 3.8 2.1 5.4" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity=".7" />
      <circle cx="64" cy="62" r="2.2" fill="#FFFFFF" opacity=".6" />
      <path d="M22 30c6-10 17-16 28-16" fill="none" stroke="#FFF4D6" strokeWidth="2" strokeLinecap="round" opacity=".8" />
    </g>
  </svg>
);

export function ChoiceNone({ id, copy }) {
  return (
    <div id={id} hidden className="cu:mt-4 cu:px-0 cu:py-8 cu:max-[640px]:py-6 cu:text-center cu:[animation:cfMenuIn_.35s_var(--ease,ease)] cu:motion-reduce:animate-none">
      {MAGNIFIER}
      <p className="cu:mt-3 cu:mb-0 cu:[font:500_24px/1.25_var(--f-title,Newsreader)] cu:text-(--ink) cu:[overflow-wrap:anywhere]" role="status">{copy.noneTitle} <span className="cu:whitespace-nowrap">“<span data-choice-q="" />”</span></p>
      <p className="cu:mt-2 cu:mb-0 cu:mx-auto cu:max-w-[46ch] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body)">{copy.noneHint}</p>
      <div className="cu:mt-5 cu:flex cu:justify-center"><Button variant="outline" size="sm" className="btn--fit cu:mt-0!" data-choice-clear="">{copy.clear}</Button></div>
      {/* below 1024px only: from there the side column's "Not sure which course fits?" card is beside it */}
      <p className="cu:mt-5 cu:mb-0 cu:[font:400_15px/1.5_var(--f)] cu:text-(--body) cu:min-[1024px]:hidden">{copy.noneHelp}{' '}<a href="/#contact" data-talk="expert" className="cu:font-semibold cu:text-(--brand) cu:underline cu:underline-offset-4 cu:decoration-[rgba(194,65,12,.4)] cu:fine:hover:decoration-(--brand)">{copy.noneHelpCta}</a></p>
    </div>
  );
}

const words = (q) => q.toLowerCase().normalize('NFKC').split(/[\s,]+/).filter(Boolean);

export function initChoiceTabs() {
  document.querySelectorAll('[data-choice-tabs]').forEach((bar) => {
    if (bar.dataset.bound != null) return;
    bar.dataset.bound = '';
    const grid = document.getElementById(bar.dataset.choiceTabs);
    if (!grid) return;
    const cards = [...grid.children];
    const dots = [...document.querySelectorAll(`.why__dots > button[aria-controls="${grid.id}"]`)];
    const none = document.getElementById(bar.dataset.choiceNone);
    const input = bar.querySelector('[data-choice-search] input');
    const x = bar.querySelector('[data-choice-search] .cf-search__x');
    const hay = cards.map((c) => c.textContent.toLowerCase().replace(/general studies/g, '$& gs'));
    let tab = 'all';
    const apply = (rise) => {
      const w = words(input?.value || '');
      const match = hay.map((h) => w.every((t) => h.includes(t)));
      // each pill counts the cards the search keeps
      bar.querySelectorAll('[data-tab]').forEach((b) => {
        const k = b.dataset.tab, n = cards.filter((c, i) => match[i] && (k === 'all' || c.dataset.status === k)).length;
        const s = b.querySelector('small');
        if (s) s.textContent = n;
      });
      let shown = 0;
      cards.forEach((c, i) => {
        const off = !match[i] || (tab !== 'all' && c.dataset.status !== tab);
        // `hidden` for the dots' behaviour (rail.jsx skips hidden cards) and display, which the cards' and dots' own display classes
        // would otherwise beat
        c.hidden = off; c.style.display = off ? 'none' : '';
        if (dots[i]) { dots[i].hidden = off; dots[i].style.display = off ? 'none' : ''; }
        if (!off) shown += 1;
        // on a pill switch the shown cards rise in again, as the listing page's do (not on every key typed)
        if (!off && rise) { c.classList.remove('in'); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('in'))); }
      });
      // the dots' grey pill stays with every dot hidden, so with nothing shown the row goes too (user 2026-12-22, seen under the empty state)
      const pill = dots[0]?.parentElement;
      if (pill) { pill.hidden = !shown; pill.style.display = shown ? '' : 'none'; }
      if (none) {
        none.hidden = shown > 0;
        const q = none.querySelector('[data-choice-q]');
        if (q) q.textContent = (input?.value || '').trim();
      }
      if (x) x.hidden = !input?.value;
      grid.scrollLeft = 0;
      grid.dispatchEvent(new Event('scroll'));
    };
    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn || btn.getAttribute('aria-pressed') === 'true') return;
      tab = btn.dataset.tab;
      bar.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      apply(true);
    });
    const clear = () => { if (input) { input.value = ''; input.focus(); } apply(true); };
    input?.addEventListener('input', () => apply(false));
    bar.querySelector('[data-choice-search]')?.addEventListener('submit', (e) => e.preventDefault());
    x?.addEventListener('click', clear);
    none?.querySelectorAll('[data-choice-clear]').forEach((b) => b.addEventListener('click', clear));
  });
}
