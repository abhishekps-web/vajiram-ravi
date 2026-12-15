import SectionWrapper from '@/components/ui/section-wrapper';
import Button from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/page-hero';
import { HeroRule } from '@/components/sections/text-page';
import '@/app/tailwind-sections.css';
import { AUTHOR_PAGE as P, formatDate, formatDateShort } from '@/lib/data/authors';

export const AUTHOR_MAIN = 'course-page cu:flex cu:flex-col cu:box-border cu:min-h-svh cu:[&>#author]:grow';

// The layout follows monday.com's author page (user 2026-12-11, "take layout as a reference and update the author page, this section
// can be moved to the hero and merge the content"): the profile that sat in a column beside the articles is now the hero. The hero has
// the name, then the fee structure hero's line and the bio (the links
// that sat under the role, the site and Contact us, were removed: user 2026-12-11, "remove this").
// The lede that was under the title is left out because the bio's first paragraph says the same (`lede` stays in the data). Under the
// hero, a centred heading and the articles as a grid of cards, each with the photo across its top.

// the PageHero's beige ground and grain (page-hero.jsx ROOT), without its fixed height
const HERO = "cu:relative cu:isolate cu:overflow-hidden cu:bg-[var(--hero-beige,#F3E8D6)] cu:before:content-[''] cu:before:absolute cu:before:inset-0 cu:before:-z-1 cu:before:pointer-events-none cu:before:bg-[url(/assets/img/patterns/grain.png)] cu:before:[background-size:220px] cu:before:mix-blend-soft-light cu:before:opacity-40 cu:max-[640px]:pt-7! cu:max-[640px]:pb-8!";
const WRAP = 'cu:w-full cu:max-w-[880px] cu:mx-auto';
const AVATAR = 'cu:shrink-0 cu:grid cu:place-items-center cu:size-16 cu:rounded-full cu:bg-white cu:shadow-[0_0_0_1px_rgba(122,42,10,.14),0_8px_20px_-10px_rgba(60,25,5,.35)] cu:max-[640px]:size-12';
const EMBLEM = 'cu:block cu:h-10 cu:w-auto cu:max-[640px]:h-[30px]';
const H1 = 'cu:m-0 cu:min-w-0 cu:text-left cu:text-balance cu:[font:500_clamp(30px,3vw,40px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.015em] cu:text-[#2A1A0C]';
// the bio alone under the line, a 720px block, its text centred (user 2026-12-11, "centre align"; was left aligned); left on phones
const BIO = 'cu:mt-1 cu:max-w-[720px] cu:mx-auto cu:text-center cu:max-[760px]:text-left cu:max-[760px]:mx-0 cu:max-[640px]:mt-0 cu:[&_p]:m-0 cu:[&_p+p]:mt-3 cu:[&_p]:[font:400_16.5px/1.65_var(--f)] cu:[&_p]:text-[#3A2410] cu:[&_p]:text-pretty cu:max-[640px]:[&_p]:text-[16px]';

const H2 = 'cu:m-0 cu:text-center cu:text-balance cu:[font:500_clamp(26px,2.8vw,40px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:max-[640px]:text-left';
const LIST = 'cu:grid cu:grid-cols-3 cu:gap-x-(--card-gap,24px) cu:gap-y-12 cu:mt-(--hd-gap) cu:max-[640px]:gap-y-3 cu:mb-0 cu:p-0 cu:list-none cu:max-w-[1200px] cu:mx-auto cu:max-[1023px]:grid-cols-2 cu:max-[640px]:grid-cols-1 cu:max-[640px]:gap-3';
// the GS postal books band's Read more button, phones only
const MORE_BTN = 'cu:group cu:hidden cu:max-[760px]:inline-flex cu:mt-2 cu:min-h-7 cu:items-center cu:gap-1 cu:py-0 cu:px-1.5 cu:-mx-1.5 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:600_14px/20px_var(--f)] cu:text-(--brand) cu:rounded-md cu:focus-visible:outline-2 cu:focus-visible:outline-offset-0 cu:focus-visible:outline-(--brand) cu:[&_svg]:size-4 cu:[&_svg]:[transition:rotate_.6s_cubic-bezier(.45,0,.2,1)] cu:motion-reduce:[&_svg]:transition-none cu:aria-expanded:[&_svg]:rotate-180';

