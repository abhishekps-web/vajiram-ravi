import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import AuthorPage, { AuthorHero, AUTHOR_MAIN } from '@/components/sections/author-page';
import { AUTHOR_PAGE as P, authorBySlug } from '@/lib/data/authors';

// the team's page at /vajiram-content-team/, with no /author/ before it (user 2026-12-11, "remove the author from the route name"; it
// was app/author/[slug], the official site's /author/vajiram-content-team/, which now redirects here: public/_redirects, vercel.json).
// A second author would need its own folder like this one, or the [slug] route back.
const a = authorBySlug('vajiram-content-team');

export function generateMetadata() {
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

export default function Page() {
  return (
    <>
      <NavigationBar />
      <main id="top" className={AUTHOR_MAIN}>
        {/* every crumb links to its page (user 2026-12-09); "Authors" is left out: there is no authors page to go to */}
        {/* the bio moved up into the hero, monday.com's author page layout (user 2026-12-11) */}
        <AuthorHero author={a} />
        <AuthorPage author={a} />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld(a)).replace(/</g, '\\u003c') }} />
    </>
  );
}
