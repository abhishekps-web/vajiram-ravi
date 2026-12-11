'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Button from '@/components/ui/button';
import CarouselDots from '@/components/ui/carousel-dots';
import FilterBar from '@/components/ui/filter-bar';
import SectionWrapper from '@/components/ui/section-wrapper';
import SideIndex from '@/components/ui/side-index';
import { GS_BOOKS_PAGE as P, GS_BOOK_GROUPS, GS_BOOKS, amazonHref } from '@/lib/data/gs-postal-books';
import '@/app/tailwind-sections.css';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const GROUP_T = Object.fromEntries(GS_BOOK_GROUPS.map(g => [g.id, g.t]));
const haystack = b => `${b.title} ${GROUP_T[b.group]} ${b.edition}`.toLowerCase();

function BookCard({ b, i, hidden }) {
  return (
    <article className="cf-card gsb-card rv" hidden={hidden} style={{ '--d': `${0.06 + (i % 3) * 0.07}s` }}>
      <a className="cf-card__a" href={amazonHref(b.asin)} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" />
      <span className="cf-card__pic gsb-card__pic"><img src={b.cover} alt="" width="320" height="430" loading="lazy" decoding="async" /></span>
      <div className="cf-card__body">
        {/* the title on one line, the edition under it, and no price (user 2026-12-11, "lets remove the price and make the title in one line
            and the edition in another line"; was "Title · 2027 edition" over "On Amazon ₹350") */}
        <h3 className="cf-card__t"><span className="gsb-card__name">{b.title}</span><span className="vh">, </span><span className="gsb-card__ed">{P.edition.replace('{y}', b.edition)}</span></h3>
      </div>
      <div className="cf-card__ft">
        <Button variant="outline" size="sm" fullWidth className="gsb-add" href={amazonHref(b.asin)} target="_blank" rel="noopener" ariaLabel={P.buyLabel(b.title)}>{P.buy}</Button>
      </div>
    </article>
  );
}

function BookRail({ g, books, shown }) {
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
        {books.map((b, i) => <BookCard key={b.asin} b={b} i={i} hidden={!shown.has(b.asin)} />)}
      </div>
      {phone && vis.length > 1 && (
        <div className="cf-rail__dots">
          <CarouselDots tone="light" label={P.dots(g.t)} labels={vis.map((_, k) => P.dot(g.t, k + 1, vis.length))} active={Math.min(at, vis.length - 1)} onSelect={go} controls={`gsbG-${g.id}`} />
        </div>
      )}
    </div>
  );
}

export default function GsPostalBooksPage() {
  const [query, setQuery] = useState('');

  const terms = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const shown = useMemo(() => new Set(GS_BOOKS.filter(b => terms.every(w => haystack(b).includes(w))).map(b => b.asin)), [terms]);
  const groups = GS_BOOK_GROUPS.map(g => {
    const books = GS_BOOKS.filter(b => b.group === g.id);
    return { ...g, books, n: books.filter(b => shown.has(b.asin)).length };
  });
  const index = groups.filter(g => g.n > 0).map(g => ({ id: g.id, label: g.t, count: g.n }));

  useEffect(() => {
    const m = location.hash.match(/^#sub[=-]([\w-]+)$/);
    if (m) setTimeout(() => document.getElementById(`sub-${m[1]}`)?.scrollIntoView({ block: 'start' }), 0);
    import('@/components/ui/reason-cards').then(r => r.initReasonDots('gsbInsideCards'));
  }, []);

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
                    <h2 id={`gsbg-${g.id}`} className="cf-group__t cu:font-medium! cu:[font-size:clamp(26px,2.8vw,40px)]!">{g.t}</h2>
                    <p className="cf-group__sub">{g.sub}</p>
                  </header>
                  <BookRail g={g} books={g.books} shown={shown} />
                </section>
              ))}
            </div>
            {shown.size === 0 && <p className="cf-none">{P.empty} <button type="button" className="cf-clear" onClick={() => setQuery('')}>{P.clearSearch}</button></p>}
          </div>
          {/* the subjects alone in the side rail: the "Talk to us" box under them (and under the books on phones) removed (user 2026-12-11,
              "remove the banner") */}
          <SideIndex title={P.sideTitle} items={index} prefix="sub-" hashKey="sub" tabs style={{ '--d': '.2s' }}>
            <div className="cf-help">
              <p className="cf-help__k">{P.help.k}</p>
              <p className="cf-help__t">{P.help.t}</p>
              <p className="cf-help__p">{P.help.p}</p>
              <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="expert">{P.help.cta}</Button>
            </div>
          </SideIndex>
        </div>
      </SectionWrapper>
    </>
  );
}