// phones (640px and narrower): a compact row, the photo a 104px column at the left, the date, the title in three lines at most and the read
// time beside it, no excerpt (user 2026-12-11, "optimize for mobile": each card was about 400px tall, the five 2,100px; now about 130px)
const CARD = [
  'btn-host cu:group cu:relative cu:flex cu:flex-col cu:overflow-hidden cu:rounded-(--r-card)',
  'cu:[transition:transform_.4s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:[transform:translateY(-4px)]',
  'cu:max-[640px]:grid cu:max-[640px]:grid-cols-[104px_minmax(0,1fr)]',
].join(' ');
// 2:1, was 16:10 (user 2026-12-11, "reduce the image height")
const THUMB_BOX = 'cu:block cu:overflow-hidden cu:rounded-(--r-card) cu:bg-[#F3E8D6] cu:max-[640px]:h-full';
const THUMB = 'cu:block cu:w-full cu:h-auto cu:aspect-[2/1] cu:object-cover cu:bg-[#F3E8D6] cu:rounded-(--r-card) cu:[transition:transform_.7s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.03)] cu:max-[640px]:h-full cu:max-[640px]:aspect-auto';
const CARD_BODY = 'cu:flex cu:flex-col cu:grow cu:pt-3 cu:px-0 cu:pb-0 cu:max-[640px]:py-2 cu:max-[640px]:px-3.5';
const DATE = 'cu:flex cu:items-center cu:gap-1.5 cu:m-0 cu:whitespace-nowrap cu:[font:500_13.5px/1.2_var(--f)] cu:text-[#8A6F5A] cu:[&_svg]:size-4 cu:[&_svg]:text-(--brand)';
const TITLE = 'cu:mt-3 cu:mb-0 cu:[font:700_22px/1.3_var(--f)] cu:text-(--ink) cu:text-balance cu:line-clamp-2 cu:max-[640px]:text-[18px] cu:max-[640px]:line-clamp-3';
const LINK = "cu:text-inherit cu:no-underline cu:outline-none cu:after:absolute cu:after:inset-0 cu:after:content-[''] cu:after:rounded-(--r-card) cu:focus-visible:after:outline-2 cu:focus-visible:after:outline-offset-4 cu:focus-visible:after:outline-solid cu:focus-visible:after:outline-(--brand)";
const FOOT = 'cu:mt-auto cu:pt-4 cu:max-[640px]:hidden';
const CTA = 'cu:relative cu:z-1';
const EXCERPT = 'cu:mt-2 cu:mb-0 cu:[font:400_15px/1.6_var(--f)] cu:text-(--body) cu:text-pretty cu:line-clamp-2 cu:max-[640px]:hidden';

const CAL = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>;

export function AuthorHero({ author: a }) {
  return (
    <SectionWrapper id="authorHero" labelledBy="authorHeroH" compact className={HERO}>
      <div className={WRAP}>
        {/* the breadcrumb and the name line centred, no emblem (user 2026-12-11, "center align the bread crumb, we can remove the logo"); no role line
            under the name (user 2026-12-11, "remove": "Author at Vajiram & Ravi" stays in the page title); phones keep the hero's left edge */}
        <Breadcrumb crumbs={[['/', 'Home'], [a.href, a.crumbName || a.name]]} center className="rv cu:mb-8 cu:max-[760px]:mb-[20px]" style={{ '--d': '.02s' }} />
        {/* the emblem back, beside the name, the pair centred (user 2026-12-11, "we can bring the logo back in the hero section"); decorative */}
        <div className="rv cu:flex cu:items-center cu:justify-center cu:gap-4 cu:max-[760px]:justify-start cu:max-[640px]:gap-3" style={{ '--d': '.08s' }}>
          <span className={AVATAR}><img className={EMBLEM} src="/assets/img/brand/logo-emblem.webp" alt="" width="222" height="227" decoding="async" /></span>
          <h1 id="authorHeroH" className={H1}>{a.name}</h1>
        </div>
        {/* the fee structure hero's line (`HeroRule`, user 2026-12-11, "use the gradient line from fee structure"; was a flat 1.5px brown rule
            across the column): 640px, centred and fading out at both ends from 761px, fading to the right on phones, drawn in on reveal */}
        <div className="rv cu:mt-6 cu:max-[640px]:mt-5" style={{ '--d': '.12s' }}><HeroRule centred /></div>
        {/* phones (760px and narrower): the first paragraph's first four lines, the rest behind Read more (user 2026-12-11, "optimize for
            mobile": the whole bio ran 330px before the articles), the site's Read more (the PYQ and GS postal books introductions: its markup
            and initMagazineIntro, site-wide); from 761px both paragraphs show and the button is hidden */}
        <div id="authorBio" data-mag-intro="" className={`rv cu:group/intro ${BIO}`} style={{ '--d': '.18s' }}>
          <div data-mag-intro-text="">
            {a.bio.map((t, i) => <p key={t.slice(0, 24)} className={i === 0 ? 'cu:max-[760px]:line-clamp-4 cu:group-data-[open]/intro:line-clamp-none' : 'cu:max-[760px]:hidden cu:group-data-[open]/intro:block'}>{t}</p>)}
          </div>
          <button type="button" data-mag-intro-btn="" data-more={P.more} data-less={P.less} aria-expanded="false" aria-controls="authorBio" className={MORE_BTN}>
            <span className="cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:group-hover:[background-size:100%_1px] cu:group-focus-visible:[background-size:100%_1px]">{P.more}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}

export default function AuthorPage({ author: a }) {
  const n = a.articles.length;
  return (
    <SectionWrapper id="author" labelledBy="authorArticlesH" tight>
      <h2 id="authorArticlesH" className={`rv ${H2}`} style={{ '--d': '.05s' }}>{P.articlesTitle(a.articlesName || a.name)}</h2>
      {n ? (
        <ul className={LIST}>
          {a.articles.map((it, i) => (
            <li key={it.href} className={`rv ${CARD}`} style={{ '--d': `${0.1 + Math.min(i, 5) * 0.06}s` }}>
              {it.thumb && <span className={THUMB_BOX}><img className={THUMB} src={it.thumb} alt="" width="800" height="500" loading="lazy" decoding="async" /></span>}
              <article className={CARD_BODY}>
                <p className={DATE}>{CAL}<time dateTime={it.date}>{formatDateShort(it.date)}</time></p>
                <h3 className={TITLE}><a className={LINK} href={it.href}>{it.title}</a></h3>
                <p className={EXCERPT}>{it.excerpt}</p>
                <div className={FOOT}>
                  <div className={CTA}><Button variant="link" size="sm" iconEnd="arrow" href={it.href} tabIndex={-1} aria-hidden="true">{P.readArticle}</Button></div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`rv ${EXCERPT} cu:text-center cu:mt-(--hd-gap)`}>{P.empty}</p>
      )}
    </SectionWrapper>
  );
}
