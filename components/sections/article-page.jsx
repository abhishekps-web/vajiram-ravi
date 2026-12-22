import { Fragment } from 'react';
import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import SideIndex from '@/components/ui/side-index';
import PageHero from '@/components/ui/page-hero';
import ShareArticle from '@/components/ui/share-article';
import { FaqList } from '@/components/ui/faq';
import { HeroRule } from '@/components/sections/text-page';
import { VideoFacade } from '@/components/sections/magazine/magazine-ui';
import { DL_DISC, DL_ROLL } from '@/components/sections/magazine/magazine-actions';
import { UPDATES_BOX, TITLE as UPD_TITLE, LINK as UPD_LINK, DIAMOND, LI as UPD_LI } from '@/components/ui/latest-updates';
import '@/app/tailwind-sections.css';
import { ARTICLE_PAGE as P } from '@/lib/data/articles';
import { formatDate } from '@/lib/data/authors';

export const ARTICLE_MAIN = 'course-page cu:flex cu:flex-col cu:box-border cu:min-h-svh cu:[&>#article]:grow';

const SCROLL = 'cu:scroll-mt-[calc(var(--hdr-h,76px)+24px)] cu:max-[1023px]:scroll-mt-[calc(var(--hdr-h,76px)+90px)]';

const GRID = 'cu:text-left cu:grid cu:grid-cols-[280px_minmax(0,1fr)] cu:items-start cu:gap-16 cu:max-w-[1200px] cu:mx-auto cu:max-[1180px]:gap-10 cu:max-[1180px]:grid-cols-[240px_minmax(0,1fr)] cu:max-[1023px]:grid-cols-1 cu:max-[1023px]:gap-0';
const COL = 'cu:min-w-0 cu:max-w-[780px]';
const SEC = `cu:pt-12 cu:first:pt-0 cu:max-[640px]:pt-10 ${SCROLL}`;

const H2 = `cu:m-0 cu:[font:500_clamp(26px,2.8vw,40px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance`;
const H3 = `cu:mt-10 cu:mb-0 cu:[font:500_clamp(22px,1.9vw,25px)/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance`;
const H4 = 'cu:mt-7 cu:mb-0 cu:[font:600_18px/1.35_var(--f)] cu:text-(--ink)';
const BODY = 'cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty cu:[&_strong]:font-semibold cu:[&_strong]:text-(--ink)';
const PARA = `cu:mt-4 cu:mb-0 ${BODY}`;
const LEDE = `cu:m-0 cu:[font:400_19px/1.6_var(--f)] cu:text-[#3A2410] cu:text-pretty cu:[&_strong]:font-semibold cu:[&_strong]:text-(--ink) cu:max-[640px]:text-[17.5px]`;
const LINK = 'cu:text-(--brand) cu:font-semibold cu:underline cu:decoration-[rgba(194,65,12,.3)] cu:decoration-1 cu:underline-offset-[3px] cu:[transition:text-decoration-color_.25s_var(--ease),color_.25s_var(--ease)] cu:fine:hover:decoration-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:focus-visible:rounded-[2px]';
const UL = 'cu:grid cu:gap-2.5 cu:mt-4 cu:mb-0 cu:p-0 cu:list-none';
const LI = `cu:relative cu:pl-6 ${BODY} cu:before:content-[''] cu:before:absolute cu:before:left-1 cu:before:top-[.68em] cu:before:size-[7px] cu:before:rotate-45 cu:before:bg-(--brand)`;
const OL = `cu:grid cu:gap-2 cu:mt-4 cu:mb-0 cu:pl-8 cu:list-[lower-roman] cu:marker:text-(--brand) cu:marker:font-semibold ${BODY}`;
const NOTE = 'cu:grid cu:gap-2 cu:mt-5 cu:mb-0 cu:px-5 cu:py-4 cu:rounded-(--r-card,8px) cu:bg-[#FBF6EE] cu:border cu:border-solid cu:border-[#EADBC4] cu:border-l-[3px] cu:border-l-(--brand) cu:[&_p]:m-0 cu:[&_p]:[font:400_15px/1.6_var(--f)] cu:[&_p]:text-(--body) cu:[&_strong]:font-semibold cu:[&_strong]:text-(--ink)';

