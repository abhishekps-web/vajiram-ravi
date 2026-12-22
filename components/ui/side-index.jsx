'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { TAB_LINK, TAB_IND } from '@/components/sections/course/course-tabs';

const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

// `line`: how far down the screen a section's top must come to be the current one; lower it where a section is short, or the next one takes over
// An item's `children` ([{ id, label }], each the id of a heading in the page, no prefix) are listed under it, indented (/upsc-syllabus, client
// feedback, user 2026-12-18: "include both H1 and H2 headings … H2 headings nested under their respective H1 headings"); the current one has
// the bar and its section's label darkens. The phone tab row lists the sections only.
const nodeOf = (i, prefix) => document.getElementById(i.sub ? i.id : `${prefix}${i.id}`);
// `menu` (in place of `tabs`; /fee-structure, /grievance-redressal, /upsc-syllabus, user 2026-12-21, "we will change the tab to a drop down
// and will add a line indicator on top to indicate the total scrolling length", after monday.com's blog): below 1024px the same sticky bar
// (49px, as the tab row: the fee table's head sticks under it) is one button, the current section's name and a chevron, opening the
// sections as a list under the bar; a 3px brand line along the bar's top fills with how far down the page the reader is. Desktop keeps the
// side list.
const CHEV = <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m4 6 4 4 4-4" /></svg>;
export default function SideIndex({ title, items, prefix = 'cat-', hashKey = 'cat', tabs = false, menu = false, line = 0.4, className = '', style, children }) {
  const bar = tabs || menu;
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const prog = useRef(null);
  const flat = items.flatMap(i => [i, ...(i.children || []).map(c => ({ ...c, sub: true, parent: i.id }))]);
  const [active, setActive] = useState(items[0]?.id);
  const section = flat.find(i => i.id === active)?.parent || active;
  const [more, setMore] = useState({ s: false, e: false });
  const list = useRef(null);
  const row = useRef(null);
  const side = useRef(null);
  const jump = useRef(0);
  const ids = flat.map(i => i.id).join(',');

  useEffect(() => {
    const secs = flat.map(i => nodeOf(i, prefix)).filter(Boolean);
    if (!secs.length) return undefined;
    const idOf = new Map(flat.map(i => [nodeOf(i, prefix), i.id]));
    let raf = 0;
    const tick = () => {
      raf = 0;
      const shown = secs.filter(s => !s.hidden);
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const past = shown.filter(s => s.getBoundingClientRect().top <= innerHeight * line);
      const cur = end && past.length ? shown[shown.length - 1] : past[past.length - 1] || shown[0];
      if (cur) setActive(idOf.get(cur));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, [ids, prefix, line]);

  useEffect(() => {
    const phone = matchMedia('(max-width: 1023px)').matches;
    const el = tabs && phone ? row.current : list.current;
    const cur = el?.querySelector('[aria-current="true"]');
    if (!el || !cur) return;
    if (phone) {
      const edge = 24, l = cur.offsetLeft, r = l + cur.offsetWidth;
      if (el.scrollWidth > el.clientWidth + 1 && (l - edge < el.scrollLeft || r + edge > el.scrollLeft + el.clientWidth)) el.scrollTo({ left: Math.max(0, l - (el.clientWidth - cur.offsetWidth) / 2), behavior: Date.now() < jump.current ? 'auto' : smooth() });
      return;
    }
    if (el.scrollHeight <= el.clientHeight + 1) return;
    el.scrollTo({ top: Math.max(0, cur.offsetTop - (el.clientHeight - cur.offsetHeight) / 2), behavior: smooth() });
  }, [active]);

  useEffect(() => {
    if (!tabs || !row.current) return undefined;
    const r = row.current;
    const check = () => {
      const s = r.scrollLeft > 4, e = r.scrollLeft + r.clientWidth < r.scrollWidth - 4;
      setMore(m => (m.s === s && m.e === e ? m : { s, e }));
    };
    check();
    r.addEventListener('scroll', check, { passive: true });
    const ro = 'ResizeObserver' in window ? new ResizeObserver(check) : null;
    ro?.observe(r);
    document.fonts?.ready.then(check);
    return () => { r.removeEventListener('scroll', check); ro?.disconnect(); };
  }, [tabs]);
  const step = dir => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.7, behavior: smooth() });

  // the course page's slider under the current tab (CourseTabs' indicator, placed here as course-bar.jsx places it there)
  useLayoutEffect(() => {
    if (!tabs) return undefined;
    const place = () => {
      const r = row.current, ind = r?.querySelector('[data-chap-ind]'), cur = r?.querySelector('[aria-current="true"]');
      if (!ind || !cur || !cur.offsetWidth) return;
      // under the label's own text, measured on the text itself (user 2026-12-11, "fix the under line", "still look a bit long"): over
      // the tab's padding it ran 16px past the label and the first tab's, clipped at the text edge, cut its rounded end square
      const t = document.createRange();
      t.selectNodeContents(cur);
      const tr = t.getBoundingClientRect(), rr = r.getBoundingClientRect();
      ind.style.transform = `translateX(${tr.left - rr.left + r.scrollLeft}px)`;
      ind.style.width = `${tr.width}px`;
      ind.setAttribute('data-on', '');
    };
    place();
    // placed again whenever the row or a tab changes size: the row is hidden until the page's sheet applies (and from 1024px), and a
    // label widens when the web font replaces the fallback
    const ro = 'ResizeObserver' in window && row.current ? new ResizeObserver(place) : null;
    if (ro) { ro.observe(row.current); row.current.querySelectorAll('a').forEach(l => ro.observe(l)); }
    document.fonts?.ready.then(place);
    return () => ro?.disconnect();
  }, [tabs, section]);

  // the menu's progress line, 0 to 1 as the line's scale (set on the element, no re-render). A reading-progress line under the header
  // (user 2026-12-22, "it should usually come under the header and it should show progress when scrolled and it should end perfectly
  // before it reaches the footer"): shown from the top of the page, 0 there and growing with every bit of scroll, full exactly where the
  // page's <main> ends at the screen's foot, the point the footer starts to show (the footer is a curtain under <main>). Before: on the
  // dropdown bar's top, shown once the bar stuck, counting the listed sections an equal share each (user 2026-12-22, earlier the same day)
  useEffect(() => {
    if (!menu) return undefined;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = prog.current, main = document.querySelector('main');
      if (!el || !main) return;
      const end = main.getBoundingClientRect().bottom + scrollY - innerHeight;
      const p = end > 0 ? scrollY / end : 1;
      el.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
      // shown only once the page is scrolled (user 2026-12-22, "this should only show when I start to scroll"): its track hidden at the top
      el.parentElement.toggleAttribute('data-on', scrollY > 2);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, [menu]);
  // the menu closes on a tap outside it and on Esc (focus back on its button)
  useEffect(() => {
    if (!open) return undefined;
    // the open list shows the current entry: scrolled inside itself (never the page) to put it in the middle when the list is longer than
    // its box (the syllabus page's 26 entries with the sub-sections)
    const ml = box.current?.querySelector('.cf-side__mlist');
    const cur = ml?.querySelector('[aria-current="true"]');
    if (ml && cur && ml.scrollHeight > ml.clientHeight + 1) ml.scrollTop = Math.max(0, cur.offsetTop - (ml.clientHeight - cur.offsetHeight) / 2);
    const off = e => { if (!box.current?.contains(e.target)) setOpen(false); };
    const esc = e => { if (e.key === 'Escape') { setOpen(false); box.current?.querySelector('button')?.focus(); } };
    document.addEventListener('pointerdown', off);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', off); document.removeEventListener('keydown', esc); };
  }, [open]);

  // the course page's row once it sticks (course-tabs.jsx `data-stuck`): the hairline gives way to a soft shadow. Stuck while the
  // aside sits at its sticky top (on phones and tablets, where it is the tab row)
  useEffect(() => {
    if (!bar) return undefined;
    const el = side.current;
    if (!el) return undefined;
    let raf = 0, last = null;
    const tick = () => {
      raf = 0;
      const top = parseFloat(getComputedStyle(el).top) || 0;
      const on = matchMedia('(max-width: 1023px)').matches && scrollY > 0 && el.getBoundingClientRect().top <= top + 1;
      if (on !== last) { last = on; el.toggleAttribute('data-stuck', on); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, [bar]);

  const pick = id => {
    setActive(id);
    setOpen(false);
    try { history.replaceState(null, '', `#${hashKey}=${id}`); } catch {}
    jump.current = Date.now() + 2000;
    addEventListener('scrollend', () => { jump.current = 0; }, { once: true });
    const it = flat.find(i => i.id === id);
    const el = it && nodeOf(it, prefix);
    if (!el) return;
    // the menu on phones and tablets: the section's top 24px under the stuck bar (user 2026-12-21, "when switching the tabs the space should
    // be fixed"): the page's scroll padding (96px) plus each section's own scroll margin left it about 117px lower, with the fee table's
    // sticky bars still hanging over it
    if (menu && side.current && matchMedia('(max-width: 1023px)').matches) {
      const s = side.current, stuck = (parseFloat(getComputedStyle(s).top) || 0) + s.offsetHeight;
      const y = Math.max(0, el.getBoundingClientRect().top + scrollY - stuck - 24);
      const lenis = window.__lenis;
      if (lenis) lenis.scrollTo(y, { immediate: smooth() === 'auto', force: true });
      else scrollTo({ top: y, behavior: smooth() });
      return;
    }
    el.scrollIntoView({ behavior: smooth(), block: 'start' });
  };

  return (
    <>
    {/* the reading-progress line, fixed under the header below 1024px (course-finder.css), outside the aside, whose reveal transform would
        hold a fixed child */}
    {menu && <span className="cf-side__prog" aria-hidden="true"><span ref={prog} /></span>}
    <aside className={`cf-side rv${bar ? ' cf-side--ctabs' : ''}${menu ? ' cf-side--menu' : ''} ${className}`} aria-label={title} style={style} ref={side}>
      <p className="cf-side__k">{title}</p>
      <ul className="cf-side__list" data-lenis-prevent ref={list}>
        {items.map((i, n) => (
          <li key={i.id} className={i.group && i.group !== items[n - 1]?.group ? 'cf-side__gi' : undefined}>
            {i.group && i.group !== items[n - 1]?.group && <span className="cf-side__g">{i.group}</span>}
            <a href={`#${hashKey}=${i.id}`} className="cf-topic" aria-current={active === i.id ? 'true' : undefined}
              data-within={section === i.id && active !== i.id ? '' : undefined}
              onClick={e => { e.preventDefault(); pick(i.id); }}>
              <span>{i.label}</span>{i.count != null && <b>{i.count}</b>}
            </a>
            {i.children?.length > 0 && (
              <ul className="cf-side__sub">
                {i.children.map(c => (
                  <li key={c.id}>
                    <a href={`#${hashKey}=${c.id}`} className="cf-topic cf-topic--sub" aria-current={active === c.id ? 'true' : undefined}
                      onClick={e => { e.preventDefault(); pick(c.id); }}><span>{c.label}</span></a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      {tabs && (
        <div className="cf-side__tabwrap">
          <div className="cf-side__tabs" ref={row} data-more-s={more.s ? '' : undefined} data-more-e={more.e ? '' : undefined}>
            {items.map(i => (
              <a key={i.id} href={`#${hashKey}=${i.id}`} className={TAB_LINK} aria-current={section === i.id ? 'true' : undefined}
                onClick={e => { e.preventDefault(); pick(i.id); }}>{i.label}</a>
            ))}
            <span className={TAB_IND} aria-hidden="true" data-chap-ind />
          </div>
          <button type="button" className="cf-side__more cf-side__more--s" data-on={more.s ? '' : undefined} tabIndex={-1} aria-hidden="true" onClick={() => step(-1)}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M10 4 6 8l4 4" /></svg></button>
          <button type="button" className="cf-side__more cf-side__more--e" data-on={more.e ? '' : undefined} tabIndex={-1} aria-hidden="true" onClick={() => step(1)}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="m6 4 4 4-4 4" /></svg></button>
        </div>
      )}
      {menu && (
        <div className="cf-side__menu" ref={box} data-open={open ? '' : undefined}>
          <button type="button" className="cf-side__mbtn" aria-expanded={open} aria-controls="cfSideMenu" onClick={() => setOpen(o => !o)}>
            {/* its name: the index's title, then the current section (a label may be markup, so no aria-label string) */}
            {/* the section, and while one of its sub-sections is read that one after it, "Mains syllabus › Essay" (user 2026-12-21, "the h2
                should also be visible there when scrolling"): the section gives way (ellipsis) before the sub-section does */}
            <span className="vh">{title}: </span>
            <span className="cf-side__mlabel">
              <span className="cf-side__msec">{items.find(i => i.id === section)?.label ?? title}</span>
              {active !== section && flat.find(i => i.id === active)?.sub && (
                <><span className="cf-side__msep" aria-hidden="true">›</span><span className="vh">, </span><span className="cf-side__mcur">{flat.find(i => i.id === active).label}</span></>
              )}
            </span>{CHEV}
          </button>
          <ul id="cfSideMenu" className="cf-side__mlist" data-lenis-prevent hidden={!open}>
            {/* the sections and, under each, its sub-sections as the desktop list has them (user 2026-12-21, "we need to show the h1 h2
                hierarchy here"): the section being read is brand with the bar, or ink 600 when one of its sub-sections is (data-within) */}
            {items.map(i => (
              <li key={i.id}>
                <a href={`#${hashKey}=${i.id}`} aria-current={active === i.id ? 'true' : undefined} data-within={section === i.id && active !== i.id ? '' : undefined}
                  onClick={e => { e.preventDefault(); pick(i.id); }}>{i.label}</a>
                {i.children?.length > 0 && (
                  <ul className="cf-side__msub">
                    {i.children.map(c => (
                      <li key={c.id}>
                        <a href={`#${hashKey}=${c.id}`} aria-current={active === c.id ? 'true' : undefined} onClick={e => { e.preventDefault(); pick(c.id); }}>{c.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {children}
    </aside>
    </>
  );
}
