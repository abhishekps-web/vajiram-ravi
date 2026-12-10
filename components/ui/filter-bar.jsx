'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Button from '@/components/ui/button';
import Dropdown, { Summary, picked } from '@/components/ui/dropdown';
import SearchBox from '@/components/ui/search-box';
import { bindSheetDrag } from '@/components/ui/sheet-drag';

// a filter with `multi` holds a list of ids ([] is its first item, "All years"); the others one id ('all' for the first)
const isOn = f => (f.multi ? f.value.length > 0 : f.value !== 'all');
const offValue = f => (f.multi ? [] : 'all');
const spoken = f => { const sel = picked(f); return sel.length ? sel.map(o => o.label).join(', ') : f.items[0].label; };

// a list filter's options are checkboxes: a tap adds or removes that value, its first option ("All years") clears them all.
// `more` (a list that grows, Year: user 2026-12-10, "imagine years up to 2045 … find a better way"): only the first `more` values show,
// with "Show all 21 years" right under them, Baymard's truncation (a short list and a link beat every value at once and an inline
// scroll area in its testing; Amazon and eBay do the same); a chosen value always shows, wherever it is in the list
// Shopee's month picker (every monthly archive since 2026-12-11; first Yojana as a trial, user 2026-12-10, "so do a better filter and sort", then "follow an existing pattern layout
// do not invent", choosing Shopee's "Select Month" sheet from three real references): a year stepper, ‹ 2026 ›, over the twelve months
// in a 4 by 3 grid; a month with no issue in that year is greyed out (Shopee greys the months to come); a tap picks that month of that
// year (Year and Month each set to one value), a second tap clears both. It never grows: one year shows at a time. `picker` on the
// Year filter is the Month filter it pairs with, and `has` the 'YYYY-MM' keys of the issues; the Month filter is `sheetHidden`.
function MonthPicker({ year, month, has }) {
  const ys = year.items.filter(o => o.id !== 'all').map(o => o.id);
  const y1 = year.value !== 'all' ? year.value : null;   // single values since 2026-12-11 (no multi-select)
  const m1 = month.value !== 'all' ? month.value : null;
  const [view, setView] = useState(y1 || ys[0]);
  const i = ys.indexOf(view);
  const tap = m => {
    if (y1 === view && (m === 'all' ? !m1 : m1 === m)) { year.onChange('all'); month.onChange('all'); return; }
    year.onChange(view); month.onChange(m);
  };
  // `pickAll` (a yearly booklet's parts, GS Mains Probable; user 2026-12-11, "why gs mains probable is using a different filter and sort"):
  // the same picker with the paired filter's "All parts" as the first cell (a year's every booklet: 2021 has one, with no part), then its
  // parts, three across, in place of the twelve months
  const cells = month.items.filter(o => o.id !== 'all' || year.pickAll);
  const on = o => y1 === view && (o.id === 'all' ? !m1 : m1 === o.id);
  const can = o => (o.id === 'all' ? [...has].some(k => k.startsWith(view)) : has.has(`${view}-${o.id}`));
  const head = (
      <div className="cf-mp__hd">
        <button type="button" className="cf-mp__step" aria-label="Previous year" disabled={i >= ys.length - 1} onClick={() => setView(ys[i + 1])}>{STEP}</button>
        {/* the year opens a list of the years (user 2026-12-10, "can i type on this in mobile", "yes add the year wheel", then "style the
            drop down" of the browser's own list): the shared Dropdown's list (bare), as Revolut's "April 2025 ⌄"; the arrows still step one year */}
        <Dropdown bare label={year.label} value={view} onChange={setView} items={ys.map(y => ({ id: y, label: y }))} />
        <button type="button" className="cf-mp__step cf-mp__step--next" aria-label="Next year" disabled={i <= 0} onClick={() => setView(ys[i - 1])}>{STEP}</button>
      </div>
  );
  const grid = (
      <div className="cf-mp__grid" role="radiogroup" aria-label={`${month.label} of ${view}`} style={cells.length < 4 ? { gridTemplateColumns: `repeat(${cells.length}, 1fr)` } : undefined}>
        {cells.map(o => (
          <button key={o.id} type="button" role="radio" aria-checked={on(o)} aria-label={`${o.label} ${view}`}
            className="cf-mp__m" disabled={!can(o)} onClick={() => tap(o.id)}>{o.short || o.label}</button>
        ))}
      </div>
  );
  // a year's parts: the year and the parts as two groups of the sheet, each under its own heading, Year then Part (user 2026-12-11,
  // "do a separation for part and date"; it was one group headed "Year and part", and "Part" before that); the months stay one group
  // under "Month"
  if (year.pickAll) return (
    <>
      <div className="cf-sheet__grp" role="group" aria-label={year.label}>
        <p className="cf-sheet__k">{year.label}</p>
        {head}
      </div>
      <div className="cf-sheet__grp" role="group" aria-label={month.label}>
        <p className="cf-sheet__k">{month.label}</p>
        {grid}
      </div>
    </>
  );
  return (
    <div className="cf-sheet__grp" role="group" aria-label={`${year.label} and ${month.label.toLowerCase()}`}>
      <p className="cf-sheet__k">{month.label}</p>
      {head}
      {grid}
    </div>
  );
}
const STEP = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>;

