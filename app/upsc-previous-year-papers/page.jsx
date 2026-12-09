import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import Stylesheet from '@/components/ui/stylesheet';
import { TextPageHero } from '@/components/sections/text-page';
import PyqPage from '@/components/sections/pyq-page';
import { PYQ_PAGE as P, PYQ_SETS, PYQ_TEXT } from '@/lib/data/previous-year-papers';

// The UPSC previous year question papers page (user 2026-12-08, "we need to create a new page for previous year question paper"),
// at the official URL: the text pages' hero (as /disclaimer: the official h1, its author and date), then the papers by set, the
// official text and the related posts (components/sections/pyq-page.jsx). The root layout adds WhatsApp.
export const metadata = { title: P.title, description: P.description };

export default function Page() {
  return (
    <>
      <Stylesheet href="/css/course-finder.css" />
      <NavigationBar />
      <main id="top" className="course-page cu:[&_.sheet]:before:hidden!">
        <TextPageHero id="pyq" page={P} />
        <PyqPage page={P} sets={PYQ_SETS} text={PYQ_TEXT} />
      </main>
      <Footer />
    </>
  );
}
