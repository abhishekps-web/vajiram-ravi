'use client';
import { useId, useRef, useState } from 'react';
import SectionWrapper from '@/components/ui/section-wrapper';
import SideIndex from '@/components/ui/side-index';
import { FaqList } from '@/components/ui/faq';
import { T_BODY } from '@/components/ui/type';
import Button from '@/components/ui/button';
import ShareArticle from '@/components/ui/share-article';
import { FAQ_PAGE, FAQ_SECTION } from '@/lib/data/faq';
import { FEE_UPDATES as U } from '@/lib/data/fee-structure';
import '@/app/tailwind-sections.css';

// The fee structure page's body (app/fee-structure), reworked to the official page vajiramandravi.com/ias-fees-structure (user
// 2026-12-08, "use table itself", "this is the table of content"): its four sections, in its order and words, each a section here:
// the fee structure (its introduction), the offline fees (a table), the online fees (a table) and the FAQs; the side index (/courses'
// and /faqs' SideIndex, no counsellor card: user 2026-12-08, "remove this") is the official table of contents. Laid out as /faqs (faq-page.jsx): the `#faq`
// shell, so the FAQ cards keep their homepage look; each section a /courses group heading.
// It replaces the 2026-12-07/08 version (a search and mode bar over the course finder's categories, each a rail of fee cards, then
// a table per category); the search and mode filter went with it: the official page has neither, and its tables are short.
// (A search and Offline / Online tabs bar came back on 2026-12-08 and was removed again on 2026-12-09.)
// The tables take the course pages' comparison-table look (course-compare.jsx: white, a #EADBC4 border, 12px corners, hairlines),
// the head row in the brand orange with white caps; a course with a page of ours links to it (no arrow, user 2026-12-08, "remove
// the arrow mark"; the name turns brand on hover, and its underline sweeps in as the link Button's does, user 2026-12-08). On phones each row stacks: the course over its duration, the fee under them
// (the head row hidden, each value labelled for screen readers), the price in the brand's dark orange there (user 2026-12-08, "in mobile
// view update the colour of the price to a dark orange").
// the head row as the article pages' tables (article-page.jsx, the syllabus page; user 2026-12-08, "use a colour like this for the heading
// of table"): #FBF6EE ground, a #EADBC4 rule under it, warm-grey 600 12px caps (was white caps on the brand orange)
const TH = 'cu:px-5 cu:py-3 cu:text-left cu:bg-(--brand) cu:border-0 cu:[font:600_12px/1.2_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-white cu:whitespace-nowrap';
const TD = 'cu:px-5 cu:py-4 cu:align-top cu:[font:400_15.5px/1.45_var(--f)] cu:text-(--body) cu:max-[640px]:p-0 cu:max-[640px]:block';
const SR = 'cu:sr-only';
const NAME = 'cu:[font:600_16px/1.4_var(--f)] cu:text-(--ink) cu:[&:lang(hi)]:[font-family:var(--f-hi,var(--f))]';
// the text runs the column's full width, to the tables' right edge (user 2026-12-10, "make the content fill in the right side there is
// space"; was 72ch, 683px, beside 956px tables at 1440): about 125 characters a line at 1440
const P_TXT = `cu:mt-4 cu:mb-0 ${T_BODY} cu:max-w-none!`;

