'use client';
import { useEffect } from 'react';

export function initStorybook() {
  const root = document.getElementById('storybook');
  if (!root) return () => {};
  const live = root.querySelector('[data-sb-live]');
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

  const copy = async e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); } catch { return; }
    b.classList.add('is-copied');
    if (live) live.textContent = `${v} copied`;
    later(() => b.classList.remove('is-copied'), 1400);
  };

  const curves = root.querySelector('[data-sb-curves]');
  const play = () => {
    if (!curves) return;
    curves.classList.remove('is-play');
    void curves.offsetWidth;
    curves.classList.add('is-play');
  };

  const demo = root.querySelector('[data-sb-demo]');
  const replay = () => {
    if (!demo) return;
    demo.classList.remove('in');
    void demo.offsetWidth;
    requestAnimationFrame(() => demo.classList.add('in'));
  };

  const click = e => {
    if (e.target.closest('[data-sb-play]')) play();
    else if (e.target.closest('[data-sb-replay]')) replay();
    else copy(e);
  };
  root.addEventListener('click', click);

  let io;
  if (demo || curves) {
    io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      if (en.target === demo) demo.classList.add('in');
      else later(play, 500);
    }), { threshold: 0.4 });
    [demo, curves].filter(Boolean).forEach(el => io.observe(el));
  }

  return () => {
    root.removeEventListener('click', click);
    io?.disconnect();
    timers.forEach(clearTimeout);
  };
}

export default function StorybookBehaviour() {
  useEffect(() => initStorybook(), []);
  return null;
}
