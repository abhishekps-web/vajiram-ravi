/* Instructors carousel (user 2026-12-04, staging's Instructors as they are; components/sections/course/course-instructors.jsx,
   initCourseInstructors): previous / next only when the row overflows, each hidden at its end; arrow keys on the focused row */
(() => {
  const box = document.querySelector('[data-inst]');
  if (!box) return;
  const track = box.querySelector('[data-inst-track]'), nav = box.querySelector('[data-inst-nav]');
  const prev = box.querySelector('[data-inst-prev]'), next = box.querySelector('[data-inst-next]');
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const step = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
  const sync = () => {
    const max = track.scrollWidth - track.clientWidth;
    nav.hidden = max <= 2;
    track.tabIndex = max <= 2 ? -1 : 0;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth() }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth() }));
  track.addEventListener('keydown', e => { if (e.target !== track) return; if (e.key === 'ArrowRight') next.click(); if (e.key === 'ArrowLeft') prev.click(); });
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  box.addEventListener('transitionend', sync);
  addEventListener('resize', sync, { passive: true });
  sync();
})();
