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

// each item: [title, description, cadence tag, own page]; only pages this site has (user 2026-12-08, "existing page link only")
export const STUDY_MENU = [
  ['Current affairs', [['Daily current affairs', 'Prelims, Mains and Quest articles', 'Daily', '/current-affairs'],
    ['The Recitals', 'The monthly current affairs magazine', 'Monthly', '/upsc-study-materials/monthly-current-affairs-magazine'],
    ['Yojana summary', 'The government monthly, summed up for UPSC', 'Monthly', '/upsc-study-materials/yojana-magazine-pdf'],
    ['Kurukshetra summary', 'The rural development monthly, summed up', 'Monthly', '/upsc-study-materials/kurukshetra-magazine-pdf'],
    ['The Analyst', 'Daily newspaper analysis video', 'Daily', '/upsc-study-materials/analyst-newspaper-analysis']]],
  ['Practice', [['Previous year papers', 'Prelims and Mains question papers', null, '/upsc-previous-year-papers'],
    ['Toppers’ answer sheets', 'Mains copies of our rank holders', null, '/answer-sheets']]],
  ['Study material', [['Infographics', 'Topics made visual, free to download', null, '/upsc-study-materials/infographics'],
    ['GS Mains Probable', 'Likely Mains topics, GS 1 to GS 3', 'Yearly', '/upsc-study-materials/gs-mains-probable'],
    ['Economic Survey', 'Key highlights and the PDFs', 'Yearly', '/upsc-study-materials/economic-survey'],
    ['Prelims Quick Revision', 'Current affairs booklets for the last weeks', 'Yearly', '/upsc-study-materials/prelims-quick-revision'],
    ['GS postal books', 'Printed General Studies material', null, '/gs-postal-books/']]],
  ['Exam guide', [['Syllabus & exam pattern', 'Each stage, and how it is marked', null, '/upsc-syllabus']]],
];

export const HEADLINES = [
  ['Mains', 'Supreme Court redefines the meaning of ‘industry’', 'current-affairs/upsc-mains-current-affairs/'],
  ['Mains', 'NITI Aayog flags gap between education and employment', 'current-affairs/upsc-mains-current-affairs/'],
  ['Prelims', 'Thiksey Monastery', 'current-affairs/upsc-prelims-current-affairs/'],
];
