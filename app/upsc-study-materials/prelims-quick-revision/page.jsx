import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import PageHero from '@/components/ui/page-hero';
import DownloadGrid from '@/components/ui/download-grid';
import { PRELIMS_QR_PAGE as P, PRELIMS_QR } from '@/lib/data/prelims-quick-revision';

export const metadata = { title: P.title, description: P.description };

export default function Page() {
  return (
    <>
      <NavigationBar />
      <main id="top" className="course-page">
        <PageHero id="prelimsQrHero" crumbs={P.crumbs} title={P.heading}>{P.intro}</PageHero>
        <DownloadGrid id="prelimsQr" labelledBy="prelimsQrHeroH" items={PRELIMS_QR} action={P.action} w={600} h={848} />
      </main>
      <Footer />
    </>
  );
}
