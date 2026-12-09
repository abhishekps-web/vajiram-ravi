'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Button from '@/components/ui/button';
import CarouselDots from '@/components/ui/carousel-dots';
import FilterBar from '@/components/ui/filter-bar';
import SectionWrapper from '@/components/ui/section-wrapper';
import SideIndex from '@/components/ui/side-index';
import { GS_BOOKS_PAGE as P, GS_BOOK_GROUPS, GS_BOOKS, amazonHref, amazonCartHref } from '@/lib/data/gs-postal-books';
import '@/app/tailwind-sections.css';

const svg16 = d => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={d} /></svg>
);
const PLUS = svg16('M8 3.5v9M3.5 8h9');
const TICK = svg16('M3.5 8.5l3 3 6-7');
const CROSS = svg16('M4.5 4.5l7 7M11.5 4.5l-7 7');
const ADD_ICONS = [PLUS, PLUS];
const IN_ICONS = [TICK, CROSS];
const XMARK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M6.758 17.243 12.001 12m5.243-5.243L12 12m0 0L6.758 6.757M12.001 12l5.243 5.243" /></svg>
);
const CART = (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M3 6h19l-3 10H6L3 6Zm0 0-.75-2.5" /><path d="M11 19.5a1.5 1.5 0 0 1-3 0M17 19.5a1.5 1.5 0 0 1-3 0" /></svg>
);

const rupees = n => `₹${n.toLocaleString('en-IN')}`;
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const BY_ASIN = new Map(GS_BOOKS.map(b => [b.asin, b]));
const GROUP_T = Object.fromEntries(GS_BOOK_GROUPS.map(g => [g.id, g.t]));
const haystack = b => `${b.title} ${GROUP_T[b.group]} ${b.edition}`.toLowerCase();

function BookCard({ b, i, on, hidden, onToggle }) {
  return (
    <article className="cf-card gsb-card rv" hidden={hidden} data-in={on ? '' : undefined} style={{ '--d': `${0.06 + (i % 3) * 0.07}s` }}>
      <a className="cf-card__a" href={amazonHref(b.asin)} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" />
      <span className="cf-card__pic gsb-card__pic"><img src={b.cover} alt="" width="320" height="430" loading="lazy" decoding="async" /></span>
      <div className="cf-card__body">
        {/* the edition on the title's line (user 2026-12-09, Hrishikesh, "merge the title and body"; was its own line under the title) */}
        <h3 className="cf-card__t">{b.title}<span className="gsb-card__ed"><span aria-hidden="true"> · </span><span className="vh">, </span>{P.edition.replace('{y}', b.edition)}</span></h3>
      </div>
      <div className="cf-card__ft">
        <div className="cf-card__start"><span><small>{P.onAmazon}</small><b>{rupees(b.price)}</b></span></div>
        <Button variant="outline" size="sm" className="gsb-add" selected={on} ariaLabel={on ? P.inLabel(b.title) : P.addLabel(b.title)}
          rollLabel={on ? P.remove : P.add} discIcons={on ? IN_ICONS : ADD_ICONS} onClick={() => onToggle(b.asin, !on)}>{on ? P.added : P.add}</Button>
      </div>
    </article>
  );
}

function BookRail({ g, books, shown, cart, onToggle }) {
  const grid = useRef(null);
  const [phone, setPhone] = useState(false);
  const [at, setAt] = useState(0);
  const vis = books.filter(b => shown.has(b.asin));
  const visKey = vis.map(b => b.asin).join();

  const mark = useCallback(() => {
    const el = grid.current;
    if (!el) return;
    const cards = [...el.children].filter(c => !c.hidden);
    if (!cards.length) return;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingInlineStart) || 0, x0 = el.getBoundingClientRect().left + pad;
    let cur = 0;
    cards.forEach((c, k) => { if (c.getBoundingClientRect().left - x0 < c.offsetWidth / 2) cur = k; });
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) cur = cards.length - 1;
    setAt(cur);
  }, []);

  useEffect(() => {
    const mq = matchMedia('(max-width: 560px)');
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  useEffect(() => { if (grid.current) grid.current.scrollLeft = 0; setAt(0); }, [visKey]);

  const go = k => {
    const el = grid.current, c = [...(el?.children || [])].filter(x => !x.hidden)[k];
    if (!c) return;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingInlineStart) || 0;
    el.scrollTo({ left: el.scrollLeft + c.getBoundingClientRect().left - el.getBoundingClientRect().left - pad, behavior: still() ? 'auto' : 'smooth' });
  };

  return (
    <div className="cf-rail">
      <div className="cf-grid" id={`gsbG-${g.id}`} ref={grid} onScroll={() => requestAnimationFrame(mark)}>
        {books.map((b, i) => <BookCard key={b.asin} b={b} i={i} on={cart.includes(b.asin)} hidden={!shown.has(b.asin)} onToggle={onToggle} />)}
      </div>
      {phone && vis.length > 1 && (
        <div className="cf-rail__dots">
          <CarouselDots tone="light" label={P.dots(g.t)} labels={vis.map((_, k) => P.dot(g.t, k + 1, vis.length))} active={Math.min(at, vis.length - 1)} onSelect={go} controls={`gsbG-${g.id}`} />
        </div>
      )}
    </div>
  );
}

