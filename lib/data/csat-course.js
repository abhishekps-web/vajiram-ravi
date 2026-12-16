// The CSAT course pages in the GS course page's layout (user 2026-12-16, "use this as the base and create a new page for the CSAT
// Classroom Course For UPSC 2027"), published as v2 for review (CSAT_V2 in course-details.js): /courses/upsc-csat-course-v2 and, the fee card switches between the two in place, its LIVE-Online
// version /courses/upsc-csat-online-course-v2. Every fact is from the official pages (vajiramandravi.com/courses/upsc-csat-course/ and
// /upsc-csat-online-course/, read 2026-12-16), condensed; fee, start, duration and class time come from course-finder.json.
// No Yellow Books and no month-by-month or phase structure (the user's condition): the official course has neither.
const MODES = {
  classroom: { title: 'CSAT Classroom Course for UPSC 2027', name: 'CSAT Classroom Course' },
  online: { title: 'CSAT LIVE-Online Course for UPSC 2027', name: 'CSAT LIVE-Online Course' },
};

const LINE = 'The full CSAT syllabus for Prelims Paper II, with regular practice and five full-length tests.';

const overview = {
  title: ['A reliable framework', 'for Prelims Paper II'],
  lead: 'The CSAT course helps you prepare for Prelims Paper II more effectively and efficiently. Its main aim is to give your preparation a reliable framework, for comprehensive knowledge and for putting it into practice.',
  pillars: [
    ['Designed around the UPSC syllabus', 'Classes follow the UPSC CSE syllabus for CSAT, from the fundamentals to the difficult concepts.'],
    ['Techniques you practise, not just hear', 'You learn expertise, techniques and methods built up over years, and practise them in class and at home.'],
    ['Time to learn at a steady pace', 'The course runs for 3.5 months, with a 2-hour class three days a week: enough time to cover the syllabus properly.'],
  ],
};

const included = {
  title: 'What’s included',
  label: 'What’s included',
  tabs: [
    { id: 'teaching', label: 'Classes', items: [
      ['3.5', 'months', 'Course duration', 'Plenty of time to learn at a pace that covers the syllabus effectively.'],
      ['3', 'days a week', 'Regular classes', 'Classes three days a week, for consistent preparation and steady progress.'],
      ['2', 'hours', 'Every class', 'Each class runs for two hours.'],
    ] },
    { id: 'tests', label: 'Practice & tests', items: [
      ['5', 'tests', 'CSAT full-length tests', 'Full-length mock tests to evaluate your performance and improve your accuracy.'],
      ['Topic', 'by topic', 'Regular assessments', 'Assessments to practise each topic, clear up lingering questions and confirm you have understood it.'],
      ['Basics', 'to exam level', 'Study material', 'Material that covers the fundamentals and gives you enough practice problems to walk into the exam with confidence.'],
    ] },
  ],
};

const method = (online) => ({
  title: `How will the ${MODES[online ? 'online' : 'classroom'].name} help you?`,
  lead: online
    ? 'The course builds clear concepts, quicker learning and the skills and strategies the paper needs. Classes are streamed live, so you can join from home and ask questions in real time.'
    : 'The course builds clear concepts, quicker learning and the skills and strategies the paper needs.',
  items: [
    ['', 'The full syllabus, completed', 'It helps you complete the whole CSAT curriculum efficiently and effectively.'],
    ['', 'Your strengths and weaknesses', 'It helps you identify what you are already good at and what still needs work.'],
    ['', 'Basic to difficult, with clarity', 'It helps you develop both the basic and the difficult concepts with clarity.'],
    ['', 'Methods that are tried and true', 'Classes give you tactics collected over many years by the subject experts.'],
    ['', 'A higher level of preparation', 'It raises your level of preparation, so you are more likely to qualify the CSAT paper and, with it, Prelims 2027.'],
    ['', 'More confidence for Prelims', 'You feel more confident and better prepared for the UPSC CSE Prelims 2027.'],
  ],
});

const fit = (online) => ({
  title: 'Who it’s for',
  lead: `For aspirants who want to qualify Prelims and move on to Mains in UPSC 2027${online ? ', including those who cannot attend classes in Delhi' : ''}.`,
  items: [
    ['calendar', 'Finish on schedule', 'You want to manage your CSAT preparation and complete it on time.'],
    ['pillars', 'Cover the fundamentals', 'You want to cover all the fundamentals in the curriculum, completely.'],
    ['bulb', 'Learn the shortcuts', 'You want to understand the approaches and shortcuts experts have compiled over many years.'],
    ['target', 'Qualify the paper', 'You want to learn how to answer enough questions to qualify the CSAT paper.'],
    ['minus', 'Lose fewer marks', 'You want to cut the negative marks that wrong answers cost you.'],
    ['clock', 'Answer more in the time', 'You want to answer as many questions as you can within the time limit.'],
    ['shield', 'Tell safe from risky', 'You want to know which questions are safer to answer and which are risky.'],
    ['choose', 'Eliminate wrong choices', 'You want a method for ruling out choices that keeps your answers accurate.'],
  ],
});

