import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import Stylesheet from '@/components/ui/stylesheet';
import ArticlePage, { ArticleHero } from '@/components/sections/article-page';
import { articleBySlug } from '@/lib/data/articles';
import { authorBySlug } from '@/lib/data/authors';

const A = articleBySlug('upsc-syllabus');
const AUTHOR = authorBySlug(A.author);
const TITLE = `${A.title} | Vajiram & Ravi IAS Institute`;

export const metadata = {
  title: TITLE,
  description: A.excerpt,
  openGraph: { title: TITLE, description: A.excerpt, siteName: 'Vajiram & Ravi', type: 'article', images: [{ url: A.cover.src, width: A.cover.w, height: A.cover.h, alt: A.cover.alt }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: A.excerpt, images: [A.cover.src] },
};

const LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: A.title,
    description: A.excerpt,
    image: A.cover.src,
    datePublished: `${A.date}T${A.time}:00+05:30`,
    author: { '@type': 'Organization', name: AUTHOR.name, url: AUTHOR.href },
    publisher: { '@type': 'EducationalOrganization', name: 'Vajiram & Ravi' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: A.body.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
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
      <main id="top" className="course-page">
        <ArticleHero a={A} author={AUTHOR} />
        <ArticlePage a={A} author={AUTHOR} />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, '\\u003c') }} />
    </>
  );
}
