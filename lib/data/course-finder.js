// The course finder's groups, learning modes, mediums and featured courses (CourseFinder.jsx; the courses are course-finder.json).

// The courses page hero (<PageHero> in app/courses/page.jsx): breadcrumb ([href, label], the last is the current page), title and lede.
export const COURSES_HERO = {
  crumbs: [['/', 'Home'], ['/courses', 'All courses']],   // "All courses", the header menu's name for this page (user 2026-12-21)
  heading: 'Find your UPSC course',
  lede: 'Prelims to Interview. Classroom and LIVE-Online programmes, in English and',
  ledeHi: 'हिंदी',
};

// `page`: the category's own page, /courses/<page> (lib/data/course-categories.js); "View all" opens it. Without one, the list opens in place.
export const GROUPS = [
  // every group has its category page at the live site's address (user 2026-12-18, "create the all courses page for rest of the course
  // catogery"); the three pairs that shared a group (CSAT & Interview, Crash Course & Enrichment, IFoS & Postal) are split as the live
  // site's categories are (user 2026-12-18, chose "Split to match live"), so every View all opens one page. Each `sub` is the old pair's line, halved
  { id: 'gs', label: 'GS Foundation', page: 'upsc-general-studies', fams: ['gs-11', 'gs-2yr'], sub: 'The whole General Studies syllabus for Prelims and Mains, over 11 months or 2 years.' },
  { id: 'csat', label: 'CSAT Course', page: 'upsc-csat', fams: ['csat'], sub: 'Prelims Paper II practice: aptitude, reasoning and comprehension.' },
  { id: 'interview', label: 'Interview Guidance', page: 'interview-guidance-program', fams: ['interview'], sub: 'Mock boards for the 275-mark personality test.' },
  { id: 'mentorship', label: 'Mentorship', page: 'mentorship-programs', fams: ['mentorship'], sub: 'A personal mentor shapes your strategy and keeps your plan on track, week by week.' },
  { id: 'mains-ts', label: 'Mains Test Series', page: 'mains-test-series', fams: ['mains-ts'], sub: 'Write to time, then read what an evaluator would change. English and Hindi.' },
  { id: 'prelims-ts', label: 'Prelims Test Series', page: 'prelims-test-series', fams: ['prelims-ts'], sub: 'Full-length tests with the reasoning behind every answer, plus current affairs.' },
  { id: 'module', label: 'Module Courses', page: 'upsc-module-courses', fams: ['module'], sub: 'Short modules on one part of the syllabus: Economics, Ethics and SMART current affairs.' },
  { id: 'optional', label: 'Optional Subject Programme', page: 'upsc-optional-subject-courses', fams: ['optional'], sub: 'Two papers, 500 marks, taught by a specialist in your optional subject.' },
  { id: 'optional-ts', label: 'Optional Test Series', page: 'upsc-mains-optional-subject-test-series', fams: ['optional-ts'], sub: 'Answer writing for your optional, evaluated paper by paper.' },
  { id: 'crash', label: 'Optional Crash Course', page: 'upsc-crash-courses', fams: ['crash'], sub: 'Short, intensive optional courses.' },
  { id: 'enrichment', label: 'Optional Enrichment', page: 'optional-enrichment-course-upsc', fams: ['enrichment'], sub: 'Answer-writing programmes for sharper optional answers.' },
  { id: 'ifos', label: 'IFoS Coaching', page: 'upsc-indian-forest-service-ifos-coaching', fams: ['ifos'], sub: 'Forestry and Geology for the Indian Forest Service.' },
  // Postal has its category page too, at the live address (user 2026-12-18, "postal course its not updated"; its View all first opened /gs-postal-books)
  { id: 'postal', label: 'Postal Course', page: 'upsc-postal-courses', fams: ['postal'], sub: 'Printed study material by post.' },
];

export const MODES = [{ id: 'all', label: 'All' }, { id: 'classroom', label: 'Classroom' }, { id: 'online', label: 'LIVE-Online' }];

export const MEDIUMS = [{ id: 'all', label: 'All' }, { id: 'en', label: 'English' }, { id: 'hi', label: 'हिंदी' }];

// shown as New, without "Notify me", though their batch is still ahead: of the four GS courses only the two 11-month ones are Upcoming (user 2026-12-17)
export const NOT_UPCOMING = ['courses-2-year-upsc-course', 'courses-2-year-upsc-online-course'];

/* Handpicked highlights, shown as ordinary course cards. */
export const FEATURED = ['courses-upsc-gs-course', 'courses-upsc-gs-online-course', 'courses-prelims-test-series-powerup', 'courses-prelims-test-series-camp',
  'courses-upsc-module-courses-prelims-current-affairs-programme', 'courses-upsc-module-courses-current-affairs-course'];
// the batch start the featured cards show (user 2026-11-25): 5, 6 and 7 Dec, in the order of FEATURED; the courses' own dates are in course-finder.json
export const FEATURED_START = ['5th December 2026', '6th December 2026', '7th December 2026', '5th December 2026', '6th December 2026', '7th December 2026'];

// the help card beside the category list, and on phones and tablets the same words in the hero (user 2026-12-18)
export const COURSES_HELP = { k: 'Talk to us', t: 'Not sure which course fits?', p: 'Get a free session with our expert counsellor to guide you.', short: 'Talk to us', label: 'Talk to us: a free session with our expert counsellor', cta: 'Talk to a counsellor', talk: 'expert' };
