/* The reviews (user 2026-12-03, "show the cards in a vertical layout, all 4 of them"): stacked beside the rating summary, four in view;
   "Show all reviews" brings in the rest and "Show fewer reviews" puts them away again (back to the section's heading). Was briefly a
   sideways row with arrows (same day), and before that the same four-and-a-button (user 2026-12-01) */
(() => {
  const btn = document.querySelector('[data-rvw-more]'), list = document.getElementById('cdRvw');
  if (!btn || !list) return;
  const SHOW = 4, items = [...list.children];
  if (items.length <= SHOW) { btn.hidden = true; return; }
  const label = (t) => btn.querySelectorAll('.btn__t').forEach(s => { s.textContent = t; });
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    items.forEach((li, i) => { if (i >= SHOW) li.hidden = !open; });
    btn.setAttribute('aria-expanded', String(open));
    label(open ? 'Show fewer reviews' : 'Show all reviews');
    if (open) { const first = items[SHOW]; if (first) first.setAttribute('tabindex', '-1'), first.focus({ preventScroll: true }); }
    else { const h = document.getElementById('stH'); if (h) h.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  });
})();
