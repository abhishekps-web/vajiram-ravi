import SectionWrapper from '@/components/ui/section-wrapper';
import ShareArticle from '@/components/ui/share-article';
import PageHero from '@/components/ui/page-hero';
import SideIndex from '@/components/ui/side-index';
import Button from '@/components/ui/button';
import LatestUpdates, { LATEST_UPDATES_TITLE } from '@/components/ui/latest-updates';
import { T_BODY, T_CAPS } from '@/components/ui/type';
import { FAQ_PAGE, FAQ_SECTION } from '@/lib/data/faq';
import '@/app/tailwind-sections.css';

// the side card is the /faqs one, word for word ("Talk to us" / "Still have a question?", user 2026-12-08 screenshot)
const HELP = FAQ_PAGE.help;
const HELP_CTA = FAQ_SECTION.cta;

// The site's plain text pages, after the official pages they replace (user 2026-12-08: /disclaimer, "just text"; then
// /accomodation-pg-near-vajiram, "just like the disclaimer page"). `page` (lib/data): crumbs, heading, by, updated / updatedText,
// docTitle (optional, leads the hero line), label (optional caps line over the text), paragraphs (a string, or an array of
// strings and { b } for bold runs), contact (optional [label, value, href?, sub?] rows in the beige facts panel).
// The hero is the /courses one: the title over a one-line lede (user 2026-12-08, "use the same hero as all courses").
const COL = 'cu:max-w-[760px] cu:mx-auto';
const P_TXT = `cu:mt-4 cu:mb-0 ${T_BODY} cu:max-w-none`;
const LINK = 'cu:text-(--brand) cu:underline cu:underline-offset-4 cu:decoration-[rgba(194,65,12,.35)] cu:hover:decoration-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
const VAL = 'cu:m-0 cu:mt-1.5 cu:[font:600_16px/1.45_var(--f)] cu:text-(--ink) cu:text-pretty cu:break-words';

const d = (s) => ({ '--d': `${s}s` });
// a run is a string, { b } (bold) or { a, href } (a link: another site's opens in a new tab; the disclaimer's parts, user 2026-12-18)
const run = (r, i) => (typeof r === 'string' ? r
  : r.a ? (/^https?:/.test(r.href)
    ? <a key={i} className={LINK} href={r.href} target="_blank" rel="noopener">{r.a}<span className="cu:sr-only"> (opens in a new tab)</span></a>
    : <a key={i} className={LINK} href={r.href}>{r.a}</a>)
  : <strong key={i} className="cu:font-semibold cu:text-(--ink)">{r.b}</strong>);
const runs = (p) => (typeof p === 'string' ? p : p.map(run));
const key = (p) => (typeof p === 'string' ? p : p.map((r) => (typeof r === 'string' ? r : r.b || r.a)).join('')).slice(0, 32);

// a page's optional subheading, a line under its title inside the h1 (the PYQ page, user 2026-12-08), set as the shared hero's lede
// (page-hero.jsx LEDE, the magazine pages' hero body: Mukta 500 18px/1.55 #3A2410, 16px under the title; user 2026-12-08, "check the
// size of the body in the hero"; was a 30px serif line)
const SUB = 'cu:block cu:mt-4 cu:mx-auto cu:max-w-[620px] cu:[font:500_18px/1.55_var(--f)] cu:tracking-normal cu:text-[#3A2410] cu:text-pretty';

// the hero line's separator: a small brand diamond (user 2026-12-08, "use a diamond like this for the date in the hero")
// The line's type and diamonds are the staging accommodation page's (user 2026-12-08, "check the text size … use the same as the
// accommodation page"): Mukta 500 15.5px/1.5 in #5A4434, the author semibold ink, 4px brand diamonds 10px each side
const META = 'cu:[font:500_15.5px/1.5_var(--f)] cu:text-[#5A4434]';
const DIAMOND = <span className="cu:size-1 cu:rotate-45 cu:bg-(--brand)" aria-hidden="true"></span>;
const BY_LINK = 'cu:text-(--ink) cu:font-semibold cu:underline cu:decoration-[rgba(42,26,12,.25)] cu:underline-offset-4 cu:[transition:color_.25s_var(--ease),text-decoration-color_.25s_var(--ease)] cu:fine:hover:text-(--brand) cu:fine:hover:decoration-(--brand) cu:focus-visible:text-(--brand)';

