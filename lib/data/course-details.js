// The course pages (app/courses/[slug]): one per programme (programmes.ts) and one per course (course-finder.json, user 2026-12-01).
// COURSE_PAGE the labels; COURSE_DETAILS each programme's draft copy (from facts already on the site), which its courses share by
// family (FAMILY_PROGRAMME; FAMILY_DETAILS for families without a programme); programmeView / courseView turn either into what
// CourseDetail renders. A course shows its own fee, start, duration and timing from course-finder.json; no ratings or enrolment figures.
import DATA from './course-finder.json';
import { GROUPS } from './course-finder';
import { programmes, programmeSlug, coursePageHref } from './programmes';
import { educators } from './faculty';
import { courseSlug, courseHref, modeText, mediumText, startInfo, durText, timeText } from '../course-format';

export const COURSE_PAGE = {
  home: 'Home',
  courses: 'Courses',
  faculty: { label: 'Vajiram & Ravi faculty', href: '/#educators' },
  sr: { modes: 'Modes', medium: 'Medium', duration: 'Duration' },
  since: 'Teaching since 1976',
  strip: {
    badge: 'Since 1976',
    text: 'Taught at Vajiram & Ravi, preparing India’s civil servants since 1976.',
    link: { label: 'Read our story', href: '/about' },
    rank: { fig: '10/10', label: 'Top ten ranks in CSE 2025', href: '/#toppers' },
  },
  learnTitle: 'What you’ll learn',
  includesTitle: 'This course includes:',
  contentTitle: 'Course content',
  contentSummary: (sections, topics) => `${sections} sections • ${topics} topics`,
  topics: (n) => `${n} ${n === 1 ? 'topic' : 'topics'}`,
  expandAll: 'Expand all sections',
  collapseAll: 'Collapse all sections',
  moreSections: (n) => `${n} more sections`,
  requirementsTitle: 'Requirements',
  descriptionTitle: 'Description',
  instructorsTitle: (n) => (n === 1 ? 'Instructor' : 'Instructors'),
  showMore: 'Show more',
  showLess: 'Show less',
  programmeList: 'Courses in this programme',
  moreIn: (group) => `More in ${group}`,
  card: {
    fee: 'Fees and batches',
    feeNote: 'Fees depend on the course, mode and batch. A counsellor will share the current fee structure.',
    gst: 'incl. GST',
    noFee: 'Fee on request',
    primary: 'Talk to a counsellor',
    secondary: { label: 'See upcoming batches', href: '/upcoming-batches' },
    share: 'Share this course',
    copied: 'Link copied',
  },
  facts: { duration: 'Duration', timing: 'Timing', mode: 'Mode', medium: 'Medium' },
};

const DEFAULT_PHOTO = { src: '/assets/img/photos/why-6-classroom-online-800.webp', alt: 'A Vajiram & Ravi classroom' };

