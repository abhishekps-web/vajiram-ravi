import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import PageHero from '@/components/ui/page-hero';
import PageIndex from '@/components/sections/page-index';
import { PAGE_INDEX_PAGE as P } from '@/lib/data/page-index';

export const metadata = { title: P.title, description: P.description, robots: { index: false, follow: true } };

export default function Page() {
  return (
    <>
      <NavigationBar />
      <main id="top" className="course-page">
        <PageHero id="pageIndexHero" crumbs={P.crumbs} title={P.heading}>{P.intro}</PageHero>
        <PageIndex />
      </main>
      <Footer />
    </>
  );
}
