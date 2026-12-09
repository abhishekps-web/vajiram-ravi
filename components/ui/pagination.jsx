'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Button from '@/components/ui/button';
import '@/app/tailwind-sections.css';

const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);

export function pageItems(page, pages, sib = 1) {
  if (pages <= 5 + 2 * sib) return range(1, pages);
  const start = Math.max(Math.min(page - sib, pages - 2 - sib * 2), 3);
  const end = Math.min(Math.max(page + sib, 3 + sib * 2), pages - 2);
  return [
    1,
    ...(start > 3 ? ['…'] : [2]),
    ...range(start, end),
    ...(end < pages - 2 ? ['…'] : [pages - 1]),
    pages,
  ];
}

export default function Pagination({ page, pages, onChange, label = 'Pages', prev = 'Previous page', next = 'Next page', pageLabel = (n) => `Page ${n}`, className = '' }) {
  const listRef = useRef(null);
  const [ind, setInd] = useState(null);
  const placed = useRef(false);
  const [narrow, setNarrow] = useState(false);
  const navRef = useRef(null);
  const anchor = useRef(null);
  const go = (n) => {
    anchor.current = navRef.current?.getBoundingClientRect().top ?? null;
    onChange(n);
  };

  useLayoutEffect(() => {
    if (anchor.current == null || !navRef.current) return;
    const diff = navRef.current.getBoundingClientRect().top - anchor.current;
    anchor.current = null;
    if (Math.abs(diff) < 1) return;
    const y = window.scrollY + diff;
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo({ top: y, behavior: 'instant' });
  }, [page]);

  useEffect(() => {
    const q = window.matchMedia('(max-width: 560px)');
    const sync = () => setNarrow(q.matches);
    sync();
    q.addEventListener('change', sync);
    return () => q.removeEventListener('change', sync);
  }, []);

  useLayoutEffect(() => {
    const place = () => {
      const cur = listRef.current?.querySelector('[aria-current="page"]');
      if (!cur) return;
      setInd({ x: cur.offsetLeft, w: cur.offsetWidth, instant: !placed.current });
      placed.current = true;
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [page, pages, narrow]);

  if (pages < 2) return null;
  const items = pageItems(page, pages, narrow ? 0 : 1);
  return (
    <nav ref={navRef} aria-label={label} className={`cu:flex cu:items-center cu:justify-center cu:gap-3 cu:max-[560px]:gap-2 ${className}`.trim()}>
      <Button variant="outline" size="sm" shadow={false} iconOnly iconStart="arrow-left" ariaLabel={prev} disabled={page <= 1} onClick={() => go(page - 1)} />
      <div className={`tabs${ind ? ' has-ind' : ''}`}>
        <ol ref={listRef} className="tabs__list cu:m-0 cu:p-0 cu:list-none">
          <span aria-hidden="true" className={`tabs__ind${ind?.instant ? ' is-instant' : ''}`} style={ind ? { width: ind.w, transform: `translateX(${ind.x}px)` } : undefined} />
          {items.map((n, i) => (
            <li key={n === '…' ? `gap${i}` : n} className="cu:flex">
              {n === '…'
                ? <span aria-hidden="true" className="tab cu:cursor-default cu:pointer-events-none cu:px-1.5! cu:text-[#6B5A4E]!">…</span>
                : <button type="button" className="tab cu:min-w-10 cu:justify-center cu:aria-[current=page]:text-white! cu:aria-[current=page]:bg-transparent! cu:aria-[current=page]:cursor-default" aria-label={pageLabel(n)} aria-current={n === page ? 'page' : undefined} onClick={() => n !== page && go(n)}>{n}</button>}
            </li>
          ))}
        </ol>
      </div>
      <Button variant="outline" size="sm" shadow={false} iconOnly iconStart="arrow" ariaLabel={next} disabled={page >= pages} onClick={() => go(page + 1)} />
    </nav>
  );
}
