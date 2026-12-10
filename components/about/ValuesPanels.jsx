'use client';
import { useRef, useState } from 'react';
import { ABOUT_VALUES } from '@/lib/data/about';

const pad = n => String(n).padStart(2, '0');

// Our values as photograph panels that open under the pointer: the five values side by side, one standing open (its number,
// title and sentence over the photograph), the others narrow, their number at the top and their title running up the side.
// Pointing at a panel, clicking it or tabbing to it opens it, the others closing up. On phones the panels stack as an
// accordion, a tap opening one (public/css/about.css, .ab-val). The words and photographs: lib/data/about.js ABOUT_VALUES.
export default function ValuesPanels() {
  const { items } = ABOUT_VALUES;
  const [on, setOnState] = useState(0);
  const wait = useRef(0);
  const row = useRef(null);
  const cur = useRef(0);

  // On phones (the stacked accordion) opening a panel below the open one closed that one above it, so the tapped panel rose
  // 324px under the finger as it opened (user 2026-12-11, "the carousel has a jump"): while the heights ease (.6s), the page is
  // scrolled by however far the tapped panel has moved, every frame, so it stays where it was touched and opens downward
  const setOn = (i) => {
    if (i === cur.current) return;
    cur.current = i;
    const phone = window.matchMedia('(max-width: 760px)').matches;
    const el = phone && row.current ? row.current.children[i] : null;
    const top0 = el ? el.getBoundingClientRect().top : 0;
    setOnState(i);
    if (!el) return;
    const t0 = performance.now();
    const keep = () => {
      const d = el.getBoundingClientRect().top - top0;
      if (Math.abs(d) >= 1) {
        const y = window.scrollY + d;
        if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo(0, y);
      }
      if (performance.now() - t0 < 750) requestAnimationFrame(keep);
    };
    requestAnimationFrame(keep);
  };

  // a short pause before a panel opens under the pointer, so sweeping across the row doesn't open each in turn
  // a mouse only (user 2026-12-09, "first one should be in open state"): a finger scrolling past fired pointerenter on touch screens
  // and opened the panel under it, closing the first; there a tap opens a panel
  const hover = (i, e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(wait.current);
    wait.current = window.setTimeout(() => setOn(i), 110);
  };

  return (
    <ol ref={row} className="ab-vals__row rv" style={{ '--d': '.1s' }} onPointerLeave={() => clearTimeout(wait.current)}>
      {items.map((item, i) => (
        <li key={item.title} className="ab-val" data-on={i === on ? '' : undefined} onPointerEnter={e => hover(i, e)}>
          <img src={item.photo.src} alt="" width={item.photo.width} height={item.photo.height} loading="lazy" decoding="async" />
          <button type="button" className="ab-val__btn" aria-expanded={i === on} aria-controls={`abVal${i}`} onClick={() => setOn(i)} onFocus={() => setOn(i)}>
            <span className="ab-val__no" aria-hidden="true">{pad(i + 1)}</span>
            <span className="ab-val__side">{item.title}</span>
          </button>
          <div className="ab-val__body" id={`abVal${i}`} aria-hidden={i !== on}>
            <p className="ab-val__big" aria-hidden="true">{pad(i + 1)}</p>
            <h3 className="ab-val__t">{item.title}</h3>
            <p className="ab-val__d">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
