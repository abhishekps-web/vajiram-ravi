'use client';
import { Fragment, memo, useEffect, useRef, useState } from 'react';
import CarouselDots from '@/components/ui/carousel-dots';
import Button from '@/components/ui/button';

const SHOWN = 3;

// `head(viewAll)`: the group's header, drawn by the caller with the rail's "View all" beside its title (/courses); it opens the whole list in
// place, on phones as one column. Without it, "See all N" sits under the cards (/answer-sheets).
const CardRail = memo(function CardRail({ items: every, renderItem, getKey = it => it.id, noun = ['item', 'items'], tabs = [], tabOf, tabsLabel = `Filter ${noun[1]}`, head, label = '' }) {
  const [tab, setTab] = useState('all');
  const all = tab === 'all' || !tabOf ? every : every.filter(it => tabOf(it) === tab);
  const cnt = k => k === 'all' || !tabOf ? every.length : every.filter(it => tabOf(it) === k).length;
  const shownTabs = tabs.filter(([k]) => k === 'all' || cnt(k) > 0);
  const tr = useRef(null);
  const root = useRef(null);
  const [pos, setPos] = useState({ i: 0, stops: 0 });
  const [more, setMore] = useState(false);
  const [open, setOpen] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const toggle = () => {
    clearTimeout(timer.current);
    if (!more) { setMore(true); requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true))); }
    else {
      setOpen(false);
      timer.current = setTimeout(() => setMore(false), 650);
      const el = root.current?.closest('.cf-group, section') ?? root.current;
      const margin = el ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0;
      if (el && el.getBoundingClientRect().top < margin) {
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const lenis = window.__lenis;
        if (lenis) lenis.scrollTo(el, { offset: -margin, immediate: reduce, force: true });
        else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    }
  };
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = matchMedia('(max-width: 560px)');
    const on = () => setPhone(mq.matches);
    on(); mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const items = all;
  const car = !more && all.length > SHOWN;
  const [edge, setEdge] = useState({ prev: false, next: true });
  const n = items.length;
  const dots = pos.stops || n;
  const perOf = (el, step, gap) => Math.max(1, Math.floor((el.clientWidth - 20 + gap + 1) / step));
  const upd = () => {
    const el = tr.current;
    if (!el) return;
    const kids = el.children, step = kids.length > 1 ? kids[1].offsetLeft - kids[0].offsetLeft : el.clientWidth;
    const max = el.scrollWidth - el.clientWidth;
    const stops = Math.max(1, n - perOf(el, step, step - (kids[0]?.getBoundingClientRect().width || 0)) + 1);
    const card = el.scrollLeft >= max - 2 ? stops - 1 : Math.min(stops - 1, Math.max(0, Math.round(el.scrollLeft / (step || 1))));
    const d = stops;
    setPos(q => { const i = stops > 1 ? Math.round(card / (stops - 1) * (d - 1)) : 0; return q.i === i && q.stops === stops ? q : { i, stops }; });
    setEdge(e => { const prev = el.scrollLeft > 2, next = el.scrollLeft < max - 2; return e.prev === prev && e.next === next ? e : { prev, next }; });
  };
  const slide = dir => {
    const el = tr.current;
    if (!el || el.children.length < 2) return;
    const kids = el.children, step = kids[1].offsetLeft - kids[0].offsetLeft, gap = step - kids[0].getBoundingClientRect().width;
    const per = Math.max(1, Math.floor((el.clientWidth - 20 + gap + 1) / step));
    el.scrollBy({ left: dir * per * step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const go = d => {
    const el = tr.current;
    if (!el || n < 2 || !pos.stops) return;
    const kids = el.children, step = kids[1].offsetLeft - kids[0].offsetLeft;
    const card = Math.round(d / (dots - 1) * (pos.stops - 1));
    el.scrollTo({ left: card * step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  useEffect(() => { if (tr.current) tr.current.scrollLeft = 0; upd(); }, [n, tab, car]);
  const many = all.length > SHOWN;
  const viewAll = many && (
    <Button variant="link" iconEnd="arrow" className="cf-viewall" aria-expanded={open} aria-label={open ? `Show fewer ${label} ${noun[1]}` : `View all ${all.length} ${label} ${noun[1]}`} onClick={toggle}>{open ? 'Show fewer' : 'View all'}</Button>
  );
  const render = list => list.map(it => <Fragment key={getKey(it)}>{renderItem(it)}</Fragment>);
  return (
    <>
    {head?.(viewAll)}
    <div className="cf-rail" ref={root}>
      {shownTabs.length > 1 && (
        <div className="cf-tabs" role="group" aria-label={tabsLabel}>
          {shownTabs.map(([k, label]) => (
            <button key={k} type="button" className="cf-tab" aria-pressed={tab === k}
              onClick={() => { clearTimeout(timer.current); setTab(k); setMore(false); setOpen(false); }}>{label}<small>{cnt(k)}</small></button>
          ))}
        </div>
      )}
      <div className="cf-rail__car">
        <div className={`cf-grid${car ? ' cf-grid--car' : ''}${more && phone ? ' cf-grid--all' : ''}`} ref={tr} onScroll={upd}>
          {render(more && !phone ? items.slice(0, SHOWN) : items)}
        </div>
        {more && !phone && (
          <div className="cf-extra" data-open={open ? '' : undefined}>
            <div className="cf-extra__in"><div className="cf-grid">{render(items.slice(SHOWN))}</div></div>
          </div>
        )}
        {car && !phone && <>
          <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label={`Previous ${noun[1]}`} className="cf-arw cf-arw--prev" hidden={!edge.prev} onClick={() => slide(-1)} />
          <Button variant="outline" size="sm" iconOnly iconStart="arrow" label={`Next ${noun[1]}`} className="cf-arw cf-arw--next" hidden={!edge.next} onClick={() => slide(1)} />
        </>}
      </div>
      {dots > 1 && phone && !more && <div className="cf-rail__dots"><CarouselDots tone="light" label={`Scroll ${noun[1]}`} labels={Array.from({ length: dots }, (_, k) => `Show ${noun[1]}, position ${k + 1} of ${dots}`)} active={pos.i} onSelect={go} /></div>}
      {/* with the button up beside the title, a second one closes a long list from its end */}
      {many && (head ? more : !phone) && (
        <div className="cf-more">
          <Button variant="ghost" size="sm" iconEnd="chevron" aria-expanded={open} onClick={toggle}>{open ? 'Show fewer' : `See all ${all.length} ${noun[1]}`}</Button>
        </div>
      )}
    </div>
    </>
  );
});

export default CardRail;
