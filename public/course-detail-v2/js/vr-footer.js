/* The footer's "Back to top" (the base site's footer, ported by .claude/scripts/port-footer.js, user 2026-12-03): to the top of the page,
   smoothly unless reduced motion is asked for. As his initBackToTop (components/layout/footer.jsx) */
(() => {
  document.querySelectorAll('#site-footer [data-to-top]').forEach(b => b.addEventListener('click', () => {
    if (window.__lenis) window.__lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
})();
