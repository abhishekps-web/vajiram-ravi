import UPSC_SYLLABUS from './articles/upsc-syllabus.json';
import POPUP_LINKS from './articles/popup-links.json';
import ACCOMMODATION from './articles/accomodation-pg-near-vajiram.json';

export const ARTICLE_PAGE = {
  by: 'By',
  indexTitle: 'On this page',
  faqTitle: (t) => `${t} FAQs`,
  read: (m) => `${m} min read`,
  cover: 'Cover',
  writtenBy: 'Written by',
  profile: 'View profile',
  download: 'Download PDF',
  newTab: '(opens in a new tab)',
  help: { k: 'Talk to us', t: 'Still have a question?', p: 'Get a free session with our expert counsellor, with no pressure to enrol.', cta: 'Talk to a counsellor' },
};

const words = (v) => (typeof v === 'string' ? v.split(/\s+/).filter(Boolean).length : Array.isArray(v) ? v.reduce((n, x) => n + words(x), 0) : v && typeof v === 'object' ? Object.values(v).reduce((n, x) => n + words(x), 0) : 0);

export const ARTICLES = [
  {
    slug: 'upsc-syllabus',
    title: 'UPSC Syllabus 2027, Check Prelims, Mains & Optional PDF',
    crumb: 'UPSC Syllabus 2027',
    topic: 'UPSC Syllabus 2027',
    excerpt: 'UPSC Syllabus 2027 contains the topics to be studied for Prelims and Mains exams. Download official UPSC Syllabus PDF from the direct link here to boost your IAS preparation.',
    author: 'vajiram-content-team',
    date: '2026-12-02',
    time: '11:05',
    cover: { src: '/assets/img/articles/upsc-syllabus-2027.webp', w: 1280, h: 768, alt: 'UPSC Syllabus 2027, Check Prelims, Mains & Optional PDF' },
    index: {
      'upsc-syllabus-2027-pdf': 'Syllabus PDF',
      'what-is-the-upsc-syllabus-2027': 'What is the syllabus?',
      'upsc-exam-pattern-2027': 'Exam pattern',
      'what-is-upsc-prelims-syllabus-2027': 'Prelims syllabus',
      'what-is-upsc-mains-syllabus-2027': 'Mains syllabus',
      'upsc-optional-syllabus': 'Optional syllabus',
      'what-is-the-syllabus-for-upsc-interview-personality-test': 'Interview syllabus',
      'how-to-use-the-upsc-syllabus-effectively': 'Using the syllabus',
      faqs: 'FAQs',
    },
    body: UPSC_SYLLABUS,
  },
  {
    slug: 'popup-links',
    title: 'General Studies Programmes',
    crumb: 'General Studies Programmes',
    topic: 'General Studies Programmes',
    excerpt: 'Dates of commencement and admissions for the StepUp Mentorship Programme, the General Studies Prelims cum Mains Programme and the General Studies 2 Years PCM Fledgling Programme.',
    author: 'vajiram-content-team',
    date: '2025-10-28',
    time: '11:12',
    index: {
      'stepup-mentorship-programme': 'StepUp Mentorship',
      'general-studies-prelims-cum-mains-classroom-and-live-online-programme': 'GS Prelims cum Mains',
      'general-studies-2-years-pcm-fledgling-classroom-and-live-online-programme': 'GS 2 Years Fledgling',
    },
    body: POPUP_LINKS,
  },
  {
    slug: 'accomodation-pg-near-vajiram',
    title: 'Accommodation / Hostels',
    crumb: 'Accommodation / Hostels',
    topic: 'Accommodation / Hostels',
    excerpt: 'Vajiram & Ravi does not provide hostel facilities for out-station students, but helps them find suitable accommodation close to the Institute.',
    author: 'vajiram-content-team',
    date: '2025-01-22',
    time: '11:45',
    index: { 'accommodation-details': 'Accommodation details' },
    body: ACCOMMODATION,
  },
].map((a) => ({ ...a, href: `/${a.slug}/`, minutes: Math.max(1, Math.round(words(a.body) / 220)) }));

export const articleBySlug = (slug) => ARTICLES.find((a) => a.slug === slug);
export const articlesBy = (author) => ARTICLES.filter((a) => a.author === author).sort((a, b) => b.date.localeCompare(a.date));
