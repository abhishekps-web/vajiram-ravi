import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import PageHero from '@/components/ui/page-hero';
import InfographicsPage from '@/components/sections/infographics-page';
import { INFOGRAPHICS_PAGE as P } from '@/lib/data/infographics';

export const metadata = { title: P.title, description: P.description };

export default function Page() {
  return (
    <>
      <NavigationBar />
      <main id="top" className="cu:bg-[#FFFAF3]">
        <PageHero id="infographicsHero" crumbs={P.crumbs} title={P.heading}>{P.intro}</PageHero>
        <InfographicsPage />
      </main>
      <Footer />
    </>
  );
}
