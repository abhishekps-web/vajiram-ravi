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
  const [on, setOn] = useState(0);
  const wait = useRef(0);

  // a short pause before a panel opens under the pointer, so sweeping across the row doesn't open each in turn
  // a mouse only (user 2026-12-09, "first one should be in open state"): a finger scrolling past fired pointerenter on touch screens
  // and opened the panel under it, closing the first; there a tap opens a panel
  const hover = (i, e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(wait.current);
    wait.current = window.setTimeout(() => setOn(i), 110);
  };

  return (
    <ol className="ab-vals__row rv" style={{ '--d': '.1s' }} onPointerLeave={() => clearTimeout(wait.current)}>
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
