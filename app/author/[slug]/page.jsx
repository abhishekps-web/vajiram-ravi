import { notFound } from 'next/navigation';
import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import PageHero from '@/components/ui/page-hero';
import AuthorPage, { AUTHOR_MAIN } from '@/components/sections/author-page';
import { AUTHORS, AUTHOR_PAGE as P, authorBySlug } from '@/lib/data/authors';

export const dynamicParams = false;

export function generateStaticParams() {
  return AUTHORS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const a = authorBySlug((await params).slug);
  if (!a) return {};
  const title = `${a.name}, ${P.role} | Vajiram & Ravi IAS Institute`;
  return { title, description: a.bio[0], openGraph: { title, description: a.bio[0], siteName: 'Vajiram & Ravi', type: 'profile' } };
}

const ld = (a) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Organization',
    name: a.name,
    description: a.bio.join(' '),
    parentOrganization: { '@type': 'EducationalOrganization', name: 'Vajiram & Ravi' },
  },
  hasPart: a.articles.map((it) => ({ '@type': 'Article', headline: it.title, description: it.excerpt, datePublished: it.date, url: it.href })),
});

export default async function Page({ params }) {
  const a = authorBySlug((await params).slug);
  if (!a) notFound();
  return (
    <>
      <NavigationBar />
      <main id="top" className={AUTHOR_MAIN}>
        {/* every crumb links to its page (user 2026-12-09); "Authors" is left out: there is no authors page to go to */}
        <PageHero id="authorHero" crumbs={[['/', 'Home'], [a.href, a.name]]} title={a.name}>{a.lede}</PageHero>
        <AuthorPage author={a} />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld(a)).replace(/</g, '\\u003c') }} />
    </>
  );
}