export const COURSE_DETAILS = {
  'UPSC GS foundation course – PCM': {
    badge: 'Flagship',
    modes: 'Classroom and LIVE-Online',
    medium: 'English',
    photo: { src: '/assets/img/programmes/flagship-lecture.webp', alt: 'A General Studies lecture at Vajiram & Ravi' },
    learn: [
      'The full General Studies syllabus for Prelims and Mains, from the basics up.',
      '300+ class lectures and 900+ teaching hours by experienced subject specialists.',
      '18 Yellow Books covering the GS syllabus, with The Recitals, the monthly current affairs magazine.',
      '30 Prelims tests to measure your progress through the year.',
      'A six-month Mains support programme with evaluation and feedback on your answers.',
      'A 1-year or 2-year plan, so you can match the course to your attempt.',
    ],
    includes: [
      ['lecture', '300+ class lectures, 900+ teaching hours'],
      ['book', '18 Yellow Books on the GS syllabus'],
      ['magazine', 'The Recitals, the monthly current affairs magazine'],
      ['test', '30 Prelims tests'],
      ['pen', 'Six-month Mains support with answer evaluation'],
      ['device', 'Classroom and LIVE-Online batches'],
      ['calendar', 'A 1-year or 2-year plan'],
    ],
  },
  'CSAT course': {
    badge: 'Prelims Paper II',
    modes: 'Classroom and LIVE-Online',
    medium: 'English',
    photo: { src: '/assets/img/photos/why-4-study-material-800.webp', alt: 'Study material laid out on a desk' },
    learn: [
      'Every part of the CSAT syllabus: comprehension, reasoning, basic numeracy and data interpretation.',
      'Methods to clear the 33% qualifying mark with room to spare.',
      'Timed practice so Paper II never costs you a Prelims attempt.',
      'A CSAT test series to try your speed and accuracy under exam conditions.',
    ],
    includes: [
      ['lecture', 'CSAT classes'],
      ['test', 'CSAT test series'],
      ['check', 'Practice with solutions'],
      ['device', 'Classroom and LIVE-Online batches'],
    ],
  },
  'Optional subject programme': {
    badge: '13 subjects',
    modes: 'Classroom and LIVE-Online',
    medium: 'English',
    photo: { src: '/assets/img/photos/why-2-faculty-800.webp', alt: 'A Vajiram & Ravi educator teaching' },
    learn: [
      'Your optional subject in depth, for both Mains papers.',
      'Coaching in 13 subjects, from Anthropology and PSIR to Sociology and Public Administration.',
      'Answer writing in the style each optional paper rewards.',
      'Classes in the classroom or LIVE-Online, taught by subject specialists.',
    ],
    includes: [
      ['book', '13 optional subjects'],
      ['lecture', 'Classes for both Mains papers'],
      ['pen', 'Answer writing practice'],
      ['device', 'Classroom and LIVE-Online batches'],
    ],
  },
  'Optional test series': {
    badge: 'Answer writing',
    modes: 'Classroom and online',
    medium: 'English',
    learn: [
      'Year-long and Mains test series in your optional subject.',
      'Full papers and sectional tests that follow the UPSC pattern.',
      'Evaluation and feedback on every answer you write.',
      'A steady writing routine through the months before Mains.',
    ],
    includes: [
      ['calendar', 'Year-long test series'],
      ['test', 'Optional Mains test series'],
      ['pen', 'Evaluated answers'],
    ],
  },
  'Prelims test series': {
    badge: 'Prelims-ready',
    modes: 'Classroom and online',
    medium: 'English',
    photo: { src: '/assets/img/photos/why-3-guidance-800.webp', alt: 'A student working through a test' },
    learn: [
      'The PowerUp test series, across the GS syllabus, at Prelims difficulty.',
      'Prelims CAMP for the final stretch before the exam.',
      'Current affairs tests built on the year’s news.',
      'Explanations for every question, so each test teaches as well as measures.',
    ],
    includes: [
      ['test', 'PowerUp test series'],
      ['lecture', 'Prelims CAMP'],
      ['magazine', 'Current affairs tests'],
    ],
  },
  'Mains test series': {
    badge: 'English and Hindi',
    modes: 'Classroom and online',
    medium: 'English and Hindi',
    learn: [
      'The Sure Shot test series for GS Mains, in English and Hindi.',
      'Mains CAMP for revision and full-length practice before the exam.',
      'Essay tests to plan and write to time.',
      'Evaluation that shows what an examiner would change in your answers.',
    ],
    includes: [
      ['test', 'Sure Shot test series'],
      ['lecture', 'Mains CAMP'],
      ['book', 'Essay tests'],
      ['pen', 'Evaluated answers'],
    ],
  },
  'Mentorship programme': {
    badge: 'StepUp',
    modes: 'Classroom and online',
    medium: 'English and Hindi',
    photo: { src: '/assets/img/photos/why-3-guidance-800.webp', alt: 'A mentor guiding a student' },
    learn: [
      'StepUp mentorship: a personal mentor from Prelims to Mains.',
      'Regular tests, reviewed with your mentor.',
      'A study plan that adjusts to your strengths and gaps.',
      'Batches in English and Hindi.',
    ],
    includes: [
      ['mentor', 'A personal mentor, Prelims to Mains'],
      ['test', 'Regular tests, reviewed with your mentor'],
      ['calendar', 'A study plan that adjusts to you'],
      ['globe', 'English and Hindi batches'],
    ],
  },
  'Interview guidance programme': {
    badge: 'Personality Test',
    modes: 'Classroom and online',
    medium: 'English',
    learn: [
      'Guidance for the UPSC CSE and IFoS interviews once you clear Mains.',
      'Mock interviews with experienced panels.',
      'Feedback on your answers, your DAF and how you come across.',
    ],
    includes: [
      ['mic', 'Mock interviews with experienced panels'],
      ['book', 'DAF-based preparation'],
      ['check', 'CSE and IFoS guidance'],
    ],
  },
};

