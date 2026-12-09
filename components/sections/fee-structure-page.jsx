'use client';
import { useEffect, useRef, useState } from 'react';
import SectionWrapper from '@/components/ui/section-wrapper';
import SideIndex from '@/components/ui/side-index';
import { ControlledTabs } from '@/components/ui/tabs';
import SearchBox from '@/components/ui/search-box';
import { FaqList } from '@/components/ui/faq';
import { T_BODY } from '@/components/ui/type';
import Button from '@/components/ui/button';
import { FAQ_PAGE, FAQ_SECTION } from '@/lib/data/faq';
import '@/app/tailwind-sections.css';

// the search box's own magnifier (search-box.jsx), for the phone search button
const SEARCH_ICON = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>;

// The fee structure page's body (app/fee-structure), reworked to the official page vajiramandravi.com/ias-fees-structure (user
// 2026-12-08, "use table itself", "this is the table of content"): its four sections, in its order and words, each a section here:
// the fee structure (its introduction), the offline fees (a table), the online fees (a table) and the FAQs; the side index (/courses'
// and /faqs' SideIndex, no counsellor card: user 2026-12-08, "remove this") is the official table of contents. Laid out as /faqs (faq-page.jsx): the `#faq`
// shell, so the FAQ cards keep their homepage look; each section a /courses group heading.
// It replaces the 2026-12-07/08 version (a search and mode bar over the course finder's categories, each a rail of fee cards, then
// a table per category); the search and mode filter went with it: the official page has neither, and its tables are short.
// The tables take the course pages' comparison-table look (course-compare.jsx: white, a #EADBC4 border, 12px corners, hairlines),
// the head row in the brand orange with white caps; a course with a page of ours links to it (no arrow, user 2026-12-08, "remove
// the arrow mark"; the name turns brand on hover, and its underline sweeps in as the link Button's does, user 2026-12-08). On phones each row stacks: the course over its duration, the fee under them
// (the head row hidden, each value labelled for screen readers), the price in the brand's dark orange there (user 2026-12-08, "in mobile
// view update the colour of the price to a dark orange").
// the head row as the article pages' tables (article-page.jsx, the syllabus page; user 2026-12-08, "use a colour like this for the heading
// of table"): #FBF6EE ground, a #EADBC4 rule under it, warm-grey 600 12px caps (was white caps on the brand orange)
const TH = 'cu:px-5 cu:py-3 cu:text-left cu:bg-[#FBF6EE] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:600_12px/1.2_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#8A6F5A] cu:whitespace-nowrap';
const TD = 'cu:px-5 cu:py-4 cu:align-top cu:[font:400_15.5px/1.45_var(--f)] cu:text-(--body) cu:max-[640px]:p-0 cu:max-[640px]:block';
const SR = 'cu:sr-only';
const NAME = 'cu:[font:600_16px/1.4_var(--f)] cu:text-(--ink) cu:[&:lang(hi)]:[font-family:var(--f-hi,var(--f))]';
// the sticky bar sliding away up under the header once the tables are past (as the PYQ page's year bar)
const AWAY = 'cu:[transition:opacity_.25s_var(--ease,ease),translate_.35s_var(--ease,ease),visibility_0s_linear_0s] cu:data-[away]:opacity-0 cu:data-[away]:[translate:0_-100%] cu:data-[away]:invisible cu:data-[away]:[transition:opacity_.25s_var(--ease,ease),translate_.35s_var(--ease,ease),visibility_0s_linear_.35s]';
const P_TXT = `cu:mt-4 cu:mb-0 ${T_BODY} cu:max-w-[72ch]`;