// the staging accommodation page's line, exactly (user 2026-12-08, "take this as a reference point"): By the author (a link to
// their page), a diamond, the date written out ("20 October 2026"), a diamond, the read time. On phones (one line needs 393px) the
// author is its own line and the date and read time the second, so no diamond is left hanging at a line's end.
// Exported for the fee structure page, which shows it under its lede (user 2026-12-09); `className` places it there.
export function Byline({ page: P, className = '' }) {
  if (!P.by) return null;
  return (
    <span className={`cu:inline-flex cu:flex-wrap cu:items-center cu:justify-center cu:max-[760px]:justify-start cu:gap-x-2.5 cu:gap-y-1 ${META} ${className}`}>
      <span className="cu:max-[640px]:basis-full">By {P.byHref ? <a className={BY_LINK} href={P.byHref}>{P.by}</a> : <b className="cu:font-semibold cu:text-(--ink)">{P.by}</b>}</span>
      <span className="cu:size-1 cu:rotate-45 cu:bg-(--brand) cu:max-[640px]:hidden" aria-hidden="true"></span><time dateTime={P.updated}>{P.updatedText}</time>
      {P.readTime && <>{DIAMOND}<span>{P.readTime}</span></>}
    </span>
  );
}

// `align` and `media` pass through to PageHero: the disclaimer has the fee structure page's hero, left aligned with the About page's
// building photograph at the right (user 2026-12-09, "update the hero of disclaimer as well")
// `size` passes through too ("course": the course detail page's title and lede sizes, the disclaimer; user 2026-12-09)
// `inner` passes through to PageHero; `cta` sits between the title and the line (the photo hero's HeroCounsellor, user 2026-12-21);
// `children` follow the byline
export function TextPageHero({ id, page: P, align, media, size, inner, cta, children }) {
  const left = align === 'left';
  return (
    <PageHero id={`${id}Hero`} align={align} size={size} media={media} inner={inner} crumbs={P.crumbs} title={P.subheading ? <>{P.heading}<span className="cu:sr-only">, </span><span className={SUB}>{P.subheading}</span></> : P.heading}>
      {cta}
      {P.by && <HeroRule centred={!left} />}
      <Byline page={P} className={left ? 'cu:justify-start!' : 'cu:max-[760px]:justify-start!'} />
      {children}
    </PageHero>
  );
}

// The fee structure page's photo hero (user 2026-12-21, "use the same hero as the fee structure … an image on the right and talk to
// counsellor button in the mobile", on /grievance-redressal and /upsc-syllabus): PageHero left aligned, `size="course"`, a photograph at
// the right from 1024px (`media`, 16:10), `PHOTO_HERO_INNER` its content's room; the page's <main> drops the hero's own padding on the
// photo's side (each page writes those classes for its hero's id: Tailwind needs them whole). Then `HeroCounsellor` under the byline.
export const PHOTO_HERO_INNER = 'cu:min-[1024px]:py-[calc(var(--sec-y)*.5)]';
// up to 1023px, where the side Talk to us card is hidden, an outline sm "Talk to a counsellor" (user 2026-12-21, on the fee structure page
// first), as on the course category pages' phone head: under the title and above the line (user 2026-12-21, "the button should be on top
// of the line and under the h1 text"; it was under the byline), the line as far under it as it is under the title. A span: PageHero puts
// its children inside a <p>. 20px from the title to it and from it to the line.
export function HeroCounsellor() {
  return (
    <span className="rv cu:hidden cu:max-[1023px]:flex cu:mt-5 cu:mb-4" style={{ '--d': '.1s' }}>
      <Button href="/#contact" variant="outline" size="sm" iconEnd="arrow" className="btn--fit cu:mt-0!" aria-label={FAQ_SECTION.ctaLabel} data-talk="expert">{FAQ_SECTION.cta}</Button>
    </span>
  );
}

