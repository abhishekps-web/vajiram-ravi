/* Dots under the How it works and Why choose card rows on phones (user 2026-12-03, "use a carousel indicator like this too", the
   homepage's Why choose dots): the same dot pill as the homepage and Related courses (its classes copied from Related's dots), one dot per
   card, the dot of the card in view stretched into the orange bar; a tap on a dot brings its card in. Shown only where the cards are a
   swipeable row (640px and narrower; course-detail.css) */
(() => {
  const tpl = document.querySelector('#related .rail__dots');
  const tplBtn = tpl && tpl.querySelector('button');
  if (!tpl || !tplBtn) return;
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  document.querySelectorAll('#method .why__cards, #why .why__cards').forEach((row, k) => {
    const cards = [...row.children];
    const pad = () => parseFloat(getComputedStyle(row).paddingLeft || 0);
    const at = el => el.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft - pad();   // a card's scroll position
    if (cards.length < 2) return;
    if (!row.id) row.id = `cdCardRow${k}`;
    const wrap = document.createElement('div');
    wrap.className = 'cd-rowdots';
    const pill = document.createElement('div');
    pill.className = tpl.className.replace(/\brail__dots\b/, '').trim();
    pill.setAttribute('role', 'group');
    pill.setAttribute('aria-label', 'Choose a card');
    const dots = cards.map((c, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = tplBtn.className; b.setAttribute('aria-controls', row.id);
      const title = (c.querySelector('h3, h4, b, strong') || c).textContent.trim().replace(/\s+/g, ' ');
      b.setAttribute('aria-label', `Show ${title}`);
      b.innerHTML = tplBtn.innerHTML;
      b.addEventListener('click', () => row.scrollTo({ left: at(c), behavior: smooth() }));
      pill.appendChild(b);
      return b;
    });
    wrap.appendChild(pill);
    row.insertAdjacentElement('afterend', wrap);
    let cur = -1, tick = 0;
    const mark = () => {
      tick = 0;
      const x = row.scrollLeft;
      let n = 0;
      cards.forEach((c, i) => { if (Math.abs(at(c) - x) < Math.abs(at(cards[n]) - x)) n = i; });
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 2) n = cards.length - 1;
      if (n === cur) return; cur = n;
      dots.forEach((d, i) => { if (i === n) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    };
    row.addEventListener('scroll', () => { if (!tick) tick = setTimeout(mark, 60); }, { passive: true });
    addEventListener('resize', mark, { passive: true });
    mark();
  });
})();
