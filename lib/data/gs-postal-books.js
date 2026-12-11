// The GS postal books page (app/gs-postal-books/page.jsx, components/sections/gs-postal-books-page.jsx and gs-postal-books-info.jsx).
// Ported from the static public/gs-postal-books/ (2026-12-08). Covers on V&R's CDN; every book is sold on Amazon (`asin`).
// `price` is Amazon's price and `mrp` the printed price, in rupees; `estimate: true` marks a price the static page carried as a
// placeholder (not yet checked against Amazon).

const CDN = 'https://vajiramandravi.sgp1.cdn.digitaloceanspaces.com/';

export const GS_BOOKS_PAGE = {
  title: 'GS Postal Books for UPSC Prelims and Mains | Vajiram & Ravi',
  description: 'The Vajiram & Ravi General Studies Yellow Books for UPSC CSE Prelims and Mains: 20 subject books, each with previous years’ questions after every chapter, sold on Amazon.',
  crumbs: [['/', 'Home'], ['/study-materials', 'Study materials'], ['/gs-postal-books', 'GS postal books']],
  heading: 'General Studies postal books',
  lede: 'One Yellow Book for each General Studies subject, written by subject experts for UPSC Prelims and Mains.',
  searchLabel: 'Search books',
  listLabel: 'The books by subject',
  sideTitle: 'Subjects',
  help: { k: 'Talk to us', t: 'Not sure which book to start with?', p: 'Get a free session with our expert counsellor to guide you.', cta: 'Talk to a counsellor' },
  edition: '{y} edition',
  empty: 'No books match your search.',
  clearSearch: 'Clear the search',
  dots: g => `Scroll the ${g} books`,
  dot: (g, i, n) => `Show ${g} books, position ${i} of ${n}`,
  buy: 'Buy on Amazon',
  buyLabel: t => `Buy ${t} on Amazon (opens in a new tab)`,
};

export const amazonHref = asin => `https://www.amazon.in/dp/${asin}`;

export const GS_BOOK_GROUPS = [
  { id: 'history', t: 'History & Culture', sub: 'Ancient, medieval, modern and world history, with Indian art and culture.' },
  { id: 'geography', t: 'Geography', sub: 'The concepts of geography, and the geography of India.' },
  { id: 'polity', t: 'Polity, Governance & IR', sub: 'Indian polity in two books, governance and social justice, government schemes and international relations.' },
  { id: 'economy', t: 'Economy', sub: 'The concepts of economics, and the Indian economy.' },
  { id: 'envsci', t: 'Environment & Science', sub: 'Environment and ecology, and science and technology.' },
  { id: 'society', t: 'Society & Security', sub: 'Indian society and its issues, and internal security.' },
  { id: 'ethics', t: 'Ethics', sub: 'Ethics, with a separate book of case studies.' },
];

export const GS_BOOKS = [
  { group: 'history', title: 'Ancient Indian History', edition: 2027, asin: 'B0G1Y89FLP', cover: `${CDN}Ancient_Indian_History_2027_6ae711b130.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'history', title: 'Medieval Indian History', edition: 2027, asin: 'B0G1Y34BNM', cover: `${CDN}Medieval_Indian_History_2027_7f10496ca1.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'history', title: 'Modern Indian History', edition: 2027, asin: 'B0G1YC73H6', cover: `${CDN}Modern_Indian_History_2027_88116e55d2.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'history', title: 'World History', edition: 2027, asin: 'B0G1YDN2TJ', cover: `${CDN}World_History_2027_3c56a814b4.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'history', title: 'Art & Culture', edition: 2026, asin: 'B0GRNC6YTS', cover: `${CDN}strapi/Art_and_Culture_6e29e79542.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'geography', title: 'Concepts of Geography', edition: 2026, asin: 'B0G1M8HYDH', cover: `${CDN}strapi/Concepts_of_Geography_0e656ecd3d.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'geography', title: 'Indian Geography', edition: 2027, asin: 'B0G1YDNC5X', cover: `${CDN}Indian_Geography_2027_f35e291e8a.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'polity', title: 'Indian Polity I', edition: 2026, asin: 'B0G1Y8M2NS', cover: `${CDN}strapi/Indian_Polity_1_6fd4d7f74d.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'polity', title: 'Indian Polity II', edition: 2027, asin: 'B0G58QR5M2', cover: `${CDN}Indian_Polity_2_2027_74cec5ba40.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'polity', title: 'Governance and Social Justice', edition: 2027, asin: 'B0G1Y9Y4N7', cover: `${CDN}Governance_and_Social_Justice_2027_db72f1ebf1.webp`, price: 350, mrp: 400 },
  { group: 'polity', title: 'Government Schemes', edition: 2026, asin: 'B0G1XZGQ1B', cover: `${CDN}strapi/Government_Schemes_4a87e36ae7.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'polity', title: 'International Relations', edition: 2026, asin: 'B0G1Y8N2DW', cover: `${CDN}strapi/International_Relations_a3c9728299.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'economy', title: 'Concepts of Economy', edition: 2027, asin: 'B0G1Y9YTKT', cover: `${CDN}Concepts_of_Economy_2027_5ad0bbcf26.webp`, price: 350, mrp: 400 },
  { group: 'economy', title: 'Indian Economy', edition: 2027, asin: 'B0G1YCCT1B', cover: `${CDN}Indian_Economy_2027_ccea19801b.webp`, price: 500, mrp: 550 },
  { group: 'envsci', title: 'Environment & Ecology', edition: 2027, asin: 'B0G1YJ2P6Z', cover: `${CDN}Environment_and_Ecology_2027_fc5786bfb9.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'envsci', title: 'Science & Technology', edition: 2026, asin: 'B0G1Y75TJH', cover: `${CDN}strapi/Science_and_Technology_e1932d448e.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'society', title: 'Indian Society and Social Issues', edition: 2027, asin: 'B0G1YDJP3Z', cover: `${CDN}Indian_Society_and_Social_Issues_2027_611fc1ac27.webp`, price: 300, mrp: 350 },
  { group: 'society', title: 'Internal Security', edition: 2027, asin: 'B0GRNL5CNB', cover: `${CDN}Internal_Security_2027_cdc73a5264.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'ethics', title: 'Ethics', edition: 2026, asin: 'B0G1YMXGCS', cover: `${CDN}strapi/Ethics_2bb2ff4cd8.webp`, price: 350, mrp: 400, estimate: true },
  { group: 'ethics', title: 'Ethics Case Studies', edition: 2027, asin: 'B0G58TTXKN', cover: `${CDN}Ethics_Case_Studies_2027_12cf04f978.webp`, price: 300, mrp: 350 },
];