function FeeTable({ rows, T, caption }) {
  return (
    <div className="cu:mt-(--hd-gap) cu:overflow-hidden cu:rounded-xl cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white" style={{ '--d': '.08s' }}>
      <table className="cu:w-full cu:border-collapse cu:[font-variant-numeric:tabular-nums]">
        <caption className={SR}>{caption}</caption>
        <thead className="cu:max-[640px]:hidden">
          <tr>
            <th scope="col" className={`${TH} cu:w-[58%]`}>{T.course}</th>
            <th scope="col" className={TH}>{T.fee}</th>
            <th scope="col" className={TH}>{T.duration}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(c => {
            const [[n]] = c.fees;
            return (
              <tr key={c.name} className="cu:group/row cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4] cu:first:border-t-0 cu:[transition:background-color_.25s] cu:fine:hover:bg-[#FFF8F0] cu:max-[640px]:grid cu:max-[640px]:grid-cols-[minmax(0,1fr)_auto] cu:max-[640px]:gap-x-4 cu:max-[640px]:gap-y-1.5 cu:max-[640px]:px-4 cu:max-[640px]:py-4">
                <th scope="row" className={`${TD} cu:text-left cu:font-normal cu:max-[640px]:col-span-2`}>
                  {c.href
                    ? <a href={c.href} lang={c.lang} className={`${NAME} cu:no-underline cu:pb-[2px] cu:[box-decoration-break:clone] cu:[background:linear-gradient(currentColor,currentColor)_0_calc(100%_-_5px)/0_1.5px_no-repeat] cu:[&:lang(hi)]:[background-position:0_100%] cu:[transition:color_.25s,background-size_.4s_var(--btn-pop)] cu:hover:bg-size-[100%_1.5px] cu:focus-visible:bg-size-[100%_1.5px] cu:group-hover/row:text-(--brand) cu:focus-visible:text-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-sm`}>{c.name}</a>
                    : <span lang={c.lang} className={NAME}>{c.name}</span>}
                </th>
                <td className={`${TD} cu:max-[640px]:col-start-1`}>
                  <span className={SR}>{T.fee}: </span>
                  {n
                    ? c.fees.map(([m, l]) => (
                      <span key={m} className="cu:block cu:whitespace-nowrap cu:max-[640px]:inline-block cu:max-[640px]:mr-4">
                        <b className="cu:[font:600_17px/1.4_var(--f)] cu:text-(--ink) cu:max-[640px]:text-(--brand)">₹{m}</b>
                        {l && <span className="cu:ml-1.5 cu:[font:400_13px/1.4_var(--f)] cu:text-[#6B5A4E]">{l}</span>}
                      </span>
                    ))
                    : <span className="cu:text-[#8A776A]">{T.noFee}</span>}
                </td>
                <td className={`${TD} cu:whitespace-nowrap cu:max-[640px]:col-start-2 cu:max-[640px]:row-start-2 cu:max-[640px]:text-right cu:max-[640px]:text-[14px] cu:max-[640px]:text-[#6B5A4E] cu:max-[640px]:self-center`}>
                  <span className={SR}>{T.duration}: </span>
                  {c.dur || <><span aria-hidden="true" className="cu:text-[#8A776A]">{T.none}</span><span className={SR}>{T.noneSr}</span></>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// A paragraph of the introduction: a string, or an array of strings, bold runs ({b}) and links ({a, href}). A link is brand 600
// with the course names' hover underline (the link Button's 1.5px line sweeping in).
const LINK = 'cu:font-semibold cu:text-(--brand) cu:no-underline cu:pb-[2px] cu:[box-decoration-break:clone] cu:[background:linear-gradient(currentColor,currentColor)_0_calc(100%_-_5px)/0_1.5px_no-repeat] cu:[transition:background-size_.4s_var(--btn-pop)] cu:hover:bg-size-[100%_1.5px] cu:focus-visible:bg-size-[100%_1.5px] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-sm';
function Rich({ p }) {
  if (typeof p === 'string') return p;
  return p.map((r, i) => (typeof r === 'string' ? r
    : r.a ? <a key={i} href={r.href} className={LINK}>{r.a}</a>
    : <b key={i} className="cu:font-semibold cu:text-(--ink)">{r.b}</b>));
}

// the section titles at weight 500, as the article pages' titles (user 2026-12-09, "make the fee structure title weight 500"; the
// shared .cf-group__t is 600 on /courses, /faqs and the disclaimer, unchanged)
const TITLE = 'cf-group__t cu:font-medium! cu:[font-size:clamp(26px,2.5vw,36px)]!';   // 36px on desktop (user 2026-12-09)

function Head({ id, label, d = '0s' }) {
  return (
    <header className="cf-group__head rv" style={{ '--d': d }}>
      <h2 id={`feeh-${id}`} className={TITLE}>{label}</h2>
    </header>
  );
}

export default function FeeStructurePage({ page: P, tables, faq }) {
  const T = P.table;
  const [structure, offline, online, faqs] = P.toc;
  // Offline / Online tabs over the two fee tables (user 2026-12-08, "add a tab at the top of the content"), with the search back
  // ("lets bring back the search too"): it filters the course names of the table shown. Both sections stay in the page, the other
  // one `hidden`. `#toc=online` opens on the online table.
  const [mode, setMode] = useState(offline.id);
  const [q, setQ] = useState('');
  // phones: the search button opens the field (focused); closing clears it and puts focus back on the button
  const [open, setOpen] = useState(false);
  const closeSearch = () => { setQ(''); setOpen(false); requestAnimationFrame(() => document.querySelector('.cf-bar [data-fee-search-open] button, .cf-bar [data-fee-search-open] a')?.focus()); };
  useEffect(() => {
    if (!open) return undefined;
    document.querySelector('.cf-bar input[type=search]')?.focus();
    const esc = (e) => { if (e.key === 'Escape') closeSearch(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);
  useEffect(() => { if (/[#&]toc=online\b/.test(location.hash)) setMode(online.id); }, [online.id]);
  const term = q.trim().toLowerCase();
  const shown = rows => (term ? rows.filter(r => r.name.toLowerCase().includes(term)) : rows);
  const panels = [[offline, tables.offline, P.offline], [online, tables.online, P.online]];
  // The side index (user 2026-12-08, "update the table of content since we introduces the tab"): the two tables are one place now,
  // so one entry for them, named after the table the tab shows (the official heading), then the
  // introduction and the FAQs. Offline first (user 2026-12-08, "at first we will show this"). No counts on the tabs or the index
  // (user 2026-12-08, "remove the number form the tab and the table of content").
  const cur = mode === online.id ? online : offline;
  const index = [
    { id: 'fees', label: cur.label },
    { ...structure },
    { ...faqs },
  ];

  // The tabs and search are the course finder's sticky bar (user 2026-12-08, "the tab and search should be sticky, just like in the
  // course finder page"): the same `.cf-bar` (course-finder.css), full width under the hero, pinned under the header, its cream
  // ground and shadow fading in as it reaches the header (`--stick` and `data-stuck`, as FilterBar sets them). On phones the tabs
  // and the search share one row too (user 2026-12-09; they were two rows, 118px), and the bar's height below 1024px is set on the wrapper below.
  const sentinel = useRef(null);
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return undefined;
    const bar = el.nextElementSibling, wrap = el.parentElement, page = el.closest('.course-page') || bar, ramp = 140;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const top = parseFloat(getComputedStyle(el).getPropertyValue('--cf-top')) || 92;
      const d = el.getBoundingClientRect().top - top;
      page.style.setProperty('--stick', Math.min(1, Math.max(0, 1 - d / ramp)).toFixed(3));
      bar.toggleAttribute('data-stuck', d <= 0);
      // once the tables have scrolled up under the pinned bar it slides away (user 2026-12-08, "when the user scrolls and reaches the
      // end of the table the search and the tab must go hidden"), and comes back when they return; measured from the bar's pinned
      // place, not its rect (it moves while it hides). On phones the side index's chip bar moves up into its place (--cf-bar-h 0).
      const tables = document.getElementById('fee-fees');
      const away = !!tables && d <= 0 && tables.getBoundingClientRect().bottom <= top + bar.offsetHeight;
      bar.toggleAttribute('data-away', away);
      bar.toggleAttribute('inert', away);
      wrap.toggleAttribute('data-away', away);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    // below 1024px one 12px step everywhere (user 2026-12-09, "fix the spacing issue use the same spacing as the padding"): 12px above
    // the tabs, 12px from the tabs to the side index's chips (its own top padding dropped) and 12px under them. The chip list keeps 2px
    // of padding round the chips for their focus ring, so the bar has 10px under the tabs and the chip row 10px under its list (bar and
    // chips are one cream band, no line between). The bar is the 48px tabs plus 12px and 10px (`--cf-bar-h`, which also places the chips)
    <div className="cu:max-[1023px]:[--cf-bar-h:70px] cu:max-[1023px]:data-[away]:[--cf-bar-h:0px] cu:max-[1023px]:[&_.cf-side]:pt-0! cu:max-[1023px]:[&_.cf-side]:pb-2.5!">
      <div ref={sentinel} className="cf-bar-sentinel" aria-hidden="true" />
      <div className={`cf-bar ${AWAY}`}>
        <div className="cf-bar__in cu:flex-nowrap! cu:max-[640px]:gap-2! cu:max-[1023px]:[padding:12px_0_10px]! cu:max-[1023px]:min-h-0!">
          {/* search, then the tabs 20px after it, as the course finder's search and filters (user 2026-12-08, "use this as a refernce point and fix the gap");
              one row at every width (user 2026-12-09, "stack these horizontally"). On phones the search is a round icon button left of the tabs
              (user 2026-12-09, "make search as a button": the field had about 100px there); a tap opens the field across the row in the tabs'
              place, with a close button that clears the search and brings the tabs back (Esc too) */}
          <span data-fee-search-open="" className={`cu:hidden cu:max-[640px]:block cu:shrink-0 ${open ? 'cu:max-[640px]:hidden!' : ''}`}>
            <Button variant="outline" size="sm" iconOnly iconStart={SEARCH_ICON} shadow={false} ariaLabel={P.searchLabel} aria-expanded={false} onClick={() => setOpen(true)} />
          </span>
          <SearchBox value={q} onChange={setQ} label={P.searchLabel} className={`cu:max-[640px]:min-w-0 cu:max-[640px]:flex-1 cu:max-[640px]:[&_button]:hidden! cu:max-[640px]:[&_input]:pr-4! ${open ? '' : 'cu:max-[640px]:hidden!'}`} />
          {open && (
            <span className="cu:hidden cu:max-[640px]:block cu:shrink-0">
              <Button variant="outline" size="sm" iconOnly iconStart="close" shadow={false} ariaLabel={P.searchClose} onClick={closeSearch} />
            </span>
          )}
          {/* on phones the tabs fill the rest of the row, each half */}
          <div className={`cu:min-w-0 cu:max-[640px]:flex-1 ${open ? 'cu:max-[640px]:hidden' : ''}`}>
            <ControlledTabs
              className="cu:max-[640px]:w-full! cu:max-[640px]:[&_[role=tablist]]:w-full! cu:max-[640px]:[&_[role=tab]]:flex-1!"
              label={P.modeTabs.label}
              controls="fee-fees"
              value={mode}
              onChange={id => { setMode(id); requestAnimationFrame(() => { const s = document.getElementById(`fee-${id}`); if (s && s.getBoundingClientRect().top < document.querySelector('.cf-bar').getBoundingClientRect().bottom) s.scrollIntoView({ block: 'start' }); }); }}
              items={panels.map(([s]) => ({ id: s.id, label: P.modeTabs[s.id] }))}
            />
          </div>
        </div>
      </div>
    <SectionWrapper id="faq" labelledBy="feeHeroH" compact className="sheet sheet--pad sheet--gap faq cu:bg-transparent! cu:overflow-clip! cu:max-[1023px]:pt-0!">
      <div className="cu:w-full cu:text-left cu:grid cu:grid-cols-[300px_minmax(0,1fr)] cu:items-start cu:gap-16 cu:max-[1180px]:gap-10 cu:max-[1180px]:grid-cols-[260px_minmax(0,1fr)] cu:max-[1023px]:grid-cols-1 cu:max-[1023px]:gap-0">
        <div className="cf-main">
          <div id="fee-fees" className="cf-group cu:mt-0!">
            {panels.map(([s, rows, copy]) => {
              const list = shown(rows);
              return (
                <section key={s.id} id={`fee-${s.id}`} hidden={mode !== s.id} role="tabpanel" className="cf-group cu:mt-0! cu:[&[hidden]]:hidden!" aria-labelledby={`feeh-${s.id}`}>
                  <header className="cf-group__head"><h2 id={`feeh-${s.id}`} className={TITLE}>{s.label}</h2></header>
                  <p className={P_TXT}>{copy.lead}</p>
                  {copy.note && <p className="cu:mt-3 cu:mb-0 cu:[font:600_14px/1.5_var(--f)] cu:text-[#6B5A4E]">{copy.note}</p>}
                  {list.length
                    ? <FeeTable rows={list} T={T} caption={s.label} />
                    : (
                      <p className="cu:mt-(--hd-gap) cu:mb-0 cu:flex cu:flex-wrap cu:items-center cu:gap-x-3 cu:gap-y-1 cu:px-5 cu:py-6 cu:rounded-xl cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white cu:[font:400_15.5px/1.5_var(--f)] cu:text-(--body)" role="status">
                        {P.none}
                        <button type="button" onClick={() => setQ('')} className="cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:600_14.5px/1.5_var(--f)] cu:text-(--brand) cu:underline cu:underline-offset-4">{P.clear}</button>
                      </p>
                    )}
                </section>
              );
            })}
          </div>

          <section id={`fee-${structure.id}`} className="cf-group" aria-labelledby={`feeh-${structure.id}`}>
            <Head id={structure.id} label={structure.label} />
            <div className="rv" style={{ '--d': '.04s' }}>
              {P.structure.map((p, i) => <p key={i} className={P_TXT}><Rich p={p} /></p>)}
            </div>
          </section>

          <section id={`fee-${faqs.id}`} className="cf-group" aria-labelledby={`feeh-${faqs.id}`}>
            <Head id={faqs.id} label={faqs.label} />
            <FaqList items={faq.items} reveal className="cu:[#faq_&]:mt-5! cu:[#faq_&]:mx-0! cu:[#faq_&]:w-full! cu:[#faq_&]:max-w-none!" />
          </section>
          {/* phones and tablets, as the disclaimer (user 2026-12-08, "optimize accommodation and fees structure page for mobile"): the
              contents are the course finder's chip row under the search bar (user 2026-12-08, "update this tab to chip"; underline tabs,
              .cf-side--tabs, before), which hides the side card, so the Talk to us card closes the page instead */}
          <div className="cf-help cu:mt-10 cu:max-[1023px]:grid! cu:min-[1024px]:hidden!">
            <p className="cf-help__k">{FAQ_PAGE.help.k}</p>
            <p className="cf-help__t">{FAQ_PAGE.help.t}</p>
            <p className="cf-help__p">{FAQ_PAGE.help.p}</p>
            <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="">{FAQ_SECTION.cta}</Button>
          </div>
        </div>
        <SideIndex title={P.sideTitle} items={index} prefix="fee-" hashKey="toc" style={{ '--d': '.2s' }}>
          {/* the /faqs Talk to us card under the contents, word for word (user 2026-12-08, "add a banner under the table of contents";
              brings back the card removed earlier the same day) */}
          <div className="cf-help">
            <p className="cf-help__k">{FAQ_PAGE.help.k}</p>
            <p className="cf-help__t">{FAQ_PAGE.help.t}</p>
            <p className="cf-help__p">{FAQ_PAGE.help.p}</p>
            <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="">{FAQ_SECTION.cta}</Button>
          </div>
        </SideIndex>
      </div>
    </SectionWrapper>
    </div>
  );
}
