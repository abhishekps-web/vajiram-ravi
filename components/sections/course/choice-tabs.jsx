// The All / New / Upcoming pills over a category page's course cards (user 2026-12-18, "the user should understand which courses are new,
// upcoming with a tab as in the listing page"): the listing page's own pills (/courses, card-rail.jsx: `.cf-tabs` / `.cf-tab` in
// course-finder.css, a count in each), the same split (Upcoming while a batch date is still ahead, else New; NOT_UPCOMING stays New), here
// worked out when the page is built, as the cards' own "Notify me" is. As on the listing page, a tab with no course is left out (a category
// with no upcoming batch shows All and New), so the pills always say which kind each course is.
// Below 1024px the title and line over them are in the page head (course-category.jsx `Head`), so they sit right under the section tabs.
// `initChoiceTabs` filters the server-drawn grid (`#choiceCards`, each card's `data-status`) and its phone dots, which follow the cards.

// tabs: [[key, label], …]; counts: { all, new, upcoming }
export default function ChoiceTabs({ tabs, counts, label, controls }) {
  const shown = tabs.filter(([k]) => k === 'all' || counts[k] > 0);
  if (shown.length < 2) return null;
  return (
    <div className="cf-tabs rv cu:max-[1023px]:mt-0!" role="group" aria-label={label} data-choice-tabs={controls} style={{ '--d': '.06s' }}>
      {shown.map(([k, t]) => (
        <button key={k} type="button" className="cf-tab" aria-pressed={k === 'all' ? 'true' : 'false'} aria-controls={controls} data-tab={k}>{t}<small>{counts[k]}</small></button>
      ))}
    </div>
  );
}

export function initChoiceTabs() {
  document.querySelectorAll('[data-choice-tabs]').forEach((bar) => {
    if (bar.dataset.bound != null) return;
    bar.dataset.bound = '';
    const grid = document.getElementById(bar.dataset.choiceTabs);
    if (!grid) return;
    const cards = [...grid.children];
    const dots = [...document.querySelectorAll(`.why__dots > button[aria-controls="${grid.id}"]`)];
    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn || btn.getAttribute('aria-pressed') === 'true') return;
      const k = btn.dataset.tab;
      bar.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      cards.forEach((c, i) => {
        const off = k !== 'all' && c.dataset.status !== k;
        // `hidden` for the dots' behaviour (rail.jsx skips hidden cards) and display, which the cards' and dots' own display classes
        // would otherwise beat
        c.hidden = off; c.style.display = off ? 'none' : '';
        if (dots[i]) { dots[i].hidden = off; dots[i].style.display = off ? 'none' : ''; }
        // the shown cards rise in again, as the listing page's do when its pills switch
        if (!off) { c.classList.remove('in'); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('in'))); }
      });
      grid.scrollLeft = 0;
      grid.dispatchEvent(new Event('scroll'));
    });
  });
}
