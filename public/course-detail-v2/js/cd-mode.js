/* The enrol card's Mode as two tabs, Classroom and LIVE-Online (user 2026-12-03, "change this to tab"). The select stays, hidden, as the
   one the page's scripts read and set (fees, plan boxes, the programmes' tabs): a tab sets it and fires its change, and any change to it
   (from those scripts too) moves the orange tab. Arrow keys move between the two */
(() => {
  const wrap = document.querySelector('[data-mode-tabs]'), sel = document.querySelector('[data-hx-mode]');
  if (!wrap || !sel) return;
  const btns = [...wrap.querySelectorAll('[data-mode]')];
  const show = m => btns.forEach(b => { const on = b.dataset.mode === m; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
  const pick = (m, focus) => {
    if (sel.value !== m) { sel.value = m; sel.dispatchEvent(new Event('change', { bubbles: true })); }
    show(m);
    if (focus) btns.find(b => b.dataset.mode === m)?.focus();
  };
  btns.forEach(b => b.addEventListener('click', () => pick(b.dataset.mode)));
  wrap.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const i = btns.indexOf(document.activeElement), j = (i + (/Right|Down/.test(e.key) ? 1 : -1) + btns.length) % btns.length;
    pick(btns[j].dataset.mode, true);
  });
  sel.addEventListener('change', () => show(sel.value));
  // the page's own script sets the select without a change event (its setMode syncs every Mode select), so check it once it has run
  show(sel.value);
})();
