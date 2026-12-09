import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import Stylesheet from '@/components/ui/stylesheet';
import PageHero from '@/components/ui/page-hero';
import AnswerSheetsPage from '@/components/sections/answer-sheets-page';
import { SheetsMains, SheetsFaq } from '@/components/sections/answer-sheets-info';
import { SHEETS_PAGE as P, SHEETS_FAQ as F } from '@/lib/data/answer-sheets';
import '@/app/tailwind-sections.css';

export const metadata = { title: P.title, description: P.description };

const LD = [
  { '@context': 'https://schema.org', '@type': 'CollectionPage', name: P.heading, description: P.description, url: P.url },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: F.items.map(it => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
  },
];

export default function Page() {
  return (
    <>
      <Stylesheet href="/css/course-finder.css" />
      <NavigationBar />
      <main id="top" className="course-page">
        <PageHero id="sheetsHero" crumbs={P.crumbs} title={P.heading}>{P.lede}</PageHero>
        <AnswerSheetsPage />
        <SheetsMains />
        <SheetsFaq />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, '\\u003c') }} />
    </>
  );
}