const why = {
  title: 'Why choose this course',
  lead: 'Most aspirants give 80% of their time to General Studies and put CSAT off. But with less than 33% in CSAT, your General Studies Paper I score counts for nothing, even a strong 120 out of 200. These are the usual problems, and what the course does about each.',
  items: [
    ['CSAT is not left to the end', 'Aspirants put General Studies Paper I first, then fail CSAT and miss the Prelims selection list. Here CSAT has its own classes, three days a week.', 'calendar'],
    ['The syllabus, properly understood', 'A poor understanding of the CSAT syllabus leads to inadequate preparation. The classes cover the full curriculum.', 'syllabus'],
    ['A qualifying paper, taken seriously', 'Aspirants treat it casually because it only has to be qualified, and realise too late. Regular assessments show you where you stand.', 'answer'],
    ['The skills the paper needs', 'Many aspirants do not have the skills and shortcuts to attempt it effectively. The classes teach them, and you practise them.', 'bulb'],
  ],
};

// Classroom beside LIVE-Online, one table (the GS pages compare two programmes under two tabs). Only what differs.
const compare = {
  title: 'Classroom or LIVE-Online',
  lead: 'The same course, syllabus and fee. This is what actually differs, so you can tell which one is yours.',
  rows: { where: 'Where you attend', who: 'Who it suits', doubts: 'How you ask questions' },
  label: 'The two ways to attend',
  cols: {
    classroom: { where: 'In a classroom in New Delhi.', who: 'Aspirants who prefer offline learning and the routine of a classroom.', doubts: 'Face to face, with your doubts resolved in class.' },
    online: { where: 'From home, in a virtual classroom.', who: 'Aspirants who cannot attend classes in Delhi.', doubts: 'In real time, during the live class.' },
  },
};

const faq = (online) => [
  { id: 'course', tab: 'The course', items: [
    { q: 'When does the CSAT course start, and how long is it?', a: `The ${online ? 'LIVE-Online' : 'classroom'} batch starts on {start} and runs for 3.5 months, which leaves time to cover the syllabus with proper practice and revision.` },
    { q: 'Is the course suitable for beginners?', a: 'Yes. It suits both beginners and experienced aspirants: it covers basic to advanced concepts, along with shortcuts and problem-solving techniques.' },
    { q: 'What skills does the course develop?', a: 'Logical reasoning, comprehension, decision-making and time management, the skills you need to qualify the CSAT paper.' },
    online
      ? { q: 'What are the benefits of LIVE classes?', a: 'You attend from home, interact with the faculty in real time, and keep the discipline of a fixed class schedule.' }
      : { q: 'Who is the classroom course best for?', a: 'Aspirants who prefer learning offline, want personal guidance from the faculty, and do better in a disciplined, competitive classroom.' },
    online
      ? { q: 'Can I take this course in a classroom instead?', a: 'Yes. The same course runs as a classroom batch in New Delhi at {otherFee}, with face-to-face interaction and doubts resolved in class.' }
      : { q: 'Can I take this course online instead?', a: 'Yes. The same course runs as a LIVE-Online batch at {otherFee}. Classes are streamed live, and you can ask questions in real time from home.' },
  ] },
  { id: 'classes', tab: 'Classes & tests', items: [
    { q: 'What are the class timings?', a: `Classes run from {time}, three days a week, for two hours each, ${online ? 'live online with real-time interaction with the faculty' : 'in the classroom'}.` },
    { q: 'Does the course include practice and tests?', a: 'Yes. You get topic-wise practice, regular assessments and 5 full-length mock tests to evaluate your performance and improve your accuracy.' },
    { q: 'Is study material included?', a: 'Yes. The study material covers the fundamentals of the syllabus, with enough practice problems to prepare you for the exam.' },
    { q: 'Why does CSAT matter if it is only a qualifying paper?', a: 'You need at least 33% in CSAT (Prelims Paper II). Without it you are out of Prelims, whatever your General Studies score.' },
  ] },
  { id: 'fee', tab: 'Fee & admission', items: [
    { q: 'What is the CSAT course fee?', a: '{fee} inclusive of GST, the same in the classroom and LIVE-Online.' },
    { q: 'Can I take CSAT together with General Studies?', a: 'Yes. The General Studies classroom programme has a GS + CSAT plan at {gsCsatFee} inclusive of GST. If you only need CSAT, take this course.' },
    { q: 'How do I enroll, and what documents do I need?', a: 'Fill in the admission form and upload a clear passport-size photo, your ID proof, and the PAN card of the aspirant or a parent. Then pay the fee.' },
    { q: 'How can I pay?', a: 'By net banking (preferred), credit card, debit card, UPI or demand draft, online or offline. If you pay online, check your bank’s transaction limit first.' },
  ] },
];

