// The header's links, the Study materials menu and the current-affairs headlines (navigation-bar.jsx).

export const BAR_LINKS = [
  { k: 'toppers', href: '/toppers', t: 'Toppers' },   // the toppers page (public/toppers/, user 2026-12-02; was the homepage's #toppers)
  { k: 'batches', href: '/upcoming-batches', t: 'Upcoming batches' },
  { k: 'faq', href: '/faqs', t: 'FAQs' },
  { k: 'contact', href: '/contact-us', t: 'Contact us' },
];

export const DRAWER_LINKS = [
  ['/courses', 'All courses', 'courses'],   // the course finder page (user 2026-11-23); the third field opens that menu in the drawer
  ['/toppers', 'Toppers', 'toppers'],
  ['#resources', 'Study materials', 'study'],
  ['/upcoming-batches', 'Upcoming batches'],
  ['/faqs', 'FAQs'],
  ['/contact-us', 'Contact us'],
];

// the Toppers dropdown (user 2026-12-04, wiring Rayboy's a541dcd: CSE toppers at /toppers/, IFoS toppers at /toppers/ifos.html):
// [kicker, title, line, ranks, page]; the counts and years from public/toppers/js/data (toppers-live.js rows, toppers-extra.js ifos)
export const TOPPERS_MENU = [
  ['CSE toppers', 'CSE Toppers from Vajiram & Ravi', 'UPSC Civil Services, 2016–2025', 173, '/toppers'],
  ['IFoS toppers', 'IFoS Toppers from Vajiram & Ravi', 'Indian Forest Service, 2022–2024', 43, '/toppers/ifos.html'],
];

export const DRAWER_MENU = { allCourses: 'View all courses', allStudy: 'View all study materials' };

export const MORE_ORDER = ['contact', 'faq', 'batches', 'toppers'];

// each item: [title, description, cadence tag, own page]; without a page it opens the main site in a new tab
export const STUDY_MENU = [
  ['Current affairs', [['Daily current affairs', 'Prelims, Mains and Quest articles', 'Daily'],
    ['The Recitals', 'The monthly current affairs magazine', 'Monthly', '/upsc-study-materials/monthly-current-affairs-magazine'],
    // the two magazine-summary pages (user 2026-12-05, "header component is not updated"), beside The Recitals, at the official URLs
    ['Yojana summary', 'The government monthly, summed up for UPSC', 'Monthly', '/upsc-study-materials/yojana-magazine-pdf'],
    ['Kurukshetra summary', 'The rural development monthly, summed up', 'Monthly', '/upsc-study-materials/kurukshetra-magazine-pdf'],
    ['Editorial analysis', 'The day’s editorials, explained', 'Daily'],
    ['Daily quiz', 'Ten quick questions on the news', 'Daily']]],
  ['Practice', [['Previous year papers', 'Prelims and Mains, with answer keys'],
    ['Answer writing practice', 'A Mains question to write each day'],
    ['Model answers for Mains', 'Mains 2026, paper by paper'],
    ['Toppers’ answer sheets', 'Mains copies of our rank holders', null, '/answer-sheets'],
    ['Essay topics', 'Past and probable essay themes']]],
  ['Study material', [['Infographics', 'Topics made visual, free to download', null, '/upsc-study-materials/infographics'],
    // the GS Mains Probable page (user 2026-12-07), at the official URL
    ['GS Mains Probable', 'Likely Mains topics, GS 1 to GS 3', 'Yearly', '/upsc-study-materials/gs-mains-probable'],
    ['GS postal books', 'Printed General Studies material'],
    ['NCERT notes', 'The basics every paper builds on'],
    ['Government schemes', 'Schemes and missions, summed up'],
    ['Ethics case studies', 'GS Paper IV cases, with approaches']]],
  ['Exam guide', [['Syllabus & exam pattern', 'Each stage, and how it is marked'],
    ['UPSC Calendar 2027', 'Every date, the age limit, eligibility'],
    ['Optional subjects list', 'All optionals, and how to choose'],
    ['Interview guidance tips', 'Preparing for the Personality Test']]],
];

export const HEADLINES = [
  ['Mains', 'Supreme Court redefines the meaning of ‘industry’', 'current-affairs/upsc-mains-current-affairs/'],
  ['Mains', 'NITI Aayog flags gap between education and employment', 'current-affairs/upsc-mains-current-affairs/'],
  ['Prelims', 'Thiksey Monastery', 'current-affairs/upsc-prelims-current-affairs/'],
];