const FIGCAP = 'cu:mt-2.5 cu:[font:400_14px/1.5_var(--f)] cu:text-[#6B5A4E]';
// no bounce at either end of the sideways scroll (user 2026-12-21, "when scrolling to left and right there is a bounce to it remove the
// bounce"): overscroll-behavior-x none stops the stretch / rubber band and the swipe passing on to the page
const TABLE_BOX = 'cu:mt-5 cu:overflow-x-auto cu:overflow-y-hidden cu:overscroll-x-none cu:rounded-[12px] cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white cu:[scrollbar-width:thin]';
const TABLE = 'cu:w-full cu:min-w-[640px] cu:border-collapse cu:text-left cu:[font:400_15px/1.45_var(--f)] cu:text-(--body)';
const TH = 'cu:px-4 cu:py-3 cu:bg-(--brand) cu:border-0 cu:[font:600_12px/1.2_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-white cu:whitespace-nowrap';
const TD = 'cu:px-4 cu:py-3 cu:align-top cu:border-0 cu:border-b cu:border-solid cu:border-[#F1E6D6] cu:[transition:background-color_.25s_var(--ease)]';
const TR = 'cu:fine:hover:[&>td:not([rowspan])]:bg-[#FFF8F0] cu:last:[&>td]:border-b-0 cu:last:[&>td]:bg-[#FFF4EC] cu:last:[&>td]:font-semibold cu:last:[&>td]:text-(--ink)';

const FILES = 'cu:grid cu:grid-cols-2 cu:gap-4 cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:max-[640px]:grid-cols-1';
const FILE = [
  'cu:group cu:relative cu:flex cu:items-center cu:gap-4 cu:px-5 cu:py-4 cu:rounded-(--r-box,16px) cu:bg-white cu:border cu:border-solid cu:border-[#EADBC4]',
  'cu:[transition:transform_.4s_var(--ease),border-color_.3s_var(--ease),box-shadow_.4s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:[transform:translateY(-4px)] cu:fine:hover:border-[rgba(194,65,12,.35)] cu:fine:hover:shadow-[0_16px_30px_-22px_rgba(122,42,10,.45)] cu:has-[:focus-visible]:border-(--brand)',
].join(' ');
const FILE_IC = 'cu:grid cu:max-[640px]:hidden cu:place-items-center cu:shrink-0 cu:size-12 cu:rounded-full cu:bg-[#FFF1E6] cu:text-(--brand) cu:[transition:transform_.5s_var(--spring,ease)] cu:fine:group-hover:[transform:rotate(-8deg)_scale(1.06)] cu:[&_svg]:size-[22px]';
const STRETCH = "cu:text-inherit cu:no-underline cu:outline-none cu:after:absolute cu:after:inset-0 cu:after:content-[''] cu:after:rounded-(--r-box,16px) cu:focus-visible:after:outline-2 cu:focus-visible:after:outline-offset-4 cu:focus-visible:after:outline-solid cu:focus-visible:after:outline-(--brand)";

const LINKS = 'cu:grid cu:grid-cols-2 cu:gap-x-8 cu:mt-4 cu:mb-0 cu:p-0 cu:list-none cu:max-[640px]:grid-cols-1';
const LINK_ROW = [
  'cu:group cu:flex cu:items-center cu:justify-between cu:gap-3 cu:py-3 cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:no-underline',
  'cu:[font:500_15.5px/1.35_var(--f)] cu:text-(--ink) cu:[transition:color_.25s_var(--ease)] cu:fine:hover:text-(--brand)',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:focus-visible:rounded-[2px]',
  'cu:[&_svg]:shrink-0 cu:[&_svg]:size-4 cu:[&_svg]:text-(--brand) cu:[&_svg]:[transition:transform_.3s_var(--ease)] cu:fine:hover:[&_svg]:[transform:translateX(3px)]',
].join(' ');



