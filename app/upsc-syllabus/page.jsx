import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import Stylesheet from '@/components/ui/stylesheet';
import ArticlePage, { ArticleHero, ARTICLE_MAIN } from '@/components/sections/article-page';
import { HeroCounsellor, PHOTO_HERO_INNER } from '@/components/sections/text-page';
import { articleBySlug } from '@/lib/data/articles';
import { authorBySlug } from '@/lib/data/authors';

const A = articleBySlug('upsc-syllabus');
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
      {/* the fee structure page's photo hero (user 2026-12-21): left aligned, the study-material photograph at the right from 1024px
          (its padding dropped on that side, as on /fee-structure), the line under the title, Talk to a counsellor on phones */}
      <main id="top" className={`${ARTICLE_MAIN} cu:min-[1024px]:[&_#articleHero]:py-0! cu:min-[1024px]:[&_#articleHero]:pr-0! cu:[&_#articleHero_div:has(>img)]:rounded-none!`}>
        <ArticleHero a={A} author={AUTHOR} align="left" size="course" rule inner={PHOTO_HERO_INNER}
          media={<img src={A.hero.src} srcSet={A.hero.srcSet} sizes="(min-width: 1024px) 40vw, 100vw" alt={A.hero.alt} width={A.hero.width} height={A.hero.height} loading="eager" decoding="async" className="cu:aspect-[16/10]" />} cta={<HeroCounsellor />} />
        {/* `wide`: the body runs the content column's full width, so the side index starts at the hero's left edge, as on fee structure and
            grievance redressal (user 2026-12-22, "fix this alignment issue"; centred at 1200px it sat 77px in at 1473, 120px at 1920) */}
        <ArticlePage a={A} wide menu share faqFirst />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, '\\u003c') }} />
    </>
  );
}