// the hairline between a hero's title and its byline, drawn in from the left once the hero reveals (the fee structure page's, user
// 2026-12-09; on the disclaimer / grievance redressal hero too, user 2026-12-10, "apply the same line and layout in disclaimer page
// too"). `centred`: in a centred hero (from 761px; heroes are left aligned below) it sits in the middle and fades out at both ends.
export function HeroRule({ centred = false }) {
  return (
    <span aria-hidden="true" className={`cu:relative cu:flex cu:items-center cu:h-2 cu:mb-5 cu:max-w-[640px] cu:after:content-[''] cu:after:h-px cu:after:flex-1 cu:after:bg-[linear-gradient(90deg,rgba(194,65,12,.45),rgba(194,65,12,0))] cu:after:origin-left cu:[html.js_.rv:not(.in)_&]:after:[transform:scaleX(0)] cu:[.in_&]:after:[transition:transform_.9s_cubic-bezier(.7,0,.2,1)_.35s] cu:motion-reduce:after:transition-none! ${centred ? "cu:min-[761px]:mx-auto cu:min-[761px]:after:bg-[linear-gradient(90deg,rgba(194,65,12,0),rgba(194,65,12,.45)_50%,rgba(194,65,12,0))] cu:min-[761px]:after:origin-center" : ''}`}></span>
  );
}

// `share`: the share row after the text, before the Talk to us card (the disclaimer, user 2026-12-09, moved out of the hero)
// The disclaimer's parts (user 2026-12-18; lib/data/legal-disclaimer.js, on the Grievance Redressal page, the same page): a page of several headed sections, each in the contents, after
// the disclaimer and legal pages on Mobbin (Fiverr, Campsite, Customer.io, MasterClass): the opening text with no heading, then each part
// under a plain heading, smaller than a section title (28px at 1440, 22px on phones; this is one document, not a page of sections),
// 40px between parts (32px on phones), its paragraphs, a brand-diamond list where it has one, and the contact table (the grievance page's
// Facts) under the last. The layout is the sections branch's: the side contents with the Talk to us card, the tab row below 1024px.
const PART_T = 'cf-group__t cu:font-medium! cu:[font-size:clamp(22px,2vw,28px)]! cu:leading-[1.2]!';
const PART_LI = `cu:grid cu:grid-cols-[12px_minmax(0,1fr)] cu:gap-3 cu:m-0 ${T_BODY} cu:max-w-none`;
const PART_DOT = <span className="cu:block cu:size-[7px] cu:mt-[calc(.5lh-3.5px)] cu:ml-0.5 cu:bg-(--brand) cu:rotate-45" aria-hidden="true" />;
function Parts({ id, page: P }) {
  return (
    <>
      {P.intro && <div className="rv cu:[&>p:first-child]:mt-0" style={d(0.04)}>{P.intro.map((p) => <p key={key(p)} className={P_TXT}>{runs(p)}</p>)}</div>}
      {P.parts.map((part) => (
        <section key={part.id} id={`${id}-${part.id}`} className="cf-group cu:mt-10! cu:max-[640px]:mt-8!" aria-labelledby={`${id}h-${part.id}`}>
          <header className="cf-group__head rv"><h2 id={`${id}h-${part.id}`} className={PART_T}>{part.title}</h2></header>
          <div className="rv cu:mt-3 cu:[&>p:first-child]:mt-0" style={d(0.04)}>
            {part.paragraphs.map((p) => <p key={key(p)} className={P_TXT}>{runs(p)}</p>)}
            {part.list && <ul className="cu:mt-4 cu:mb-0 cu:p-0 cu:list-none cu:grid cu:gap-2.5">{part.list.map((li) => <li key={li} className={PART_LI}>{PART_DOT}<span>{li}</span></li>)}</ul>}
            {part.after?.map((p) => <p key={key(p)} className={P_TXT}>{runs(p)}</p>)}
          </div>
          {part.contact && <Facts rows={part.contact} caption={part.title} />}
        </section>
      ))}
    </>
  );
}

