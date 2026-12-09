'use client';
import { useEffect, useRef, useState } from 'react';

const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

export default function SideIndex({ title, items, prefix = 'cat-', hashKey = 'cat', className = '', style, children }) {
  const [active, setActive] = useState(items[0]?.id);
  const list = useRef(null);
  const jump = useRef(0);
  const ids = items.map(i => i.id).join(',');

  useEffect(() => {
    const secs = items.map(i => document.getElementById(`${prefix}${i.id}`)).filter(Boolean);
    if (!secs.length) return undefined;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const shown = secs.filter(s => !s.hidden);
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const past = shown.filter(s => s.getBoundingClientRect().top <= innerHeight * 0.4);
      const cur = end && past.length ? shown[shown.length - 1] : past[past.length - 1] || shown[0];
      if (cur) setActive(cur.id.slice(prefix.length));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, [ids, prefix]);

  useEffect(() => {
    const el = list.current;
    const cur = el?.querySelector('[aria-current="true"]');
    if (!el || !cur) return;
    if (matchMedia('(max-width: 1023px)').matches) {
      const edge = 24, l = cur.offsetLeft, r = l + cur.offsetWidth;
      if (el.scrollWidth > el.clientWidth + 1 && (l - edge < el.scrollLeft || r + edge > el.scrollLeft + el.clientWidth)) el.scrollTo({ left: Math.max(0, l - (el.clientWidth - cur.offsetWidth) / 2), behavior: Date.now() < jump.current ? 'auto' : smooth() });
      return;
    }
    if (el.scrollHeight <= el.clientHeight + 1) return;
    el.scrollTo({ top: Math.max(0, cur.offsetTop - (el.clientHeight - cur.offsetHeight) / 2), behavior: smooth() });
  }, [active]);

  const pick = id => {
    setActive(id);
    try { history.replaceState(null, '', `#${hashKey}=${id}`); } catch {}
    jump.current = Date.now() + 2000;
    addEventListener('scrollend', () => { jump.current = 0; }, { once: true });
    document.getElementById(`${prefix}${id}`)?.scrollIntoView({ behavior: smooth(), block: 'start' });
  };

  return (
    <aside className={`cf-side rv ${className}`} aria-label={title} style={style}>
      <p className="cf-side__k">{title}</p>
      <ul className="cf-side__list" data-lenis-prevent ref={list}>
        {items.map((i, n) => (
          <li key={i.id} className={i.group && i.group !== items[n - 1]?.group ? 'cf-side__gi' : undefined}>
            {i.group && i.group !== items[n - 1]?.group && <span className="cf-side__g">{i.group}</span>}
            <a href={`#${hashKey}=${i.id}`} className="cf-topic" aria-current={active === i.id ? 'true' : undefined}
              onClick={e => { e.preventDefault(); pick(i.id); }}>
              <span>{i.label}</span>{i.count != null && <b>{i.count}</b>}
            </a>
          </li>
        ))}
      </ul>
      {children}
    </aside>
  );
}
