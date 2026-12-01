import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import Stylesheet from '@/components/ui/stylesheet';
import PageHero from '@/components/ui/page-hero';
import FaqPage from '@/components/sections/faq-page';
import { FAQ_PAGE as P, FAQ_GROUPS } from '@/lib/data/faq';

export const metadata = { title: P.title, description: P.description };

const LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_GROUPS.flatMap(g => g.items).map(it => ({
    '@type': 'Question',
    name: it.q,
    acceptedAnswer: { '@type': 'Answer', text: it.a },
  })),
};

export default function Page() {
  return (
    <>
      <Stylesheet href="/css/course-finder.css" />
      <NavigationBar />
      <main id="top" className="cu:bg-[#FFFAF3]">
        <PageHero id="faqHero" crumbs={P.crumbs} title={P.heading}>{P.intro}</PageHero>
        <FaqPage />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, '\\u003c') }} />
    </>
  );
}
