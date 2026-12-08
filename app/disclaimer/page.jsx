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
        <TextPageHero id="disclaimer" page={P} />
        <TextPage id="disclaimer" page={P} />
      </main>
      <Footer />
    </>
  );
}
