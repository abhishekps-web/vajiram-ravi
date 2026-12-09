import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import '@/app/tailwind-sections.css';
import { AUTHOR_PAGE as P, formatDate } from '@/lib/data/authors';

export const AUTHOR_MAIN = 'course-page cu:flex cu:flex-col cu:box-border cu:min-h-svh cu:[&>#author]:grow';

const GRID ='cu:grid cu:grid-cols-[minmax(300px,380px)_minmax(0,1fr)] cu:gap-x-12 cu:items-start cu:max-w-[1200px] cu:mx-auto cu:max-[1100px]:grid-cols-1 cu:max-[1100px]:gap-y-10 cu:max-[1100px]:max-w-[760px]';

// no card: no border, fill, shadow or padding, everything left aligned, the emblem above the name (user 2026-12-09, "remove the stroke and fill of this container and align the text to left")
const PROFILE = [
  'cu:relative cu:min-[1101px]:sticky cu:min-[1101px]:top-[calc(var(--hdr-h)+var(--hdr-gap)+24px)]',
  'cu:m-0 cu:p-0 cu:text-left',
].join(' ');
const AVATAR = [
  'cu:shrink-0 cu:block', // the emblem alone, no disc, ring or shadow (user 2026-12-09, "keep just the logo only")
  'cu:[transition:transform_.5s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:rotate(-8deg)_scale(1.04)]',
].join(' ');
const NAME = 'cu:m-0 cu:[font:500_26px/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)';
const ROLE = 'cu:mt-1.5 cu:mb-0 cu:[font:500_14px/1.4_var(--f)] cu:text-[#8A6F5A]';
const BIO = 'cu:mt-5 cu:pt-5 cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4] cu:text-left cu:[&_p]:m-0 cu:[&_p+p]:mt-3 cu:[&_p]:[font:400_15.5px/1.6_var(--f)] cu:[&_p]:text-(--body) cu:[&_p]:text-pretty';

const HEAD = 'cu:flex cu:items-end cu:justify-between cu:gap-4 cu:flex-wrap';
const H2 = 'cu:m-0 cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)';
const COUNT = 'cu:m-0 cu:[font:500_15px/1.3_var(--f)] cu:text-(--body)';
const LIST = 'cu:grid cu:gap-5 cu:mt-(--hd-gap) cu:mb-0 cu:p-0 cu:list-none';
const CARD = [
  // 16px inside (12px on phones), was 32 / 28px (user 2026-12-09, "reduce the padding of the cards")
  'cu:group cu:relative cu:p-4 cu:rounded-(--r-box,16px) cu:bg-white cu:border cu:border-solid cu:border-[#EADBC4]',
  'cu:[transition:transform_.4s_var(--ease),border-color_.3s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:[transform:translateY(-4px)] cu:fine:hover:border-[rgba(194,65,12,.35)]', // no hover shadow and the title keeps its colour (user 2026-12-09, "when i hover over the card, the title changes the colour we dont need that and remove the shadow too")
  'cu:has-[:focus-visible]:border-(--brand)',
  'cu:max-[640px]:p-3',
].join(' ');
const DATE = 'cu:flex cu:items-center cu:gap-2 cu:m-0 cu:[font:500_13.5px/1.2_var(--f)] cu:text-[#8A6F5A] cu:[&_svg]:size-4 cu:[&_svg]:text-(--brand)';
const TITLE = 'cu:mt-3 cu:mb-0 cu:[font:500_clamp(22px,1.9vw,26px)/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance cu:line-clamp-2';
const LINK = "cu:text-inherit cu:no-underline cu:outline-none cu:after:absolute cu:after:inset-0 cu:after:content-[''] cu:after:rounded-(--r-box,16px) cu:focus-visible:after:outline-2 cu:focus-visible:after:outline-offset-4 cu:focus-visible:after:outline-solid cu:focus-visible:after:outline-(--brand)";
const EXCERPT = 'cu:mt-2.5 cu:mb-0 cu:max-w-[68ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty cu:line-clamp-2';
// the card's photo at its left from 641px, over the text on phones (user 2026-12-09, "we need to add a image to each card aligned to the left"); decorative, the title link carries the card
const ROW = 'cu:grid cu:grid-cols-[220px_minmax(0,1fr)] cu:gap-7 cu:items-center cu:max-[900px]:grid-cols-[180px_minmax(0,1fr)] cu:max-[900px]:gap-5 cu:max-[640px]:grid-cols-[88px_minmax(0,1fr)] cu:max-[640px]:gap-4 cu:max-[640px]:items-start';
// square, and the title and excerpt cut to two lines each (user 2026-12-09, "change the image ratio to 1:1 and truncate the copy")
const THUMB = 'cu:block cu:w-full cu:h-auto cu:aspect-square cu:object-cover cu:rounded-[12px] cu:bg-[#F3E8D6]';
// -10px under it: the link button's 36px box runs about 10px below "Read article", which pushed the text block up off the photo's centre
// (user 2026-12-09, "is the contents center aligned to respective the image": 6px over the text, 16px under it)
const MORE = String.raw`cu:mt-4 cu:-mb-2.5 cu:pointer-events-none cu:fine:group-hover:[&_.btn\_\_label]:[background-size:100%_1.5px]!`;

