import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import Button from '@/components/ui/button';
import { NOT_FOUND as N } from '@/lib/data/not-found';

export const metadata = { title: N.title, robots: { index: false } };

const ROOT = [
  'cu:relative cu:isolate cu:overflow-hidden cu:text-center cu:bg-[var(--hero-beige,#F3E8D6)]',
  'cu:flex cu:flex-col cu:justify-center cu:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))]',
  "cu:before:content-[''] cu:before:absolute cu:before:inset-0 cu:before:-z-1 cu:before:pointer-events-none cu:before:opacity-[.07]",
  'cu:before:[background:url(/assets/img/patterns/jaali.svg)_0_0/44px_44px_repeat] cu:before:[mask:radial-gradient(60%_70%_at_50%_45%,transparent_30%,#000_100%)]',
].join(' ');

const CODE = [
  'cu:block cu:mx-0 cu:py-[.14em] cu:my-[-.14em] cu:[font:400_clamp(110px,min(20vw,28svh),260px)/.86_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.05em] cu:select-none',
  'cu:text-transparent cu:bg-clip-text cu:[background-image:linear-gradient(160deg,#E8683A_0%,#C24E22_60%,#8A3010_100%)]',
  'cu:[transition:letter-spacing_.6s_var(--ease)] cu:fine:hover:tracking-[-.02em] cu:motion-reduce:transition-none',
].join(' ');
const TITLE = 'cu:mt-(--hd-lbl) cu:mb-0 cu:mx-auto cu:max-w-[760px] cu:[font:400_clamp(36px,4.2vw,56px)/1.05_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.025em] cu:text-[#2A1A0C] cu:text-balance';
const LEDE = 'cu:mt-(--hd-in) cu:mx-auto cu:mb-0 cu:max-w-[620px] cu:[font:500_18px/1.55_var(--f)] cu:text-[#3A2410] cu:text-pretty';
const ACTIONS = 'cu:flex cu:flex-wrap cu:justify-center cu:gap-3 cu:mt-8! cu:max-[520px]:mt-6!';

const LINKS_H = 'cu:mt-[clamp(48px,7vw,80px)] cu:mb-0 cu:[font:700_12px/1.3_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-(--brand)';
const GRID = 'cu:grid cu:grid-cols-4 cu:gap-4 cu:max-w-[1120px] cu:mx-auto cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:text-left cu:max-[1000px]:grid-cols-2 cu:max-[520px]:grid-cols-1 cu:max-[520px]:gap-3';
const CARD = [
  'cu:group cu:relative cu:flex cu:flex-col cu:h-full cu:gap-1.5 cu:p-[22px] cu:pr-[52px] cu:rounded-(--r-card,12px) cu:bg-white cu:no-underline cu:text-(--ink)',
  'cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:shadow-[0_18px_36px_-28px_rgba(45,18,4,.45)]',
  'cu:[transition:transform_.35s_var(--ease),box-shadow_.35s_var(--ease),border-color_.25s_ease] cu:motion-reduce:transition-none',
  'cu:fine:hover:-translate-y-1 cu:fine:hover:border-[rgba(194,65,12,.3)] cu:fine:hover:shadow-[0_24px_40px_-24px_rgba(45,18,4,.5)]',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-3 cu:focus-visible:outline-(--brand)',
].join(' ');
const CARD_T = 'cu:[font:600_19px/1.25_var(--f-d)] cu:text-(--ink) cu:[transition:color_.25s_ease] cu:group-hover:text-(--brand)';
const CARD_D = 'cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body)';
const CARD_GO = [
  'cu:absolute cu:top-[20px] cu:right-[18px] cu:grid cu:place-items-center cu:size-[28px] cu:rounded-full cu:bg-[#FBEDE0] cu:text-(--brand)',
  'cu:[transition:transform_.35s_var(--ease),background-color_.25s_ease,color_.25s_ease] cu:motion-reduce:transition-none',
  'cu:fine:group-hover:translate-x-[3px] cu:fine:group-hover:bg-(--brand) cu:fine:group-hover:text-white',
].join(' ');

const GO = (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M2 8h11M9 4l4 4-4 4" /></svg>
);

export default function NotFound() {
  return (
    <>
      <NavigationBar />
      <main id="top">
        <SectionWrapper id="notFound" labelledBy="notFoundH" className={ROOT}>
          <div className="cu:w-full">
          <div className="rv" style={{ '--d': '.02s' }} aria-hidden="true"><span className={CODE}>{N.code}</span></div>
          <SectionLabel align="center" className="cu:-mt-3 cu:max-[520px]:mt-2">{N.eyebrow}</SectionLabel>
          <h1 id="notFoundH" className={`rv ${TITLE}`} style={{ '--d': '.12s' }}>{N.heading}</h1>
          <p className={`rv ${LEDE}`} style={{ '--d': '.2s' }}>{N.lede}</p>
          <div className={`rv-btn rv ${ACTIONS}`} style={{ '--d': '.28s' }}>
            <Button href="/" iconStart="arrow-left">{N.home}</Button>
            <Button variant="outline" href="/#contact" iconEnd="arrow" data-talk="">{N.talk}</Button>
          </div>
          <h2 className={`rv ${LINKS_H}`} style={{ '--d': '.34s' }}>{N.linksTitle}</h2>
          <ul className={GRID}>
            {N.links.map((l, i) => (
              <li key={l.href} className="rv" style={{ '--d': `${0.4 + i * 0.06}s` }}>
                <a className={CARD} href={l.href}>
                  <span className={CARD_T}>{l.t}</span>
                  <span className={CARD_D}>{l.d}</span>
                  <span className={CARD_GO}>{GO}</span>
                </a>
              </li>
            ))}
          </ul>
          </div>
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}
