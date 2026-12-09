/* The hero's course and admission details (user 2026-12-04): Commences, Duration, Class time, Mode, Medium, Fee; a label and a value each.
   - Mode and Fee follow the enrol card: its Mode (the hidden select [data-hx-mode] that every Mode control sets) and the checked Plan
     box, whose price the page's script already switches to the LIVE-Online fee. Read after any click or change, one frame later, so the
     card's own scripts have run first.
   - The start date: "Commences" before it, "Started" once it has passed (the enrol card's label too) */
(() => {
  const kf = document.querySelector('[data-kf]');
  if (!kf) return;
  const $ = s => kf.querySelector(s);
  const set = (s, t) => { const el = $(s); if (el && el.textContent !== t) el.textContent = t; };
  const mode = document.querySelector('[data-hx-mode]');

  const sync = () => {
    const plan = document.querySelector('input[name="hxPlan"]:checked');
    const fee = plan && plan.parentElement.querySelector('.cd-plans__p b');
    set('[data-kf-mode]', mode && mode.value === 'online' ? 'LIVE-Online' : 'Classroom');
    if (fee) set('[data-kf-fee]', fee.textContent.trim());
    if (plan) set('[data-kf-plan]', `· ${plan.value}`);
  };
  const later = () => requestAnimationFrame(sync);
  document.addEventListener('change', later);
  document.addEventListener('click', e => { if (e.target.closest('.cd-hx__tk, [data-mode], .cd-fc, [role="tab"]')) later(); });
  sync();

  // start date (local midnight): on or after it, "Started"
  const box = $('[data-kf-start]');
  if (box) {
    const start = new Date(box.dataset.kfStart + 'T00:00:00'), today = new Date(); today.setHours(0, 0, 0, 0);
    if (start <= today) {
      set('[data-kf-start-l]', 'Started');
      box.classList.add('is-started');
      document.querySelectorAll('.cd-hx__facts dt span').forEach(s => { if (s.textContent.trim() === 'Commences') s.textContent = 'Started'; });
    }
  }
})();
