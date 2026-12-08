import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import Stylesheet from '@/components/ui/stylesheet';
import PageHero from '@/components/ui/page-hero';
import GsPostalBooksPage from '@/components/sections/gs-postal-books-page';
import { GsBooksInside, GsBooksProgrammes } from '@/components/sections/gs-postal-books-info';
import { GS_BOOKS_PAGE as P } from '@/lib/data/gs-postal-books';

export const metadata = { title: P.title, description: P.description };

export default function Page() {
  return (
    <>
      <NavigationBar />
      <Stylesheet href="/css/course-finder.css" />
      <Stylesheet href="/css/gs-postal-books.css" />
      <main id="top" className="course-page gsb">
        <PageHero id="gsbHero" crumbs={P.crumbs} title={P.heading}>{P.lede}</PageHero>
        <GsPostalBooksPage />
        <GsBooksInside />
        <GsBooksProgrammes />
      </main>
      <Footer />
    </>
  );
}
