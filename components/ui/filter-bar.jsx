'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Button from '@/components/ui/button';
import SearchBox from '@/components/ui/search-box';

// a filter with `multi` holds a list of ids ([] is its first item, "All years"); the others one id ('all' for the first)
const isOn = f => (f.multi ? f.value.length > 0 : f.value !== 'all');
const offValue = f => (f.multi ? [] : 'all');
const picked = f => (f.multi ? f.items.filter(o => f.value.includes(o.id)) : f.items.filter(o => o.id === f.value && o.id !== 'all'));
// the chosen values as the pill and the dropdown show them, in their own type (user 2026-12-10, "show a selection process inside the
// pill", then "we need a better ui for this" of a "2026 +1" badge, which pushed the year off its line): one value as itself ("2026"),
// several as the filter's name and a count, "Year (2)", eBay's filter chip pattern (its design system: the count in brackets after the
// label, no "selected"; researched 2026-12-10, "check what other sites with multiple filter like chips are doing in mobile"); the
// pill's brand ring says it is on, its aria-label names every value
function Summary({ f, empty }) {
  const sel = picked(f);
  if (!sel.length) return empty;
  return sel.length === 1 ? sel[0].label : `${f.label} (${sel.length})`;
}
const TICK = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
const spoken = f => { const sel = picked(f); return sel.length ? sel.map(o => o.label).join(', ') : f.items[0].label; };

