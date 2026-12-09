// Toppers' answer sheets (/answer-sheets): the page's copy, its filters, the "why" points and the FAQ.
// The toppers and their booklets are answer-sheets.json, taken from the answer-sheets page draft on 2 Dec 2026. Every PDF is on the
// institute's own CDN. Left out of the draft's 279 links: 2 that opened the same PDF as another of the topper's links, and 4 whose
// file is another rank holder's copy (Sophia Siddiqui GS 3, Basavaraj M Patil GS 3 and Ethics, Chaitanya Awasthi GS 3): to be fixed at the source.
import DATA from './answer-sheets.json';

export const SHEET_TOPPERS = DATA.toppers.filter(t => t.sheets.length > 0).sort((a, b) => a.r - b.r);
export const SHEET_EXAMS = DATA.exams.map(({ id, label, exam }) => ({ id, label, exam }));

const COPIES = SHEET_TOPPERS.reduce((n, t) => n + t.sheets.length, 0);
const RANKERS = SHEET_TOPPERS.length;

export const SHEETS_PAGE = {
  title: "UPSC Toppers' Answer Sheets: Mains Copies of Our Rank Holders | Vajiram & Ravi",
  description: `${COPIES} handwritten Mains answer sheets from ${RANKERS} Vajiram & Ravi rank holders, CSE 2021 to 2025 and IFoS 2024, with the evaluator's marks. Every copy opens as a free PDF.`,
  url: 'https://vajiramandravi.com/upsc-ias-toppers-copy-and-answer-sheets/',
  crumbs: [['/', 'Home'], ['/toppers', 'Toppers'], ['/answer-sheets', 'Answer sheets']],
  heading: "Toppers' answer sheets",
  lede: "Handwritten Mains copies from our rank holders, with the evaluator's marks. Free to open, no sign-up.",
  search: 'Search by name or AIR',
  exam: 'Exam',
  paper: 'Paper',
  noun: ['topper', 'toppers'],
  // the count reads in papers, not copies (user 2026-12-05, "instead of copy use papers"): the card tray, the result line and each exam's line
  copy: ['paper', 'papers'],
  showing: 'Showing',
  featured: 'Start with the AIR 1 copies',
  catalogue: "Toppers' answer sheets by exam",
  none: 'No toppers match your search or filters.',
  clear: 'Clear filters',
  open: (paper, name) => `${paper}: ${name}'s answer sheet (PDF, opens in a new tab)`,
  // the folder card's button (user 2026-12-05)
  folder: 'Open folder',
  // the miniature question papers in each folder (decorative): the exam's Mains paper, the paper's name, time and marks (each UPSC CSE Mains
  // Essay and GS paper is 3 hours, 250 marks), a section heading; a folder with fewer than three papers fills in with answer booklets
  sheet: {
    title: exam => `UPSC ${exam} Mains`,
    papers: { Essay: 'Essay', 'GS 1': 'General Studies Paper I', 'GS 2': 'General Studies Paper II', 'GS 3': 'General Studies Paper III', 'GS 4': 'General Studies Paper IV' },
    booklet: 'Answer Booklet',
    time: 'Time: 3 Hours',
    marks: 'Maximum Marks: 250',
    section: 'Section A',
  },
  allTitle: (name, r) => `${name} · AIR ${r}`,
  close: 'Close',
};

export const PAPERS = [
  { id: 'all', label: 'All' },
  { id: 'Essay', label: 'Essay' },
  { id: 'GS 1', label: 'GS 1' },
  { id: 'GS 2', label: 'GS 2' },
  { id: 'GS 3', label: 'GS 3' },
  { id: 'GS 4', label: 'GS 4 · Ethics' },
];

// a topper card shows each copy as a file tile, papers in this order (the tile's title); a paper's only copy is `single`
export const SHEET_PAPERS = [['Essay', 'Essay'], ['GS 1', 'GS 1'], ['GS 2', 'GS 2'], ['GS 3', 'GS 3'], ['GS 4', 'Ethics']];
export const SHEET_SINGLE = 'PDF copy';

export const EXAM_FILTER = [{ id: 'all', label: 'All' }, ...SHEET_EXAMS.map(e => ({ id: e.id, label: e.label }))];

export const SHEETS_WHY = {
  title: "What a topper's copy teaches that notes can't",
  intro: 'These booklets were written in real test conditions: timed, under pressure, and checked by the faculty who evaluate thousands of Mains copies every year.',
  // the homepage's reason cards (components/ui/reason-cards.jsx): t the title, d the text, icon a key of SHEET_ICONS in answer-sheets-info.jsx
  points: [
    { t: 'Structure under the clock', d: 'Each answer had 7 to 10 minutes. See how toppers read the directive word, budget space for the introduction, and still land a conclusion every time.', icon: 'clock' },
    { t: 'Presentation that scores', d: 'Underlined keywords, side headings, maps, flowcharts and diagrams: see where a visual replaces a paragraph and earns marks faster.', icon: 'diagram' },
    { t: 'Honest, evaluated pages', d: 'The evaluator’s remarks and scores are visible, mistakes included. Compare a checked copy with your own tests to find what to fix next.', icon: 'checked' },
  ],
  dots: 'Choose a reason',
};

export const SHEETS_FAQ = {
  title: 'Frequently asked questions',
  intro: 'Still unsure how to use these? A counsellor can help, with no pressure to enroll.',
  items: [
    { q: 'Are these real answer sheets?', a: "Yes. Every PDF is a scanned, handwritten Mains test copy written by a Vajiram & Ravi student who went on to secure a rank in that year's Civil Services or Indian Forest Service examination, including AIR 1 copies from CSE 2024, CSE 2021 and IFoS 2024. They come from our Mains programmes, such as Sure Shot, VTS Focused and the Essay and Ethics programmes, with the evaluator's marks." },
    { q: 'Is the download free? Do I need to sign up?', a: 'It is free. Every booklet opens as a PDF: no login, no phone number, no form.' },
    { q: 'Which papers and years are covered?', a: `Essay and General Studies Papers 1 to 4 (GS 4 is the Ethics paper), from CSE 2021, 2022, 2024 and 2025, plus the 2024 Indian Forest Service (IFoS) toppers: ${COPIES} copies from ${RANKERS} rank holders in all.` },
    { q: "How should I use a topper's copy?", a: "Don't memorise answers: study the craft. Notice how the topper reads the directive word, how much time the introduction gets, where diagrams, maps and flowcharts replace paragraphs, and how every answer closes. Then write your own test under the same time pressure and compare." },
  ],
};
