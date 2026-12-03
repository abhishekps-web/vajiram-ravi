/* The Yellow Books stacks (user 2026-12-03): pointing at (or focusing) a cover puts that volume's title in the line under its stack, in
   place of the count; leaving the stack puts the count back. The fanning, spreading and lifting are CSS (course-detail.css, .cd-yf) */
(() => {
  document.querySelectorAll('[data-yf] .cd-yf__g').forEach(g => {
    const line = g.querySelector('.cd-yf__l span');
    if (!line) return;
    const back = () => { line.textContent = line.dataset.def; g.removeAttribute('data-named'); };
    g.querySelectorAll('.cd-yf__bk').forEach(b => {
      const name = () => { line.textContent = b.dataset.t; g.setAttribute('data-named', ''); };
      b.addEventListener('pointerenter', name);
      b.addEventListener('focus', name);
    });
    g.addEventListener('pointerleave', back);
    g.addEventListener('focusout', e => { if (!g.contains(e.relatedTarget)) back(); });
  });
})();
