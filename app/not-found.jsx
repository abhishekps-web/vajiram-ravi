import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import SectionWrapper from '@/components/ui/section-wrapper';
import Button from '@/components/ui/button';
import { HeroArt, HERO_GRAIN } from '@/components/ui/page-hero';
import { NOT_FOUND as N } from '@/lib/data/not-found';

export const metadata = { title: N.title, robots: { index: false } };

const ROOT = [
  'cu:relative cu:isolate cu:overflow-hidden cu:text-center cu:bg-[var(--hero-beige,#F3E8D6)]',
  'cu:flex cu:flex-col cu:justify-center cu:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))]',
  HERO_GRAIN,
].join(' ');

const CODE = [
  'cu:block cu:mx-0 cu:py-[.14em] cu:my-[-.14em] cu:[font:400_clamp(110px,min(20vw,28svh),260px)/.86_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.05em] cu:select-none',
  'cu:text-transparent cu:bg-clip-text cu:[background-image:linear-gradient(160deg,#E8683A_0%,#C24E22_60%,#8A3010_100%)]',
  'cu:[transition:letter-spacing_.6s_var(--ease)] cu:fine:hover:tracking-[-.02em] cu:motion-reduce:transition-none',
].join(' ');
const TITLE = 'cu:mt-[-.12em] cu:mb-0 cu:mx-auto cu:max-w-[760px] cu:[font:400_clamp(36px,4.2vw,56px)/1.05_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.025em] cu:text-[#2A1A0C] cu:text-balance';
const LEDE = 'cu:mt-3 cu:mx-auto cu:mb-0 cu:max-w-[620px] cu:[font:500_18px/1.55_var(--f)] cu:text-[#3A2410] cu:text-pretty';
const ACTIONS = 'cu:flex cu:flex-wrap cu:justify-center cu:gap-3 cu:mt-6! cu:max-[520px]:mt-5!';

export default function NotFound() {
  return (
    <>
      <NavigationBar />
      <main id="top">
        <SectionWrapper id="notFound" labelledBy="notFoundH" className={ROOT}>
          <HeroArt className="cu:[mask-image:linear-gradient(270deg,#000_62%,transparent),linear-gradient(180deg,transparent,#000_40px,#000_280px,transparent_400px)]!" />
          <div className="cu:w-full">
          <div className="rv" style={{ '--d': '.02s' }} aria-hidden="true"><span className={CODE}>{N.code}</span></div>
          <h1 id="notFoundH" className={`rv ${TITLE}`} style={{ '--d': '.12s' }}>{N.heading}</h1>
          <p className={`rv ${LEDE}`} style={{ '--d': '.2s' }}>{N.lede}</p>
          <div className={`rv-btn rv ${ACTIONS}`} style={{ '--d': '.28s' }}>
            <Button href="/" iconStart="arrow-left">{N.home}</Button>
            <Button variant="outline" href="/contact" iconEnd="arrow">{N.contact}</Button>
          </div>
          </div>
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}