// On phones (640px and under) a table shows its first PHONE_ROWS courses and a full-width outline button for the rest (user 2026-12-09,
// "optimize this page for mobile": the two tables, 39 and 40 courses as cards, made the page about 14,000px tall there); "Show fewer"
// folds them again and brings the table's top back into view. Wider screens always show every row.
const PHONE_ROWS = 8;
function FeeTable({ rows, T, caption }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const box = useRef(null);
  const more = rows.length > PHONE_ROWS;
  const toggle = () => {
    setOpen(!open);
    if (open && box.current) {
      const top = box.current.getBoundingClientRect().top;
      if (top < 0) (window.__lenis ? window.__lenis.scrollTo(box.current, { offset: -140, immediate: true }) : box.current.scrollIntoView());
    }
  };
  return (
    <>
    <div ref={box} className="cu:mt-(--hd-gap) cu:overflow-hidden cu:rounded-xl cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white" style={{ '--d': '.08s' }}>
      <table className="cu:w-full cu:border-collapse cu:[font-variant-numeric:tabular-nums]">
        <caption className={SR}>{caption}</caption>
        <thead className="cu:max-[640px]:hidden">
          <tr>
            <th scope="col" className={`${TH} cu:w-[58%]`}>{T.course}</th>
            <th scope="col" className={TH}>{T.fee}</th>
            <th scope="col" className={TH}>{T.duration}</th>
          </tr>
        </thead>
        <tbody id={id}>
          {rows.map((c, i) => {
            const [[n]] = c.fees;
            return (
              <tr key={c.name} className={`${more && !open && i >= PHONE_ROWS ? 'cu:max-[640px]:hidden ' : ''}cu:group/row cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4] cu:first:border-t-0 cu:[transition:background-color_.25s] cu:fine:hover:bg-[#FFF8F0] cu:max-[640px]:grid cu:max-[640px]:grid-cols-[minmax(0,1fr)_auto] cu:max-[640px]:gap-x-4 cu:max-[640px]:gap-y-1.5 cu:max-[640px]:px-4 cu:max-[640px]:py-4`}>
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
    {more && (
      <div className="cu:mt-4 cu:min-[641px]:hidden">
        <Button variant="outline" size="sm" fullWidth shadow={false} aria-expanded={open} aria-controls={id} onClick={toggle}>{open ? T.showLess : T.showAll.replace('{n}', rows.length)}</Button>
      </div>
    )}
    </>
  );
}

// A paragraph of the introduction: a string, or an array of strings, bold runs ({b}) and links ({a, href}). A link is brand 600
// with the course names' hover underline (the link Button's 1.5px line sweeping in).
const LINK = 'cu:font-semibold cu:text-(--brand) cu:no-underline cu:pb-[2px] cu:[box-decoration-break:clone] cu:[background:linear-gradient(currentColor,currentColor)_0_calc(100%_-_5px)/0_1.5px_no-repeat] cu:[transition:background-size_.4s_var(--btn-pop)] cu:hover:bg-size-[100%_1.5px] cu:focus-visible:bg-size-[100%_1.5px] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-sm';
function Rich({ p }) {
  if (typeof p === 'string') return p;
  return p.map((r, i) => (typeof r === 'string' ? r
    : r.a ? (/^https?:/.test(r.href)
      ? <a key={i} href={r.href} className={LINK} target="_blank" rel="noopener">{r.a}<span className="vh"> (opens in a new tab)</span></a>
      : <a key={i} href={r.href} className={LINK}>{r.a}</a>)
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

// "Latest UPSC Exam 2027 Updates" (user 2026-12-09, "this section is missing add this section back"; the official page's box, its
// copy FEE_UPDATES), above the FAQs (user 2026-12-09, "this section should be on top of faq"): a section like the others, its title
// the page's section heading (user 2026-12-09, "use a proper heading"; it was a brand pill inside the card) and an entry in On this
// page ("add this section to the content rail as well"); the heading inside a paper card (user 2026-12-09, "move the heading in
// side the box") (#FBF6EE, the #EADBC4 hairline, card corners) with a
// clock and the last-updated line, then each update on its own line led by the system 7px brand diamond (user 2026-12-09, "use
// diamonds instead of arrow"); its links are the page's (semibold brand, the underline sweeping in).
const CLOCK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
const DIAMOND = <span className="cu:block cu:size-[7px] cu:mt-[calc(.5lh-3.5px)] cu:ml-0.5 cu:bg-(--brand) cu:rotate-45" aria-hidden="true" />;
const UPD_LI = `cu:grid cu:grid-cols-[12px_minmax(0,1fr)] cu:gap-3 cu:m-0 ${T_BODY} cu:max-w-none!`;
function Updates({ s }) {
  return (
    <section id={`fee-${s.id}`} className="cf-group" aria-labelledby={`feeh-${s.id}`}>
      <div className="rv cu:p-8 cu:max-[640px]:p-4 cu:rounded-(--r-card,16px) cu:bg-[#FBF6EE] cu:border cu:border-[#EADBC4]">
        <Head id={s.id} label={s.label} />
        <p className="cu:mt-3 cu:mb-0 cu:flex cu:items-center cu:gap-2 cu:[font:500_14px/1.4_var(--f)] cu:text-[#6B5A4E] cu:[&_svg]:size-4 cu:[&_svg]:shrink-0">{CLOCK}{U.updated}</p>
        <ul className="cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:grid cu:gap-3.5">
          {U.items.map((it, i) => <li key={i} className={UPD_LI}>{DIAMOND}<span><Rich p={it} /></span></li>)}
        </ul>
      </div>
    </section>
  );
}

export default function FeeStructurePage({ page: P, tables, faq }) {
  const T = P.table;
  const [structure, offline, online, faqs] = P.toc;
  // The offline table, then the online table under it, each its own section and its own entry in On this page (user 2026-12-09,
  // "lets remove search and tab and show offline table under the online just as before and add it the on this page section"): the
  // search and Offline / Online tabs bar (2026-12-08/09) is gone. Then the introduction and the FAQs. No counts in the index.
  const panels = [[offline, tables.offline, P.offline], [online, tables.online, P.online]];
  // on phones and tablets the contents are a chip row: each chip a short name (`P.chips`), so more than one fits on the screen (user
  // 2026-12-09, "optimize the 3 pages for mobile"; the official titles made each chip 250-345px wide on a 375px phone)
  const chip = (s) => ({ ...s, label: <><span className="cu:max-[1023px]:hidden">{s.label}</span><span className="cu:min-[1024px]:hidden">{P.chips[s.id]}</span></> });
  const updates = { id: 'updates', label: U.title };
  // the related posts row after the page is not in the index (user 2026-12-09, "remove related post from the content rail and on the mobile too")
  const index = [offline, online, structure, updates, faqs].map(chip);

  return (
    <SectionWrapper id="faq" labelledBy="feeHeroH" compact className="sheet sheet--pad sheet--gap faq cu:bg-transparent! cu:overflow-clip! cu:max-[1023px]:pt-0! cu:[--cf-bar-h:0px] cu:[--cf-top:calc(var(--hdr-h,76px)+6px)] cu:max-[1023px]:[--cf-top:calc(var(--hdr-h,76px)+var(--hdr-gap,14px))]! cu:max-[1023px]:[&_.cf-side]:py-[11px]!">
      <div className="cu:w-full cu:text-left cu:grid cu:grid-cols-[300px_minmax(0,1fr)] cu:items-start cu:gap-16 cu:max-[1180px]:gap-10 cu:max-[1180px]:grid-cols-[260px_minmax(0,1fr)] cu:max-[1023px]:grid-cols-1 cu:max-[1023px]:gap-0">
        <div className="cf-main">
          {panels.map(([s, rows, copy], i) => (
            <section key={s.id} id={`fee-${s.id}`} className={`cf-group ${i ? '' : 'cu:mt-0!'}`} aria-labelledby={`feeh-${s.id}`}>
              <Head id={s.id} label={s.label} />
              <p className={`${P_TXT} rv`} style={{ '--d': '.04s' }}>{copy.lead}</p>
              {copy.note && <p className="cu:mt-3 cu:mb-0 cu:[font:600_14px/1.5_var(--f)] cu:text-[#6B5A4E] rv" style={{ '--d': '.06s' }}>{copy.note}</p>}
              <FeeTable rows={rows} T={T} caption={s.label} />
            </section>
          ))}

          <section id={`fee-${structure.id}`} className="cf-group" aria-labelledby={`feeh-${structure.id}`}>
            <Head id={structure.id} label={structure.label} />
            <div className="rv" style={{ '--d': '.04s' }}>
              {P.structure.map((p, i) => <p key={i} className={P_TXT}><Rich p={p} /></p>)}
            </div>
          </section>

          <Updates s={updates} />

          {/* the share row just before the FAQs (user 2026-12-09, moved out of the hero): it closes the content above, 32px under the
              updates box (28px on phones), and the FAQs keep their section space below it (user 2026-12-09, "fix the spacing issue":
              it had a section space on both sides and floated between the two) */}
          <ShareArticle className="cu:mt-8 cu:max-[640px]:mt-7" />

          <section id={`fee-${faqs.id}`} className="cf-group" aria-labelledby={`feeh-${faqs.id}`}>
            <Head id={faqs.id} label={faqs.label} />
            <FaqList items={faq.items} reveal className="cu:[#faq_&]:mt-5! cu:[#faq_&]:mx-0! cu:[#faq_&]:w-full! cu:[#faq_&]:max-w-none!" />
          </section>
          {/* (the chip row pins at the foot of the header's cream band, 11px + the list's 2px above and below the chips, as on /faqs;
              user 2026-12-09, "fix the spacing issue the padding on top of the chip": it pinned 8px higher, 4px under the band) */}
          {/* phones and tablets, as the disclaimer (user 2026-12-08, "optimize accommodation and fees structure page for mobile"): the
              contents are the course finder's chip row under the hero (user 2026-12-08, "update this tab to chip"; underline tabs,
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
  );
}
