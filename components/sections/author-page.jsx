import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import '@/app/tailwind-sections.css';
import { AUTHOR_PAGE as P, formatDate } from '@/lib/data/authors';

export const AUTHOR_MAIN = 'course-page cu:flex cu:flex-col cu:box-border cu:min-h-svh cu:[&>#author]:grow';

const GRID ='cu:grid cu:grid-cols-[minmax(300px,380px)_minmax(0,1fr)] cu:gap-x-12 cu:items-start cu:max-w-[1200px] cu:mx-auto cu:max-[1100px]:grid-cols-1 cu:max-[1100px]:gap-y-10 cu:max-[1100px]:max-w-[760px]';

const PROFILE = [
  'cu:relative cu:min-[1101px]:sticky cu:min-[1101px]:top-[calc(var(--hdr-h)+var(--hdr-gap)+24px)]',
  'cu:m-0 cu:px-7 cu:pt-[76px] cu:pb-7 cu:mt-14 cu:text-center cu:rounded-(--r-box,16px) cu:bg-white',
  'cu:border cu:border-solid cu:border-[#EADBC4] cu:shadow-[0_18px_36px_-28px_rgba(45,18,4,.45)]',
  'cu:max-[640px]:px-5 cu:max-[640px]:pb-6',
].join(' ');
const AVATAR = [
  'cu:absolute cu:left-1/2 cu:top-0 cu:-ml-14 cu:-mt-14 cu:grid cu:place-items-center cu:size-28 cu:rounded-full cu:bg-[#FBF6EE]',
  'cu:border-[6px] cu:border-solid cu:border-white cu:shadow-[0_10px_24px_-14px_rgba(60,25,5,.5)]',
  'cu:[transition:transform_.5s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:rotate(-8deg)_scale(1.04)]',
].join(' ');
const NAME = 'cu:m-0 cu:[font:500_26px/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)';
const ROLE = 'cu:mt-1.5 cu:mb-0 cu:[font:500_14px/1.4_var(--f)] cu:text-[#8A6F5A]';
const BIO = 'cu:mt-5 cu:pt-5 cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4] cu:text-left cu:[&_p]:m-0 cu:[&_p+p]:mt-3 cu:[&_p]:[font:400_15.5px/1.6_var(--f)] cu:[&_p]:text-(--body) cu:[&_p]:text-pretty';
const TOPICS_LBL = 'cu:mt-6 cu:mb-0 cu:text-left cu:[font:600_12px/1_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-[#8A6F5A]';
const TOPICS = 'cu:flex cu:flex-wrap cu:gap-2 cu:mt-3 cu:mb-0 cu:p-0 cu:list-none';
const TOPIC = [
  'cu:px-3 cu:py-1.5 cu:rounded-full cu:bg-[#FBF6EE] cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:[font:500_13.5px/1.2_var(--f)] cu:text-[#3A2410]',
  'cu:[transition:border-color_.3s_var(--ease),color_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:hover:border-[rgba(194,65,12,.35)] cu:fine:hover:text-(--brand)',
].join(' ');

const HEAD = 'cu:flex cu:items-end cu:justify-between cu:gap-4 cu:flex-wrap';
const H2 = 'cu:m-0 cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)';
const COUNT = 'cu:m-0 cu:[font:500_15px/1.3_var(--f)] cu:text-(--body)';
const LIST = 'cu:grid cu:gap-5 cu:mt-(--hd-gap) cu:mb-0 cu:p-0 cu:list-none';
const CARD = [
  'cu:group cu:relative cu:px-8 cu:py-7 cu:rounded-(--r-box,16px) cu:bg-white cu:border cu:border-solid cu:border-[#EADBC4]',
  'cu:[transition:transform_.4s_var(--ease),border-color_.3s_var(--ease),box-shadow_.4s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:[transform:translateY(-4px)] cu:fine:hover:border-[rgba(194,65,12,.35)] cu:fine:hover:shadow-[0_16px_30px_-22px_rgba(122,42,10,.45)]',
  'cu:has-[:focus-visible]:border-(--brand)',
  'cu:max-[640px]:px-5 cu:max-[640px]:py-6',
].join(' ');
const DATE = 'cu:flex cu:items-center cu:gap-2 cu:m-0 cu:[font:500_13.5px/1.2_var(--f)] cu:text-[#8A6F5A] cu:[&_svg]:size-4 cu:[&_svg]:text-(--brand)';
const TITLE = 'cu:mt-3 cu:mb-0 cu:[font:500_clamp(22px,1.9vw,26px)/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance cu:[transition:color_.3s_var(--ease)] cu:fine:group-hover:text-(--brand)';
const LINK = "cu:text-inherit cu:no-underline cu:outline-none cu:after:absolute cu:after:inset-0 cu:after:content-[''] cu:after:rounded-(--r-box,16px) cu:focus-visible:after:outline-2 cu:focus-visible:after:outline-offset-4 cu:focus-visible:after:outline-solid cu:focus-visible:after:outline-(--brand)";
const EXCERPT = 'cu:mt-2.5 cu:mb-0 cu:max-w-[68ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty';
const MORE = String.raw`cu:mt-4 cu:pointer-events-none cu:fine:group-hover:[&_.btn\_\_label]:[background-size:100%_1.5px]!`;

const CAL = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>;

export default function AuthorPage({ author: a }) {
  const n = a.articles.length;
  return (
    <SectionWrapper id="author" labelledBy="authorArticlesH" tight>
      <div className={GRID}>
        <aside className={`rv cu:group ${PROFILE}`} style={{ '--d': '.05s' }} aria-label={a.name}>
          <span className={AVATAR} aria-hidden="true">
            <img className="cu:block cu:h-[60px] cu:w-auto" src="/assets/img/brand/logo-emblem.webp" alt="" width="222" height="227" decoding="async" />
          </span>
          <p className={NAME}>{a.name}</p>
          <p className={ROLE}>{P.role}</p>
          <div className={BIO}>
            {a.bio.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
          </div>
          <p className={TOPICS_LBL}>{P.topicsLabel}</p>
          <ul className={TOPICS}>
            {a.topics.map((t) => <li key={t} className={TOPIC}>{t}</li>)}
          </ul>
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
                  <article>
                    <p className={DATE}>{CAL}<time dateTime={it.date}>{formatDate(it.date)}</time></p>
                    <h3 className={TITLE}><a className={LINK} href={it.href}>{it.title}</a></h3>
                    <p className={EXCERPT}>{it.excerpt}</p>
                    <div className={MORE} aria-hidden="true">
                      <Button variant="link" size="sm" iconEnd="arrow" href={it.href} tabIndex={-1}>{P.read}</Button>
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
