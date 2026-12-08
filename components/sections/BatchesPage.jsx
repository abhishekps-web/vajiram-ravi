'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Button from '@/components/ui/button';
import CarouselDots from '@/components/ui/carousel-dots';
import SectionWrapper from '@/components/ui/section-wrapper';
import BatchCard from '@/components/ui/batch-card';
import FilterBar from '@/components/ui/filter-bar';
import SideIndex from '@/components/ui/side-index';
import { MEDIUMS } from '@/lib/data/course-finder';
import '@/app/tailwind-sections.css';

const fmt = (iso, opts) => new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', ...opts }).format(new Date(`${iso}T00:00:00Z`));
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
const SHOWN = 3;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function BatchRail({ id, n, open, onToggle, P, children }) {
  const tr = useRef(null);
  const [edge, setEdge] = useState({ prev: false, next: true });
  const [pos, setPos] = useState({ i: 0, stops: 1 });
  const [phone, setPhone] = useState(false);
  const car = !open && n > SHOWN;
  const kids = () => [...(tr.current?.children || [])].filter(c => !c.hidden);
  const step = () => { const k = kids(); return k.length > 1 ? k[1].offsetLeft - k[0].offsetLeft : tr.current.clientWidth; };
  const per = () => { const k = kids(), s = step(), w = k[0]?.getBoundingClientRect().width || s; return Math.max(1, Math.floor((tr.current.clientWidth - 20 + (s - w) + 1) / s)); };
  const upd = () => {
    const el = tr.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const stops = Math.max(1, n - per() + 1);
    const card = el.scrollLeft >= max - 2 ? stops - 1 : Math.min(stops - 1, Math.max(0, Math.round(el.scrollLeft / (step() || 1))));
    const d = Math.min(stops, 7);
    setPos(q => { const i = stops > 1 ? Math.round(card / (stops - 1) * (d - 1)) : 0; return q.i === i && q.stops === stops ? q : { i, stops }; });
    setEdge(e => { const prev = el.scrollLeft > 2, next = el.scrollLeft < max - 2; return e.prev === prev && e.next === next ? e : { prev, next }; });
  };
  const slide = dir => tr.current?.scrollBy({ left: dir * per() * step(), behavior: reduced() ? 'auto' : 'smooth' });
  const dots = Math.min(pos.stops, 7);
  const go = d => tr.current?.scrollTo({ left: Math.round(d / (dots - 1) * (pos.stops - 1)) * step(), behavior: reduced() ? 'auto' : 'smooth' });
  useEffect(() => {
    const mq = matchMedia('(max-width: 560px)');
    const on = () => { setPhone(mq.matches); upd(); };
    on(); mq.addEventListener('change', on); window.addEventListener('resize', upd);
    return () => { mq.removeEventListener('change', on); window.removeEventListener('resize', upd); };
  }, []);
  useEffect(() => { if (tr.current) tr.current.scrollLeft = 0; upd(); }, [n, car]);
  useEffect(() => {
    const el = tr.current;
    if (!el || !car) return undefined;
    const io = new IntersectionObserver(es => es.forEach(e => e.target.toggleAttribute('data-peek', e.intersectionRatio < 0.12)), { root: el, threshold: [0, 0.12] });
    [...el.children].forEach(c => io.observe(c));
    return () => { io.disconnect(); [...el.children].forEach(c => c.removeAttribute('data-peek')); };
  }, [car, n]);
  return (
    <div className="cf-rail">
      <div className="cf-rail__car">
        <div id={`bgrid-${id}`} ref={tr} onScroll={upd}
          className={`cf-grid${car ? ' cf-grid--car' : ''} cu:gap-(--card-gap)! cu:min-[1024px]:max-[1180px]:[&:not(.cf-grid--car)]:grid-cols-2! cu:min-[561px]:max-[1180px]:[&.cf-grid--car]:auto-cols-[calc((100%-var(--card-gap))/2)]! cu:min-[561px]:[&.cf-grid--car]:pt-4! cu:min-[561px]:[&.cf-grid--car]:px-10! cu:min-[561px]:[&.cf-grid--car]:pb-16! cu:min-[561px]:[&.cf-grid--car]:mt-3! cu:min-[561px]:[&.cf-grid--car]:-mx-10! cu:min-[561px]:[&.cf-grid--car]:-mb-14! cu:min-[561px]:[&.cf-grid--car]:scroll-px-10! cu:min-[1181px]:[&.cf-grid--car]:auto-cols-[calc((100%-2*var(--card-gap))/3)]! cu:[&>*]:snap-start cu:[&>*]:[transition:opacity_.3s_var(--ease)] cu:[&>[data-peek]]:opacity-0`}>
          {children}
        </div>
        {car && !phone && <>
          <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label={P.prev} className="cf-arw cf-arw--prev" hidden={!edge.prev} onClick={() => slide(-1)} />
          <Button variant="outline" size="sm" iconOnly iconStart="arrow" label={P.next} className="cf-arw cf-arw--next" hidden={!edge.next} onClick={() => slide(1)} />
        </>}
      </div>
      {dots > 1 && phone && <div className="cf-rail__dots"><CarouselDots tone="light" label={P.dotsLabel} labels={Array.from({ length: dots }, (_, k) => `${P.dotsLabel}, position ${k + 1} of ${dots}`)} active={pos.i} onSelect={go} /></div>}
      {n > SHOWN && !phone && (
        <div className="cf-more">
          <Button variant="ghost" size="sm" iconEnd="chevron" aria-expanded={open} aria-controls={`bgrid-${id}`} onClick={onToggle}>{open ? P.fewer : P.seeAll.replace('{n}', n)}</Button>
        </div>
      )}
    </div>
  );
}

