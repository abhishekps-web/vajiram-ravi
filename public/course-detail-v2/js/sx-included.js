/* What's included (Solomon's "Everything in the fee", user 2026-12-03): Abhishek's tab strip over one panel per tab. A tab shows its
   panel and the orange pill (.tabs__ind) slides under it; arrows, Home and End move along the strip */
(() => {
  document.querySelectorAll('[data-sx-tabs]').forEach(wrap => {
    const list = wrap.querySelector('[role="tablist"]'), ind = wrap.querySelector('.tabs__ind');
    const tabs = [...wrap.querySelectorAll('[role="tab"]')];
    if (!list || !tabs.length) return;
    const place = () => {
      const on = tabs.find(t => t.getAttribute('aria-selected') === 'true');
      if (!on || !ind) return;
      ind.style.width = `${on.offsetWidth}px`;
      ind.style.transform = `translateX(${on.offsetLeft}px)`;
    };
    // a tab with data-filter shows the items of its topic in one shared list (the FAQ: user 2026-12-03); without it, its own panel
    const pick = (tab, focus) => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel && !tab.dataset.filter) panel.hidden = !on;
      });
      if (tab.dataset.filter) {
        const list = document.getElementById(tab.getAttribute('aria-controls')), f = tab.dataset.filter;
        if (list) list.querySelectorAll('[data-topic]').forEach(it => { it.hidden = f !== 'all' && it.dataset.topic !== f; });
      }
      place();
      if (focus) tab.focus();
      if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
    };
    tabs.forEach(t => t.addEventListener('click', () => pick(t)));
    list.addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const j = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length
        : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (j === null) return;
      e.preventDefault();
      pick(tabs[j], true);
    });
    addEventListener('resize', place);
    if (document.fonts) document.fonts.ready.then(place);
    place();

    // the programmes' Classroom / LIVE-Online tabs and the enrol card's Mode in step (user 2026-12-03, "when we select ... live online
    // ... is not highlighted ... let's fix it"): a tab sets the card's Mode, the card's Mode picks the tab. Each side acts only when the
    // other differs, so neither calls the other back round
    const byMode = m => tabs.find(t => t.id === 'progT-' + m);
    if (byMode('classroom') && byMode('online')) {
      const modeSel = document.querySelector('[data-hx-mode]');
      if (modeSel) {
        tabs.forEach(t => t.addEventListener('click', () => {
          const m = t.id.replace('progT-', '');
          if (modeSel.value !== m) { modeSel.value = m; modeSel.dispatchEvent(new Event('change')); }
        }));
        modeSel.addEventListener('change', () => {
          const t = byMode(modeSel.value);
          if (t && t.getAttribute('aria-selected') !== 'true') pick(t);
        });
      }
    }
  });
})();