// `onOpen`: the side column's summary (user 2026-12-09, Hrishikesh: "hide this list of books and instead show the number of items,
// the price, and an indication that it can be opened in a modal"): no list, one button with the count and the subtotal that opens the
// cart in its window (the bottom sheet on phones, a centred window from 1024px), then Buy on Amazon
function Cart({ id, cart, onRemove, pop, onOpen }) {
  const box = useRef(null);
  const books = cart.map(a => BY_ASIN.get(a));
  const n = books.length, sum = books.reduce((s, b) => s + b.price, 0);
  const remove = (a, k) => {
    const next = cart[k + 1] ?? cart[k - 1];
    onRemove(a);
    requestAnimationFrame(() => (box.current?.querySelector(`[data-asin="${next}"] .gsb-ci__x`) || box.current?.querySelector('.gsb-cart__t'))?.focus());
  };
  return (
    <section className="gsb-cart" aria-labelledby={`${id}H`} ref={box}>
      <div className="gsb-cart__hd">
        {CART}
        <h2 className="gsb-cart__t" id={`${id}H`} tabIndex={-1}>{P.cart.title}</h2>
        <span key={pop} className={`gsb-cart__n${n ? ' is-pop' : ' is-zero'}`} aria-label={P.cart.books(n)}>{n}</span>
      </div>
      {n === 0 && <p className="gsb-cart__empty">{P.cart.empty}</p>}
      {n > 0 && onOpen && (
        <button type="button" className="gsb-cart__open" aria-haspopup="dialog" aria-controls="gsbSheet" onClick={onOpen}>
          <span className="gsb-cart__covers" aria-hidden="true">{books.slice(-3).map(b => <img key={b.asin} src={b.cover} alt="" width="30" height="40" decoding="async" />)}</span>
          <span className="gsb-cart__info"><b>{P.cart.books(n)}</b><span>{P.cart.subtotal} {rupees(sum)}</span></span>
          <span className="gsb-cart__view">{P.cart.view}</span>
        </button>
      )}
      {n > 0 && !onOpen && (
        <ul className="gsb-cart__list" data-lenis-prevent>
          {books.map((b, k) => (
            <li key={b.asin} className="gsb-ci" data-asin={b.asin}>
              <img className="gsb-ci__cv" src={b.cover} alt="" width="30" height="40" decoding="async" />
              <span><b className="gsb-ci__t">{b.title}</b><span className="gsb-ci__p">{rupees(b.price)}</span></span>
              <button type="button" className="gsb-ci__x" aria-label={P.cart.removeLabel(b.title)} onClick={() => remove(b.asin, k)}>{XMARK}</button>
            </li>
          ))}
        </ul>
      )}
      {n > 0 && !onOpen && <dl className="gsb-cart__sum"><dt>{P.cart.subtotal}</dt><dd>{rupees(sum)}</dd></dl>}
      <Button href={n ? amazonCartHref(cart) : '#'} disabled={!n} target="_blank" iconEnd="arrow" fullWidth className="gsb-cart__go">{P.cart.go}</Button>
      <p className="gsb-cart__note">{P.cart.note}</p>
    </section>
  );
}

