// The index of every page (user 2026-12-09, "make a index page with mobile responsiveness"): the list sent to the client,
// grouped; links are root-relative so the index works on staging and production alike.

export const PAGE_INDEX_PAGE = {
  title: 'All pages | Vajiram & Ravi IAS Institute',
  description: 'Every page of the Vajiram & Ravi website in one list.',
  crumbs: [['/', 'Home'], ['/pages', 'All pages']],
  heading: 'All pages',
  intro: 'Every page of the site in one place, grouped by section.',
  count: (n) => `${n} pages`,
  open: 'Open',
};

export const PAGE_GROUPS = [
  { id: 'main', t: 'Home and courses', pages: [
    { name: 'Home', href: '/', note: 'Confirmed' },
    { name: 'All courses', href: '/courses' },
    { name: 'Course category: GS Foundation', href: '/courses/upsc-general-studies' },
    { name: 'Course detail', href: '/courses/upsc-gs-course', note: 'Minor updates left' },
    { name: 'Upcoming batches', href: '/upcoming-batches' },
  ] },
  { id: 'content', t: 'Content pages', pages: [
    { name: 'Fee structure', href: '/fee-structure' },
    // renamed for the page it opens (user 2026-12-18, "rename disclaimer as Grievance Redressal"); the disclaimer is this page
    { name: 'Grievance Redressal', href: '/grievance-redressal', note: 'Disclaimer sections are dummy content' },
    { name: 'About us', href: '/about' },
    { name: 'FAQ', href: '/faqs' },
    { name: 'Author page', href: '/vajiram-content-team' },
    { name: 'Popup links', href: '/popup-links' },
  ] },
  { id: 'study', t: 'Study materials', pages: [
    { name: 'All study materials', href: '/study-materials' },
    { name: 'Infographics', href: '/upsc-study-materials/infographics' },
    { name: 'Prelims Quick Revision', href: '/upsc-study-materials/prelims-quick-revision' },
    { name: 'Previous papers', href: '/upsc-previous-year-papers' },
    { name: 'GS postal books', href: '/gs-postal-books/' },
  ] },
  { id: 'magazines', t: 'Magazines and PDF library', pages: [
    { name: 'Magazine: Yojana', href: '/upsc-study-materials/yojana-magazine-pdf' },
    { name: 'Magazine: Kurukshetra', href: '/upsc-study-materials/kurukshetra-magazine-pdf' },
    { name: 'Magazine: The Recitals', href: '/upsc-study-materials/monthly-current-affairs-magazine' },
    { name: 'GS Mains Probable', href: '/upsc-study-materials/gs-mains-probable' },
    { name: 'Economic Survey 2024', href: '/upsc-study-materials/economic-survey' },
    { name: 'Newspaper Analysis for UPSC', href: '/upsc-study-materials/analyst-newspaper-analysis' },
  ] },
  { id: 'toppers', t: 'Toppers', pages: [
    { name: 'Toppers: CSE', href: '/toppers/#cse' },
    { name: 'Toppers: IFoS', href: '/toppers/ifos' },
    { name: 'Toppers’ answer sheets', href: '/answer-sheets' },
  ] },
  { id: 'other', t: 'Other', pages: [
    { name: 'Contact us', href: '/contact-us' },
    { name: '404 page', href: '/kevin-course-detail/' },
  ] },
];
