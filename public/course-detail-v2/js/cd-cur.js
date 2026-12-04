/* Curriculum
   - Any number of subjects open together (user 2026-12-04, "give the multiple section opening in this"; it was one at a time, user
     2026-12-01). Each subject opens and closes on its own; the subjects no longer share a details name.
   - Expand all / Collapse all (user 2026-12-04, "we need an expand and collapse all option"): opens or closes every subject; the button
     follows subjects opened or closed one by one (all open: Collapse all; otherwise Expand all).
   (The old #curAll button's script in course-detail.js stays dormant: this button is [data-cur-all].) */
(() => {
  const list = document.getElementById('curList'); if (!list) return;
  const subs = [...list.querySelectorAll('details.cd-syl')];
  subs.forEach(d => d.removeAttribute('name'));          // (in case a cached page still groups them)
  const btn = document.querySelector('[data-cur-all]');
  const label = btn && btn.querySelector('[data-cur-all-t]');

  const sync = () => {
    if (!btn) return;
    const all = subs.every(d => d.open);
    btn.setAttribute('aria-expanded', String(all));
    btn.classList.toggle('is-all', all);
    if (label) label.textContent = all ? 'Collapse all' : 'Expand all';
  };

  subs.forEach(d => d.addEventListener('toggle', sync));
  if (btn) btn.addEventListener('click', () => {
    const open = !subs.every(d => d.open);
    subs.forEach(d => { d.open = open; });
    sync();
  });
  sync();
})();