// The syllabus as V&R's CSAT syllabus document lists it (the reader's pages 1-3), its seven lines in five groups.
const CONTENT = [
  ['Comprehension and communication', ['Comprehension', 'Interpersonal skills, including communication skills']],
  ['Reasoning and mental ability', ['Logical reasoning', 'Analytical ability', 'General mental ability']],
  ['Decision-making', ['Decision-making', 'Problem-solving']],
  ['Basic numeracy (Class 10 level)', ['Numbers and their relations', 'Orders of magnitude']],
  ['Data interpretation (Class 10 level)', ['Charts, graphs and tables', 'Data sufficiency']],
  ['Tests', ['Regular assessments', '5 CSAT full-length tests']],
];

// How we compare (#vs): against preparing alone. The official page says how most aspirants handle CSAT; it says nothing about other
// institutes, so nothing is claimed about them.
const vs = {
  title: 'How we compare',
  caption: 'This course compared with preparing for CSAT on your own',
  us: ['With us', 'CSAT course'],
  them: ['Without a course', 'Preparing on your own'],
  rows: [
    ['Time for CSAT', 'Three classes a week, two hours each, for 3.5 months.', 'Whatever is left after General Studies, which takes about 80% of most aspirants’ time.'],
    ['Tests', 'Regular assessments on each topic and 5 full-length tests.', 'You find, time and check your own mock tests.'],
    ['Doubts', 'Ask the faculty in class and get an answer there.', 'Work it out alone, or search for an explanation.'],
    ['Shortcuts', 'Approaches and shortcuts experts have compiled over many years.', 'Found by trial and error as you practise.'],
    ['Practice material', 'Study material from the fundamentals up, with enough problems to practise.', 'Put together from different books and websites.'],
  ],
};

// See the paper first (#reader): Vajiram & Ravi's own CSAT syllabus document (p01-p03) and the first nine pages of UPSC's 2026 CSAT
// paper, Set A, as hosted on vajiramandravi.com/upsc-previous-year-papers/ (p04-p12). No sample of the course's own study material is public:
// when the client sends one, replace the pages and the name.
const reader = {
  title: 'See the paper first',
  name: 'UPSC CSAT: syllabus and 2026 question paper',
  file: 'vajiram-ravi-upsc-csat-syllabus-and-2026-paper',
  alt: 'UPSC CSAT syllabus and 2026 question paper, page',
  pages: Array.from({ length: 12 }, (_, i) => `/assets/img/sample-reader/csat/p${String(i + 1).padStart(2, '0')}.webp`),
};

// Reviews (#reviews): PLACEHOLDERS, marked as samples on the page on purpose. No CSAT student review is published anywhere, so none is
// written here. Replace each with [stars, text, name, mode, batch year]; the bars and the hero's rating are placeholders too.
const sample = (n, stars, about) => [stars, `Sample text, to be replaced. A CSAT student’s own words about ${about} go here.`, `Student name ${n}`, 'Classroom', '2027'];
const reviewItems = [sample(1, 5, 'the classes'), sample(2, 5, 'the practice and tests'), sample(3, 4, 'getting doubts answered'), sample(4, 4, 'the study material')];
const reviews = { title: ['What students ', 'of this course', ' say'], bars: [[5, 78], [4, 16], [3, 4], [2, 1], [1, 1]], items: reviewItems, all: reviewItems };

export const CSAT_COURSE = {
  modes: MODES,
  compare,
  faq,
  view: (online) => ({
    title: MODES[online ? 'online' : 'classroom'].title,
    leadWide: true, // the Fee and Classroom or LIVE-Online leads on one line (user 2026-12-16)
    line: LINE,
    overview,
    included,
    method: method(online),
    fit: fit(online),
    why,
    content: CONTENT,
    vs,
    reader,
    reviews,
  }),
  fit: { classroom: 'Taught in the classroom in New Delhi, with your doubts resolved in class.', online: 'Streamed live to your home, with your questions answered in real time.' },
  batch: ['Choose your batch', 'Classroom in New Delhi, or LIVE-Online from home'],
  last: (started, date) => ['Start your classes', date ? `Classes ${started ? 'began' : 'begin'} on ${date}.` : 'A counsellor will confirm your batch date.'],
};
