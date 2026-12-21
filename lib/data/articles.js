import UPSC_SYLLABUS from './articles/upsc-syllabus.json';
import POPUP_LINKS from './articles/popup-links.json';
import ACCOMMODATION from './articles/accomodation-pg-near-vajiram.json';

export const ARTICLE_PAGE = {
  by: 'By',
  indexTitle: 'On this content',
  faqTitle: (t) => `${t} FAQs`,
  read: (m) => `${m} min read`,
  cover: 'Cover',
  download: 'Download PDF',
  downloadBtn: 'Download',
  newTab: '(opens in a new tab)',
  // an article's embedded video (the `video` block): the play button's name and the caption's source line
  play: 'Play video',
  videoFrom: 'Vajiram and Ravi Official on YouTube',
  help: { k: 'Talk to us', t: 'Still have a question?', p: 'Get a free session with our expert counsellor, with no pressure to enrol.', cta: 'Talk to a counsellor' },
};

const words = (v) => (typeof v === 'string' ? v.split(/\s+/).filter(Boolean).length : Array.isArray(v) ? v.reduce((n, x) => n + words(x), 0) : v && typeof v === 'object' ? Object.values(v).reduce((n, x) => n + words(x), 0) : 0);

// `thumb`: the photo at the left of the article's card on its author page (user 2026-12-09, "we need to add a image to each card aligned to the left"); the site's own photos, none from the official pages, which have none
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
    thumb: '/assets/img/photos/why-4-study-material-800.webp',
    // the photograph at the hero's right (the fee structure page's photo hero, user 2026-12-21): the same study-material photo, full size
    hero: { src: '/assets/img/photos/why-4-study-material.webp', srcSet: '/assets/img/photos/why-4-study-material-800.webp 800w, /assets/img/photos/why-4-study-material.webp 1536w', alt: 'Study material laid out on a desk', width: 1536, height: 1024 },
    // the side index lists each section's sub-headings under it (client feedback, user 2026-12-18), with short labels from the headings' own words
    nest: true,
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
      'upsc-prelims-syllabus-for-paper-1-general-studies-gs': 'Paper 1: General Studies',
      'upsc-prelims-syllabus-for-paper-2-civil-services-aptitude-test-csat': 'Paper 2: CSAT',
      'upsc-civil-services-examination-cse-mains-what-upsc-expects-from-candidates': 'What UPSC expects',
      'upsc-essay-syllabus-2027-250-marks': 'Essay',
      'qualifying-language-papers-paper-a-amp-b-300-marks-each': 'Language papers A and B',
      'upsc-mains-syllabus-for-general-studies-1-gs-1': 'General Studies 1',
      'upsc-mains-syllabus-for-general-studies-2-gs-2': 'General Studies 2',
      'upsc-mains-syllabus-for-general-studies-3-gs-3': 'General Studies 3',
      'upsc-mains-syllabus-for-general-studies-4-gs-4': 'General Studies 4',
      'how-to-choose-your-optional-subject': 'Choosing your optional',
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
    thumb: '/assets/img/photos/why-6-classroom-online-800.webp',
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
    thumb: '/assets/img/photos/why-5-location-800.webp',
    index: { 'accommodation-details': 'Accommodation details' },
    body: ACCOMMODATION,
  },
].map((a) => ({ ...a, href: `/${a.slug}/`, minutes: Math.max(1, Math.round(words(a.body) / 220)) }));

export const articleBySlug = (slug) => ARTICLES.find((a) => a.slug === slug);
export const articlesBy = (author) => ARTICLES.filter((a) => a.author === author).sort((a, b) => b.date.localeCompare(a.date));