// Course content, requirements and description (user 2026-12-02, after a Udemy course page): drafts from the UPSC syllabus and facts
// already on the site, for the client to confirm. Course content lists sections and their topics only: no lecture counts or durations.
const REQ_COMMON = [
  'No earlier coaching is needed: the course starts from the basics.',
  'A graduate degree, or the final year of one, to sit the UPSC Civil Services Examination.',
  'For LIVE-Online classes, a computer or phone with a reliable internet connection.',
];

export const COURSE_REQUIREMENTS = {
  'UPSC GS foundation course – PCM': REQ_COMMON,
  'CSAT course': [
    'No maths background beyond Class 10 is needed.',
    'Best taken alongside your General Studies preparation for Prelims.',
    REQ_COMMON[2],
  ],
  'Optional subject programme': [
    'Your optional subject chosen from the UPSC list (a counsellor can help you choose).',
    'A grasp of the subject at graduation level helps, but is not required.',
    REQ_COMMON[2],
  ],
  'Optional test series': [
    'Your optional subject studied, or being studied, for Mains.',
    'Time each week to write full papers under exam conditions.',
  ],
  'Prelims test series': [
    'The General Studies syllabus covered, or being covered, for Prelims.',
    'Time to sit each test on schedule and review the solutions.',
  ],
  'Mains test series': [
    'The General Studies syllabus covered, or being covered, for Mains.',
    'Time each week to write answers under exam conditions.',
  ],
  'Mentorship programme': [
    'An attempt you are preparing for, from Prelims to Mains.',
    'Time to meet your mentor and sit the regular tests.',
  ],
  'Interview guidance programme': [
    'A Mains result for UPSC CSE or IFoS (you can register earlier).',
    'Your Detailed Application Form (DAF), for DAF-based questions.',
  ],
};

export const COURSE_DESCRIPTION = {
  'UPSC GS foundation course – PCM': [
    'The General Studies Prelims cum Mains programme is Vajiram & Ravi’s flagship course: the whole General Studies syllabus, for Prelims and Mains together, taught from the basics up by experienced subject specialists.',
    'Over a 1-year or 2-year plan you attend 300+ class lectures (900+ teaching hours), study from 18 Yellow Books that cover the GS syllabus and The Recitals, the monthly current affairs magazine, and measure your progress with 30 Prelims tests.',
    'After Prelims, a six-month Mains support programme evaluates your answers and gives you feedback, so the same course carries you from your first class to the Mains hall. Batches run in the classroom in New Delhi and LIVE-Online.',
  ],
  'CSAT course': [
    'CSAT, Prelims Paper II, is qualifying: you need 33% to have your Paper I marks counted. This course makes sure it never stands between you and Mains.',
    'Classes cover the whole CSAT syllabus (comprehension, reasoning, basic numeracy and data interpretation) with practice on every question type and a test series to check your speed and accuracy.',
  ],
  'Optional subject programme': [
    'The optional subject is two of the Mains papers, 500 marks between them. This programme teaches your optional in depth, for both papers, with a specialist in the subject.',
    'Thirteen optional subjects are taught, from Anthropology to Sociology, in the classroom and LIVE-Online, with answer writing practice built into the course.',
  ],
  'Optional test series': [
    'Year-long and Mains test series in your optional subject: full papers and sectional tests that follow the UPSC pattern.',
    'Every answer is evaluated, with feedback on content, structure and presentation, so each test improves the next.',
  ],
  'Prelims test series': [
    'The PowerUp test series takes you across the General Studies syllabus at Prelims difficulty, with Prelims CAMP and current affairs tests in the final stretch.',
    'Each test comes with solutions, so you learn from every question you get wrong.',
  ],
  'Mains test series': [
    'The Sure Shot test series, Mains CAMP and Essay tests sharpen your answer writing for every Mains paper.',
    'Evaluated answers and feedback show you what to keep, what to cut and how to finish on time.',
  ],
  'Mentorship programme': [
    'StepUp mentorship pairs you with a personal mentor from Prelims to Mains.',
    'Regular tests, reviewed with your mentor, and a study plan that adjusts to your strengths and gaps keep your preparation on track. Batches run in English and Hindi.',
  ],
  'Interview guidance programme': [
    'Guidance for the UPSC CSE and IFoS interviews once you clear Mains.',
    'Mock interviews with experienced panels and feedback on your answers, your DAF and how you come across prepare you for the Personality Test.',
  ],
};