const COVER_WRAP = 'cu:relative cu:z-1 cu:-mt-14 cu:px-(--px) cu:max-[760px]:-mt-10';
const COVER = 'cu:block cu:max-w-[880px] cu:mx-auto cu:overflow-hidden cu:rounded-(--r-box,16px) cu:bg-[#EADBC4] cu:shadow-[0_24px_48px_-30px_rgba(45,18,4,.55)] cu:[&_img]:block cu:[&_img]:w-full cu:[&_img]:h-auto';
const META = 'cu:inline-flex cu:flex-wrap cu:items-center cu:justify-center cu:max-[760px]:justify-start cu:gap-x-2.5 cu:gap-y-1 cu:[font:500_15.5px/1.5_var(--f)] cu:text-[#5A4434]';
const META_A = 'cu:text-(--ink) cu:font-semibold cu:underline cu:decoration-[rgba(42,26,12,.25)] cu:underline-offset-4 cu:[transition:color_.25s_var(--ease),text-decoration-color_.25s_var(--ease)] cu:fine:hover:text-(--brand) cu:fine:hover:decoration-(--brand) cu:focus-visible:text-(--brand)';
const DOT = <span aria-hidden="true" className="cu:size-1 cu:rotate-45 cu:bg-(--brand)" />;

const ARROW = <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 8h11" /><path d="M8.6 3.6C9.4 5.9 11.2 7.4 13.5 8 11.2 8.6 9.4 10.1 8.6 12.4" /></svg>;
const PDF = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M12 11v6M9.5 14.5 12 17l2.5-2.5" /></svg>;

const external = (h) => /^https?:/.test(h);

function A({ href, className = LINK, children }) {
  return external(href)
    ? <a className={className} href={href} target="_blank" rel="noopener">{children}<span className="cu:sr-only"> {P.newTab}</span></a>
    : <a className={className} href={href}>{children}</a>;
}

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;