export default function GsPostalBooksPage() {
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const cartRef = useRef([]);
  const [pop, setPop] = useState(0);
  const [live, setLive] = useState('');
  const [sheet, setSheet] = useState(false);
  const opener = useRef(null);
  const panel = useRef(null);

  const terms = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const shown = useMemo(() => new Set(GS_BOOKS.filter(b => terms.every(w => haystack(b).includes(w))).map(b => b.asin)), [terms]);
  const groups = GS_BOOK_GROUPS.map(g => {
    const books = GS_BOOKS.filter(b => b.group === g.id);
    return { ...g, books, n: books.filter(b => shown.has(b.asin)).length };
  });
  const index = groups.filter(g => g.n > 0).map(g => ({ id: g.id, label: g.t, count: g.n }));
  const n = cart.length, sum = cart.reduce((s, a) => s + BY_ASIN.get(a).price, 0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(P.storageKey) || '[]');
      const list = (Array.isArray(saved) ? saved : Object.keys(saved)).filter((a, i, all) => BY_ASIN.has(a) && all.indexOf(a) === i);
      cartRef.current = list;
      setCart(list);
    } catch {}
    const m = location.hash.match(/^#sub[=-]([\w-]+)$/);
    if (m) setTimeout(() => document.getElementById(`sub-${m[1]}`)?.scrollIntoView({ block: 'start' }), 0);
    import('@/components/ui/reason-cards').then(r => r.initReasonDots('gsbInsideCards'));
  }, []);

  const toggle = useCallback((a, on) => {
    const c = cartRef.current;
    if (on === c.includes(a)) return;
    const next = on ? [...c, a] : c.filter(x => x !== a);
    cartRef.current = next;
    setCart(next);
    try { localStorage.setItem(P.storageKey, JSON.stringify(next)); } catch {}
    setLive(P.cart.live(BY_ASIN.get(a).title, on, next.length, rupees(next.reduce((t, x) => t + BY_ASIN.get(x).price, 0))));
    if (on && !still()) setPop(p => p + 1);
  }, []);
  const removeOne = useCallback(a => toggle(a, false), [toggle]);

  const openSheet = useCallback(() => { opener.current = document.activeElement; setSheet(true); }, []);
  const closeSheet = useCallback(() => {
    setSheet(false);
    requestAnimationFrame(() => opener.current?.isConnected && opener.current.focus());
  }, []);

  useEffect(() => { if (!n && sheet) setSheet(false); }, [n, sheet]);

  useEffect(() => {
    if (!sheet) return undefined;
    const p = panel.current;
    p?.querySelector('[data-sheet-x]')?.focus();
    const key = e => {
      if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
      if (e.key !== 'Tab' || !p) return;
      const f = [...p.querySelectorAll('button:not([disabled]), a[href]:not([aria-disabled="true"])')].filter(el => el.offsetParent);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); document.documentElement.style.overflow = prev; };
  }, [sheet, closeSheet]);

  return (
    <>
      <FilterBar query={query} onQuery={setQuery} searchLabel={P.searchLabel} filters={[]} clearLabel="Clear" />
      <SectionWrapper id="books" aria-label={P.listLabel} tight className="cu:[#books&]:pt-[40px]! cu:max-[1023px]:[#books&]:pt-0! cu:max-[640px]:[#books&]:pb-0!">
        <div className="cf-cols cu:p-0!">
          <div className="cf-main">
            <div id="cfGroups">
              {groups.map(g => (
                <section key={g.id} id={`sub-${g.id}`} className="cf-group" aria-labelledby={`gsbg-${g.id}`} hidden={g.n === 0}>
                  <header className="cf-group__head rv">
                    <h2 id={`gsbg-${g.id}`} className="cf-group__t cu:font-medium! cu:[font-size:clamp(26px,2.5vw,36px)]!">{g.t}</h2>
                    <p className="cf-group__sub">{g.sub}</p>
                  </header>
                  <BookRail g={g} books={g.books} shown={shown} cart={cart} onToggle={toggle} />
                </section>
              ))}
            </div>
            {shown.size === 0 && <p className="cf-none">{P.empty} <button type="button" className="cf-clear" onClick={() => setQuery('')}>{P.clearSearch}</button></p>}
          </div>
          <SideIndex title={P.sideTitle} items={index} prefix="sub-" hashKey="sub" style={{ '--d': '.2s' }}>
            <Cart id="gsbCart" cart={cart} onRemove={removeOne} pop={pop} onOpen={openSheet} />
          </SideIndex>
        </div>
      </SectionWrapper>
      <p className="vh" aria-live="polite">{live}</p>
      {n > 0 && (
        <div className="gsb-mbar">
          <button type="button" className="gsb-mbar__btn" aria-haspopup="dialog" aria-expanded={sheet} aria-controls="gsbSheet" onClick={openSheet}>
            <span className="gsb-mbar__ic">{CART}<span key={pop} className="gsb-mbar__n is-pop">{n}</span></span>
            <span className="gsb-mbar__tx"><b>{P.cart.inCart(n)}</b><span>{rupees(sum)}</span></span>
            <span className="gsb-mbar__go">{P.cart.view}</span>
          </button>
        </div>
      )}
      {/* in <body>: <main> is its own stacking layer, under the header, so the dim layer left the header bright */}
      {sheet && createPortal(
        <div className="cf-sheet gsb-sheet" id="gsbSheet">
          <div className="cf-sheet__ov" onClick={closeSheet} />
          <div className="cf-sheet__p" role="dialog" aria-modal="true" aria-label={P.cart.title} ref={panel}>
            <span className="cf-sheet__grab" aria-hidden="true" />
            {/* the standard close (outline xs, no shadow), as every sheet and dialog (user 2026-12-10, "the close button is not updated why check all pages") */}
            <Button variant="outline" size="xs" iconOnly iconStart="close" label={P.cart.close} shadow={false} className="gsb-sheet__x" data-sheet-x="" onClick={closeSheet} />
            <div className="cf-sheet__bd" data-lenis-prevent>
              <Cart id="gsbSheetCart" cart={cart} onRemove={removeOne} pop={pop} />
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