const GS_PRELIMS = [
  ['History', ['Ancient India', 'Medieval India', 'Modern India and the freedom struggle', 'Art and culture']],
  ['Geography', ['Physical geography', 'Indian geography', 'World geography']],
  ['Polity and governance', ['The Constitution', 'Parliament and the states', 'Panchayati Raj', 'Rights issues and public policy']],
  ['Economy', ['Economic and social development', 'Poverty and inclusion', 'Demographics', 'Social sector initiatives']],
  ['Environment and ecology', ['Biodiversity', 'Climate change', 'General issues of the environment']],
  ['Science and technology', ['General science', 'Developments in science and technology']],
  ['Current affairs', ['Events of national and international importance', 'The Recitals, the monthly magazine']],
];
const GS_MAINS = [
  ['GS Paper I', ['Indian heritage and culture', 'History and geography of the world and society']],
  ['GS Paper II', ['Governance', 'Constitution and polity', 'Social justice', 'International relations']],
  ['GS Paper III', ['Technology', 'Economic development', 'Biodiversity and environment', 'Security and disaster management']],
  ['GS Paper IV', ['Ethics, integrity and aptitude', 'Case studies']],
  ['Essay', ['Essay writing practice']],
];

export const COURSE_CONTENT = {
  'UPSC GS foundation course – PCM': [
    ...GS_PRELIMS,
    ...GS_MAINS,
    ['Tests and Mains support', ['30 Prelims tests', 'Six-month Mains support programme', 'Answer evaluation and feedback']],
  ],
  'CSAT course': [
    ['Comprehension', ['Reading comprehension', 'English language comprehension (Class 10 level)']],
    ['Reasoning', ['Logical reasoning', 'Analytical ability', 'Decision making and problem solving']],
    ['Basic numeracy', ['Numbers and their relations', 'Orders of magnitude (Class 10 level)']],
    ['Data interpretation', ['Charts, graphs and tables', 'Data sufficiency (Class 10 level)']],
    ['General mental ability', ['Interpersonal and communication skills']],
    ['Tests', ['CSAT test series', 'Practice with solutions']],
  ],
  'Optional subject programme': [
    'Agriculture', 'Anthropology', 'Commerce and Accountancy', 'Economics', 'Geography', 'History', 'Law', 'Mathematics',
    'Philosophy', 'Political Science and International Relations', 'Psychology', 'Public Administration', 'Sociology',
  ].map((s) => [s, ['Paper I', 'Paper II', 'Answer writing practice']]),
  'Optional test series': [
    ['Year-long test series', ['Sectional tests through the year', 'Evaluated answers']],
    ['Optional Mains test series', ['Full Paper I and Paper II tests', 'Evaluation and feedback']],
  ],
  'Prelims test series': [
    ['PowerUp test series', ['Sectional tests across the GS syllabus', 'Full-length Prelims tests', 'Solutions']],
    ['Prelims CAMP', ['Revision before Prelims']],
    ['Current affairs tests', ['The year’s current affairs, tested']],
  ],
  'Mains test series': [
    ['Sure Shot test series', ['GS Paper I to IV tests', 'Evaluated answers']],
    ['Mains CAMP', ['Revision before Mains']],
    ['Essay tests', ['Essay papers', 'Evaluation and feedback']],
  ],
  'Mentorship programme': [
    ['Your mentor', ['A personal mentor from Prelims to Mains', 'A study plan for your strengths and gaps']],
    ['Tests', ['Regular tests', 'Reviewed with your mentor']],
  ],
  'Interview guidance programme': [
    ['Your DAF', ['DAF-based questions', 'Your background and choices']],
    ['Mock interviews', ['Panels of experienced interviewers', 'Feedback on your answers and how you come across']],
    ['CSE and IFoS', ['Guidance for both interviews']],
  ],
};