function SheetSelect({ f }) {
  return (
    <div className="cf-sheet__grp cf-sheet__sel" role="group" aria-label={f.label}>
      <p className="cf-sheet__k">{f.label}</p>
      <Dropdown label={f.label} value={f.value} onChange={f.onChange} items={f.items} />
    </div>
  );
}

function Choice({ label, value, onChange, items, single = false, multi = false, more = 0, noun = '', scroll = false }) {
  const [all, setAll] = useState(false);
  const checked = o => (multi ? (o.id === 'all' ? !value.length : value.includes(o.id)) : o.id === value);
  const tap = o => {
    if (!multi) return onChange(o.id);
    if (o.id === 'all') return onChange([]);
    const next = value.includes(o.id) ? value.filter(v => v !== o.id) : [...value, o.id];
    return onChange(items.filter(i => next.includes(i.id)).map(i => i.id));
  };
  const values = items.filter(o => o.id !== 'all');
  const cut = more > 0 && values.length > more + 2;
  const shown = !cut || all ? items : items.filter(o => o.id === 'all' || values.indexOf(o) < more || checked(o));
  return (
    <div className="cf-sheet__grp" role={multi ? 'group' : 'radiogroup'} aria-label={label}>
      {!single && <p className="cf-sheet__k">{label}</p>}
      {single && multi && <p className="cf-sheet__hint">Choose one or more</p>}
      <div className={scroll ? 'cf-sheet__opts cf-sheet__opts--scroll' : 'cf-sheet__opts'}>
        {shown.map(o => (
          <button key={o.id} type="button" role={multi ? 'checkbox' : 'radio'} aria-checked={checked(o)} className="cf-sheet__opt" onClick={() => tap(o)}>{o.label}</button>
        ))}
      </div>
      {cut && (
        <button type="button" className="cf-sheet__more" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? `Show fewer ${noun}` : `Show all ${values.length} ${noun}`}{CHEVRON}
        </button>
      )}
    </div>
  );
}

const SORT_ICON = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 16l4 4 4-4M7 20V4M21 8l-4-4-4 4M17 4v16" /></svg>;
const CHEVRON = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>;

// `sheet`: false, true (every filter, the bar with search) or a filter's index (a bar without search: on phones each filter is its own
// pill opening its own sheet, user 2026-12-10, "3 pills instead of one filter, one for year, one for month and an icon for sort",
// "only in pages without search"; a filter with `icon: 'sort'` is an icon-only pill; a choice there applies and closes the sheet)
export { Dropdown };

