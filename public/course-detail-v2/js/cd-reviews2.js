/* Reviews as on staging (user 2026-12-04): components/ui/reviews-dialog.jsx (initReviewsDialog) and components/ui/review-form.jsx
   (initReviewForm), with modal.js's bindModal / delegateOpen, as plain script. "Read all 23 reviews", the review count and each star bar
   open every review (a bar opens it filtered to its stars); "Write a review" opens the form. This static page has no review endpoint, so
   a valid form ends on staging's own "not connected yet" message rather than pretending to send. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.22,1,.36,1)';

  const bindModal = (dlg) => {
    let opener = null;
    const open = () => {
      if (dlg.open) return;
      opener = document.activeElement;
      document.documentElement.style.overflow = 'hidden';
      dlg.showModal();
      dlg.focus({ preventScroll: true });
      if (calm.matches) return;
      dlg.animate({ opacity: [0, 1], transform: ['translateY(24px) scale(.97)', 'none'] }, { duration: 420, easing: EASE });
    };
    const close = (refocus = true) => {
      if (!dlg.open) return;
      dlg.close();
      if (!refocus) opener = null;
    };
    dlg.addEventListener('close', () => {
      if (!document.querySelector('dialog[open]')) document.documentElement.style.overflow = '';
      if (opener && opener.focus) opener.focus({ preventScroll: true });
      opener = null;
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });   // (a click on the dim ground around it)
    return { open, close };
  };

  // ---------- every review
  const dlg = document.getElementById('reviewsDlg');
  if (dlg) {
    const list = dlg.querySelector('[data-rv-list]');
    const items = [...list.querySelectorAll('[data-rv-item]')];
    const empty = dlg.querySelector('[data-rv-empty]');
    const shown = dlg.querySelector('[data-rv-shown]');
    const { open, close } = bindModal(dlg);
    let sort = 'relevant', star = 0;
    const ORDER = {
      relevant: (a, b) => a.dataset.i - b.dataset.i,
      newest: (a, b) => b.dataset.posted - a.dataset.posted || a.dataset.i - b.dataset.i,
      highest: (a, b) => b.dataset.star - a.dataset.star || a.dataset.i - b.dataset.i,
      lowest: (a, b) => a.dataset.star - b.dataset.star || a.dataset.i - b.dataset.i,
    };
    const render = () => {
      dlg.querySelectorAll('[data-rv-sort]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.rvSort === sort)));
      dlg.querySelectorAll('[data-rv-star]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.rvStar === star)));
      const vis = [...items].sort(ORDER[sort]);
      vis.forEach((li) => { li.hidden = star > 0 && +li.dataset.star !== star; list.append(li); });
      const n = vis.filter((li) => !li.hidden).length;
      empty.hidden = n > 0;
      list.hidden = n === 0;
      shown.textContent = `${n} review${n === 1 ? '' : 's'}`;
      list.scrollTop = 0;
      if (!calm.matches) vis.filter((li) => !li.hidden).slice(0, 6).forEach((li, i) => li.animate({ opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { duration: 320, delay: i * 35, easing: EASE, fill: 'backwards' }));
    };
    dlg.addEventListener('click', (e) => {
      const s = e.target.closest('[data-rv-sort]');
      if (s) { sort = s.dataset.rvSort; render(); return; }
      const f = e.target.closest('[data-rv-star]');
      if (f && !f.disabled) { star = +f.dataset.rvStar; render(); }
    });
    dlg.querySelector('[data-reviews-close]').addEventListener('click', () => close());
    dlg.querySelector('[data-reviews-write]').addEventListener('click', () => close(false));
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-reviews-open]');
      if (!t) return;
      e.preventDefault();
      star = +(t.dataset.star || 0); sort = 'relevant'; render(); open();
    });
  }

  // ---------- the review form
  const fd = document.getElementById('reviewDlg');
  if (!fd) return;
  const form = fd.querySelector('[data-review-form]');
  const steps = Object.fromEntries([...fd.querySelectorAll('[data-review-step]')].map((el) => [el.dataset.reviewStep, el]));
  const stars = [...form.querySelectorAll('[data-review-star]')];
  const word = form.querySelector('[data-review-word]');
  const err = form.querySelector('[data-review-err]');
  const WORDS = ['Tap a star to rate this course', 'Poor', 'Below expectations', 'Good', 'Very good', 'Excellent'];
  const { open, close } = bindModal(fd);
  const rating = () => +(form.querySelector('input[name="rating"]:checked')?.value || 0);
  const paint = (n) => {
    stars.forEach((s, i) => s.toggleAttribute('data-lit', i < n));
    word.innerHTML = n ? `<b>${n}/5</b> · ${WORDS[n]}` : WORDS[0];
  };
  stars.forEach((s, i) => s.addEventListener('mouseenter', () => paint(i + 1)));
  form.querySelector('[data-review-stars]').addEventListener('mouseleave', () => paint(rating()));
  form.addEventListener('change', (e) => { if (e.target.name === 'rating') { paint(rating()); err.textContent = ''; } });
  const reset = () => {
    form.reset(); paint(0); err.textContent = '';
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    steps.form.hidden = false; steps.done.hidden = true;
  };
  fd.querySelectorAll('[data-review-close]').forEach((b) => b.addEventListener('click', () => close()));
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-review-open]');
    if (!t) return;
    e.preventDefault();
    if (!steps.done.hidden) reset();
    open();
  });
  const fail = (msg, el) => { err.textContent = msg; if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); } };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    err.textContent = '';
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    const f = form.elements;
    ['experience', 'name', 'email', 'batch_year'].forEach((k) => { f[k].value = f[k].value.trim(); });
    if (!rating()) return fail('Please choose a star rating first.', stars[0].querySelector('input'));
    if (!f.experience.value) return fail('Please tell us about your experience.', f.experience);
    if (!f.name.value) return fail('Please enter your name.', f.name);
    if (!f.phone.checkValidity()) return fail('Please enter a 10-digit mobile number.', f.phone);
    if (!f.email.checkValidity() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)) return fail('That email address does not look right.', f.email);
    if (!f.batch_year.checkValidity()) return fail('Please tell us which batch you were in.', f.batch_year);
    fail('Online reviews are not connected yet, so this review was not sent. Please try again later.');
  });
})();
