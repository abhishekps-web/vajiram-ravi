// The course pages (app/courses/[slug]): one per programme (programmes.ts) and one per course (course-finder.json, user 2026-12-01).
// COURSE_PAGE the labels; COURSE_DETAILS each programme's draft copy (from facts already on the site), which its courses share by
// family (FAMILY_PROGRAMME; FAMILY_DETAILS for families without a programme); programmeView / courseView turn either into what
// CourseDetail renders. A course shows its own fee, start, duration and timing from course-finder.json; no ratings or enrolment figures.
import DATA from './course-finder.json';
import { GROUPS } from './course-finder';
import { programmes, programmeSlug, coursePageHref } from './programmes';
import { courseSlug, courseHref, modeText, mediumText, startInfo, durText, timeText } from '../course-format';

export const COURSE_PAGE = {
  home: 'Home',
  courses: 'Courses',
  by: 'Taught by',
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
    includes: ['Classroom and LIVE-Online batches', '18 Yellow Books and The Recitals', '30 Prelims tests', 'Mains answer evaluation'],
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
    includes: ['CSAT classes', 'CSAT test series', 'Practice with solutions'],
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
    includes: ['13 optional subjects', 'Classroom and LIVE-Online batches', 'Answer writing practice'],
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
    includes: ['Year-long test series', 'Optional Mains test series', 'Evaluated answers'],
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
    includes: ['PowerUp test series', 'Prelims CAMP', 'Current affairs tests'],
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
    includes: ['Sure Shot test series', 'Mains CAMP', 'Essay tests', 'Evaluated answers'],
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
    includes: ['A personal mentor', 'Regular tests', 'English and Hindi batches'],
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
    includes: ['Mock interviews', 'DAF-based preparation', 'CSE and IFoS guidance'],
  },
};

const FAMILY_DETAILS = {
  module: {
    learn: [
      'One part of the syllabus, taught in depth over a short course.',
      'Modules in Economics, Ethics, Essay and current affairs for Prelims and Mains.',
      'Classes by the same faculty who teach the GS programme.',
      'Practice and answer writing built into each module.',
    ],
  },
  ifos: {
    learn: [
      'Forestry and Geology, the optional subjects for the Indian Forest Service.',
      'Classes and test series for the IFoS Mains papers.',
      'Answer writing with evaluation and feedback.',
    ],
  },
  postal: {
    learn: [
      'Printed General Studies study material, sent by post.',
      'The syllabus for Prelims and Mains, for aspirants who study on their own.',
    ],
  },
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
  };
};

export const courseView = (it, now = new Date()) => {
  const g = groupOf(it.f);
  const fam = FAMILY_DETAILS[it.f] ?? courseDetails(FAMILY_PROGRAMME[it.f]);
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
    includes: [],
  };
};

export const coursePages = (now = new Date()) => [...programmes.map(programmeView), ...COURSES.map((it) => courseView(it, now))];
