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

// tabs: [[key, label], …]; counts: { all, new, upcoming }; copy: { label, search, clear }
export default function ChoiceTabs({ tabs, counts, copy, controls, none }) {
  const shown = tabs.filter(([k]) => k === 'all' || counts[k] > 0);
  return (
    <div className="rv cu:mt-5 cu:max-[1023px]:mt-0! cu:flex cu:flex-wrap cu:items-center cu:gap-3" data-choice-tabs={controls} data-choice-none={none} style={{ '--d': '.06s' }}>
      <form className="cf-search cu:max-w-[320px]! cu:max-[640px]:max-w-none! cu:max-[640px]:basis-full" role="search" data-choice-search="">
        {SEARCH_ICON}
        <input type="search" placeholder={copy.search} aria-label={copy.search} aria-controls={controls} autoComplete="off" />
        <button type="button" className="cf-search__x" aria-label={copy.clear} hidden>×</button>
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

// the line in the cards' place when the search finds nothing (the course finder's `cf-none` and Clear button)
export function ChoiceNone({ id, copy }) {
  return <p id={id} className="cf-none cu:mt-4" role="status" hidden>{copy.none} <button type="button" className="cf-clear" data-choice-clear="">{copy.clear}</button></p>;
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
      if (none) none.hidden = shown > 0;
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
    none?.querySelector('[data-choice-clear]')?.addEventListener('click', clear);
  });
}
