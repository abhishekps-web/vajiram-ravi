'use client';
import { useEffect, useRef, useState } from 'react';

export const picked = f => (f.multi ? f.items.filter(o => f.value.includes(o.id)) : f.items.filter(o => o.id === f.value && o.id !== 'all'));

export function Summary({ f, empty }) {
  const sel = picked(f);
  if (!sel.length) return empty;
  return sel.length === 1 ? sel[0].label : `${f.label} (${sel.length})`;
}

const TICK = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
const CHEVRON = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>;

// `bare` (the month picker's year, user 2026-12-10, "style the drop down" of the browser's own list, after Revolut's "April 2025 ⌄"):
// the trigger is the value and its chevron alone, the list this same list, centred under it
// `icon`: an icon in the button (`.cf-dd__i`), hidden unless the page shows it, e.g. as an icon-only filter button on phones (/fee-structure)
export default function Dropdown({ label, value, onChange, items, multi = false, check = false, bare = false, icon = null }) {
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
  // the highlighted option stays in view; in the bare list (inside the magazines' phone sheet) the list alone scrolls, since
  // scrollIntoView moved the sheet behind it too; every other dropdown keeps scrollIntoView (not our pages, user 2026-12-11)
  useEffect(() => {
    if (!bare) { if (open) root.current?.querySelector('[data-hi]')?.scrollIntoView({ block: 'nearest' }); return; }
    const ul = open ? root.current?.querySelector('[role=listbox]') : null;
    const li = ul?.querySelector('[data-hi]');
    if (!li || ul.scrollHeight <= ul.clientHeight) return;
    if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop - 6;
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight + 6;
  }, [open, hi, bare]);
  const show = () => { setHi(Math.max(0, items.findIndex(i => isSel(i.id)))); setOpen(true); };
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
    else if (e.key === 'Escape' && bare) { e.stopPropagation(); setOpen(false); }
    else if (e.key === 'Escape' || e.key === 'Tab') setOpen(false);
  };
  return (
    <div className={bare ? 'cf-dd cf-dd--bare' : 'cf-dd'} ref={root} data-open={open ? 'true' : undefined}>
      <button type="button" className="cf-dd__btn" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-label={bare ? `${label}, ${cur.label}` : label}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={key}>
        {icon && <span className="cf-dd__i" aria-hidden="true">{icon}</span>}
        <span className="cf-dd__t">{bare ? cur.label : multi && picked(f).length > 1 ? <Summary f={f} /> : <><span className="cf-dd__k">{label}:</span> {multi ? <Summary f={f} empty={items[0].label} /> : cur.label}</>}</span>
        {CHEVRON}
      </button>
      {open && (
        <ul className={check ? 'cf-dd__list cf-dd__list--check' : 'cf-dd__list'} role="listbox" data-lenis-prevent aria-label={label} aria-multiselectable={check || undefined}>
          {items.map((o, i) => (
            <li key={o.id} role="option" aria-selected={isSel(o.id)} data-hi={i === hi ? 'true' : undefined}
              onPointerEnter={() => setHi(i)} onPointerDown={e => e.preventDefault()} onClick={() => choose(i)}>{check && <span className="cf-dd__box" aria-hidden="true">{TICK}</span>}{o.label}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
