import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import Stylesheet from '@/components/ui/stylesheet';
import TextPage, { TextPageHero } from '@/components/sections/text-page';
import { DISCLAIMER_PAGE as P } from '@/lib/data/disclaimer';
import { ABOUT_HEAD } from '@/lib/data/about';

const PHOTO = ABOUT_HEAD.photo;

export const metadata = { title: P.title, description: P.description };

export default function Page() {
  return (
    <>
      <Stylesheet href="/css/course-finder.css" />
      <NavigationBar />
      <main id="top" className="course-page">
        {/* the fee structure page's hero: left aligned, the About page's building photograph at the right from 1024px (user 2026-12-09) */}
        <TextPageHero size="course" id="disclaimer" page={P} align="left" share
          media={<img src={PHOTO.src} alt={PHOTO.alt} width={PHOTO.width} height={PHOTO.height} loading="eager" decoding="async" className="cu:aspect-[16/10] cu:[object-position:60%_50%]" />} />
        <TextPage id="disclaimer" page={P} />
      </main>
      <Footer />
    </>
  );
}
