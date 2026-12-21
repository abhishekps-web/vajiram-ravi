import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import Stylesheet from '@/components/ui/stylesheet';
import TextPage, { TextPageHero, HeroCounsellor, PHOTO_HERO_INNER } from '@/components/sections/text-page';
import { DISCLAIMER_PAGE as P } from '@/lib/data/disclaimer';
import { ABOUT_HEAD } from '@/lib/data/about';

const PHOTO = ABOUT_HEAD.photo;

export const metadata = { title: P.title, description: P.description };

export default function Page() {
  return (
    <>
      <Stylesheet href="/css/course-finder.css" />
      <NavigationBar />
      {/* the fee structure page's photo hero again (user 2026-12-21, "use the same hero as the fee structure an image on the right and
          talk to counsellor button in the mobile"; it was the /faqs centred hero without a photograph since 2026-12-09): left aligned, the
          About page's building photograph at the right from 1024px, Talk to a counsellor on phones */}
      <main id="top" className="course-page cu:min-[1024px]:[&_#disclaimerHero]:py-0! cu:min-[1024px]:[&_#disclaimerHero]:pr-0! cu:[&_#disclaimerHero_div:has(>img)]:rounded-none!">
        <TextPageHero id="disclaimer" page={P} align="left" size="course" inner={PHOTO_HERO_INNER}
          media={<img src={PHOTO.src} alt={PHOTO.alt} width={PHOTO.width} height={PHOTO.height} loading="eager" decoding="async" className="cu:aspect-[16/10] cu:[object-position:60%_50%]" />}>
          <HeroCounsellor />
        </TextPageHero>
        <TextPage id="disclaimer" page={P} share updates menu />
      </main>
      <Footer />
    </>
  );
}