// `check` (a list filter on a bar without search, user 2026-12-10, "we should be able to select multiple years and months in desktop
// also for pages without search, find what others are doing"): eBay's multi-select filter menu (a checkbox beside each value, the
// menu stays open, the count after the label) with Baymard's live update (the cards change as each box is ticked, so no Apply button;
// the archive filters in the browser, at once); its first option ("All years") clears the rest; Esc, Tab or a click outside closes it
export function Dropdown({ label, value, onChange, items, multi = false, check = false }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const root = useRef(null);
  const f = { label, value, items, multi };
  const cur = multi ? null : (items.find(i => i.id === value) || items[0]);
  const isSel = id => (multi ? (id === 'all' ? !value.length : value.includes(id)) : id === value);
  useEffect(() => {
    if (!open) return;
    const off = e => { if (!root.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', off);
    return () => document.removeEventListener('pointerdown', off);
  }, [open]);
  const show = () => { setHi(Math.max(0, items.findIndex(i => isSel(i.id)))); setOpen(true); };
  // the desktop dropdown stays one choice (a list filter gets that one id, or [] for all); it shows a phone multi-selection as "2022 +2"
  const choose = i => {
    const id = items[i].id;
    if (check) {
      if (id === 'all') return onChange([]);
      const next = value.includes(id) ? value.filter(v => v !== id) : [...value, id];
      return onChange(items.filter(o => next.includes(o.id)).map(o => o.id));
    }
    onChange(multi ? (id === 'all' ? [] : [id]) : id); setOpen(false); root.current?.querySelector('button')?.focus();
  };
  const key = e => {
    if (!open) { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(); } return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi(h => (h + 1) % items.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi(h => (h - 1 + items.length) % items.length); }
    else if (e.key === 'Home') { e.preventDefault(); setHi(0); }
    else if (e.key === 'End') { e.preventDefault(); setHi(items.length - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(hi); }
    else if (e.key === 'Escape' || e.key === 'Tab') setOpen(false);
  };
  return (
    <div className="cf-dd" ref={root} data-open={open ? 'true' : undefined}>
      <button type="button" className="cf-dd__btn" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-label={label}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={key}>
        <span className="cf-dd__t">{multi && picked(f).length > 1 ? <Summary f={f} /> : <><span className="cf-dd__k">{label}:</span> {multi ? <Summary f={f} empty={items[0].label} /> : cur.label}</>}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open && (
        <ul className={check ? 'cf-dd__list cf-dd__list--check' : 'cf-dd__list'} role="listbox" aria-label={label} aria-multiselectable={check || undefined}>
          {items.map((o, i) => (
            <li key={o.id} role="option" aria-selected={isSel(o.id)} data-hi={i === hi ? 'true' : undefined}
              onPointerEnter={() => setHi(i)} onPointerDown={e => e.preventDefault()} onClick={() => choose(i)}>{check && <span className="cf-dd__box" aria-hidden="true">{TICK}</span>}{o.label}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

// a list filter's options are checkboxes: a tap adds or removes that value, its first option ("All years") clears them all
function Choice({ label, value, onChange, items, single = false, multi = false }) {
  const checked = o => (multi ? (o.id === 'all' ? !value.length : value.includes(o.id)) : o.id === value);
  const tap = o => {
    if (!multi) return onChange(o.id);
    if (o.id === 'all') return onChange([]);
    const next = value.includes(o.id) ? value.filter(v => v !== o.id) : [...value, o.id];
    return onChange(items.filter(i => next.includes(i.id)).map(i => i.id));
  };
  return (
    <div className="cf-sheet__grp" role={multi ? 'group' : 'radiogroup'} aria-label={label}>
      {!single && <p className="cf-sheet__k">{label}</p>}
      {single && multi && <p className="cf-sheet__hint">Choose one or more</p>}
      <div className="cf-sheet__opts">
        {items.map(o => (
          <button key={o.id} type="button" role={multi ? 'checkbox' : 'radio'} aria-checked={checked(o)} className="cf-sheet__opt" onClick={() => tap(o)}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}

const SORT_ICON = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 16l4 4 4-4M7 20V4M21 8l-4-4-4 4M17 4v16" /></svg>;
const CHEVRON = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>;

// `sheet`: false, true (every filter, the bar with search) or a filter's index (a bar without search: on phones each filter is its own
// pill opening its own sheet, user 2026-12-10, "3 pills instead of one filter, one for year, one for month and an icon for sort",
// "only in pages without search"; a filter with `icon: 'sort'` is an icon-only pill; a choice there applies and closes the sheet)
export default function FilterBar({ query, onQuery, searchLabel, filters, count, noun = ['result', 'results'], clearLabel = 'Clear filters' }) {
  const [sheet, setSheet] = useState(false);
  const fbtn = useRef(null);
  const pills = useRef([]);
  const sentinel = useRef(null);
  const applied = filters.filter(isOn).length;
  const filtering = applied > 0 || (query ?? '').trim() !== '';
  const resetFilters = () => filters.forEach(f => f.onChange(offValue(f)));
  const clearAll = () => { resetFilters(); onQuery?.(''); };
  const closeSheet = () => { const from = typeof sheet === 'number' ? pills.current[sheet] : fbtn.current; setSheet(false); from?.focus(); };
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
    return () => { document.removeEventListener('keydown', key); document.documentElement.style.overflow = prev; window.__lenis?.start(); };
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
      <div className="cf-bar">
        <div className="cf-bar__in">
          {onQuery && <SearchBox value={query} onChange={onQuery} label={searchLabel} />}
          {filters.map(f => <Dropdown key={f.label} label={f.label} value={f.value} onChange={f.onChange} items={f.items} multi={!!f.multi} check={!!f.multi && !onQuery} />)}
          {filtering && <button type="button" className="cf-clear" onClick={clearAll}>{clearLabel}</button>}
          {filters.length > 0 && onQuery && <button type="button" ref={fbtn} className="cf-fbtn" aria-label={applied ? `Filters, ${applied} applied` : 'Filters'} aria-haspopup="dialog" aria-expanded={sheet === true} onClick={() => setSheet(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></svg>
            {applied > 0 && <span className="cf-fbtn__n" aria-hidden="true">{applied}</span>}
          </button>}
          {filters.length > 0 && !onQuery && (
            <div className="cf-pills">
              {filters.map((f, i) => {
                return (
                  <button key={f.label} type="button" ref={el => { pills.current[i] = el; }} className={f.icon === 'sort' ? 'cf-pill cf-pill--icon' : 'cf-pill'}
                    data-on={isOn(f) ? '' : undefined} aria-label={`${f.label}: ${spoken(f)}`} aria-haspopup="dialog" aria-expanded={sheet === i} onClick={() => setSheet(i)}>
                    {f.icon === 'sort' ? SORT_ICON : <><span className="cf-pill__t"><Summary f={f} empty={f.label} /></span>{CHEVRON}</>}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {sheet !== false && createPortal(
        <div className="cf-sheet">
          <div className="cf-sheet__ov" onClick={closeSheet} />
          <div className="cf-sheet__p" role="dialog" aria-modal="true" aria-labelledby="cfSheetH">
            <span className="cf-sheet__grab" aria-hidden="true" />
            <div className="cf-sheet__hd">
              <h2 id="cfSheetH" className="cf-sheet__t">{one ? one.label : 'Filters'}</h2>
              {one
                ? <Button variant="outline" size="xs" iconOnly iconStart="close" label={`Close ${one.label.toLowerCase()}`} shadow={false} onClick={closeSheet} />
                : <Button variant="outline" size="xs" iconOnly iconStart="close" label="Close filters" shadow={false} onClick={closeSheet} />}
            </div>
            <div className="cf-sheet__bd" data-lenis-prevent>
              {one
                ? <Choice single multi={!!one.multi} label={one.label} value={one.value} onChange={v => { one.onChange(v); if (!one.multi) closeSheet(); }} items={one.items} />
                : filters.map(f => <Choice key={f.label} multi={!!f.multi} label={f.label} value={f.value} onChange={f.onChange} items={f.items} />)}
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
