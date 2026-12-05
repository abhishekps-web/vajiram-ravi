// The study-material magazine pages (user 2026-12-05): one template, MagazinePage, for The Recitals, then Yojana and Kurukshetra.
// Each magazine is one entry in MAGAZINES; components only read magazineView(slug). Issues come from the official page
// (vajiramandravi.com/upsc-study-materials/<slug>/, 5 Dec 2026): [month 'YYYY-MM', PDF link, size in MB (read from the file)].
// Covers are public/assets/img/magazines/<cover dir>/<month>.webp (480px, from the official site); a month listed in `noCover`
// has none yet and gets the drawn cover.

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const RECITALS_ISSUES = [
  ['2026-10', 'https://sgp1.digitaloceanspaces.com/vajiramias/the_recitals_monthly_current_affairs_magazine_9d3a89f386.pdf', 29.2],
  ['2026-09', 'https://sgp1.digitaloceanspaces.com/vajiramias/The_Recitals_September_c120d2e239.pdf', 38.2],
  ['2026-08', 'https://sgp1.digitaloceanspaces.com/vajiramias/the_Recital_August_2026_1d736b8d64.pdf', 24.8],
  ['2026-07', 'https://sgp1.digitaloceanspaces.com/vajiramias/Recitals_July2026_fb676a8ae1.pdf', 21.3],
  ['2026-06', 'https://sgp1.digitaloceanspaces.com/vajiramias/Recital_June2026_f87319ee08.pdf', 28.8],
  ['2026-05', 'https://sgp1.digitaloceanspaces.com/vajiramias/Recitals_May_9fcac46786.pdf', 23.3],
  ['2026-04', 'https://sgp1.digitaloceanspaces.com/vajiramias/The_Recitas_April_e5e82849e3.pdf', 19.3],
  ['2026-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_March2026_6ae82ffdc4.pdf', 22.2],
  ['2026-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/RECITALS_Feb_2026_fca0978dbe.pdf', 18.6],
  ['2026-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recital_January_f4b9b3a8c2.pdf', 18.5],
  ['2025-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recital_December_2025_4bf1164161.pdf', 29.7],
  ['2025-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recital_November_2025_041d559513.pdf', 18.9],
  ['2025-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Oct_2025_aadbea55c6.pdf', 21.0],
  ['2025-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_September_c7fe5044de.pdf', 27.5],
  ['2025-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_August2025_07b0a438c3.pdf', 10.2],
  ['2025-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/RECITALS_July_2025_cd862eff73.pdf', 18.2],
  ['2025-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_June_9300a9962b.pdf', 17.5],
  ['2025-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_May_2025_5306dd4976.pdf', 30.2],
  ['2025-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_April_25_merged_178eaa3b94.pdf', 45.2],
  ['2025-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recital_March_2025_1ede07a72c.pdf', 36.2],
  ['2025-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/RECITALS_Cover_page_2025_Feb_d09cab0c17.pdf', 26.7],
  ['2025-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_jan_25_2_aea2e28071_ea91e0f63f.pdf', 9.4],
  ['2024-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Dec_2024_08_01_5b2a8b8dd0.pdf', 31.0],
  ['2024-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recital_Nov_Merged_e9302c4c33.pdf', 6.3],
  ['2024-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_Oct_24_932648bbe6.pdf', 6.1],
  ['2024-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/RECITALS_Sept_c9a7939a4a.pdf', 6.0],
  ['2024-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Aug_240cf94c63.pdf', 11.6],
  ['2024-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Cover_Page_Recitals_merged_dc942de231.pdf', 12.6],
  ['2024-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/June_RECITALS_01_merged_da5977274b.pdf', 10.6],
  ['2024-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_May2024_updated_c8abecc534.pdf', 6.2],
  ['2024-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_April_4af2e15ada.pdf', 6.2],
  ['2024-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_March_24_pdf_65245bb587.pdf', 5.5],
  ['2024-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Feb_2024_final_b731031d67.pdf', 6.1],
  ['2024-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_January_2024_1_cc8aff0999.pdf', 6.2],
  ['2023-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_December_2023_4fb4550db5.pdf', 5.4],
  ['2023-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recital_Nov_2023_1_2c0a8d37f9.pdf', 6.0],
  ['2023-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Oct_2023_9ee1ef0bcc.pdf', 5.2],
  ['2023-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_September_23_8893a2079f.pdf', 15.3],
  ['2023-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Recitals_August_2023_f18d7d693c.pdf', 5.7],
  ['2023-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/recitals_july_2023_merged_0de7efe1fe.pdf', 8.1],
  ['2023-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_June_2023_new_cfadc53d7f.pdf', 6.2],
  ['2023-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_May_2023_new_8645c736a8.pdf', 6.9],
  ['2023-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Vajiram_April_2023_Recitals_f2695f4aca.pdf', 7.1],
  ['2023-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Vajiram_The_Recitals_Current_Affairs_March_2023_0427499f92.pdf', 7.2],
  ['2023-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Feb_2023_13e78148c2.pdf', 8.6],
  ['2023-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_January_2023_119af1e74e.pdf', 7.5],
  ['2022-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_December_2022_Vajiram_IAS_cea40a635f.pdf', 7.8],
  ['2022-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_Nov_2022_2f103e63cf.pdf', 7.8],
  ['2022-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_October_2022_Vajiram_b349a53b79.pdf', 6.7],
  ['2022-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/The_Recitals_September_2022_46840d27c3.pdf', 6.9],
  ['2022-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_august_2022_fa29d9031c.pdf', 9.6],
  ['2022-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_july_2022_c32ece93df.pdf', 4.9],
  ['2022-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_june_2022_6571b58e26.pdf', 17.8],
  ['2022-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_may_2022_77ac6e6acf.pdf', 38.8],
  ['2022-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_april_2022_586808a9c2.pdf', 4.9],
  ['2022-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_march_2022_vajiram_0c9352d601.pdf', 19.2],
  ['2022-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_february_2022_vajiram_3aafa2e23d.pdf', 27.2],
  ['2022-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_january_2022_vajiram_753bd8d545.pdf', 19.0],
  ['2021-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_december_2021_vajiram_01aeae2028.pdf', 3.9],
  ['2021-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_november_2021_vajiram_f7dcaffd0d.pdf', 4.8],
  ['2021-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_october_2021_vajiram_f2b7e49a1f.pdf', 5.7],
  ['2021-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_september_2021_vajiram_fa427ca70e.pdf', 5.1],
  ['2021-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_august_2021_vajiram_a9d2ffce17.pdf', 3.3],
  ['2021-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_july_2021_vajiram_067739354b.pdf', 2.4],
  ['2021-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_june_2021_vajiram_5e58b5a057.pdf', 2.5],
  ['2021-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_may_2021_vajiram_f6a347203f.pdf', 2.0],
  ['2021-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_april_2021_vajiram_a73606726d.pdf', 2.3],
  ['2021-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_march_2021_vajiram_1e28df5cc5.pdf', 3.4],
  ['2021-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_february_2021_vajiram_abff3b4d8a.pdf', 2.5],
  ['2021-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_january_2021_vajiram_a8bedb90c6.pdf', 3.2],
  ['2020-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_december_2020_vajiram_239404ebb1.pdf', 2.4],
  ['2020-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_november_2020_vajiram_e6c567dd41.pdf', 4.1],
  ['2020-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_october_2020_vajiram_c1c3c6ec38.pdf', 4.4],
  ['2020-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_september_2020_vajiram_971601d4d6.pdf', 2.3],
  ['2020-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_august_2020_vajiram_10b08713a3.pdf', 2.1],
  ['2020-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_july_2020_vajiram_bead063c4e.pdf', 3.8],
  ['2020-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_june_2020_vajiram_dd2d555567.pdf', 2.1],
  ['2020-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_may_2020_vajiram_2664e02690.pdf', 2.5],
  ['2020-04', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_april_2020_vajiram_d0f2962f64.pdf', 1.9],
  ['2020-03', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_march_2020_vajiram_51d7d68675.pdf', 1.9],
  ['2020-02', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_february_2020_vajiram_8da73d5a88.pdf', 2.7],
  ['2020-01', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_january_2020_vajiram_c5f6d59e05.pdf', 3.0],
  ['2019-12', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_december_2019_vajiram_a96764417b.pdf', 2.8],
  ['2019-11', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_november_2019_3e1cf02c9a.pdf', 2.6],
  ['2019-10', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_october_2019_5e51fdc8c8.pdf', 1.8],
  ['2019-09', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/September_2019_The_Recitals_e8c40d59d9.pdf', 1.4],
  ['2019-08', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_august_2019_7b3742c728.pdf', 1.3],
  ['2019-07', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_july_2019_f413152195.pdf', 1.6],
  ['2019-06', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_june_2019_49a6a61e8d.pdf', 1.4],
  ['2019-05', 'https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/the_recitals_may_2019_c9ae17f549.pdf', 1.5],];

const OFFICIAL = 'https://vajiramandravi.com/upsc-study-materials/';

export const MAGAZINE_PAGE = {
  home: 'Home',
  crumb: 'Study materials',
  back: { label: 'Back', href: '/' },
  latest: 'Latest issue',
  published: 'Published',
  // one action per issue: the PDF host serves the files inline and cross-origin, where a link's `download` is ignored, so a
  // separate "Download" button would open the same viewer as "Read". Bring it back once the host sends Content-Disposition: attachment.
  read: (month) => `Read the ${month} issue`,
  pdf: 'PDF',
  newTab: 'opens in a new tab',
  years: 'Issues by year',
  latestTag: 'Latest',
  more: 'Read more',
  less: 'Show less',
};

export const MAGAZINES = {
  'monthly-current-affairs-magazine': {
    name: 'The Recitals',
    covers: 'recitals',
    noCover: ['2024-09'],
    meta: {
      title: 'Monthly Current Affairs Magazine for UPSC: The Recitals | Vajiram & Ravi IAS Institute',
      description: 'The Recitals, Vajiram & Ravi’s monthly current affairs magazine for UPSC: every issue since May 2019, free to read and download as a PDF.',
    },
    h1: ['Monthly Current Affairs Magazine for UPSC', 'The Recitals'],
    lede: 'The month’s current affairs, written as Prelims and Mains questions. A new issue every month, free to read and download, with no sign-in.',
    // the official page's two paragraphs, verbatim (the content team's), in the hero as the client artifact has them, the first two
    // lines shown and the rest behind Read more (the team's Figma hero; user 2026-12-05, "follow this exact IA")
    intro: [
        'A UPSC monthly current affairs magazine is an important resource for UPSC CSE aspirants, as it helps them to remain updated with national and international developments while also deepening their understanding of social, political, and economic issues shaping India and the world. Vajiram & Ravi, one of the most reputed institutions for UPSC preparation, has introduced an innovative monthly current affairs magazine called “The Recitals.” Unlike traditional compilations, this magazine focuses on not just providing information but presenting current affairs through a question-and-answer (Q&A) format, which directly links preparation to the demands of the Prelims, Mains, and Interview stages of the UPSC exam. Every issue of The Recitals extensively covers Politics, Economy, Social Issues, Science & Technology, Environment, History, Geography, Culture, and Heritage in a systematic manner, offering aspirants comprehensive coverage for effective exam readiness.',
        'The Recitals position is designed to serve as a mentor in itself. It emphasizes analysis over rote facts, helping students grasp the underlying dynamics of each issue and thereby making them capable of producing structured and thoughtful answers in the exam. This makes The Recitals more than just a reading resource; it transforms into a tool for practice, revision, and mastery.',
    ],
    latestPublished: '2026-11-16',
    strip: [['Issues so far', '{n}'], ['Prelims MCQs a year', '600+'], ['Mains answers a year', '600+']],
    issues: RECITALS_ISSUES,
    archive: {
      title: 'Every issue since May 2019',
      lead: null,   // none: the title, the hero figure and the covers say it (critic 2026-12-05); without it the first covers show on the first screen
    },
    inside: {
      title: 'What’s inside an issue',
      lead: 'Five sections, in the same order every month. Each one serves a stage of the exam.',
      icons: ['article', 'pen', 'mcq', 'bridge', 'scales'],   // feature article, Mains answers, Prelims MCQs, Bridging gaps, the Ethics case   // the course page's Who it's for panel
      items: [
        ['Feature article', 'Two or three of the month’s big issues in depth: background, stakes and the arguments on each side, for the Essay and GS Mains.'],
        ['Mains Q&A', 'Analytical answers to the month’s questions, structured the way UPSC expects, each with an “Extra Mile” block for the angle most answers miss.'],
        ['Prelims Q&A', 'UPSC-standard multiple-choice questions on the month’s news, each with a worked explanation.'],
        ['Bridging gaps', 'What doesn’t fit a question: new schemes, index rankings, committee reports and appointments, in short entries.'],
        ['Case study', 'A real administrative dilemma for GS Paper 4 (Ethics), with the stakeholders mapped and a worked answer.'],
      ],
    },
    use: {
      title: 'How to use each issue',
      lead: 'Three passes in the month after it comes out, rather than one read on the day.',
      items: [
        ['Pass 1 · the first week', 'Read it through, pen down', 'One sitting, about 90 minutes, no notes. Mark only what you didn’t know existed: those are your real gaps.'],
        ['Pass 2 · week three', 'Attempt the Prelims Q&A cold', 'Closed book, about a minute a question. Then read the explanations for what you got wrong or guessed, and keep them on one error sheet.'],
        ['Pass 3 · before the next issue', 'File the Mains notes', 'Reduce the Mains Q&A, Bridging gaps and the case study to one page per GS paper, and file it under its syllabus heading.'],
      ],
      // the artifact's time budget, under the passes
      budget: { label: 'Time budget', text: 'About three and a half hours per issue, over the month it covers: 90 minutes for the first read, 45 for the Prelims pass and an hour for the notes. Twelve issues come to about 42 hours a year, and leave you with twelve one-page notes instead of twelve unread PDFs.' },
    },
    // Why monthly (the client artifact 9soKXEEPHSmZGgv66aMChA, #why "A month's compilation beats a month of scrolling"; user
    // 2026-12-05, "follow this exact IA"): its four paragraphs (punctuation in the site's style) and four figures, in the photo split
    why: {
      title: 'A month’s compilation beats a month of scrolling',
      photo: { src: '/assets/img/photos/why-4-study-material.webp', w: 1536, h: 1024, pos: '30% 50%', alt: 'UPSC study material, a marked answer sheet and a revision notebook on a desk' },
      body: [
        'Current affairs touches more than half the General Studies syllabus and appears in all three stages of the exam. Access to news is not the problem: every aspirant has more of it than they can read. The problem is that daily reading leaves nothing behind. You read six articles on a Monday, and by the next Monday you can name two of them.',
        'A monthly compilation fixes the unit of revision: one file, one sitting, one month of the syllabus, something you can re-read in an hour in March and again in April. It also filters the news that mattered for the exam from the news that only mattered that week.',
        'The Recitals goes a step further by changing the format. Most compilations hand you summaries and leave the conversion to exam form to you. This one arrives already converted: MCQs for Prelims, structured answers for Mains, dilemmas for Ethics, feature articles for the Essay paper, and several perspectives on each issue to carry into the interview.',
        'Over a year it compounds: twelve issues give you about 600 Prelims questions and 600 Mains answers on the year’s news. And it prevents the February panic. Aspirants who skip monthly consolidation face a 400-page compilation they have never opened; those who keep up spend February revising something familiar.',
      ],
      // label then figure, each label one line (the hero strip's style)
      figures: [
        ['50%+', ['Of the syllabus is current affairs']],
        ['1 hour', ['To re-read a month']],
        ['12 files', ['For a whole year']],
        ['0 gaps', ['Since May 2019']],
      ],
      figuresLabel: 'Why a monthly issue works',
      browse: 'Browse all issues',
    },
    related: {
      title: 'Read alongside The Recitals',
      lead: 'Three more free collections: the rural examples Mains answers need, and two for the last weeks before each paper.',
      // the homepage's Free resources cards (components/sections/home/resources.jsx), each its photo-object, tag, title, line and
      // action; the official pages open in a new tab until ours exist (Yojana has no resource image yet)
      items: [
        { title: 'Kurukshetra summary', tab: 'Monthly', desc: 'Rural development, agriculture and panchayats, summarised each month: the rural examples GS 2 and GS 3 answers need.', action: 'See the summaries', href: `${OFFICIAL}kurukshetra-magazine-pdf/`, image: { src: '/assets/img/resources/kurukshetra.webp', w: 800, h: 666 } },
        { title: 'Prelims quick revision', tab: 'Before Prelims', desc: 'Condensed revision booklets for the last six weeks before Prelims, when you need compression, not fresh reading.', action: 'See the booklets', href: `${OFFICIAL}prelims-quick-revision/`, image: { src: '/assets/img/resources/quick-revision.webp', w: 800, h: 716 } },
        { title: 'GS Mains probable', tab: 'Before Mains', desc: 'Probable Mains questions on the year’s themes, with structure hints, to test the notes you filed from each issue.', action: 'See the questions', href: `${OFFICIAL}gs-mains-probable/`, image: { src: '/assets/img/resources/previous-year-papers.webp', w: 640, h: 595 } },
      ],
    },
    faq: {
      title: 'Questions about The Recitals',
      // one line under the title, as the homepage FAQ's intro (user 2026-12-05, "the subheading needs work aligning with the heading")
      lead: 'What it covers, what it costs and where to start, answered.',
      items: [
        { q: 'Which monthly current affairs magazine is best for UPSC?', a: 'The one you will actually finish every month. A useful magazine has the news already turned into exam form, comes out on a fixed monthly rhythm, and is short enough to read in one sitting. Whichever you choose, read one magazine every month rather than three occasionally.' },
        { q: 'Whose current affairs magazine is best for UPSC?', a: 'Most institutes publish one, and the facts overlap. The difference is format. The Recitals is written by Vajiram & Ravi’s current affairs faculty as questions and answers, so each issue doubles as practice: Prelims MCQs with explanations, Mains answers with an “Extra Mile” block, and a GS Paper 4 case study.' },
        { q: 'Which monthly magazine should I read for UPSC?', a: 'For current affairs, one monthly compilation is enough. Alongside it, read the monthly Yojana and Kurukshetra summaries: they carry the government’s own framing of schemes and rural policy, which Mains examples draw on.' },
        { q: 'What are the benefits of reading a monthly current affairs magazine?', a: 'It saves time, gives exam-focused coverage, organises current affairs systematically and helps with answer writing. A monthly issue is one file you can re-read months later, instead of daily notes you never revisit.' },
        { q: 'Does the current affairs magazine cover all subjects?', a: 'Yes. Every issue covers Polity and Governance, Economy, International Relations, Environment and Ecology, Science and Technology, Social Issues, Geography, and History, Art and Culture, plus a GS Paper 4 case study.' },
        { q: 'Is The Recitals free? Do I have to sign in?', a: 'It is free, and there is no sign-in. Every issue on this page opens in your browser and downloads as a PDF without an account, an email address or a phone number.' },
        { q: 'Which issues should I read for the 2027 attempt?', a: 'For Prelims, the twelve issues covering the year before the paper, read again in the final six weeks. For Mains, go back about eighteen months, since Mains questions sit on longer-running themes.' },
        { q: 'Can I read an issue without downloading it?', a: 'Yes. Each issue opens in your browser’s PDF viewer, in a new tab. Save it from there if you want it offline.' },
      ],
    },
  },
};

const label = (k) => { const [y, m] = k.split('-'); return `${MONTHS[+m - 1]} ${y}`; };
const fmtDate = (d) => { const [y, m, day] = d.split('-'); return `${+day} ${MONTHS[+m - 1].slice(0, 3)} ${y}`; };
const fill = (s, n) => s.replace('{n}', n);

export function magazineView(slug) {
  const m = MAGAZINES[slug];
  if (!m) return null;
  const no = new Set(m.noCover || []);
  const issues = m.issues.map(([key, pdf, mb]) => ({
    key, pdf, mb, label: label(key), year: key.slice(0, 4),
    cover: no.has(key) ? null : `/assets/img/magazines/${m.covers}/${key}.webp`,
  }));
  const n = issues.length;
  const years = [...new Set(issues.map((i) => i.year))];
  return {
    ...m, slug, issues, years, latest: issues[0],
    published: m.latestPublished ? fmtDate(m.latestPublished) : null,
    strip: m.strip.map(([k, v]) => [k, fill(v, n)]),
    archive: { ...m.archive, lead: m.archive.lead && fill(m.archive.lead, n) },
  };
}

export const magazineSlugs = () => Object.keys(MAGAZINES);
