/* The phone dock as a course switcher (user 2026-12-03, "we are losing the ability to switch to LIVE-Online, GS only and GS + CSAT on
   phones": once the enrol card has scrolled away, the dock was the only course control left and it could only Join).
   The dock's left side becomes a button that says what is chosen ("Classroom · GS only" over its fee) with a chevron; a tap opens a panel
   above the bar with the enrol card's two choices, Mode (Classroom, LIVE-Online) and Plan (GS only, GS + CSAT, each with its fee).
   Logic:
   - the enrol card stays the one source of truth: a choice here is made through its Mode select and Plan radios (with change events), so
     its fees, the fee cards, the programmes' tabs and the counsellor form all follow; and anything chosen elsewhere shows here
   - LIVE-Online is GS only, so GS + CSAT is greyed out there ("Classroom only"), and choosing LIVE-Online moves the plan to GS only
     (the enrol card does that); the GS only fee shows the LIVE-Online fee in that mode
   - Join now stays in the bar, open or closed, and goes where the chosen mode's Enrol now goes
   - it closes on the chevron, the X, Escape, a tap on the dimmed page, or when the dock itself hides (the closing card, the footer);
     while closed the panel is inert, so it is out of the tab order and hidden from screen readers */
(() => {
  const dock = document.getElementById('cdDock');
  const modeSel = document.querySelector('[data-hx-mode]');
  const boxes = [...document.querySelectorAll('[data-hx-plan-box]')];
  if (!dock || !modeSel || boxes.length < 2) return;
  const info = dock.querySelector('p'), join = dock.querySelector('a');
  if (!info || !join) return;

  const MODES = [['classroom', 'Classroom'], ['online', 'LIVE-Online']];
  const label = m => (MODES.find(x => x[0] === m) || MODES[0])[1];
  const plan = () => (boxes.find(r => r.checked) || boxes[0]).value;
  const fee = (r, m) => (m === 'online' && r.dataset.feeOnline) || r.dataset.fee;
  const chev = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 6l4 4 4-4"/></svg>';

  // ---- build: the panel over the bar, the bar (summary button + Join now), a scrim behind
  const bar = document.createElement('div'); bar.className = 'cd-dock__bar';
  const sum = document.createElement('button');
  sum.type = 'button'; sum.className = 'cd-dock__sum'; sum.id = 'cdDockSum';
  sum.setAttribute('aria-expanded', 'false'); sum.setAttribute('aria-controls', 'cdDockPanel'); sum.tabIndex = -1;
  sum.innerHTML = '<span class="cd-dock__txt"><span class="cd-dock__row"><b class="cd-dock__sel"></b><span class="cd-dock__chev">' + chev + '</span></span><span class="cd-dock__fee"></span></span>';   // (a plain down chevron beside the choice: user 2026-12-03)
  info.replaceWith(bar); bar.append(sum, join);

  const panel = document.createElement('div');
  panel.className = 'cd-dock__panel'; panel.id = 'cdDockPanel';
  panel.setAttribute('role', 'region'); panel.setAttribute('aria-label', 'Choose your course'); panel.inert = true;
  const date = (document.querySelector('.cd-hx__facts dd') || {}).textContent || '';
  const dur = (document.querySelectorAll('.cd-hx__facts dd')[1] || {}).textContent || '';
  panel.innerHTML = `<div class="cd-dock__in">
    <div class="cd-dock__hd"><b>Choose your course</b><button type="button" class="cd-dock__x" aria-label="Close"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div>
    <div class="cd-dock__f"><span class="cd-dock__fl" id="cdDockModeL">Mode</span>
      <div class="cd-dock__seg" role="radiogroup" aria-labelledby="cdDockModeL">${MODES.map(([v, t]) => `<button type="button" role="radio" data-v="${v}">${t}</button>`).join('')}</div></div>
    <div class="cd-dock__f"><span class="cd-dock__fl" id="cdDockPlanL">Plan</span>
      <div class="cd-dock__plans" role="radiogroup" aria-labelledby="cdDockPlanL">${boxes.map(r => `<button type="button" role="radio" data-v="${r.value}"><span class="cd-dock__pn">${r.value}</span><span class="cd-dock__pp"><b></b> <small>incl. GST</small></span><span class="cd-dock__pq">Classroom only</span></button>`).join('')}</div></div>
    ${date ? `<p class="cd-dock__note">Starts ${date.trim()}${dur ? ` · ${dur.trim()}` : ''}</p>` : ''}
  </div>`;
  dock.insertBefore(panel, bar);
  dock.classList.add('has-pick');

  const scrim = document.createElement('div'); scrim.className = 'cd-dock__scrim'; scrim.setAttribute('aria-hidden', 'true');
  dock.parentNode.insertBefore(scrim, dock);

  const modeBtns = [...panel.querySelectorAll('.cd-dock__seg [role=radio]')];
  const planBtns = [...panel.querySelectorAll('.cd-dock__plans [role=radio]')];

  // ---- show what the enrol card holds
  const paint = () => {
    const m = modeSel.value, p = plan();
    const box = boxes.find(r => r.value === p) || boxes[0];
    sum.querySelector('.cd-dock__sel').textContent = `${label(m)} · ${p}`;
    sum.querySelector('.cd-dock__fee').textContent = `${fee(box, m)} incl. GST`;
    sum.setAttribute('aria-label', `${label(m)}, ${p}, ${fee(box, m)} including GST. Change course`);
    modeBtns.forEach(b => { const on = b.dataset.v === m; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
    planBtns.forEach(b => {
      const r = boxes.find(x => x.value === b.dataset.v), on = b.dataset.v === p, off = !!(r && r.disabled);
      b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1;
      b.setAttribute('aria-disabled', String(off)); b.classList.toggle('is-off', off);
      b.querySelector('.cd-dock__pp b').textContent = r ? fee(r, m) : '';
    });
    const go = document.querySelector(`[data-hx-panel="${m}"] .btn--primary`);
    if (go) join.href = go.href;
  };

  // ---- choose through the enrol card
  const setMode = v => { if (modeSel.value !== v) { modeSel.value = v; modeSel.dispatchEvent(new Event('change', { bubbles: true })); } };
  const setPlan = v => {
    const r = boxes.find(x => x.value === v);
    if (!r || r.disabled || r.checked) return;
    r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const after = () => setTimeout(paint, 0);
  modeBtns.forEach(b => b.addEventListener('click', () => { setMode(b.dataset.v); after(); }));
  planBtns.forEach(b => b.addEventListener('click', () => { if (b.getAttribute('aria-disabled') !== 'true') { setPlan(b.dataset.v); after(); } }));

  // arrow keys move along a radio group (skipping a greyed-out choice)
  const arrows = (btns, pick) => btns.forEach(b => b.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const live = btns.filter(x => x.getAttribute('aria-disabled') !== 'true');
    const i = live.indexOf(b), d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const n = live[(i + d + live.length) % live.length];
    if (n) { pick(n.dataset.v); setTimeout(() => { paint(); n.focus(); }, 0); }
  }));
  arrows(modeBtns, setMode); arrows(planBtns, setPlan);

  // ---- open and close
  const isOpen = () => dock.classList.contains('is-open');
  const open = () => {
    paint();
    dock.classList.add('is-open'); scrim.classList.add('is-on');
    sum.setAttribute('aria-expanded', 'true'); panel.inert = false;
    setTimeout(() => { const f = modeBtns.find(b => b.tabIndex === 0); if (f) f.focus({ preventScroll: true }); }, 60);
  };
  const close = (focus) => {
    if (!isOpen()) return;
    dock.classList.remove('is-open'); scrim.classList.remove('is-on');
    sum.setAttribute('aria-expanded', 'false'); panel.inert = true;
    if (focus) sum.focus({ preventScroll: true });
  };
  sum.addEventListener('click', () => (isOpen() ? close(false) : open()));
  panel.querySelector('.cd-dock__x').addEventListener('click', () => close(true));
  scrim.addEventListener('click', () => close(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) close(true); });

  // the dock shows and hides itself on scroll (course-detail.js): the summary button follows it into and out of the tab order, and the
  // panel closes when the dock goes
  new MutationObserver(() => {
    const on = dock.classList.contains('is-on');
    sum.tabIndex = on ? 0 : -1;
    if (!on) close(false);
  }).observe(dock, { attributes: true, attributeFilter: ['class'] });
  sum.tabIndex = dock.classList.contains('is-on') ? 0 : -1;

  // follow choices made anywhere else (the enrol card, the fee cards, the programmes' tabs)
  document.addEventListener('change', e => { if (e.target === modeSel || boxes.includes(e.target)) after(); });
  document.addEventListener('click', e => { if (!dock.contains(e.target)) after(); });
  paint();
})();
