import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import Stylesheet from '@/components/ui/stylesheet';
import ArticlePage, { ArticleHero, ARTICLE_MAIN } from '@/components/sections/article-page';
import { articleBySlug } from '@/lib/data/articles';
import { authorBySlug } from '@/lib/data/authors';
import { ABOUT_HEAD } from '@/lib/data/about';
import '@/app/tailwind-sections.css';

const PHOTO = ABOUT_HEAD.photo;

const A = articleBySlug('accomodation-pg-near-vajiram');
const AUTHOR = authorBySlug(A.author);
const TITLE = `${A.title} | Vajiram & Ravi IAS Institute`;

export const metadata = {
  title: TITLE,
  description: A.excerpt,
  openGraph: { title: TITLE, description: A.excerpt, siteName: 'Vajiram & Ravi', type: 'article' },
  twitter: { title: TITLE, description: A.excerpt },
};

const LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: A.title,
    description: A.excerpt,
    datePublished: `${A.date}T${A.time}:00+05:30`,
    dateModified: `${A.date}T${A.time}:00+05:30`,
    author: { '@type': 'Organization', name: AUTHOR.name, url: AUTHOR.href },
    publisher: { '@type': 'EducationalOrganization', name: 'Vajiram & Ravi' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
      { '@type': 'ListItem', position: 2, name: A.crumb },
    ],
  },
];

export default function Page() {
  return (
    <>
      <Stylesheet href="/css/course-finder.css" />
      <NavigationBar />
      <main id="top" className={ARTICLE_MAIN}>
        {/* the fee structure page's hero: left aligned, the About page's building photograph at the right from 1024px (user 2026-12-09) */}
        <ArticleHero size="course" a={A} author={AUTHOR} align="left" share
          media={<img src={PHOTO.src} alt={PHOTO.alt} width={PHOTO.width} height={PHOTO.height} loading="eager" decoding="async" className="cu:aspect-[16/10] cu:[object-position:60%_50%]" />} />
        <ArticlePage a={A} wide />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, '\\u003c') }} />
    </>
  );
}