// `menu`: the index as SideIndex's phone dropdown with a progress line in place of its tab row (/grievance-redressal, 2026-12-21)
export default function TextPage({ id, page: P, share = false, updates = false, menu = false }) {
  const S = P.sections;
  if (P.parts) {
    return (
      <SectionWrapper id={id} labelledBy={`${id}HeroH`} tight className="cu:overflow-clip! cu:max-[1023px]:pt-0! cu:max-[1023px]:[--cf-top:calc(var(--hdr-h,76px)+var(--hdr-gap,14px))]! cu:[--cf-bar-h:0px] cu:[--cf-top:calc(var(--hdr-h,76px)+6px)]">
        <div className="cu:grid cu:grid-cols-[280px_minmax(0,1fr)] cu:items-start cu:gap-16 cu:max-[1180px]:gap-10 cu:max-[1180px]:grid-cols-[240px_minmax(0,1fr)] cu:max-[1023px]:grid-cols-1 cu:max-[1023px]:gap-0">
          <div className="cf-main">
            <div className="cu:max-w-[820px]">
              <Parts id={id} page={P} />
              {share && <ShareArticle className="cu:mt-8 cu:max-[640px]:mt-7" />}
              {updates && <LatestUpdates id={`${id}-updates`} headingId={`${id}h-updates`} className="cu:mt-10!" />}
              <Help className="cu:mt-10 cu:max-[1023px]:grid! cu:min-[1024px]:hidden!" />
            </div>
          </div>
          <SideIndex tabs={!menu} menu={menu} title={P.sideTitle} items={[...P.parts.map((p) => ({ id: p.id, label: p.short || p.title })), ...(updates ? [{ id: 'updates', label: LATEST_UPDATES_TITLE }] : [])]} prefix={`${id}-`} hashKey="part" style={d(0.2)}>
            <Help />
          </SideIndex>
        </div>
      </SectionWrapper>
    );
  }
  const text = (
    <div className="rv cu:[&>p:first-child]:mt-0" style={d(0.04)}>
      {P.label && <p className={`cu:mb-0 ${T_CAPS}`}>{P.label}</p>}
      {P.paragraphs.map((p) => <p key={key(p)} className={P_TXT}>{runs(p)}</p>)}
    </div>
  );
  // with `sections` (the disclaimer, user 2026-12-08, "add a table of content and talk to us banner in the left"): the /faqs layout,
  // the shared SideIndex on the left (its contents, then the FAQ page's Talk to us card) beside the text, each part a /courses group
  // heading; the route loads course-finder.css. Below 1024px the tab row sits flush under the hero, as the course page's tabs do
  // (no section padding above it; user 2026-12-08, "fix the spacing issue")
  if (S) {
    return (
      <SectionWrapper id={id} labelledBy={`${id}HeroH`} tight className="cu:overflow-clip! cu:max-[1023px]:pt-0! cu:max-[1023px]:[--cf-top:calc(var(--hdr-h,76px)+var(--hdr-gap,14px))]! cu:[--cf-bar-h:0px] cu:[--cf-top:calc(var(--hdr-h,76px)+6px)]">
        <div className="cu:grid cu:grid-cols-[280px_minmax(0,1fr)] cu:items-start cu:gap-16 cu:max-[1180px]:gap-10 cu:max-[1180px]:grid-cols-[240px_minmax(0,1fr)] cu:max-[1023px]:grid-cols-1 cu:max-[1023px]:gap-0">
          <div className="cf-main">
            <div className="cu:max-w-[820px]">
              <section id={`${id}-text`} className="cf-group cu:mt-0!" aria-labelledby={`${id}h-text`}>
                {/* the title at weight 500, as the article pages' and the fee structure page's (user 2026-12-09, "make the disclaimer title
                    weight 500"; the shared .cf-group__t is 600) */}
                <header className="cf-group__head rv"><h2 id={`${id}h-text`} className="cf-group__t cu:font-medium! cu:[font-size:clamp(26px,2.8vw,40px)]!">{S.text}</h2></header>
                <div className="cu:mt-(--hd-gap)">{text}</div>
              </section>
              {P.contact?.length > 0 && (
                // no visible heading (user 2026-12-08, "remove the Who to contact headline"): the panel follows the text, the label
                // stays its name for screen readers; not in the contents either (user 2026-12-08, "remove this as well")
                <section id={`${id}-contact`} className="cu:scroll-mt-[calc(var(--hdr-h,76px)+24px)]" aria-label={S.contact}>
                  <Facts rows={P.contact} caption={S.contact} />
                </section>
              )}
              {/* phones and tablets (user 2026-12-08, "optimize the disclaimer for mobile"): the side column is the course finder's sticky
                  chip row there (user 2026-12-08, "update this tab to chip"; underline tabs, .cf-side--tabs, before), which hides its card,
                  so the Talk to us card closes the text instead */}
              {share && <ShareArticle className="cu:mt-8 cu:max-[640px]:mt-7" />}
              {updates && <LatestUpdates id={`${id}-updates`} headingId={`${id}h-updates`} className="cu:mt-10!" />}
              <Help className="cu:mt-10 cu:max-[1023px]:grid! cu:min-[1024px]:hidden!" />
            </div>
          </div>
          {/* the chip row on phones and tablets, as on fee structure (user 2026-12-09, "bring back the chip row"; hidden for a turn
              the same day as a single chip) */}
          <SideIndex tabs={!menu} menu={menu} title={P.sideTitle} items={updates ? [{ id: 'text', label: S.text }, { id: 'updates', label: LATEST_UPDATES_TITLE }] : [{ id: 'text', label: S.text }]} prefix={`${id}-`} hashKey="part" style={d(0.2)}>
            <Help />
          </SideIndex>        </div>
      </SectionWrapper>
    );
  }
  return (
    <SectionWrapper id={id} labelledBy={`${id}HeroH`} tight>
      <article className={COL}>
        {text}
        {P.contact?.length > 0 && <Facts rows={P.contact} />}
      </article>
    </SectionWrapper>
  );
}

