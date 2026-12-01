'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import BatchCard from '@/components/ui/batch-card';
import FilterBar from '@/components/ui/filter-bar';
import SideIndex from '@/components/ui/side-index';
import { MEDIUMS } from '@/lib/data/course-finder';
import '@/app/tailwind-sections.css';

const fmt = (iso, opts) => new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', ...opts }).format(new Date(`${iso}T00:00:00Z`));
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
const UP = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M8 13.5v-11" /><path d="M3.6 7.4C5.9 6.6 7.4 4.8 8 2.5 8.6 4.8 10.1 6.6 12.4 7.4" />
  </svg>
);
const toTop = () => {
  if (window.__lenis) window.__lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};
const GRID ='cu:grid cu:grid-cols-3 cu:gap-(--card-gap) cu:mt-[28px] cu:max-[1180px]:grid-cols-2 cu:max-[1023px]:grid-cols-3 cu:max-[900px]:grid-cols-2 cu:max-[640px]:grid-cols-1 cu:max-[640px]:max-w-[420px] cu:max-[640px]:mx-auto';

export default function BatchesPage({ items, groups, copy: P }) {
  const [query, setQuery] = useState('');
  const [month, setMonth] = useState('all');
  const [medium, setMedium] = useState('all');
  const [now, setNow] = useState(null);
  const first = useRef(true);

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

  return (
    <>
      <FilterBar query={query} onQuery={setQuery} searchLabel={P.searchLabel} filters={filters} count={count} noun={[P.one, P.many]} />
      <SectionWrapper id="all-batches" aria-label={P.listLabel} tight>
        <div className="cf-cols cu:p-0!">
          <div className="cf-main">
            <div id="batchGrid" className="cu:grid cu:gap-[56px] cu:max-[560px]:gap-[44px] cu:text-left cu:[&_[hidden]]:hidden!">
              {groups.map(g => {
                const inGroup = items.filter(b => b.group.id === g.id).sort((a, b) => a.start.localeCompare(b.start));
                const n = inGroup.filter(shown).length;
                if (!inGroup.length) return null;
                return (
                  <section key={g.id} id={`cat-${g.id}`} data-group={g.id} className="cu:scroll-mt-[calc(var(--cf-top)+var(--cf-bar-h)+24px)] cu:max-[1023px]:scroll-mt-[calc(var(--cf-top)+var(--cf-bar-h)+70px)]" aria-labelledby={`bg-${g.id}`} hidden={n === 0}>
                    <header className="cf-group__head rv">
                      <h2 id={`bg-${g.id}`} className="cf-group__t">{g.t}</h2>
                      <p className="cf-group__sub">{g.sub}</p>
                    </header>
                    <div className={GRID}>
                      {inGroup.map(b => (
                        <div key={b.key} data-group={b.group.id} hidden={!shown(b)} className="cu:flex cu:[&>article]:w-full">
                          <BatchCard b={{ n: b.name, full: b.name, d: `${fmt(b.start, { day: 'numeric' })} ${fmt(b.start, { month: 'short' })}`, tgt: b.tgt, chip: b.limited ? 'Limited seats' : undefined }} fam={b.group} year={b.start.slice(0, 4)} />
                        </div>
                      ))}
                    </div>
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
        <div className="rv cu:mt-[40px] cu:flex cu:justify-center" style={{ '--d': '.1s' }}>
          <Button variant="secondary" iconStart={UP} onClick={toTop}>{P.back}</Button>
        </div>
      </SectionWrapper>
    </>
  );
}
