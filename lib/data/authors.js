import { articlesBy } from './articles';
import { FEE_PAGE } from './fee-structure';
import { DISCLAIMER_PAGE } from './disclaimer';

// pages outside ARTICLES that carry an author's byline, listed on the author page with the articles (user 2026-12-09, "add fee
// structure content to this page"): the fee structure page, its title, lede and date from FEE_PAGE, the About page's institute photo
const BYLINED = [
  { author: 'vajiram-content-team', href: '/fee-structure', title: FEE_PAGE.heading, excerpt: FEE_PAGE.intro, date: FEE_PAGE.updated, thumb: '/assets/img/about/institute.webp' },
  // the disclaimer (user 2026-12-09, "add disclaimer too"): its hero title and meta description, a campus photo
  { author: 'vajiram-content-team', href: '/grievance-redressal', title: DISCLAIMER_PAGE.heading, excerpt: DISCLAIMER_PAGE.description, date: DISCLAIMER_PAGE.updated, thumb: '/assets/img/photos/campus-sunlit-800.webp' },
];
const writtenBy = (slug) => [...articlesBy(slug), ...BYLINED.filter((x) => x.author === slug)].sort((a, b) => b.date.localeCompare(a.date));

export const AUTHOR_PAGE = {
  crumb: 'Authors',
  role: 'Author at Vajiram & Ravi',
  topicsLabel: 'Writes on',
  articlesTitle: (name) => `Articles by ${name}`,
  articlesCount: (n) => `${n} ${n === 1 ? 'article' : 'articles'}`,
  read: 'Read article',
  empty: 'No articles yet.',
};

export const AUTHORS = [
  {
    slug: 'vajiram-content-team',
    name: 'Vajiram Content Team',
    lede: 'Subject experts who have appeared for the UPSC Mains and the Interview stage, writing for aspirants.',
    bio: [
      'At Vajiram & Ravi, our team includes subject experts who have appeared for the UPSC Mains and the Interview stage. With their deep understanding of the exam, they create content that is clear, to the point, reliable, and helpful for aspirants.',
      'Their aim is to make even difficult topics easy to understand and directly useful for your UPSC preparation, whether it’s for Current Affairs, General Studies, or Optional subjects. Every note, article, or test is designed to save your time and boost your performance.',
    ],
    topics: ['Current Affairs', 'General Studies', 'Optional subjects'],
  },
].map((a) => ({ ...a, href: `/author/${a.slug}/`, articles: writtenBy(a.slug) }));

export const authorBySlug = (slug) => AUTHORS.find((a) => a.slug === slug);

export const formatDate = (iso) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(`${iso}T00:00:00+05:30`));
