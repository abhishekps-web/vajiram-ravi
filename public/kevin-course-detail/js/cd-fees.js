/* Fee and how to join, the three fee cards (user 2026-12-03): the card of what the enrol card holds is shown selected and moves with it
   (Classroom · GS only, Classroom · GS + CSAT, or LIVE-Online, which is GS only: "in the LIVE-Online we will not have the GS + CSAT").
   A tap on a card (outside its Enrol link) chooses it in the enrol card, through its own plan boxes and Mode select, so its fees and the
   programmes' tabs follow too; choosing LIVE-Online there also sets the plan to GS only */
(() => {
  const list = document.querySelector('[data-fcs]');
  const modeSel = document.querySelector('[data-hx-mode]');
  const planBoxes = [...document.querySelectorAll('[data-hx-plan-box]')];
  if (!list || !modeSel || !planBoxes.length) return;
  const cards = [...list.querySelectorAll('.cd-fc')];

  const plan = () => (planBoxes.find(r => r.checked) || planBoxes[0]).value;
  const paint = () => {
    const mode = modeSel.value, p = plan();
    cards.forEach(c => {
      const on = c.dataset.mode === mode && (mode === 'online' || c.dataset.plan === p);
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-current', on ? 'true' : 'false');
      const cta = c.querySelector('.cd-fc__cta');
      cta.classList.toggle('btn--primary', on); cta.classList.toggle('btn--outline', !on);
    });
  };

  const choose = c => {
    if (modeSel.value !== c.dataset.mode) { modeSel.value = c.dataset.mode; modeSel.dispatchEvent(new Event('change', { bubbles: true })); }
    if (c.dataset.plan) {
      const r = planBoxes.find(x => x.value === c.dataset.plan);
      if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
    }
    paint();
  };
  cards.forEach(c => c.addEventListener('click', e => { if (!e.target.closest('a')) choose(c); }));

  // follow the enrol card: its plan boxes and Mode select (set by hand, by its Mode tabs or by the programmes' tabs)
  document.addEventListener('change', e => { if (e.target === modeSel || planBoxes.includes(e.target)) requestAnimationFrame(paint); });
  document.addEventListener('click', () => requestAnimationFrame(paint));
  paint();
})();
