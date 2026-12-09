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
  edition: '{y} edition',
  onAmazon: 'On Amazon',
  empty: 'No books match your search.',
  clearSearch: 'Clear the search',
  dots: g => `Scroll the ${g} books`,
  dot: (g, i, n) => `Show ${g} books, position ${i} of ${n}`,
  add: 'Add to cart',
  added: 'Added',
  remove: 'Remove',
  addLabel: t => `Add ${t} to your cart`,
  inLabel: t => `${t} is in your cart. Remove it`,
  cart: {
    title: 'Your cart',
    empty: 'Add books to buy them together on Amazon.',
    subtotal: 'Subtotal',
    go: 'Buy on Amazon',
    note: 'Opens your Amazon cart with these books, to confirm and pay there.',
    removeLabel: t => `Remove ${t} from your cart`,
    books: n => `${n} book${n === 1 ? '' : 's'}`,
    inCart: n => `${n} book${n === 1 ? '' : 's'} in your cart`,
    view: 'View cart',
    close: 'Close the cart',
    live: (t, on, n, sum) => `${t} ${on ? 'added to' : 'removed from'} your cart. ${n} book${n === 1 ? '' : 's'}, ${sum}.`,
  },
  storageKey: 'gsbCart',
};

export const amazonHref = asin => `https://www.amazon.in/dp/${asin}`;
export const amazonCartHref = asins => `https://www.amazon.in/gp/aws/cart/add.html?${asins.map((a, i) => `ASIN.${i + 1}=${a}&Quantity.${i + 1}=1`).join('&')}`;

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
  paras: [
    'Selecting the right **General Studies books for UPSC** is paramount to your success. These books serve as foundational resources, providing comprehensive coverage of the extensive syllabus prescribed for the [UPSC Civil Services Examination](https://vajiramandravi.com/upsc-exam/). Our General Studies Books for UPSC not only equip aspirants with essential knowledge on diverse subjects such as History, Geography, Polity, Economy, and Science & Technology but also enhance their analytical and critical thinking skills. A well-curated collection of our General Studies books ensures that aspirants are well-prepared to tackle the rigorous demands of the examination, thereby paving the way for a successful journey in the Civil Services.',
    'UPSC General Studies books equip aspirants with a robust foundation, essential for excelling in one of the toughest competitive exams:',
  ],
  closing: "By choosing Vajiram and Ravi's General Studies Yellow Books for UPSC, you equip yourself with a reliable and comprehensive resource, tailored to help you excel in your [UPSC preparation](https://vajiramandravi.com/upsc-exam/how-to-prepare-for-upsc/) journey.",
  dots: 'Choose a benefit',
  points: [
    { icon: 'subject', t: 'Dedicated Books for Each Subject', d: 'Our General Studies Yellow Books for UPSC include individual volumes for each crucial subject, such as Geography (Physical and Indian), Polity, Economics, History (Ancient, Medieval, Modern, Post-Independence), Environment, and Science & Technology, ensuring comprehensive coverage.' },
    { icon: 'expert', t: 'Expertly Created Content', d: 'Each book is meticulously crafted by subject matter experts, ensuring that every topic is covered in-depth with accuracy and clarity.' },
    { icon: 'simple', t: 'Simplified Learning', d: 'Topics are presented in a simplified format to facilitate better retention and understanding, making complex subjects more accessible.' },
    { icon: 'visual', t: 'Visual Aids', d: 'Complex topics are elucidated using diagrams and mind maps, enhancing comprehension and making revision easier.' },
    { icon: 'pyq', t: 'Practice with PYQs', d: 'The inclusion of previous year questions at the end of each chapter helps students practice and understand the type of questions asked in the exams.' },
    { icon: 'update', t: 'Regular Updates', d: 'The books are regularly updated to reflect the latest changes in themes, policies, and examination patterns, ensuring that students have the most current information.' },
    { icon: 'exams', t: 'Versatility', d: 'The books are designed to cater to the requirements of both UPSC Civil Services Examination and state-level examinations, providing versatile study material.' },
  ],
};