// the /faqs Talk to us card
function Help({ className = '' }) {
  return (
    <div className={`cf-help ${className}`}>
      <p className="cf-help__k">{HELP.k}</p>
      <p className="cf-help__t">{HELP.t}</p>
      <p className="cf-help__p">{HELP.p}</p>
      <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="expert">{HELP_CTA}</Button>
    </div>
  );
}

// the contact lines as the fee structure page's table (user 2026-12-09, "use table component for this"; a beige facts strip before, user
// 2026-12-08): white, a #EADBC4 frame with 12px corners, the labels as its caps head row on #FBF6EE, the values in the row under it
// (TH / TD copied from fee-structure-page.jsx, change both together). On phones the head row is hidden and each cell is a row of its
// own, its caps label over the value, hairlines between
const TBL_TH = 'cu:px-5 cu:py-3 cu:text-left cu:bg-[#FBF6EE] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:600_12px/1.2_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#8A6F5A] cu:whitespace-nowrap';
const TBL_TD = 'cu:px-5 cu:py-4 cu:align-top cu:border-0 cu:border-l cu:border-solid cu:border-[#EADBC4] cu:first:border-l-0 cu:max-[640px]:block cu:max-[640px]:border-l-0 cu:max-[640px]:border-t cu:max-[640px]:first:border-t-0';
function Facts({ rows, first, caption }) {
  return (
    <div className={`rv cu:mt-8 cu:overflow-hidden cu:rounded-xl cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white ${first ? 'cu:mt-(--hd-gap)!' : ''}`} style={d(0.18)}>
      <table className="cu:w-full cu:border-collapse">
        {caption && <caption className="cu:sr-only">{caption}</caption>}
        <thead className="cu:max-[640px]:hidden">
          <tr>{rows.map(([k], i) => <th key={k} scope="col" className={`${TBL_TH} ${i ? 'cu:border-l cu:border-l-[#EADBC4]' : ''}`}>{k}</th>)}</tr>
        </thead>
        <tbody>
          <tr className="cu:max-[640px]:block">
            {rows.map(([k, v, href, sub]) => (
              <td key={k} className={TBL_TD}>
                <span className="cu:hidden cu:max-[640px]:block cu:mb-1.5 cu:[font:600_12px/1.2_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#8A6F5A]">{k}</span>
                <span className={`cu:block ${VAL} cu:mt-0!`}>{href ? <a className={LINK} href={href}>{v}</a> : v}</span>
                {/* a sub line never wraps (the disclaimer's hours split after a dash in the narrow Phone column, user 2026-12-18) */}
                {sub && <span className="cu:block cu:mt-0.5 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body) cu:whitespace-nowrap">{sub}</span>}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