const CAL = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>;

export default function AuthorPage({ author: a }) {
  const n = a.articles.length;
  return (
    <SectionWrapper id="author" labelledBy="authorArticlesH" tight>
      <div className={GRID}>
        <aside className={`rv cu:group ${PROFILE}`} style={{ '--d': '.05s' }} aria-label={a.name}>
          {/* the emblem beside the name and role, not above them (user 2026-12-09, "horizontal to vertical stack the logo and the text container") */}
          <div className="cu:flex cu:items-center cu:gap-5">
          <span className={AVATAR} aria-hidden="true">
            <img className="cu:block cu:h-[60px] cu:w-auto" src="/assets/img/brand/logo-emblem.webp" alt="" width="222" height="227" decoding="async" />
          </span>
          <div className="cu:min-w-0">
          <p className={NAME}>{a.name}</p>
          <p className={ROLE}>{P.role}</p>
          </div>
          </div>
          <div className={BIO}>
            {a.bio.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
          </div>
          {/* no "Writes on" label or topic chips (user 2026-12-09, "remove this Writes on"; `topics` stays in the data) */}
        </aside>

        <div>
          <div className={HEAD}>
            <h2 id="authorArticlesH" className={`rv ${H2}`} style={{ '--d': '.1s' }}>{P.articlesTitle(a.name)}</h2>
            <p className={`rv ${COUNT}`} style={{ '--d': '.14s' }}>{P.articlesCount(n)}</p>
          </div>
          {n ? (
            <ul className={LIST}>
              {a.articles.map((it, i) => (
                <li key={it.href} className={`rv ${CARD}`} style={{ '--d': `${0.18 + Math.min(i, 5) * 0.08}s` }}>
                  <article className={it.thumb ? ROW : undefined}>
                    {it.thumb && <img className={THUMB} src={it.thumb} alt="" width="800" height="600" loading="lazy" decoding="async" />}
                    <div>
                    <p className={DATE}>{CAL}<time dateTime={it.date}>{formatDate(it.date)}</time></p>
                    <h3 className={TITLE}><a className={LINK} href={it.href}>{it.title}</a></h3>
                    <p className={EXCERPT}>{it.excerpt}</p>
                    <div className={MORE} aria-hidden="true">
                      <Button variant="link" size="sm" iconEnd="arrow" href={it.href} tabIndex={-1}>{P.read}</Button>
                    </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <p className={`rv ${EXCERPT} cu:mt-(--hd-gap)`}>{P.empty}</p>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
