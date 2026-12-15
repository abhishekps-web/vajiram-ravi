import { articlesBy, ARTICLE_PAGE } from './articles';
import { FEE_PAGE } from './fee-structure';
import { DISCLAIMER_PAGE } from './disclaimer';

// pages outside ARTICLES that carry an author's byline, listed on the author page with the articles (user 2026-12-09, "add fee
// structure content to this page"): the fee structure page, its title, lede and date from FEE_PAGE, the About page's institute photo
const BYLINED = [
  { author: 'vajiram-content-team', href: '/fee-structure', title: FEE_PAGE.heading, excerpt: FEE_PAGE.intro, date: FEE_PAGE.updated, readTime: FEE_PAGE.readTime, thumb: '/assets/img/about/institute.webp' },
  // the disclaimer (user 2026-12-09, "add disclaimer too"): its hero title and meta description, a campus photo
  { author: 'vajiram-content-team', href: '/grievance-redressal', title: DISCLAIMER_PAGE.heading, excerpt: DISCLAIMER_PAGE.description, date: DISCLAIMER_PAGE.updated, readTime: DISCLAIMER_PAGE.readTime, thumb: '/assets/img/photos/campus-sunlit-800.webp' },
];
// each card's read time (user 2026-12-11, "add the time of read for each article"): an article's own count (220 words a minute, articles.js),
// the fee structure and disclaimer pages' `readTime`
const writtenBy = (slug) => [...articlesBy(slug).map((a) => ({ ...a, readTime: ARTICLE_PAGE.read(a.minutes) })), ...BYLINED.filter((x) => x.author === slug)].sort((a, b) => b.date.localeCompare(a.date));

export const AUTHOR_PAGE = {
  crumb: 'Authors',
  role: 'Author at Vajiram & Ravi',
  topicsLabel: 'Writes on',
  articlesTitle: (name) => `Published by ${name}`,
  readArticle: 'Read article',
  articlesCount: (n) => `${n} ${n === 1 ? 'article' : 'articles'}`,
  read: 'Read article',
  empty: 'No articles yet.',
  more: 'Read more',
  less: 'Show less',
};

export const AUTHORS = [
  {
    slug: 'vajiram-content-team',
    // "Vajiram Content Team", as the breadcrumb and the articles heading (user 2026-12-15, "make this 3 consistant", "follow Vajiram Content Team"; "VR Content Team" from user 2026-12-11, "change to VR content team"; "Vajiram & Ravi Content Team" before that, the official page's
    // "Vajiram Content Team"); the slug keeps the official vajiram-content-team, the page is at /vajiram-content-team/ (no /author/)
    name: 'Vajiram Content Team',
    // the articles heading's own name, "Articles by Vajiram Content Team" since user 2026-12-15 ("follow Vajiram Content Team"); "Articles by Vajiram & Ravi Content Team" before (user 2026-12-11, "Articles by Vajiram and Ravi Content
    // Team", written with the site's "&"; "revert the change here" had made it "Vajiram Content Team" for a turn)
    articlesName: 'Vajiram Content Team',
    // the breadcrumb's last crumb (user 2026-12-11, "change the route name to vajiram content team")
    crumbName: 'Vajiram Content Team',
    lede: 'Subject experts who have appeared for the UPSC Mains and the Interview stage, writing for aspirants.',
    bio: [
      'At Vajiram & Ravi, our team includes subject experts who have appeared for the UPSC Mains and the Interview stage. With their deep understanding of the exam, they create content that is clear, to the point, reliable, and helpful for aspirants.',
      'Their aim is to make even difficult topics easy to understand and directly useful for your UPSC preparation, whether it’s for Current Affairs, General Studies, or Optional subjects. Every note, article, or test is designed to save your time and boost your performance.',
    ],
    topics: ['Current Affairs', 'General Studies', 'Optional subjects'],
  },
].map((a) => ({ ...a, href: `/${a.slug}/`, articles: writtenBy(a.slug) }));

export const authorBySlug = (slug) => AUTHORS.find((a) => a.slug === slug);

export const formatDateShort = (iso) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(`${iso}T00:00:00+05:30`));
export const formatDate = (iso) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(`${iso}T00:00:00+05:30`));
