'use client';

import { useEffect } from 'react';

export default function DevReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.01 });
    const watch = (el) => { if (el.classList?.contains('rv') && !el.classList.contains('in')) io.observe(el); };
    let ready = false;
    const start = setTimeout(() => { ready = true; }, 3000);
    const mo = new MutationObserver((ms) => {
      if (!ready) return;
      ms.forEach((m) => {
        if (m.type === 'attributes') watch(m.target);
        else m.addedNodes.forEach((n) => { if (n.nodeType === 1) { watch(n); n.querySelectorAll?.('.rv:not(.in)').forEach(watch); } });
      });
    });
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    return () => { clearTimeout(start); mo.disconnect(); io.disconnect(); };
  }, []);
  return null;
}