export default function BatchesPage({ items, groups, copy: P }) {
  const [query, setQuery] = useState('');
  const [month, setMonth] = useState('all');
  const [medium, setMedium] = useState('all');
  const [now, setNow] = useState(null);
  const first = useRef(true);
  const [open, setOpen] = useState({});
  const grown = useRef(null);

  useEffect(() => {
    setNow(today());
    const m = location.hash.match(/^#cat=([w-]+)$/);
    if (m) setTimeout(() => document.getElementById(`cat-${m[1]}`)?.scrollIntoView({ block: 'start' }), 0);
  }, []);

  const months = useMemo(() => [...new Set(items.map(b => b.start.slice(0, 7)))], [items]);
  const live = useMemo(() => (now ? items.filter(b => b.start >= now) : items), [items, now]);
  const terms = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const shown = b => live.includes(b)
    && (month === 'all' || b.start.startsWith(month))
    && (medium === 'all' || b.medium === medium)
    && terms.every(w => `${b.name} ${b.group.t}`.toLowerCase().includes(w));
  const count = items.filter(shown).length;

  const liveMonths = months.filter(m => live.some(b => b.start.startsWith(m)));
  const firstYear = liveMonths[0]?.slice(0, 4);
  const filters = [
    { label: P.monthLabel, value: month, onChange: setMonth, items: [{ id: 'all', label: P.allMonths }, ...liveMonths.map(m => ({ id: m, label: fmt(`${m}-01`, m.startsWith(firstYear) ? { month: 'long' } : { month: 'long', year: 'numeric' }) }))] },
    { label: P.mediumLabel, value: medium, onChange: setMedium, items: MEDIUMS.filter(o => o.id === 'all' || live.some(b => b.medium === o.id)) },
  ];
  const index = groups.map(g => ({ id: g.id, label: g.t, count: items.filter(b => b.group.id === g.id && shown(b)).length })).filter(i => i.count > 0);
  const clearAll = () => { setMonth('all'); setMedium('all'); setQuery(''); };

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    document.querySelectorAll('#batchGrid > section:not([hidden]) > .rise').forEach(g => {
      const cards = [...g.children].filter(c => !c.hidden);
      cards.forEach((c, i) => { c.style.setProperty('--i', Math.min(i, 8)); c.style.transition = 'none'; });
      g.classList.remove('in');
      void g.offsetWidth;
      cards.forEach(c => { c.style.transition = ''; });
      requestAnimationFrame(() => g.classList.add('in'));
    });
  }, [month, medium, query]);

  const toggle = id => { grown.current = open[id] ? null : id; setOpen(o => ({ ...o, [id]: !o[id] })); };

  useEffect(() => {
    const id = grown.current;
    grown.current = null;
    if (!id || reduced()) return;
    const cards = [...document.querySelectorAll(`#bgrid-${id} > :not([hidden])`)].slice(SHOWN);
    cards.forEach((c, i) => { c.style.setProperty('--i', Math.min(i, 8)); c.style.transition = 'none'; c.style.opacity = '0'; c.style.transform = 'translateY(18px)'; });
    void document.body.offsetWidth;
    cards.forEach(c => { c.style.transition = ''; c.style.opacity = ''; c.style.transform = ''; });
  }, [open]);

  return (
    <>
      <FilterBar query={query} onQuery={setQuery} searchLabel={P.searchLabel} filters={filters} count={count} noun={[P.one, P.many]} />
      <SectionWrapper id="all-batches" aria-label={P.listLabel} tight className="cu:[#all-batches&]:pt-[40px]! cu:max-[1023px]:[#all-batches&]:pt-0!">
        <div className="cf-cols cu:p-0!">
          <div className="cf-main">
            <div id="batchGrid" className="cu:grid cu:grid-cols-[minmax(0,1fr)] cu:gap-[56px] cu:max-[560px]:gap-[44px] cu:text-left cu:[&_[hidden]]:hidden!">
              {groups.map(g => {
                const inGroup = items.filter(b => b.group.id === g.id).sort((a, b) => a.start.localeCompare(b.start));
                const vis = inGroup.filter(shown);
                const n = vis.length;
                const more = !open[g.id];
                if (!inGroup.length) return null;
                return (
                  <section key={g.id} id={`cat-${g.id}`} data-group={g.id} className="cu:scroll-mt-[calc(var(--cf-top)+var(--cf-bar-h)+24px)] cu:max-[1023px]:scroll-mt-[calc(var(--cf-top)+var(--cf-bar-h)+70px)]" aria-labelledby={`bg-${g.id}`} hidden={n === 0}>
                    <header className="cf-group__head rv">
                      <h2 id={`bg-${g.id}`} className="cf-group__t">{g.t}</h2>
                      <p className="cf-group__sub">{g.sub}</p>
                    </header>
                    <BatchRail id={g.id} n={n} open={!more} onToggle={() => toggle(g.id)} P={P}>
                      {inGroup.map(b => (
                        <div key={b.key} data-group={b.group.id} hidden={!shown(b)} className="cu:flex cu:[&>article]:w-full cu:[&_article_h3]:text-[22px]!">
                          <BatchCard b={{ n: b.name, full: b.name, d: `${fmt(b.start, { day: 'numeric' })} ${fmt(b.start, { month: 'short' })}`, tgt: b.tgt, chip: b.limited ? 'Limited seats' : undefined }} fam={b.group} year={b.start.slice(0, 4)} />
                        </div>
                      ))}
                    </BatchRail>
                  </section>
                );
              })}
            </div>
            {count === 0 && <p className="cf-none">{P.empty} <button type="button" className="cf-clear" onClick={clearAll}>Clear filters</button></p>}
          </div>
          <SideIndex title={P.sideTitle} items={index} style={{ '--d': '.2s' }}>
            <div className="cf-help">
              <p className="cf-help__k">{P.help.k}</p>
              <p className="cf-help__t">{P.help.t}</p>
              <p className="cf-help__p">{P.help.p}</p>
              <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="">{P.help.cta}</Button>
            </div>
          </SideIndex>
        </div>
      </SectionWrapper>
    </>
  );
}