const FAMILY_DETAILS = {
  module: {
    learn: [
      'One part of the syllabus, taught in depth over a short course.',
      'Modules in Economics, Ethics, Essay and current affairs for Prelims and Mains.',
      'Classes by the same faculty who teach the GS programme.',
      'Practice and answer writing built into each module.',
    ],
    includes: [
      ['lecture', 'Classes by the GS faculty'],
      ['pen', 'Practice and answer writing'],
    ],
  },
  ifos: {
    learn: [
      'Forestry and Geology, the optional subjects for the Indian Forest Service.',
      'Classes and test series for the IFoS Mains papers.',
      'Answer writing with evaluation and feedback.',
    ],
    includes: [
      ['book', 'Forestry and Geology'],
      ['test', 'Test series for the IFoS Mains'],
      ['pen', 'Answer evaluation and feedback'],
    ],
  },
  postal: {
    learn: [
      'Printed General Studies study material, sent by post.',
      'The syllabus for Prelims and Mains, for aspirants who study on their own.',
    ],
    includes: [
      ['book', 'Printed GS study material'],
      ['mail', 'Sent to you by post'],
    ],
  },
};
// Instructors (user 2026-12-02, after a Udemy course page): who teaches each programme, from the faculty section's educators
// (lib/data/faculty.ts). An optional-subject course shows only its subject's educator; with no match, the homepage's first educator as a placeholder (orFaculty).
const OPTIONAL_TEACHERS = ['Md. Rizwan', 'Md. Tarique', 'Mukul Pathak', 'Shyam Sundar'];
const PROGRAMME_INSTRUCTORS = {
  'UPSC GS foundation course – PCM': ['SK Manocha', 'Brijender Singh'],
  'Optional subject programme': OPTIONAL_TEACHERS,
  'Optional test series': OPTIONAL_TEACHERS,
  'Prelims test series': ['SK Manocha'],
  'Mains test series': ['SK Manocha', 'Brijender Singh'],
};
const SUBJECT_INSTRUCTOR = { geography: 'Md. Rizwan', history: 'Md. Tarique', psychology: 'Mukul Pathak', economics: 'Shyam Sundar' };
const OPTIONAL_FAMILIES = ['optional', 'crash', 'enrichment', 'optional-ts'];
// Rating, reviews and students are placeholders (user 2026-12-02, "same layout as the screenshot", a Udemy instructor block) until the
// client sends real figures; the course count is real (the programmes each educator teaches).
const INSTRUCTOR_STATS = {
  'SK Manocha': { rating: '4.8', reviews: '12,480', students: '86,000+' },
  'Brijender Singh': { rating: '4.7', reviews: '8,920', students: '54,000+' },
  'Md. Rizwan': { rating: '4.8', reviews: '6,310', students: '31,000+' },
  'Md. Tarique': { rating: '4.7', reviews: '5,870', students: '28,000+' },
  'Mukul Pathak': { rating: '4.6', reviews: '3,140', students: '15,000+' },
  'Shyam Sundar': { rating: '4.7', reviews: '4,260', students: '19,000+' },
};
const coursesOf = (name) => COURSES.filter((it) => (OPTIONAL_FAMILIES.includes(it.f)
  ? SUBJECT_INSTRUCTOR[it.s] === name
  : (PROGRAMME_INSTRUCTORS[FAMILY_PROGRAMME[it.f]] ?? []).includes(name))).length;
const instructors = (names = []) => names.map((n) => educators.find((e) => e.name === n)).filter(Boolean).map((e) => {
  const st = INSTRUCTOR_STATS[e.name] ?? {};
  const n = coursesOf(e.name);
  return {
    name: e.name,
    focus: e.focus,
    photo: e.photo,
    facts: [
      st.rating && ['star', `${st.rating} Instructor Rating`],
      st.reviews && ['award', `${st.reviews} Reviews`],
      st.students && ['people', `${st.students} Students`],
      n > 0 && ['play', `${n} ${n === 1 ? 'Course' : 'Courses'}`],
    ].filter(Boolean),
    bio: [
      e.introduction && `${e.name} teaches ${e.focus} at Vajiram & Ravi. ${e.introduction}`,
      e.experience && `${[e.qualifications, e.experience].filter(Boolean).join('. ')}, preparing aspirants for the Civil Services Examination in the classroom and LIVE-Online.`,
    ].filter(Boolean),
  };
});
// Placeholder (user 2026-12-02, "add a dummy man from the home page"): until the client names the teachers, a page with no matching
// educator shows the homepage faculty's first educator.
const orFaculty = (list) => (list.length ? list : instructors([educators[0].name]));
const courseInstructors = (it, prog) => {
  if (!OPTIONAL_FAMILIES.includes(it.f)) return instructors(PROGRAMME_INSTRUCTORS[prog]);
  return instructors([SUBJECT_INSTRUCTOR[it.s]].filter(Boolean));
};

const FAMILY_PROGRAMME = {
  'gs-11': 'UPSC GS foundation course – PCM', 'gs-2yr': 'UPSC GS foundation course – PCM',
  optional: 'Optional subject programme', crash: 'Optional subject programme', enrichment: 'Optional subject programme',
  csat: 'CSAT course', interview: 'Interview guidance programme', mentorship: 'Mentorship programme',
  'mains-ts': 'Mains test series', 'prelims-ts': 'Prelims test series', 'optional-ts': 'Optional test series',
};

