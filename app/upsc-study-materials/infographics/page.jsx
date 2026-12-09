import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import PageHero from '@/components/ui/page-hero';
import DownloadGrid from '@/components/ui/download-grid';
import { INFOGRAPHICS_PAGE as P, INFOGRAPHICS } from '@/lib/data/infographics';

export const metadata = { title: P.title, description: P.description };

export default function Page() {
  return (
    <>
      <NavigationBar />
      <main id="top" className="course-page">
        <PageHero id="infographicsHero" crumbs={P.crumbs} title={P.heading}>{P.intro}</PageHero>
        <DownloadGrid id="infographics" labelledBy="infographicsHeroH" items={INFOGRAPHICS} action={P.action} w={720} h={1280} />
      </main>
      <Footer />
    </>
  );
}
