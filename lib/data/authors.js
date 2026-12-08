import { articlesBy } from './articles';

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
].map((a) => ({ ...a, href: `/author/${a.slug}/`, articles: articlesBy(a.slug) }));

export const authorBySlug = (slug) => AUTHORS.find((a) => a.slug === slug);

export const formatDate = (iso) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(`${iso}T00:00:00+05:30`));
