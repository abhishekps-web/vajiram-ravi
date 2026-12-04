/* The faculty row (user 2026-12-03): three cards to a view, the rest scrolled sideways by the arrow buttons under it. The arrows show only
   when there is more to see than fits (more than three cards on a wide screen), and each is greyed out at its end of the row. On touch
   screens, where there is no hover, a tap opens a card's details face and a second tap (or a tap elsewhere) closes it */
(() => {
  const list = document.getElementById('facRail'), nav = document.querySelector('#faculty .cd-fac__nav');
  if (!list || !nav) return;
  const prev = nav.querySelector('[data-fac="-1"]'), next = nav.querySelector('[data-fac="1"]');
  const step = () => { const c = list.querySelector('.cd-fac__p'); return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(list).columnGap || 0) : list.clientWidth; };
  const sync = () => {
    const over = list.scrollWidth - list.clientWidth > 2;
    nav.hidden = !over;
    prev.disabled = list.scrollLeft <= 2;
    next.disabled = list.scrollLeft >= list.scrollWidth - list.clientWidth - 2;
  };
  [prev, next].forEach(b => b.addEventListener('click', () => list.scrollBy({ left: step() * Number(b.dataset.fac), behavior: 'smooth' })));
  list.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  addEventListener('resize', sync);
  if ('ResizeObserver' in window) new ResizeObserver(sync).observe(list);
  new MutationObserver(sync).observe(list, { childList: true });   // (cards added or taken away: the arrows follow)
  sync();

  // a tap opens a card's details on touch screens (hover does it elsewhere)
  const touch = matchMedia('(hover: none)');
  const cards = [...list.querySelectorAll('.cd-fac__card2')];
  cards.forEach(c => c.addEventListener('click', () => {
    if (!touch.matches) return;
    const open = !c.hasAttribute('data-open');
    cards.forEach(o => o.toggleAttribute('data-open', o === c && open));
  }));
  document.addEventListener('click', e => { if (touch.matches && !e.target.closest('.cd-fac__card2')) cards.forEach(o => o.removeAttribute('data-open')); });
})();