// The official page's closing section, verbatim (vajiramandravi.com/upsc-gs-postal-books/, read 9 Dec 2026; user 2026-12-09, "these section
// is missing … add this too"): the opening paragraph, "Benefits of UPSC General Studies Books", its lead, the seven benefits and the
// closing line. Text marks: **bold**, [text](href). It replaces "What’s in every book", our own six-card rewrite of the same benefits.
export const GS_BOOKS_INSIDE = {
  title: 'Benefits of UPSC General Studies Books',
  // the band's own title, over the first paragraph (ours, user 2026-12-11; the official title now heads the points)
  bandTitle: 'Choosing the Right GS Books',
  // the band paragraph's Read more on phones
  more: 'Read more',
  less: 'Show less',
  // the band's picture (ours, not the official page's): the homepage Resources card's cutout of the books in their postal box
  image: '/assets/img/resources/cutout/gs-postal-books.webp',
  paras: [
    'Selecting the right **General Studies books for UPSC** is paramount to your success. These books serve as foundational resources, providing comprehensive coverage of the extensive syllabus prescribed for the [UPSC Civil Services Examination](https://vajiramandravi.com/upsc-exam/). Our General Studies Books for UPSC not only equip aspirants with essential knowledge on diverse subjects such as History, Geography, Polity, Economy, and Science & Technology but also enhance their analytical and critical thinking skills. A well-curated collection of our General Studies books ensures that aspirants are well-prepared to tackle the rigorous demands of the examination, thereby paving the way for a successful journey in the Civil Services.',
    'UPSC General Studies books equip aspirants with a robust foundation, essential for excelling in one of the toughest competitive exams:',
  ],
  dots: 'Choose a benefit',
  closing: "By choosing Vajiram and Ravi's General Studies Yellow Books for UPSC, you equip yourself with a reliable and comprehensive resource, tailored to help you excel in your [UPSC preparation](https://vajiramandravi.com/upsc-exam/how-to-prepare-for-upsc/) journey.",
  points: [
    // shortened from the official seven, about three lines each in a card (user 2026-12-11, "make the content short", then "we can a 3
    // line content in the card"; were the official titles and paragraphs, verbatim)
    { icon: 'subject', t: 'A book for every subject', d: 'A separate volume for each subject: Polity, Economy, Ancient, Medieval and Modern History, Physical and Indian Geography, and more.' },
    { icon: 'expert', t: 'Written by experts', d: 'Subject matter experts write every book, so each topic is covered in depth, accurately and clearly, the way UPSC expects.' },
    { icon: 'simple', t: 'Easy to follow', d: 'Topics are explained in a simple, step-by-step format that makes even complex subjects easier to understand and remember.' },
    { icon: 'visual', t: 'Diagrams and mind maps', d: 'Diagrams, flowcharts and mind maps break down complex topics, so you understand them faster and can revise a whole chapter in much less time.' },
    { icon: 'pyq', t: 'Previous year questions', d: 'Each chapter ends with past UPSC questions, so you practise as you go and learn the kind of questions the exam asks and how it asks them.' },
    { icon: 'update', t: 'Kept up to date', d: 'The books are revised regularly for the latest policies, themes and changes in the exam pattern, so what you read is current.' },
    { icon: 'exams', t: 'For UPSC and state exams', d: 'Written for the UPSC Civil Services Examination, the books work just as well for state-level public service exams, so one set covers both.' },
  ],
};

