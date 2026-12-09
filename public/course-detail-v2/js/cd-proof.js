/* "Straight from the toppers themselves." as on staging (user 2026-12-04): components/sections/course/course-proof.jsx's initCourseProof
   as plain script. The tabs themselves are the page's tab bar (js/course-detail.js shows each tab's panel); this adds staging's staggered
   reveal of the chosen panel, the photo and video rails (arrows step one card and hide at their ends; arrow keys on the row) and the
   video dialog (youtube-nocookie, autoplay; closing it empties it, which stops the video). */
(() => {
  const box = document.querySelector('[data-pf2]');
  if (!box) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  box.querySelectorAll('[role="tab"]').forEach((t) => t.addEventListener('click', () => {
    if (calm.matches) return;
    const p = document.getElementById(t.getAttribute('aria-controls'));
    if (!p) return;
    p.querySelectorAll('[data-pf2-item]').forEach((r, i) => {
      r.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
        { duration: 420, delay: Math.min(i, 6) * 50, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  }));

  box.querySelectorAll('[data-pf2-rail]').forEach((rail) => {
    const track = rail.querySelector('[data-pf2-track]');
    const nav = rail.querySelector('[data-pf2-nav]');
    const prev = rail.querySelector('[data-pf2-prev]');
    const next = rail.querySelector('[data-pf2-next]');
    const smooth = () => (calm.matches ? 'auto' : 'smooth');
    const step = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      nav.hidden = max <= 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth() }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth() }));
    track.addEventListener('keydown', (e) => { if (e.target !== track) return; if (e.key === 'ArrowRight') next.click(); if (e.key === 'ArrowLeft') prev.click(); });
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    new ResizeObserver(sync).observe(track);
    sync();
  });

  const dlg = box.querySelector('#proofVid');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const frame = dlg.querySelector('[data-pf2-frame]');
  let opener = null;
  const close = () => dlg.close();
  dlg.addEventListener('close', () => { frame.replaceChildren(); if (opener) opener.focus(); opener = null; });
  dlg.querySelector('[data-pf2-close]').addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });   // (a click on the dim ground around the video)
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pf2-vid]');
    if (!b) return;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.pf2Vid}?autoplay=1&rel=0`;
    f.title = b.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    frame.replaceChildren(f);
    opener = b;
    dlg.showModal();
  });
})();