// `drag`: the phone sheet drags down to close (the magazine pages only; user 2026-12-11, other pages are not ours to change)
export default function FilterBar({ query, onQuery, searchLabel, filters, count, noun = ['result', 'results'], clearLabel = 'Clear filters', drag = false, className = '', away = false, oneSheet = false }) {
  const [sheet, setSheet] = useState(false);
  const fbtn = useRef(null);
  const pills = useRef([]);
  const sentinel = useRef(null);
  // a month picker's Year and Month are one choice (October 2018), so they count once
  // `oneSheet` (the magazine archives; user 2026-12-11, "mobile not updated properly … several issues of inconsistency"): every archive opens
  // one sheet from one pill on phones, named for what is in it: "Sort and filter" with a Sort, "Filters" without one (GS Mains Probable)
  const sheetAll = oneSheet || filters.some(f => f.picker);
  const hasSort = filters.some(f => f.icon === 'sort');
  const applied = filters.filter(f => !f.sheetHidden && (isOn(f) || (f.picker ? isOn(f.picker) : false))).length;
  const filtering = applied > 0 || (query ?? '').trim() !== '';
  const resetFilters = () => filters.forEach(f => f.onChange(offValue(f)));
  const clearAll = () => { resetFilters(); onQuery?.(''); };
  const [leaving, setLeaving] = useState(false);
  const leaveT = useRef(0);
  const leaveDone = useRef(null);
  const openSheet = v => { clearTimeout(leaveT.current); leaveT.current = 0; leaveDone.current = null; setLeaving(false); setSheet(v); };
  const closeSheet = () => {
    if (sheet === false || leaveT.current) return;
    const from = typeof sheet === 'number' ? pills.current[sheet] : fbtn.current;
    const done = () => { clearTimeout(leaveT.current); leaveT.current = 0; leaveDone.current = null; setSheet(false); setLeaving(false); from?.focus(); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
    leaveDone.current = done;
    setLeaving(true);
    leaveT.current = setTimeout(done, 600);
  };
  const leaveEnd = e => { if (e.animationName === 'cf-sheet-out') leaveDone.current?.(); };
  useEffect(() => () => clearTimeout(leaveT.current), []);
  const one = typeof sheet === 'number' ? filters[sheet] : null;

  useEffect(() => {
    if (sheet === false) return undefined;
    const panel = document.querySelector('.cf-sheet__p');
    panel?.querySelector('button')?.focus();
    const key = e => {
      if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
      if (e.key !== 'Tab' || !panel) return;
      const f = [...panel.querySelectorAll('button:not([disabled])')];
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();
    document.addEventListener('keydown', key);
    const undrag = drag ? bindSheetDrag(panel, closeSheet) : () => {};
    return () => { document.removeEventListener('keydown', key); document.documentElement.style.overflow = prev; window.__lenis?.start(); undrag(); };
  }, [sheet]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return undefined;
    const bar = el.nextElementSibling;
    // `--stick` goes on its only readers, the bar and the phone side index (as pyq-page.jsx), and only when it changes: set on the page,
    // every scroll event restyled the whole page, which stuttered on phones (user 2026-12-10, "a jump and a glitch in the top filters while scrolling")
    const side = el.closest('.course-page')?.querySelector('.cf-side');
    const ramp = 140;
    let raf = 0;
    let last = '';
    // the stick point is read once and again on resize, not on every scroll event (a style read per event cost a frame on phones)
    let top = parseFloat(getComputedStyle(bar).top) || 92;
    const tick = (e) => {
      raf = 0;
      if (e?.type === 'resize') top = parseFloat(getComputedStyle(bar).top) || 92;
      const d = el.getBoundingClientRect().top - top;
      const v = Math.min(1, Math.max(0, 1 - d / ramp)).toFixed(3);
      if (v !== last) { last = v; bar.style.setProperty('--stick', v); side?.style.setProperty('--stick', v); }
      if (bar.hasAttribute('data-stuck') !== d <= 0) bar.toggleAttribute('data-stuck', d <= 0);
    };
    const on = (e) => { if (e?.type === 'scroll') { if (raf) cancelAnimationFrame(raf); tick(); } else if (!raf) raf = requestAnimationFrame(() => tick(e)); };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={sentinel} className="cf-bar-sentinel" aria-hidden="true" />
      <div className={className ? `cf-bar ${className}` : 'cf-bar'} data-away={away || undefined} inert={away || undefined}>
        <div className="cf-bar__in">
          {onQuery && <SearchBox value={query} onChange={onQuery} label={searchLabel} />}
          {filters.map(f => <Dropdown key={f.label} label={f.label} value={f.value} onChange={f.onChange} items={f.items} multi={!!f.multi} check={!!f.multi && !onQuery} />)}
          {filtering && <button type="button" className="cf-clear" onClick={clearAll}>{clearLabel}</button>}
          {/* a bar with the month picker and no search (The Recitals; user 2026-12-11, "update the sort and filter with the new one") opens
              the same Sort and filter sheet as a bar with search, from one labelled pill in place of the per-filter pills */}
          {filters.length > 0 && (onQuery || sheetAll) && <button type="button" ref={fbtn} className={onQuery ? 'cf-fbtn' : 'cf-fbtn cf-fbtn--wide'} aria-label={applied ? `Filters, ${applied} applied` : 'Filters'} aria-haspopup="dialog" aria-expanded={sheet === true} onClick={() => openSheet(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></svg>
            {!onQuery && <span>{hasSort ? 'Sort and filter' : 'Filters'}</span>}
            {applied > 0 && <span className="cf-fbtn__n" aria-hidden="true">{applied}</span>}
          </button>}
          {filters.length > 0 && !onQuery && !sheetAll && (
            <div className="cf-pills">
              {filters.map((f, i) => {
                return (
                  <button key={f.label} type="button" ref={el => { pills.current[i] = el; }} className={f.icon === 'sort' ? 'cf-pill cf-pill--icon' : 'cf-pill'}
                    data-on={isOn(f) ? '' : undefined} aria-label={`${f.label}: ${spoken(f)}`} aria-haspopup="dialog" aria-expanded={sheet === i} onClick={() => openSheet(i)}>
                    {f.icon === 'sort' ? SORT_ICON : <><span className="cf-pill__t"><Summary f={f} empty={f.label} /></span>{CHEVRON}</>}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {sheet !== false && createPortal(
        <div className="cf-sheet" data-leaving={leaving ? '' : undefined} data-drag={drag ? '' : undefined}>
          <div className="cf-sheet__ov" onClick={closeSheet} />
          <div className="cf-sheet__p" onAnimationEnd={leaveEnd} role="dialog" aria-modal="true" aria-labelledby="cfSheetH">
            <span className="cf-sheet__grab" aria-hidden="true" />
            <div className="cf-sheet__hd">
              <h2 id="cfSheetH" className="cf-sheet__t">{one ? one.label : (sheetAll ? hasSort : filters.some(f => f.first)) ? 'Sort and filter' : 'Filters'}</h2>
              {one
                ? <Button variant="outline" size="xs" iconOnly iconStart="close" label={`Close ${one.label.toLowerCase()}`} shadow={false} onClick={closeSheet} />
                : <Button variant="outline" size="xs" iconOnly iconStart="close" label="Close filters" shadow={false} onClick={closeSheet} />}
            </div>
            <div className="cf-sheet__bd" data-lenis-prevent>
              {one
                ? <Choice single multi={!!one.multi} label={one.label} value={one.value} onChange={v => { one.onChange(v); if (!one.multi) closeSheet(); }} items={one.items} more={one.more} noun={one.noun} />
                : [...filters.filter(f => f.first), ...filters.filter(f => !f.first && !f.sheetHidden)].map(f => (f.picker
                  ? <MonthPicker key={f.label} year={f} month={f.picker} has={f.has} />
                  : f.select ? <SheetSelect key={f.label} f={f} />
                  : <Choice key={f.label} multi={!!f.multi} label={f.label} value={f.value} onChange={f.onChange} items={f.items} more={f.more} noun={f.noun} scroll={!!f.scroll} />))}
            </div>
            {/* a one-choice sheet closes on the tap; the all-filters sheet and a list filter's (Year, Month) stay open, the cards updating
                behind them, until "Show N issues" */}
            {(!one || one.multi) && (
              <div className="cf-sheet__ft">
                <button type="button" className="cf-sheet__clear" disabled={one ? !isOn(one) : !applied} onClick={() => (one ? one.onChange(offValue(one)) : resetFilters())}>{one ? 'Clear' : 'Clear all'}</button>
                {/* every sheet says "Show results", "No results" when nothing matches (user 2026-12-10, "instead of show 90 issues we can say
                    show results", then "we can follow show results for all": the search pages' all-filters sheet too, was "Show 106 summaries") */}
                <Button fullWidth onClick={closeSheet}>{count === 0 ? 'No results' : 'Show results'}</Button>
              </div>
            )}
          </div>
        </div>
      , document.body)}
    </>
  );
}