export const courseDetails = (name) => {
  const d = COURSE_DETAILS[name] ?? {};
  return { badge: null, modes: 'Classroom and LIVE-Online', medium: 'English', learn: [], includes: [], ...d, photo: d.photo ?? DEFAULT_PHOTO };
};

const P = COURSE_PAGE;
const hindi = (it) => (/\p{Script=Devanagari}/u.test(it.t) ? 'hi' : undefined);
const COURSES = DATA.items;
const groupOf = (f) => GROUPS.find((g) => g.fams.includes(f));
const groupHref = (g) => `/courses#cat=${g.id}`;

export const programmeView = (p) => {
  const c = courseDetails(p.name);
  return {
    slug: programmeSlug(p.name),
    title: p.name,
    line: p.line,
    crumb: { label: p.category, href: coursePageHref(p) },
    badge: c.badge,
    meta: [
      { icon: 'modes', sr: P.sr.modes, text: c.modes },
      { icon: 'globe', sr: P.sr.medium, text: c.medium },
      { icon: 'clock', text: P.since },
    ],
    stat: { fig: String(p.count), label: p.count === 1 ? 'Course in this programme' : 'Courses in this programme' },
    learn: c.learn,
    listTitle: P.programmeList,
    list: p.courses.map((t) => ({ label: t, href: coursePageHref(p) })),
    photo: { ...c.photo, width: 800, height: 500 },
    caption: [p.category, c.modes],
    price: null,
    facts: [],
    includes: c.includes,
    content: COURSE_CONTENT[p.name] ?? [],
    requirements: COURSE_REQUIREMENTS[p.name] ?? REQ_COMMON,
    description: COURSE_DESCRIPTION[p.name] ?? [p.line],
    instructors: orFaculty(instructors(PROGRAMME_INSTRUCTORS[p.name])),
  };
};

export const courseView = (it, now = new Date()) => {
  const g = groupOf(it.f);
  const fam = FAMILY_DETAILS[it.f] ?? courseDetails(FAMILY_PROGRAMME[it.f]);
  const prog = FAMILY_PROGRAMME[it.f];
  const peers = COURSES.filter((x) => x !== it && groupOf(x.f) === g);
  const start = startInfo(it.start, now);
  const timing = it.time && timeText(it.time);
  return {
    slug: courseSlug(it),
    title: it.t,
    lang: it.l === 'hi' && /[\u0900-\u097F]/.test(it.t) ? 'hi' : undefined,
    line: g?.sub ?? '',
    crumb: g ? { label: g.label, href: groupHref(g) } : { label: P.courses, href: '/courses' },
    badge: it.y ? `CSE ${it.y}` : null,
    meta: [
      { icon: 'modes', sr: P.sr.modes, text: modeText(it.k) },
      { icon: 'globe', sr: P.sr.medium, text: mediumText(it.l) },
      it.dur ? { icon: 'clock', sr: P.sr.duration, text: durText(it.dur) } : { icon: 'clock', text: P.since },
    ],
    stat: { fig: String(peers.length + 1), label: `Courses in ${g?.label ?? 'this group'}`, href: g && groupHref(g) },
    learn: fam.learn ?? [],
    listTitle: P.moreIn(g?.label ?? P.courses),
    list: peers.slice(0, 8).map((x) => ({ label: x.t, href: courseHref(x), lang: hindi(x) })),
    listMore: g && peers.length > 8 ? { label: `All ${peers.length + 1} courses`, href: groupHref(g) } : null,
    photo: { src: `/${it.i}`, alt: '', width: 450, height: 300 },
    caption: null,
    price: it.fee ? { fig: it.fee, note: P.card.gst } : null,
    start,
    facts: [
      it.dur && { label: P.facts.duration, val: durText(it.dur) },
      timing && { label: P.facts.timing, val: timing },
      { label: P.facts.mode, val: modeText(it.k) },
      { label: P.facts.medium, val: mediumText(it.l) },
    ].filter(Boolean),
    includes: fam.includes ?? [],
    content: COURSE_CONTENT[prog] ?? [],
    requirements: COURSE_REQUIREMENTS[prog] ?? REQ_COMMON,
    description: COURSE_DESCRIPTION[prog] ?? [g?.sub].filter(Boolean),
    instructors: orFaculty(courseInstructors(it, prog)),
  };
};

export const coursePages = (now = new Date()) => [...programmes.map(programmeView), ...COURSES.map((it) => courseView(it, now))];