function Rich({ text }) {
  const out = [];
  let last = 0;
  let m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(m[1] != null
      ? <strong key={m.index}><Rich text={m[1]} /></strong>
      : <A key={m.index} href={m[3]}>{m[2]}</A>);
    last = TOKEN.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function LinkGrid({ items }) {
  return (
    <ul className={LINKS}>
      {items.map(([t, h]) => (
        <li key={h}><A href={h} className={LINK_ROW}><span>{t}</span>{ARROW}</A></li>
      ))}
    </ul>
  );
}

function Table({ b }) {
  const spans = b.rows.map((r, i) => {
    if (i > 0 && b.rows[i - 1][0] === r[0]) return 0;
    let n = 1;
    while (b.rows[i + n] && b.rows[i + n][0] === r[0]) n++;
    return n;
  });
  // a table whose first column groups rows (the exam pattern's Stage: Prelims, Mains, Interview) has a line after that column, down
  // the head row and the body (user 2026-12-21, "add a line here", /upsc-syllabus): the frame's #EADBC4 in the body, white at 30% on the
  // brand head row
  const grouped = spans.some((n) => n > 1);
  return (
    <div className={`rv ${TABLE_BOX}`} style={{ '--d': '.05s' }} tabIndex={0} role="region" aria-label={b.title || undefined}>
      <table className={TABLE}>
        {b.title && <caption className="cu:sr-only">{b.title}</caption>}
        <thead><tr>{b.head.map((h, j) => <th key={h} scope="col" className={`${TH} ${grouped && j === 0 ? 'cu:border-r cu:border-solid cu:border-r-[rgba(255,255,255,.3)]' : ''}`}>{h}</th>)}</tr></thead>
        <tbody>
          {b.rows.map((r, i) => (
            <tr key={i} className={TR}>
              {r.map((c, j) => (j === 0 && spans[i] === 0 ? null : (
                <td key={j} rowSpan={j === 0 && spans[i] > 1 ? spans[i] : undefined} className={`${TD} ${j === 0 ? 'cu:font-semibold cu:text-(--ink) cu:bg-[#FFFDF9]' : ''} ${grouped && j === 0 ? 'cu:border-r cu:border-r-[#EADBC4]' : ''} ${j === 1 ? 'cu:text-(--ink)' : ''}`}><Rich text={c} /></td>
              )))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ b }) {
  const rv = { className: 'rv', style: { '--d': '.05s' } };
  switch (b.t) {
    case 'h3': return <h3 id={b.id} className={`rv ${H3} ${SCROLL}`} style={rv.style}>{b.x}</h3>;
    case 'h4': return <h4 id={b.id} className={`rv ${H4} ${SCROLL}`} style={rv.style}>{b.x}</h4>;
    case 'p': return <p className={`rv ${PARA}`} style={rv.style}><Rich text={b.x} /></p>;
    case 'ul': return <ul className={`rv ${UL}`} style={rv.style}>{b.items.map((x) => <li key={x} className={LI}><Rich text={x} /></li>)}</ul>;
    case 'ol': return <ol className={`rv ${OL}`} style={rv.style}>{b.items.map((x) => <li key={x} className="cu:pl-1.5"><Rich text={x} /></li>)}</ol>;
    case 'note': return <div className={`rv ${NOTE}`} style={rv.style}>{b.items.map((x) => <p key={x}><Rich text={x} /></p>)}</div>;
    case 'table': return <Table b={b} />;
    // pictures and videos in the text (user 2026-12-21, after monday.com's blog, "take images and videos from existing vajiram account"):
    // the column's full width, 12px corners, 24px above; a picture's caption and a video's (its YouTube title, then the channel) under it
    // in 14px warm grey. A video is the magazine pages' VideoFacade: its thumbnail and the YouTube mark until a click loads the player
    case 'img': return (
      <figure className="rv cu:mt-6 cu:mb-0 cu:mx-0" style={rv.style}>
        <img src={b.src} alt={b.alt} width={b.w} height={b.h} loading="lazy" decoding="async" className="cu:block cu:w-full cu:h-auto cu:rounded-[12px] cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white" />
        {b.caption && <figcaption className={FIGCAP}>{b.caption}</figcaption>}
      </figure>
    );
    case 'video': return (
      <figure className="rv cu:mt-6 cu:mb-0 cu:mx-0" style={rv.style}>
        <VideoFacade id={b.id} title={b.title} play={P.play} />
        <figcaption className={FIGCAP}><span className="cu:font-semibold cu:text-(--ink)">{b.title}</span><span className="cu:block">{P.videoFrom}</span></figcaption>
      </figure>
    );
    case 'cta': return <div className="rv cu:mt-4" style={rv.style}>{external(b.href) ? <Button variant="link" iconEnd="arrow" href={b.href} target="_blank" ariaLabel={`${b.x} ${P.newTab}`}>{b.x}</Button> : <Button variant="link" iconEnd="arrow" href={b.href}>{b.x}</Button>}</div>;
    case 'files': return (
      <ul className={FILES}>
        {b.items.map(([t, h], i) => (
          <li key={h} className={`rv ${FILE}`} style={{ '--d': `${0.05 + i * 0.08}s` }}>
            <span className={FILE_IC}>{PDF}</span>
            <span className="cu:grid">
              <a className={`${STRETCH} cu:[font:600_16.5px/1.35_var(--f)] cu:text-(--ink) cu:fine:group-hover:text-(--brand) cu:[transition:color_.3s_var(--ease)]`} href={h} target="_blank" rel="noopener">{t}<span className="cu:sr-only">, {P.download} {P.newTab}</span></a>
            </span>
            <span className="cu:relative cu:z-[1] cu:ml-auto cu:shrink-0">
              {/* the header's "Let's talk" button (primary, sm, no drop shadow; user 2026-12-21, "use the button like this for download") with
                  the download glyph rolling down in its white disc, its own width on phones (`btn--fit`): the phone rule's centred grid left
                  "Download" pressed against its disc (user 2026-12-21, "work on the buttons"; an outline xs for a turn) */}
              <Button size="sm" shadow={false} discIcons={DL_DISC} className={`btn--fit ${DL_ROLL}`} href={h} target="_blank" tabIndex={-1} aria-hidden="true">{P.downloadBtn}</Button>
            </span>
          </li>
        ))}
      </ul>
    );
    case 'links': return (
      <div className="rv" style={rv.style}>
        {/* a list's title is a sub-heading in the article's h3 style (user 2026-12-21, "use normal heading style", on the syllabus page's
            "UPSC Mains Syllabus for Literature Optional"; it was a 12px caps label) */}
        {b.title && <h3 className={H3}>{b.title}</h3>}
        <LinkGrid items={b.items} />
      </div>
    );
    default: return null;
  }
}

function Section({ id, title, children }) {
  return (
    <section id={`s-${id}`} className={SEC} aria-labelledby={id}>
      <h2 id={id} className={`rv ${H2}`} style={{ '--d': '.05s' }}>{title}</h2>
      {children}
    </section>
  );
}

// `align` and `media` pass through to PageHero: /accomodation-pg-near-vajiram has the fee structure page's hero, left aligned with the
// About page's building photograph at the right (user 2026-12-09, "update the same hero to accommodation and fee structure as well")
// `size` passes through too ("course": the course detail page's title and lede sizes, /accomodation-pg-near-vajiram; user 2026-12-09)
// `inner`, `rule` (the hairline under the title, HeroRule), `cta` (between the title and the line: the photo hero's HeroCounsellor, user
// 2026-12-21, "the button should be on top of the line and under the h1 text") and `children` (after the byline) for the fee structure
// page's photo hero (text-page.jsx PHOTO_HERO_INNER / HeroCounsellor; /upsc-syllabus, user 2026-12-21)
export function ArticleHero({ a, author, align, media, size, inner, rule = false, cta, children }) {
  const left = align === 'left';
  return (
    <>
      <PageHero id="articleHero" align={align} size={size} media={media} crumbs={[['/', 'Home'], [a.href, a.crumb]]} title={a.title} inner={inner ?? (a.cover ? 'cu:pb-14 cu:max-[760px]:pb-10' : undefined)}>
        {cta}
        {rule && <HeroRule centred={!left} />}
        <span className={`${META} ${left ? 'cu:justify-start!' : ''}`}>
          {/* on phones (one line needs about 390px) the author is its own line, the date and read time the second, so no diamond
              hangs at a line's end (user 2026-12-08, as the disclaimer) */}
          <span className="cu:max-[640px]:basis-full">{P.by} <a className={META_A} href={author.href}>{author.name}</a></span>
          <span aria-hidden="true" className="cu:size-1 cu:rotate-45 cu:bg-(--brand) cu:max-[640px]:hidden" />
          <time dateTime={`${a.date}T${a.time}:00+05:30`}>{formatDate(a.date)}</time>
          {DOT}
          <span>{P.read(a.minutes)}</span>
        </span>
        {children}
      </PageHero>
      {a.cover && (
        <div className={COVER_WRAP}>
          <figure className={`rv ${COVER}`} style={{ '--d': '.24s' }}>
            <img src={a.cover.src} alt={a.cover.alt} width={a.cover.w} height={a.cover.h} fetchPriority="high" decoding="async" />
          </figure>
        </div>
      )}
    </>
  );
}

// "Other Related Posts of UPSC 2027" (/upsc-syllabus) in the Latest UPSC Exam Updates box's look (user 2026-12-21, "use this for Other
// Related Posts of UPSC 2027"; it was a white box with a 22px title and arrow rows, LinkGrid): the beige card, the section-size title,
// each post a brand link led by the brand diamond, two columns from 641px (24 short links; one column on phones). Another site's link
// opens in a new tab, as in the updates box. The card's pieces come from components/ui/latest-updates.jsx.
function Related({ r }) {
  return (
    <section className={`rv cu:mt-12 ${UPDATES_BOX}`} style={{ '--d': '.05s' }} aria-labelledby="relatedH">
      <h2 id="relatedH" className={`${UPD_TITLE} cu:m-0`}>{r.title}</h2>
      <ul className="cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:grid cu:gap-x-8 cu:gap-y-3.5 cu:min-[641px]:grid-cols-2">
        {r.items.map(([t, h]) => (
          <li key={h} className={UPD_LI}>{DIAMOND}<span>{/^https?:/.test(h)
            ? <a href={h} className={UPD_LINK} target="_blank" rel="noopener">{t}<span className="vh"> (opens in a new tab)</span></a>
            : <a href={h} className={UPD_LINK}>{t}</a>}</span></li>
        ))}
      </ul>
    </section>
  );
}

// `wide`: the grid runs the content column's full width, so the side index starts at the hero's left edge (with ArticleHero's
// `align="left"`; /accomodation-pg-near-vajiram, user 2026-12-09, "line it up"); otherwise at most 1200px, centred. With `wide` the
// phone row pins at the foot of the header's cream band (every article since user 2026-12-11, "check the tabs": without `wide` it pinned 8px under the band), 11px + the list's 2px above and below the chips, as on fee structure
// and /faqs (user 2026-12-09, "update the mobile for disclaimer and accommodation as well", "bring back the chip row")
const CHIP_ROW = 'cu:max-[1023px]:[--cf-top:calc(var(--hdr-h,76px)+var(--hdr-gap,14px))]!';
// `share`: the share row after the text, before any FAQs (/accomodation-pg-near-vajiram, user 2026-12-09, moved out of the hero)
// `menu`: the index as SideIndex's phone dropdown with a progress line in place of its tab row (/upsc-syllabus, 2026-12-21)
// `faqFirst`: the FAQs straight after the text, then the share row and the related posts (/upsc-syllabus, user 2026-12-21, "move faq on
// top of the link"); otherwise the share row, the related posts, then the FAQs (/accomodation-pg-near-vajiram)
export default function ArticlePage({ a, wide = false, share = false, menu = false, faqFirst = false }) {
  const { intro = [], sections, related, faq = [] } = a.body;
  const faqTitle = P.faqTitle(a.topic);
  // `nest`: each section's sub-headings (its h3s) under it in the side index (/upsc-syllabus, client feedback, user 2026-12-18)
  const subs = (s) => (a.nest ? s.blocks.filter((b) => b.t === 'h3' && b.id).map((b) => ({ id: b.id, label: a.index?.[b.id] || b.x })) : []);
  const index = [...sections.map((s) => ({ id: s.id, label: a.index?.[s.id] || s.h, children: subs(s) })), ...(faq.length ? [{ id: 'faqs', label: a.index?.faqs || faqTitle }] : [])];
  const faqs = faq.length > 0 && (
    <section id="s-faqs" className={SEC} aria-labelledby="faqs">
      <div id="faq" className="cu:[background:none]! cu:text-left">
        <h2 id="faqs" className={`rv ${H2}`} style={{ '--d': '.05s' }}>{faqTitle}</h2>
        <FaqList items={faq} reveal className="cu:[#faq_&]:mt-(--hd-gap)! cu:[#faq_&]:mx-0! cu:[#faq_&]:w-full! cu:[#faq_&]:max-w-none!" />
      </div>
    </section>
  );
  return (
    <SectionWrapper id="article" labelledBy="articleHeroH" tight className={`cu:overflow-clip! cu:max-[1023px]:pt-0! cu:[--cf-bar-h:0px] cu:[--cf-top:calc(var(--hdr-h,76px)+6px)] ${CHIP_ROW}`}>
      <div className={`${GRID} ${wide ? 'cu:w-full cu:max-w-none!' : ''}`}>
        <div className={`cf-main ${COL}`}>
          <article>
            {intro.map((b, i) => (b.t === 'p'
              ? <p key={i} className={`rv ${LEDE}`} style={{ '--d': '.1s' }}><Rich text={b.x} /></p>
              : <Block key={i} b={b} />))}
            {sections.map((s) => (
              <Section key={s.id} id={s.id} title={s.h}>
                {s.blocks.map((b, i) => <Block key={i} b={b} />)}
              </Section>
            ))}
            {faqFirst && faqs}
            {/* the share row before the related posts (user 2026-12-21, "add this link on top of Other Related Posts of UPSC 2027",
                /upsc-syllabus); a page without related posts (/accomodation-pg-near-vajiram) has it in the same place, after the text */}
            {share && <ShareArticle className="cu:mt-8 cu:max-[640px]:mt-7" />}
            {related && <Related r={related} />}
            {!faqFirst && faqs}
          </article>
          {/* with `wide` (accommodation), as the disclaimer and fee structure: on phones and tablets the side card is hidden, so the
              Talk to us card closes the article (user 2026-12-09, "optimize the 3 pages for mobile"); with `menu` too (/upsc-syllabus, user
              2026-12-21, "this banner is missing in the upsc syllabus", as on Grievance Redressal) */}
          {(wide || menu) && (
            <div className="cf-help cu:mt-10 cu:max-[1023px]:grid! cu:min-[1024px]:hidden!">
              <p className="cf-help__k">{P.help.k}</p>
              <p className="cf-help__t">{P.help.t}</p>
              <p className="cf-help__p">{P.help.p}</p>
              <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="expert">{P.help.cta}</Button>
            </div>
          )}
        </div>
        {/* on phones and tablets the contents are the course finder's sticky chip row under the hero (user 2026-12-08, "update the
            tab in this"; underline tabs, .cf-side--tabs, before) */}
        <SideIndex title={P.indexTitle} items={index} prefix="s-" hashKey="s" tabs={!menu} menu={menu} style={{ '--d': '.2s' }}>
          <div className="cf-help">
            <p className="cf-help__k">{P.help.k}</p>
            <p className="cf-help__t">{P.help.t}</p>
            <p className="cf-help__p">{P.help.p}</p>
            <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="expert">{P.help.cta}</Button>
          </div>
        </SideIndex>
      </div>
    </SectionWrapper>
  );
}
