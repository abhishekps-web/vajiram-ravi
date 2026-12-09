import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import Stylesheet from '@/components/ui/stylesheet';
import TextPage, { TextPageHero } from '@/components/sections/text-page';
import { DISCLAIMER_PAGE as P } from '@/lib/data/disclaimer';

export const metadata = { title: P.title, description: P.description };

export default function Page() {
  return (
    <>
      <Stylesheet href="/css/course-finder.css" />
      <NavigationBar />
      <main id="top" className="course-page">
        {/* the /faqs hero: centred, no photograph (user 2026-12-09, "remove the image, make the content center align as in faq"; it had
            the fee structure page's left-aligned hero with the About page's building photograph) */}
        <TextPageHero id="disclaimer" page={P} />
        <TextPage id="disclaimer" page={P} share updates />
      </main>
      <Footer />
    </>
  );
}
