// The course pages (app/courses/[slug]): one per programme (programmes.ts) and one per course (course-finder.json, user 2026-12-01).
// COURSE_PAGE the labels; COURSE_DETAILS each programme's draft copy (from facts already on the site), which its courses share by
// family (FAMILY_PROGRAMME; FAMILY_DETAILS for families without a programme); programmeView / courseView turn either into what
// CourseDetail renders. A course shows its own fee, start, duration and timing from course-finder.json; no ratings or enrollment figures.
import DATA from './course-finder.json';
import { GROUPS } from './course-finder';
import { programmes, programmeSlug, coursePageHref } from './programmes';
import { educators } from './faculty';
import { SYLLABUS } from './solomon-course-detail';
import { ALL_REVIEWS } from './course-reviews';
import { CSAT_COURSE } from './csat-course';
import { courseSlug, courseHref, modeText, startInfo, durText, timeText } from '../course-format';

export const COURSE_PAGE = {
  home: 'Home',
  courses: 'All courses',   // the /courses crumb, as on /courses and the category pages
  faculty: { label: 'Vajiram & Ravi faculty', href: '/#educators' },
  sr: { modes: 'Modes', medium: 'Medium', duration: 'Duration' },
  since: 'Teaching since 1976',
  strip: {
    badge: 'Since 1976',
    text: 'Taught at Vajiram & Ravi, preparing India’s civil servants since 1976.',
    link: { label: 'Read our story', href: '/about' },
    rank: { fig: '10/10', label: 'Top ten ranks in CSE 2025', href: '/toppers' },
  },
  learnTitle: 'What you’ll learn',
  includesTitle: 'This course includes:',
  contentTitle: 'Curriculum',
  contentLead: (sections, topics) => `The syllabus in ${sections} ${sections === 1 ? 'section' : 'sections'} and ${topics} ${topics === 1 ? 'topic' : 'topics'}, in the order it is taught. Open ${sections === 1 ? 'it' : 'a section'} to see its topics.`,
  topics: (n) => `${n} ${n === 1 ? 'topic' : 'topics'}`,
  expandAll: 'Expand all',
  collapseAll: 'Collapse all',
  instructorsTitle: (n) => (n === 1 ? 'Instructor' : 'Instructors'),
  instructorsCount: (n) => `${n} ${n === 1 ? 'instructor' : 'instructors'}`,
  instructorsIntro: 'Taught by Vajiram & Ravi’s own faculty: subject specialists who prepare aspirants for every stage of the Civil Services Examination.',
  instructorsPrev: 'Previous instructors',
  instructorsNext: 'Next instructors',
  reviewsDots: 'Choose a review',
  reviewsDot: (k, n) => `Reviews, position ${k} of ${n}`,
  instructorsDots: 'Choose a position in the instructors',
  instructorsDot: (k, n) => `Instructors, position ${k} of ${n}`,
  programmeList: 'Courses in this programme',
  moreIn: (group) => `More in ${group}`,
  reviewsCount: (n) => `${n} reviews`,
  reviewsStars: (n) => `${n} out of 5 stars`,
  reviewsBar: (n, pc) => `${n} star${n === 1 ? "" : "s"}: ${pc}% of reviews. Show these reviews`,
  reviewsBatch: (mode, y) => `${mode} · ${y} batch`,
  review: {
    lead: 'Studied this course?',
    prompt: 'Write a review. We read every one before it goes on the site.',
    open: 'Write a review',
    title: 'Write a review',
    intro: 'For students who have taken this course. Rate it and tell others what to expect.',
    rating: 'Your rating',
    words: ['Tap a star to rate this course', 'Poor', 'Below expectations', 'Good', 'Very good', 'Excellent'],
    star: (n) => `${n} star${n === 1 ? '' : 's'}`,
    experience: 'Tell us about your experience',
    experienceHint: 'What worked for you, what you would tell someone considering this course, and anything you would change.',
    details: 'Your details',
    detailsHint: 'So we can confirm you studied this course. Only your name and batch year appear with your review.',
    name: 'Name',
    phone: 'Phone',
    country: 'Country code',
    email: 'Email',
    year: 'Batch year',
    yearHint: 'e.g. 2026',
    required: 'required',
    note: 'Our team reads every review before it goes on the site, usually within a couple of working days. We may call you to confirm your enrollment.',
    minChars: 20,
    errors: {
      rating: 'Choose a star rating.',
      experience: 'Tell us about your experience.',
      experienceShort: (n) => `Write a little more: at least ${n} characters.`,
      name: 'Enter your name.',
      nameBad: 'Enter your full name, in letters.',
      nameChars: 'Use letters only in your name.',
      phoneChars: 'Use numbers only.',
      yearChars: 'Use numbers only, e.g. 2025.',
      emailChars: 'An email address has no spaces.',
      phone: 'Enter your mobile number.',
      phoneBad: 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.',
      phoneBadIntl: 'Enter a phone number of 4 to 14 digits, without the country code.',
      email: 'Enter your email address.',
      emailBad: 'Enter an email address like name@example.com.',
      year: 'Enter the year your batch started.',
      yearBad: (from, to) => `Enter a year from ${from} to ${to}.`,
    },
    submit: 'Submit review',
    sending: 'Sending…',
    doneTitle: 'Thank you for your review',
    done: 'We have received it. Once our team has checked it, usually within a couple of working days, it will appear on this page.',
    doneBtn: 'Done',
    notConnected: 'Online reviews are not connected yet, so this review was not sent. Please try again later.',
    fail: 'That did not send. Please try again in a moment.',
    close: 'Close',
  },
  brochure: {
    title: 'Download brochure',
    // user 2026-12-22, "it should say fill the details to download the brochure" (was "Tell us where to reach you. …"), then "We will
    // text a code to your mobile number to confirm it. we can remove this"
    intro: 'Fill in your details to download the brochure.',
    name: 'Name',
    phone: 'Mobile number',
    // the details step's button (user 2026-12-22, "change this to submit"; was "Send code"), and its busy label to match
    send: 'Submit',
    sending: 'Submitting…',
    consent: 'By continuing, you agree that Vajiram & Ravi may contact you by phone, WhatsApp or SMS about our programmes. You can opt out at any time. See our',
    privacy: 'Privacy Policy',
    codeLength: 6,
    codeTitle: 'Enter the code',
    codeSent: 'Sent by SMS to',
    codeLabel: (n) => `${n}-digit code`,
    edit: 'Change number',
    noCode: 'Didn’t get it?',
    resend: 'Send a new code',
    resendIn: (s) => `New code in ${s}s`,
    resendAfter: 30,
    verify: 'Verify and download',
    checking: 'Checking…',
    doneTitle: 'Your brochure is on its way',
    done: 'The download should start in a moment.',
    again: 'Download it again',
    previewTitle: 'End of the preview',
    previewDone: 'Preview: the brochure PDF will download here once it is added. Nothing was sent or saved.',
    doneBtn: 'Done',
    close: 'Close',
    errors: {
      name: 'Enter your name.',
      nameBad: 'Enter your full name, in letters.',
      phone: 'Enter your mobile number.',
      phoneBad: 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.',
      codeShort: (n) => `Enter all ${n} digits.`,
      codeBad: 'That code is not right. Check the SMS and try again.',
      codeOld: 'That code has expired. Send a new one.',
      tooMany: 'Too many tries. Please wait a few minutes and try again.',
      send: 'We couldn’t send the code. Please try again.',
      verify: 'We couldn’t check the code. Please try again.',
      notConnected: 'Brochure downloads are not connected yet, so nothing was sent. Please talk to a counsellor instead.',
    },
  },
  chapters: { label: 'On this page', overview: 'Overview', included: 'What’s included', method: 'How it helps', schedule: 'Schedule', books: 'Study material', reader: 'Sample pages', reviews: 'Reviews', proof: 'From toppers', learn: 'What you’ll learn', includes: 'Includes', content: 'Curriculum', instructors: 'Instructors', vs: 'How we compare', compare: 'Compare courses', fit: 'Who it’s for', join: 'Admission', more: 'More courses', faq: 'FAQs' },
  counsel: { title: 'Talk to a counsellor.', intro: 'A free call, no pressure to enroll.' },
  related: { title: 'Related courses', lead: 'Other courses at the same stage, and more to round out your preparation.', prev: 'Previous courses', next: 'Next courses', dots: 'Choose a position in related courses', dot: (k, n, title) => `${title}, position ${k} of ${n}` },
  toppers: {
    title: 'Rank holders in UPSC CSE',
    // the lead speaks for every year the tabs show (2016 to 2025), not 2025 alone, and says how many toppers, not how to use the tabs (user
    // 2026-12-08, "unmatching sub text … we are not showing just 2025 rank holders", then "not pick an year … they have lots of toppers");
    // then (user, "vajiram and ravi toppers from 2016 to 2025 … 36 of the 50 … refine this and use"): the years first, then the count; 36 of 50
    // is the 2025 figure (hero.js, faq.js): there is no such figure for the other years, so it stays tied to 2025
    lead: 'Vajiram & Ravi rank holders in UPSC CSE, from 2016 to 2025. Year after year our students fill the top ranks: in 2025, 36 of the top 50 studied with us.',
    years: 'Rank holders by year',
    label: (y) => `UPSC CSE ${y}, top ranks`,
    sr: (r, y) => `All India Rank ${r}, UPSC CSE ${y}`,
    more: (n) => `+${n} more`,
    all: 'View all toppers',
    allHref: '/toppers',
  },
  dock: { label: 'Your course', choose: 'Choose your course', mode: 'Mode', plan: 'Plan', close: 'Close', change: 'Change course', whatsapp: 'Chat with us on WhatsApp', note: (start, dur) => `Starts ${start}${dur ? ` · ${dur}` : ''}` },
  card: {
    fee: 'Fees and batches',
    feeNote: 'Fees depend on the course, mode and batch. A counsellor will share the current fee structure.',
    gst: 'incl. GST',
    noFee: 'Fee on request',
    primary: 'Enroll now',
    secondary: 'Talk to a counsellor',
    // the notify page (`notifyView`): Notify me in Enroll now's place, a line in the price's (user 2026-12-22)
    notify: 'Notify me',
    // user 2026-12-22, "what this should say is that this is an upcoming course and in order to receive all the details click the notify
    // button" (was "Batch dates and fees are on their way. Get notified as soon as they open.")
    notifyNote: 'This is an upcoming course. Click Notify me to get its batch dates, fees and full details as soon as they are announced.',
    notifySoon: 'Batch opening soon',
    // the notify page's start in the hero stats, in place of a date (user 2026-12-22)
    notifyStart: 'Get notified',
    // the notify page's hero lede, in place of the course's own line (user 2026-12-22, "it should say coming soon get notified")
    notifyLine: 'Coming soon. Get notified when the batch opens.',
    brochure: 'Download brochure',
    brochureNote: 'Course details in one PDF',
    enrolled: { fig: '980,876', label: 'already enrolled' },
    starts: (d) => `Starts ${d}`,
    share: 'Share this course',
    copied: 'Link copied',
    choose: 'Choose learning mode and plan',
    places: { classroom: 'New Delhi', online: 'From home' },
    addon: { label: 'Plan', options: ['GS only', 'GS + CSAT'] },
  },
  facts: { duration: 'Duration', timing: 'Timing', mode: 'Mode', medium: 'Medium', fee: 'Fee' },
  // brochure: the hero's brochure buttons (user 2026-12-21, "change this to get brochure"); the fee card's banner keeps card.brochure
  hero: { time: 'Class time', mode: 'Mode', enquire: 'Talk to counsellor', brochure: 'Get brochure' },
  back: { label: 'Back', href: '/courses' },
  overview: { enlarge: 'View larger', close: 'Close' },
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

// Course content (user 2026-12-02, after a Udemy course page): drafts from the UPSC syllabus and facts
// already on the site, for the client to confirm. Course content lists sections and their topics only: no lecture counts or durations.
const GS_SUBJECTS = SYLLABUS.subjects.map((x) => [x.name, x.modules]);
const GS_EXTRA = [
  ['Current affairs', ['Daily current affairs classes', 'Monthly magazine, The Recitals', 'Editorial and policy analysis', 'Government schemes in the news', 'Bills, Acts and judgments', 'International events and summits', 'Reports and indices', 'Economic Survey and Budget', 'Science and environment in the news', 'Year-end compilations', 'Current affairs MCQ practice', 'Mains current affairs linkage']],
  ['Essay', ['Reading an essay topic', 'Choosing between topics', 'Brainstorming and structure', 'Introductions and conclusions', 'Arguments, examples and data', 'Philosophical essays', 'Issue-based essays', 'Language and flow', 'Timed essay practice', 'Evaluated essays and feedback']],
  ['Tests and Mains support', ['30 Prelims tests', 'Sectional tests by subject', 'Full-length Prelims tests', 'Test discussions and solutions', 'Performance analysis', 'Six-month Mains Support Programme', '12 sectional Mains tests', '4 full-length Mains tests', 'Answer evaluation and feedback', 'Model answers', 'Mains revision classes', 'Interview Guidance Programme']],
];

// A subject's course (optional, crash, enrichment, IFoS) lists only its own subject (subjectContent).
const OPTIONAL_PAPERS = ['Paper I', 'Paper II', 'Answer writing practice'];
const OPTIONAL_NAMES = {
  agriculture: 'Agriculture', anthropology: 'Anthropology', commerce: 'Commerce and Accountancy', economics: 'Economics', geography: 'Geography',
  history: 'History', law: 'Law', maths: 'Mathematics', philosophy: 'Philosophy', psir: 'Political Science and International Relations',
  psychology: 'Psychology', pubad: 'Public Administration', sociology: 'Sociology',
};
const SUBJECT_LABEL = Object.fromEntries(DATA.subjects.map((x) => [x.k, x.label]));
const SUBJECT_FAMILIES = ['optional', 'crash', 'enrichment', 'ifos'];

export const COURSE_CONTENT = {
  'UPSC GS foundation course – PCM': [...GS_SUBJECTS, ...GS_EXTRA],
  'CSAT course': [
    ['Comprehension', ['Reading comprehension', 'English language comprehension (Class 10 level)']],
    ['Reasoning', ['Logical reasoning', 'Analytical ability', 'Decision making and problem solving']],
    ['Basic numeracy', ['Numbers and their relations', 'Orders of magnitude (Class 10 level)']],
    ['Data interpretation', ['Charts, graphs and tables', 'Data sufficiency (Class 10 level)']],
    ['General mental ability', ['Interpersonal and communication skills']],
    ['Tests', ['CSAT test series', 'Practice with solutions']],
  ],
  'Optional subject programme': Object.values(OPTIONAL_NAMES).map((s) => [s, OPTIONAL_PAPERS]),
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
  // the 2-year Fledgling courses (GS_COMPARE's facts): the GS programme's copy is the 11-month course's
  'gs-2yr': {
    learn: [
      'The full General Studies syllabus for Prelims and Mains, taught over two years.',
      'Year one, the Foundation: 125 lectures, three to four days a week, so your degree and your preparation do not compete.',
      'Year two, full preparation: 300 lectures across the GS syllabus.',
      '18 Yellow Books covering the GS syllabus, with The Recitals, the monthly current affairs magazine.',
      'Built for students in a graduation or masters programme who are starting with no foundation.',
    ],
    includes: [
      ['lecture', '125 lectures in year one, 300 in year two'],
      ['calendar', 'Three to four days a week in year one'],
      ['book', '18 Yellow Books on the GS syllabus'],
      ['magazine', 'The Recitals, the monthly current affairs magazine'],
      ['device', 'Classroom and LIVE-Online batches'],
    ],
  },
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
// Instructors (user 2026-12-02, after a Udemy course page): who teaches each programme, from the faculty section's educators.
// GS foundation lists the whole faculty (user 2026-12-03, VAJ-98 "show 3+ with carousel"), its GS instructors first; the client to confirm who teaches GS.
// (lib/data/faculty.ts). An optional-subject course shows only its subject's educator; with no match, the homepage's first educator as a placeholder (orFaculty).
const OPTIONAL_TEACHERS = ['Md. Rizwan', 'Md. Tarique', 'Mukul Pathak', 'Shyam Sundar'];
const PROGRAMME_INSTRUCTORS = {
  'UPSC GS foundation course – PCM': ['SK Manocha', 'Brijender Singh', 'Md. Rizwan', 'Md. Tarique', 'Mukul Pathak', 'Shyam Sundar'],
  'Optional subject programme': OPTIONAL_TEACHERS,
  'Optional test series': OPTIONAL_TEACHERS,
  'Prelims test series': ['SK Manocha'],
  'Mains test series': ['SK Manocha', 'Brijender Singh'],
};
const SUBJECT_INSTRUCTOR = { geography: 'Md. Rizwan', history: 'Md. Tarique', psychology: 'Mukul Pathak', economics: 'Shyam Sundar' };
const OPTIONAL_FAMILIES = ['optional', 'crash', 'enrichment', 'optional-ts'];
const instructors = (names = []) => names.map((n) => educators.find((e) => e.name === n)).filter(Boolean).map((e) => ({ name: e.name, focus: e.focus, photo: e.photo, years: e.experience ?? null, story: [e.experience, e.qualifications, e.studiedAt?.length ? `Studied at ${e.studiedAt.join(' and ')}` : null].filter(Boolean).map((x) => `${x}.`).join(' ') }));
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
// CSAT v2 (user 2026-12-16, "push this as csat v2"): the two CSAT courses again at /courses/<slug>-v2, in the GS page's layout with
// csat-course.js's content, for review beside the current pages. Nothing links to them and they are kept out of search (`noindex`).
// To make v2 the CSAT page: give the two COURSES records `v2: true` and drop this list.
const CSAT_V2 = COURSES.filter((x) => x.f === 'csat').map((x) => ({ ...x, u: x.u.replace(/\/$/, '-v2/'), v2: true }));
const groupOf = (f) => GROUPS.find((g) => g.fams.includes(f));
const relatedOf = (it, g, peers, n = 10) => {
  const out = peers.slice(0, n);
  const start = GROUPS.indexOf(g);
  const rest = [...GROUPS.slice(start + 1), ...GROUPS.slice(0, Math.max(start, 0))].map((gr) => COURSES.filter((x) => x.id !== it.id && gr.fams.includes(x.f) && x.l === it.l));
  for (let i = 0; out.length < n && rest.some((r) => r[i]); i++) rest.forEach((r) => { if (r[i] && out.length < n) out.push(r[i]); });
  return out;
};
export const groupHref = (g) => (g.page ? `/courses/${g.page}` : `/courses#cat=${g.id}`);

// "Courses in this programme": the programme's own courses (its count on the homepage), each linking to its page; crash and enrichment
// courses are their own group in the finder.
const programmeList = (p) => {
  const list = COURSES.filter((x) => FAMILY_PROGRAMME[x.f] === p.name && x.f !== 'crash' && x.f !== 'enrichment');
  if (!list.length) return { list: p.courses.map((t) => ({ label: t, href: coursePageHref(p) })), listMore: null };
  return {
    list: list.slice(0, 8).map((x) => ({ label: x.t, href: courseHref(x), lang: hindi(x) })),
    listMore: list.length > 8 ? { label: `All ${list.length} courses`, href: coursePageHref(p) } : null,
  };
};

export const programmeView = (p) => {
  const c = courseDetails(p.name);
  return {
    slug: programmeSlug(p.name),
    title: p.name,
    preset: p.name,
    noindex: false,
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
    overview: COURSE_OVERVIEW[p.name] ?? null,
    included: COURSE_INCLUDED[p.name] ?? null,
    method: methodOf(p.name, p.name),
    schedule: COURSE_SCHEDULE[p.name] ? { ...COURSE_SCHEDULE[p.name], phases: COURSE_SCHEDULE[p.name].phases.filter(([w]) => w !== '{start}') } : null,
    books: COURSE_BOOKS[p.name] ?? null,
    reader: COURSE_READER_FOR.has(p.name),
    reviews: COURSE_REVIEWS[p.name] ? { ...COURSE_REVIEWS[p.name], all: ALL_REVIEWS[p.name] ?? COURSE_REVIEWS[p.name].items } : null,
    listTitle: P.programmeList,
    ...programmeList(p),
    photo: { ...c.photo, width: 800, height: 500 },
    caption: [p.category, c.modes],
    price: null,
    facts: [],
    includes: c.includes,
    content: COURSE_CONTENT[p.name] ?? [],
    instructors: orFaculty(instructors(PROGRAMME_INSTRUCTORS[p.name])),
  };
};

// Course rating and review count in the hero (user 2026-12-02, VAJ-53 "rating and reviews should be added"): PLACEHOLDERS by course family,
// until the client sends real figures. A family without an entry shows no rating line.
const FAMILY_RATING = {
  'gs-11': ['4.7', '12,480'], 'gs-2yr': ['4.7', '3,920'], optional: ['4.6', '5,310'], csat: ['4.5', '2,870'],
  'prelims-ts': ['4.6', '7,450'], 'mains-ts': ['4.6', '6,120'], mentorship: ['4.7', '1,940'], interview: ['4.8', '2,260'],
  module: ['4.5', '1,380'], crash: ['4.5', '980'], enrichment: ['4.5', '760'], 'optional-ts': ['4.5', '1,520'], ifos: ['4.4', '410'], postal: ['4.3', '620'],
};
const ratingOf = (f) => {
  const r = FAMILY_RATING[f];
  return r ? { value: r[0], count: r[1], label: `(${r[1]} reviews)`, sr: `Rated ${r[0]} out of 5 from ${r[1]} reviews` } : null;
};
// The hero strip's figures (user 2026-12-02, VAJ-54, after claude.ai/artifact/SqALrcEb4oUzYnd17zuFqw, the UPSC GS Course 2027 draft):
// [figure, suffix, label] by course family; a family without an entry keeps the default strip (Since 1976, courses in the group, 10/10).
const FAMILY_STATS = {
  'gs-11': [
    ['300', '+', 'Lectures across the GS syllabus'],
    ['900', '+ hrs', 'Taught by subject specialists'],
    ['18', '', 'Yellow Books to study from'],
    ['30', '', 'Prelims tests through the year'],
    ['20', 'yrs', 'Of top ranks in a row'],
  ],
};
// The "Course overview" block (user 2026-12-02, VAJ-64: the reference build's #overview,
// vajiramadravi-git-about-page-vonnue3.vercel.app/courses/upsc-gs-course): by programme; where a programme has one it takes the place of
// "What you'll learn".
// image (optional; client feedback, user 2026-12-16, "Add the flexibility to include an image as an infographic in the overview section"):
// { src, width, height, alt, zoom?, caption? }, left of the points and as tall as they are (above them on phones). A photo is cropped to fill, so
// keep its subject in the middle; zoom: true, for an infographic, shows all of it and adds "View larger". Leave image out and the points
// take the full width. Files go in public/assets/img/courses/overview/.
// The Mains evaluation infographic: under the GS course page's points, and under the GS Foundation category page's About too
// (user 2026-12-18, an arrow drawn between About and What you get: "add infographic image that is used in the overview section")
export const MAINS_EVALUATION = { src: '/assets/img/courses/overview/mains-evaluation.webp', width: 1601, height: 901, zoom: true, below: true, caption: 'The major evaluation parameters of a UPSC Mains answer, the ones the programme trains you on from day 1.', alt: 'Become Mains ready from day 1: the major evaluation parameters of a Mains answer. Contextual understanding and interpretation, identifying the core demand of the question; introduction and conclusion, objective, brief and impactful; value addition and innovation, with data, reports and schematics; language, articulation and legibility of handwriting; content, conceptual clarity and depth; structure and presentation, introduction, body and conclusion, with diagrams, maps and flowcharts; and the number of questions attempted within the time limit.' };
const COURSE_OVERVIEW = {
  'UPSC GS foundation course – PCM': {
    title: ['A reliable structure for', 'Prelims, Mains and the interview'],
    lead: 'With five decades of teaching experience, we understand what the Civil Services Examination actually asks of an aspirant. This programme provides a reliable structure of comprehensive knowledge and its application across all three stages. The pedagogy is designed to take you from basic to advanced level in sequence — it assumes no prior coaching, and it does not leave Mains until after Prelims is over.',
    // no photo beside the points (user 2026-12-18, "remove this image"; gs-classroom.webp stays in the folder); under them the official
    // Mains test series page's infographic (user 2026-12-18, "add a image under the A reliable structure … section"; from
    // vajiramandravi.com/courses/upsc-mains-test-series, its 1600x900 original), with View larger
    image: MAINS_EVALUATION,
    pillars: [
      ['Taught in sequence, basic to advanced', '300+ lectures over 900+ hours, delivered by experienced subject specialists at 2.5 hours a day, every day of the week.'],
      ['Knowledge and its application', 'Even aspirants with strong educational backgrounds struggle to deliver, use and answer questions effectively. The programme works on application, not only coverage.'],
      ['All three stages, one fee', 'Prelims teaching and testing, a free six-month Mains Support Programme, and a free Interview Guidance Programme on qualifying Mains.'],
    ],
  },
};
// "What’s included" (user 2026-12-03, VAJ-86; was "Everything in the fee", user 2026-12-02, after the reference build's #included): by programme, under "Course overview".
// Each tab a list of [figure, unit, title, text, points?].
const COURSE_INCLUDED = {
  'UPSC GS foundation course – PCM': {
    title: 'What’s included',
    lead: 'One fee covers all of it. The Mains Support Programme and the Interview Guidance Programme are included, not sold to you later.',
    label: 'What’s included',
    tabs: [
      { id: 'teaching', label: 'Classroom teaching', items: [
        ['300+', 'lectures', 'Class lectures', 'The full General Studies syllabus for Prelims and Mains, taught in sequence from basic to advanced level.'],
        ['900+', 'hours', 'Hours of teaching', 'Delivered by experienced subject specialists who know exactly what the UPSC CSE asks.'],
        ['2.5', 'hours a day', 'Every day, all week', 'Each class runs two and a half hours, leaving the rest of the day for the self-study the course assumes.'],
        ['All', 'lectures online', 'Revision classes and recordings', 'Revision classes, and every lecture online, so a missed session or a topic needing a second pass is never lost.'],
      ] },
      { id: 'material', label: 'Study material', items: [
        ['18', 'Yellow Books', 'Focused study material', 'Around 18 Yellow Books, written and revised in-house against the current syllabus. Posted to you, in the fee.'],
        ['12', 'issues', 'The Recitals', 'The monthly current affairs magazine, built for the exam rather than for general reading.'],
      ] },
      { id: 'tests', label: 'Tests & Mains support', items: [
        ['30', 'tests', 'Prelims Test Series', '30 Prelims tests on General Studies and current affairs, run alongside the teaching so a subject is tested while it is fresh.'],
        ['6', 'months, free', 'Mains Support Programme', 'Included at no extra cost:', ['Online current affairs classes until Mains 2027', '12 sectional tests (10 questions each)', '4 full-length tests (20 questions each)', 'Evaluation, feedback and explanation videos']],
        ['2', 'stages, free', 'What unlocks next', 'Clear a stage and the next one opens, free:', ['Qualify Prelims: 4 more full-length Mains tests', 'Qualify Mains: the Interview Guidance Programme']],
      ] },
      { id: 'access', label: 'Access & mentoring', items: [
        ['1:1', 'doubts', 'Mentoring sessions', 'Mentoring through the course to clear doubts, so a misunderstanding is fixed the week it happens, not at revision time.'],
        ['Day 1', 'portal', 'Student portal', 'Recordings, tests, results and material in one place, from the day you enroll.'],
      ] },
    ],
  },
};
// "How will the … help you?" (user 2026-12-04, from Kevin's #method): by programme, after "What’s included". title(course name); items [icon, title, text].
const COURSE_METHOD = {
  'UPSC GS foundation course – PCM': {
    title: (name) => `How will the ${name} help you?`,
    lead: 'Knowing the syllabus is not the hard part; staying on it for 11 months is. The programme is built around four things that decide whether an aspirant finishes.',
    items: [
      ['flag', 'Desire', 'The classes assist you in recognising your desire to achieve that dream, and keep it in front of you on the days it slips.'],
      ['clock', 'Dedication', 'A fixed daily schedule at 2:30 PM to 5:00 PM helps you wake each day with intention and purpose, rather than deciding each morning what to study.'],
      ['clipboard', 'Discipline', 'Discipline maintained through regular assessment, 30 Prelims tests through the course, helps you stick to your commitments instead of drifting.'],
      ['books', 'Determination', 'Study materials you can actually work from encourage you to maintain determination across the full 11 months, not just the opening weeks.'],
    ],
  },
};
// "See the material first" (user 2026-12-04, Kevin's sample reader; its copy and pages in course-reader.js): the programmes that show it.
const COURSE_READER_FOR = new Set(['UPSC GS foundation course – PCM']);
const methodOf = (prog, name) => COURSE_METHOD[prog] ? { ...COURSE_METHOD[prog], title: COURSE_METHOD[prog].title(name) } : null;
// "The Yellow Books." (user 2026-12-03, after claude.ai/artifact/SqALrcEb4oUzYnd17zuFqw#books): by programme; items [subject, covers on the fan (1-3), line].
const COURSE_BOOKS = {
  'UPSC GS foundation course – PCM': {
    title: 'The Yellow Books',
    lead: 'Around 18 volumes and The Recitals each month, in the fee.',
    items: [
      ['polity-governance', 'Polity & Governance', 2, 'Yellow Books · 2 volumes'],
      ['modern-india', 'Modern India', 2, 'Yellow Books · 2 volumes'],
      ['ancient-medieval-india', 'Ancient & Medieval India', 3, 'Yellow Books · 2 volumes'],
      ['geography', 'Geography', 2, 'Yellow Books · 3 volumes'],
      ['indian-economy', 'Indian Economy', 2, 'Yellow Books · 2 volumes'],
      ['environment-ecology', 'Environment & Ecology', 1, 'Yellow Books · 1 volume'],
      ['science-technology', 'Science & Technology', 1, 'Yellow Books · 2 volumes'],
      ['ethics-integrity', 'Ethics & Integrity', 2, 'Yellow Books · 1 volume'],
      ['international-relations', 'International Relations', 1, 'Yellow Books · 1 volume'],
      ['the-recitals', 'The Recitals', 3, 'Monthly current affairs'],
    ],
  },
};
// "How the 11 months are structured" (user 2026-12-03, after claude.ai/artifact/SqALrcEb4oUzYnd17zuFqw#schedule): by programme, after "What’s included".
// phases: [when, title, text]; day: groups by rhythm, { k, items: [text] }; venue by the page's mode, linking to the other mode's page.
const COURSE_SCHEDULE = {
  'UPSC GS foundation course – PCM': {
    title: 'How the 11 months are structured',
    dayHidden: true,
    lead: 'What happens in each phase, from the first class to Mains 2028.',
    phases: [
      ['{start}', 'The batch begins', 'Classes from 2:30 PM to 5:00 PM, every day of the week. Yellow Books are issued and portal access opens. Recordings and revision classes stay online, mentors clear your doubts, and The Recitals brings current affairs each month.'],
      ['Phase 1 · Foundation', 'Core GS subjects, basic to advanced', 'The bulk of the 300+ lectures over 900+ hours. Each subject taught in sequence at 2.5 hours a day, every day of the week, with current affairs running alongside.'],
      ['Phase 2 · Consolidation', 'Prelims testing and revision', 'The 30 Prelims tests on General Studies and current affairs intensify, revision classes revisit each subject, and mentoring sessions target whatever the tests show.'],
      ['Before Prelims 2028', 'Final revision', 'Revision classes and the last round of Prelims tests in the weeks before the paper.'],
      ['Until Mains 2028 · free', 'Mains Support Programme', 'Online current affairs classes, MSP classes to revise the syllabus, and the MSP Test Series from June to November 2028: 12 sectional and 4 full-length tests with evaluation, feedback, model answers, explanation videos and mentor support.'],
      ['On clearing Prelims', '4 full-length Mains tests', 'With mentorship support.'],
      ['On clearing Mains', 'Interview Guidance Programme', 'Free for students who qualify the Main examination.'],
    ],
    dayTitle: 'How your week runs',
    daySub: 'Classes every day of the week; the rest fits around them.',
    day: [
      { k: 'Every day', items: ['Class, 2.5 hours at your batch’s time', 'Self-study, reading and note-making', 'Current affairs from The Recitals'] },
      { k: 'Regularly', items: ['Prelims tests and discussion', 'Mentoring sessions to clear doubts'] },
      { k: 'Anytime', items: ['Class recordings online', 'Revision classes'] },
    ],
    venue: {
      classroom: { k: 'Can’t be in Delhi?', link: 'Join the LIVE-Online batch' },
      online: { k: 'Prefer a classroom?', link: 'Join the Classroom batch in New Delhi' },
    },
  },
};
// "What students of this course say" (#reviews; user 2026-12-03, VAJ-104, after the reference build vajiramadravi-git-about-page-vonnue3.vercel.app/courses/upsc-gs-course):
// by programme; the middle part of the title is in the heading's ink, not brand orange (user 2026-12-04, "update the colour to the black"). PLACEHOLDERS, the reference build's draft reviews, until the client sends real ones. The score and count are the hero's rating;
// bars: [stars, share of reviews in %]; items: [stars, text, name, mode, batch year] (no photos, user 2026-12-03); the full list for the reviews popup is ALL_REVIEWS in course-reviews.js.
const COURSE_REVIEWS = {
  'UPSC GS foundation course – PCM': {
    title: ['What students ', 'of this course', ' say'],
    bars: [[5, 78], [4, 16], [3, 4], [2, 1], [1, 1]],
    items: [
      [5, 'The structure is what made the difference for me. Left to myself I drift; here the schedule decided what I studied and when, and I stopped losing weeks.', 'Aman T.', 'Classroom', '2025'],
      [5, 'Doubt clearing was quick. I never waited more than a couple of days for a proper answer, which matters when you are moving fast through the syllabus.', 'Naveen R.', 'Classroom', '2025'],
      [4, 'Genuinely useful, especially the answer-writing practice. The portal took a while to become useful; early on it was just scores.', 'Swati J.', 'Classroom', '2025'],
      [4, 'Mixed for me. Some subjects were taught excellently, others felt rushed. The test series was consistently good throughout.', 'Arjun B.', 'Classroom', '2026'],
    ],
  },
};
// "GS programmes, side by side" (#compare; user 2026-12-03, VAJ-110, after course-detail-v1--vajiram-course-finder.netlify.app/course-detail.html#compare):
// on the four GS foundation course pages, grouped by mode (user 2026-12-03, "reduce the noise": quick facts and teaching only).
// Fee, start, duration, class time and mode come from course-finder.json; lectures and material by course slug, one plain line.
const GS_COMPARE = {
  title: 'The two foundation programmes, side by side',
  lead: 'Same faculty, same material. This is what actually differs, so you can tell which one is yours.',
  tabsLabel: 'How you attend',
  rows: { who: 'Who it is built for', assumes: 'What it assumes you know', load: 'Week-to-week load', teaching: 'Teaching', how: 'How it gets you there' },
  groups: { classroom: 'Classroom', online: 'LIVE-Online' },
  kinds: { 'gs-11': '11-month programme', 'gs-2yr': 'Two-year programme' },
  here: 'This course',
  gst: 'incl. GST',
  view: 'View course',
  courses: { classroom: ['upsc-gs-course', '2-year-upsc-course'], online: ['upsc-gs-online-course', '2-year-upsc-online-course'] },
  who: { 'gs-11': 'You’re in your third year, or graduated', 'gs-2yr': 'You are in a graduation or masters programme' },
  assumes: { 'gs-11': 'You want a solid foundation for both stages', 'gs-2yr': 'You are starting with no foundation' },
  load: {
    'gs-11': 'Whether you are finishing a degree or already have one, the 11-month schedule is built to run alongside that.',
    'gs-2yr': 'The first year runs three to four days a week, so the degree and the preparation are not fighting for the same evenings.',
  },
  teaching: { 'gs-11': [['300+ lectures', ''], ['18 Yellow Books', '']], 'gs-2yr': [['125 lectures', ' · Year one · Foundation'], ['300 lectures', ' · Year two · Full preparation']] },
  how: {
    'upsc-gs-course': 'The complete General Studies Prelims cum Mains classroom programme.',
    'upsc-gs-online-course': 'The complete General Studies Prelims cum Mains programme, taught LIVE-Online.',
    '2-year-upsc-course': 'The General Studies Fledgling programme, taught in a classroom over two years.',
    '2-year-upsc-online-course': 'The General Studies Fledgling programme, taught LIVE-Online over two years.',
  },
};
// The CSAT pages (csat-course.js): the two modes side by side in one table, so no tabs.
const csatCompare = (it, now) => {
  const C = CSAT_COURSE.compare;
  const other = otherMode(it);
  if (!other) return null;
  const cols = MODE_KEYS.map((k) => (k === it.k ? it : other)).map((x) => ({
    kind: x === it ? GS_COMPARE.here : modeText(x.k),
    title: CSAT_COURSE.modes[x.k].name,
    facts: [startInfo(x.start, now).val, durText(x.dur), x.time ? timeText(x.time) : ''].filter(Boolean),
    fee: x.fee || '',
    ...C.cols[x.k],
    href: courseHref(x),
    current: x === it,
  }));
  return { title: C.title, lead: C.lead, rows: C.rows, gst: GS_COMPARE.gst, view: GS_COMPARE.view, enrol: P.card.primary, open: 'modes', groups: [{ key: 'modes', label: C.label, cols }] };
};
const compareOf = (it, now) => {
  if (it.v2) return csatCompare(it, now);
  const C = GS_COMPARE;
  if (!Object.values(C.courses).flat().includes(courseSlug(it))) return null;
  const find = (slug) => COURSES.find((x) => courseSlug(x) === slug);
  const groups = Object.entries(C.courses).map(([k, slugs]) => ({
    key: k,
    label: C.groups[k],
    cols: slugs.map(find).filter(Boolean).map((x) => ({
      kind: x === it ? C.here : C.kinds[x.f],
      title: x.t,
      facts: [startInfo(x.start, now).val, durText(x.dur), x.time ? timeText(x.time) : '', modeText(x.k)].filter(Boolean),
      fee: x.fee || '',
      who: C.who[x.f], assumes: C.assumes[x.f], load: C.load[x.f], teaching: C.teaching[x.f] ?? [], how: C.how[courseSlug(x)] || '',
      href: courseHref(x),
      current: x === it,
    })),
  })).filter((g) => g.cols.length);
  return {
    title: C.title, lead: C.lead, tabsLabel: C.tabsLabel, rows: C.rows, gst: C.gst, view: C.view, enrol: P.card.primary,
    open: (groups.find((g) => g.cols.some((c) => c.current)) ?? groups[0]).key,
    groups,
  };
};
// "How this compares with a typical foundation course" (#vs; user 2026-12-03, after course-detail-v1--vajiram-course-finder.netlify.app/course-detail.html#vs):
// Course FAQs (user 2026-12-03, "should be courses related", Kevin's /kevin-course-detail/ #faq) by course slug, in tabs; courses
// without their own fall back to the site's FAQ_GROUPS (lib/data/faq.js).
const COURSE_FAQ = {
  'upsc-gs-course': [
    { id: 'course', tab: 'The course', items: [
      { q: 'When does the UPSC GS Course 2028 batch start?', a: 'The classroom batch commences {start} and runs for 11 months. The free six-month Mains Support Programme continues beyond that, and the Interview Guidance Programme follows for students who qualify Mains, all in the same fee.' },
      { q: 'What are the class timings?', a: 'Classes run 2:30 PM to 5:00 PM, every day of the week, at 2.5 hours a session. The slot leaves the rest of the day for the self-study the programme assumes you will do alongside it.' },
      { q: 'Does this cover both Prelims and Mains?', a: 'Yes. It is a Prelims cum Mains programme: the GS syllabus is taught for both stages from day one, 30 Prelims tests run through the year, and the free Mains Support Programme carries you through Mains with sectional and full-length tests, evaluation and explanation videos.' },
      { q: 'Is this suitable if I am starting from scratch?', a: 'Yes. The teaching takes a student from basic to advanced level and assumes no prior coaching.' },
      { q: 'Can I take this course online instead?', a: 'Yes. The same programme runs as a LIVE-Online batch at {otherFee}, with the same faculty, the same Yellow Books and the same Mains Support Programme.' },
      { q: 'Are the classes recorded?', a: 'Yes. Every class lecture can also be watched online, and revision classes are included, so a missed class is never lost.' },
    ] },
    { id: 'material', tab: 'Material & tests', items: [
      { q: 'What study material is included?', a: 'Around 18 Yellow Books, plus The Recitals, the monthly current affairs magazine. Both are in the fee; there is no separate material to buy.' },
      { q: 'How many tests do I get?', a: '30 Prelims tests on General Studies and current affairs. The Mains Support Programme adds 12 sectional tests and 4 full-length tests, with evaluation, feedback and explanation videos. Qualifying Prelims unlocks 4 more full-length Main Exam tests.' },
      { q: 'Is current affairs covered separately?', a: 'It runs inside the programme: taught through the course, delivered monthly in The Recitals, and continued as online classes until Main Exam 2028.' },
    ] },
    { id: 'fee', tab: 'Fee & admission', items: [
      { q: 'What is the UPSC GS Course 2028 fee?', a: '{fee} inclusive of GST for General Studies only, and {csatFee} inclusive of GST with CSAT. Both cover every component on this page, including the Mains Support and Interview Guidance programmes.' },
      { q: 'Is CSAT included?', a: 'Only in the GS + CSAT plan. CSAT is a qualifying paper, but it ends more Prelims attempts than most aspirants expect; if your background is not quantitative, take the plan that includes it.' },
      { q: 'What documents do I need to enroll?', a: 'Complete the online admission form and upload a passport-size photograph, a government ID proof and your PAN card. The fee is paid online through the same portal.' },
    ] },
  ],
};
// The LIVE-Online course's FAQs: the classroom's, with the answers that differ by mode (it has no GS + CSAT plan, ADDON_FEES).
const ONLINE_FAQ = {
  'When does the UPSC GS Course 2028 batch start?': { a: 'The LIVE-Online batch commences {start} and runs for 11 months. The free six-month Mains Support Programme continues beyond that, and the Interview Guidance Programme follows for students who qualify Mains, all in the same fee.' },
  'Can I take this course online instead?': { q: 'Can I take this course in a classroom instead?', a: 'Yes. The same programme runs as a classroom batch in New Delhi at {otherFee} ({otherCsatFee} with CSAT), with the same faculty, the same Yellow Books and the same Mains Support Programme.' },
  'What is the UPSC GS Course 2028 fee?': { a: '{fee} inclusive of GST, for General Studies. It covers every component on this page, including the Mains Support and Interview Guidance programmes.' },
  'Is CSAT included?': { a: 'Not in the LIVE-Online fee, which is General Studies only. CSAT is a qualifying paper, but it ends more Prelims attempts than most aspirants expect: take the CSAT course alongside, or the classroom batch’s GS + CSAT plan, if your background is not quantitative.' },
};
COURSE_FAQ['upsc-gs-online-course'] = COURSE_FAQ['upsc-gs-course'].map((g) => ({ ...g, items: g.items.map((x) => ({ ...x, ...ONLINE_FAQ[x.q] })) }));
const faqOf = (it, now) => {
  const groups = it.v2 ? CSAT_COURSE.faq(it.k === 'online') : COURSE_FAQ[courseSlug(it)];
  if (!groups) return null;
  const other = otherMode(it);
  const t = { start: startInfo(it.start, now).val, time: it.time && timeText(it.time), gsCsatFee: ADDON_FEES['upsc-gs-course'], fee: it.fee, csatFee: ADDON_FEES[courseSlug(it)], otherFee: other?.fee, otherCsatFee: other && ADDON_FEES[courseSlug(other)] };
  const fill = (s) => s.replace(/\{(\w+)\}/g, (m, k) => {
    if (!t[k]) throw new Error(`Course FAQ for ${courseSlug(it)}: no value for {${k}}`);
    return t[k];
  });
  return groups.map((g) => ({ ...g, items: g.items.map((x) => ({ ...x, q: fill(x.q), a: fill(x.a) })) }));
};
// "Who it's for." (user 2026-12-03, from Kevin's /kevin-course-detail/ #fit) by course family; items [icon (ICONS in course/course-fit.jsx, v2's), title, text].
const FAMILY_FIT = {
  'gs-11': {
    title: 'Who it’s for.',
    lead: 'The programme is built for one kind of aspirant. If several of these describe you, it is aimed squarely at you; if none do, a counsellor will say so before you pay.',
    items: [
      ['cap', 'Graduates', 'You are in the third year of your graduation, or have already graduated.'],
      ['degree', 'Postgraduates', 'You are pursuing, or have completed, a postgraduate programme.'],
      ['target', 'Aiming for CSE 2028', 'You plan to appear for the UPSC Civil Services Examination 2028.'],
      ['pillars', 'A strong foundation', 'You want a strong, comprehensive foundation for Prelims and Mains.'],
      ['calendar', 'Structure', 'You want a structured approach to General Studies, with regular revision and assessment.'],
      ['people', 'Guidance', 'You want continuous academic guidance and mentorship through your preparation.'],
    ],
  },
};
// "Why choose this programme" (client fixes 2026-12-07, point 4, "add a Why choose this programme section after How we compare, with 4
// to 6 short points as shown"): the approved course page's six reasons (claude.ai/artifact/SqALrcEb4oUzYnd17zuFqw), by course family.
const FAMILY_WHY = {
  'gs-11': {
    title: 'Why choose this programme',
    lead: 'Most aspirants who fall short do so for a few recurring reasons. Here is what this programme does about each.',
    items: [
      ['The syllabus, understood properly', 'Many aspirants never fully understand the Prelims and Mains syllabus. The teaching takes you across both, in sequence, from basic to advanced.', 'syllabus'],
      ['Mains is not left until after Prelims', 'Preparing for Mains only after clearing Prelims makes for disjointed preparation. Here Mains support is built in from the start.', 'together'],
      ['Application, not just knowledge', 'Even strong students struggle to answer questions effectively. The tests and evaluation exist to fix exactly that.', 'answer'],
      ['Revision is designed in', 'Subjects covered in lectures are rarely revisited on one’s own. Revision classes and online recordings exist for that.', 'replay'],
      ['One fee to the interview', 'The Mains Support and Interview Guidance programmes are included. Most foundation courses stop at Prelims.', 'pass'],
      ['Twenty consecutive years of results', 'Our students have held topper ranks in the Civil Services Examination for 20 consecutive years, including 2025.', 'medal'],
    ],
  },
};
// by course family; rows: [what differs, this programme, typical elsewhere].
const FAMILY_VS = {
  'gs-11': {
    title: 'How we compare',
    caption: 'This programme compared with a typical foundation course',
    us: ['Our institute', 'Vajiram & Ravi'],
    them: ['Elsewhere', 'A typical foundation course'],
    rows: [
      ['Mains support', 'Included. A free six-month Mains Support Programme with 12 sectional and 4 full-length tests, evaluated.', 'Sold separately once you clear Prelims, usually at a second fee.'],
      ['Interview guidance', 'Included free on qualifying Mains.', 'A separate purchase at the point you can least afford to shop around.'],
      ['Study material', 'Around 18 Yellow Books, included in the fee.', 'A reading list, or printed notes billed on top.'],
      ['Current affairs', 'Taught inside the programme and continued as online classes until the Main Exam.', 'A bolt-on module, or left to your own newspaper reading.'],
      ['Teaching depth', '300+ lectures across 900+ hours, taught in sequence over 11 months.', 'Compressed schedules that finish the syllabus rather than teach it.'],
      ['Track record', 'More than five decades of preparing aspirants for this one exam, with UPSC rank holders every year from 2015 to 2025.', 'Varies widely. Worth asking for the figure, and for the year.'],
    ],
  },
};
const clock = (t) => { const m = /(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(t); return m ? ((+m[1] % 12) + (/pm/i.test(m[3]) ? 12 : 0)) * 60 + +m[2] : null; };
const heroFacts = (it, start, modes) => {
  const H = P.hero;
  const dur = it.dur ? durText(it.dur) : '';
  const t = it.time ? timeText(it.time) : '';
  const [a, b] = t.split(/\s+to\s+/i);
  const mins = clock(a) != null && clock(b) != null ? clock(b) - clock(a) : 0;
  const range = mins > 0 ? `${a.replace(/\s*(AM|PM)$/i, a.slice(-2) === b.slice(-2) ? '' : ' $1')}–${b}` : t;
  return [
    { k: 'mode', label: H.mode, val: modeText(it.k) },
    { k: 'start', label: start.label, val: start.val },
    { k: 'medium', label: P.facts.medium, val: it.l === 'hi' ? 'Hindi' : 'English' },
    dur && { k: 'dur', label: P.facts.duration, val: dur.replace(/\b(Months?|Years?|Weeks?|Days?)\b/g, (u) => u.toLowerCase()) },
    it.fee && { k: 'fee', label: addonOf(it) ? `${P.facts.fee} · ${addonOf(it)[0].label}` : P.facts.fee, val: it.fee, phone: true },
    t && { k: 'time', label: H.time, val: range },
  ].filter(Boolean);
};

const ADDON_FEES = { 'upsc-gs-course': '₹1,95,000' };
const MODE_KEYS = ['classroom', 'online'];
const otherMode = (it) => (MODE_KEYS.includes(it.k) ? (it.v2 ? CSAT_V2 : COURSES).find((x) => x.f === it.f && x.l === it.l && x.y === it.y && x.k !== it.k && MODE_KEYS.includes(x.k)) : undefined);
const modeSwitch = (it, now) => {
  const other = otherMode(it);
  if (!other || !MODE_KEYS.includes(it.k)) return null;
  return MODE_KEYS.map((k) => {
    const x = k === it.k ? it : other;
    const st = startInfo(x.start, now);
    return {
      label: modeText(k),
      place: P.card.places[k],
      start: `${st.label.replace(/^Batch s/, 'S')} ${st.val}`,
      time: x.time ? timeText(x.time) : null,
      key: k,
      href: courseHref(x),
      current: x === it,
    };
  });
};
export const COURSE_JOIN = {
  title: 'Enroll in five steps', // no full stop (user 2026-12-04)
  lead: 'Five steps from here to your first class. A counsellor can walk you through any of them.',
  heading: 'Fee and how to join',
  selected: 'Current selection',
  enrol: (what) => `Enroll in ${what}`,
  fit: {
    gs: 'General Studies for Prelims and Mains, with the Mains Support and Interview Guidance programmes.',
    'gs-csat': 'Everything in GS only, with CSAT (Prelims Paper II) taught alongside it.',
    classroom: 'Taught in the classroom in New Delhi, by the same teachers, with the same tests.',
    online: 'The same course taught LIVE to your home, by the same teachers, with the same tests.',
  },
  plan: ['Choose your plan', 'General Studies only, or General Studies with CSAT'],
  batch: ['Choose your batch', 'Classroom or LIVE-Online, in the medium and at the time that suit you'],
  steps: [
    ['Complete the admission form', 'Online, at admissions.vajiramias.com'],
    ['Upload your documents', 'A clear passport-size photo, your ID proof, and the PAN card of the aspirant or a parent'],
    ['Pay the fee', 'Net Banking (preferred), credit or debit card, UPI or demand draft. Kindly check the online transaction limit with your bank.'],
  ],
  last: (started, date) => ['Books and portal', `Your study material and student portal access come with the course. ${started ? 'Classes began' : 'Classes begin'} on ${date}.`],
};
const joinOf = (it, now, addon) => {
  const s = startInfo(it.start, now);
  const known = s.val !== 'To be announced';
  const csat = it.v2 ? CSAT_COURSE : null;
  const last = csat ? csat.last(s.label === 'Batch started', known && s.val) : known ? COURSE_JOIN.last(s.label === 'Batch started', s.val) : ['Books and portal', 'Your study material and student portal access come with the course.'];
  return { title: COURSE_JOIN.title, lead: COURSE_JOIN.lead, heading: COURSE_JOIN.heading, selected: COURSE_JOIN.selected, fees: feeCardsOf(it), steps: [csat ? csat.batch : addon ? COURSE_JOIN.plan : COURSE_JOIN.batch, ...COURSE_JOIN.steps, last] };
};

const addonOf = (it) => {
  if (!it.fee) return null;
  const fee = ADDON_FEES[courseSlug(it)];
  if (fee) return P.card.addon.options.map((label, i) => ({ id: i ? 'gs-csat' : 'gs', label, fig: i ? fee : it.fee }));
  const other = otherMode(it);
  return other && MODE_KEYS.includes(it.k) && ADDON_FEES[courseSlug(other)] ? [{ id: 'gs', label: P.card.addon.options[0], fig: it.fee }] : null;
};
const feeCardsOf = (it) => {
  const other = otherMode(it);
  if (!other || !MODE_KEYS.includes(it.k)) return null;
  const J = COURSE_JOIN;
  // One fixed label per card, the same on both versions of the page (user 2026-12-08: picking LIVE-Online reworded every button,
  // "Enroll in" for the page's own cards and "See Classroom" for the other's, twice; "give each card one fixed label"): a mode
  // with two plans names the plan ("Enroll in GS + CSAT"), a mode with one names the mode ("Enroll in LIVE-Online"); the plan is
  // named with its mode only if both modes had two plans, so no two buttons read the same.
  const both = [it, other].filter((x) => (addonOf(x)?.length ?? 0) > 1).length > 1;
  const cards = MODE_KEYS.map((k) => (k === it.k ? it : other)).flatMap((x) => {
    const mode = modeText(x.k);
    const base = { mode: x.k, current: x === it, href: x === it ? '#contact' : courseHref(x) };
    const opts = addonOf(x);
    if (opts) return opts.map((o) => ({ ...base, key: `${x.k}-${o.id}`, plan: o.id, kind: `${mode} · ${o.label}`, fee: o.fig, text: J.fit[o.id], cta: J.enrol(opts.length < 2 ? mode : both ? `${mode} ${o.label}` : o.label) }));
    return x.fee ? [{ ...base, key: x.k, plan: null, kind: mode, fee: x.fee, text: (x.v2 ? CSAT_COURSE.fit : J.fit)[x.k], cta: J.enrol(mode) }] : [];
  });
  return cards.length > 1 ? cards : null;
};

export const courseView = (it, now = new Date()) => {
  const g = groupOf(it.f);
  const fam = FAMILY_DETAILS[it.f] ?? courseDetails(FAMILY_PROGRAMME[it.f]);
  const prog = FAMILY_PROGRAMME[it.f];
  const own = it.f === 'gs-2yr' ? null : prog;
  const peers = COURSES.filter((x) => x.id !== it.id && groupOf(x.f) === g);
  const start = startInfo(it.start, now);
  const timing = it.time && timeText(it.time);
  const modes = modeSwitch(it, now);
  return {
    slug: courseSlug(it),
    title: it.t,
    lang: it.l === 'hi' && /[\u0900-\u097F]/.test(it.t) ? 'hi' : undefined,
    line: g?.sub ?? '',
    crumb: g ? { label: g.label, href: groupHref(g) } : { label: P.courses, href: '/courses' },
    badge: null,
    rating: ratingOf(it.f),
    vs: FAMILY_VS[it.f] ?? null,
    why: FAMILY_WHY[it.f] ?? null,
    fit: FAMILY_FIT[it.f] ?? null,
    faq: faqOf(it, now),
    compare: compareOf(it, now),
    stats: FAMILY_STATS[it.f] ?? null,
    strip: heroFacts(it, start, modes),
    meta: [],
    stat: { fig: String(peers.length + 1), label: `Courses in ${g?.label ?? 'this group'}`, href: g && groupHref(g) },
    learn: fam.learn ?? [],
    overview: COURSE_OVERVIEW[own] ?? null,
    included: COURSE_INCLUDED[own] ?? null,
    method: methodOf(own, it.t),
    schedule: COURSE_SCHEDULE[own] ? { ...COURSE_SCHEDULE[own], phases: COURSE_SCHEDULE[own].phases.map(([w, ...r]) => [w.replace('{start}', start.val), ...r]) } : null,
    books: COURSE_BOOKS[prog] ?? null,
    reader: COURSE_READER_FOR.has(prog),
    reviews: COURSE_REVIEWS[prog] ? { ...COURSE_REVIEWS[prog], all: ALL_REVIEWS[prog] ?? COURSE_REVIEWS[prog].items } : null,
    listTitle: P.moreIn(g?.label ?? P.courses),
    list: peers.slice(0, 8).map((x) => ({ label: x.t, href: courseHref(x), lang: hindi(x) })),
    cards: relatedOf(it, g, peers),
    listMore: g && peers.length > 8 ? { label: `All ${peers.length + 1} courses`, href: groupHref(g) } : null,
    photo: { src: `/${it.i}`, alt: '', width: 450, height: 300 },
    cover: { f: it.f, t: it.t },
    caption: null,
    price: it.fee ? { fig: it.fee, note: P.card.gst } : null,
    start,
    modes,
    addon: addonOf(it),
    join: joinOf(it, now, addonOf(it)),
    facts: [
      !modes && { label: P.facts.mode, val: modeText(it.k) },
    ].filter(Boolean),
    includes: fam.includes ?? [],
    content: SUBJECT_FAMILIES.includes(it.f) && it.s ? [[OPTIONAL_NAMES[it.s] ?? SUBJECT_LABEL[it.s] ?? it.s, OPTIONAL_PAPERS]] : COURSE_CONTENT[prog] ?? [],
    instructors: orFaculty(courseInstructors(it, prog)),
    preset: it.t,
    brochure: it.f === 'gs-11',
    ...(it.v2 ? CSAT_COURSE.view(it.k === 'online') : {}),
    noindex: !!it.v2,
  };
};

// The course detail notify page (user 2026-12-22, "create a new course detail page for courses with notify me badge … course detail notify
// page … use the same clone as this page [/courses/upsc-gs-course] … there will be some contents missing"): a course page's view with
// (1) no Get brochure in the hero and no batch start, duration or class time in its stats (Mode and Medium stay; the phone-only fee too
// goes), (2) no Classroom / LIVE-Online switch, plan or price in the side card, Notify me in Enroll now's place, (3) no What's included,
// Curriculum, How the 11 months are structured, The Yellow Books, Instructors, Fee and how to join, The two foundation programmes side
// by side (the Compare courses section, `compare`), or See the material first. Every one of those sections already draws nothing without its data, and the section tabs follow.
// `notify` tells the card, the sticky bar and the phone dock to offer Notify me (the Talk to us pop-up's notify mode, as the listings'
// "Notify me" badge opens). Not tied to the badge yet: the GS course itself is upcoming (28 Dec 2026), so the switch is per page.
export const notifyView = (v) => ({
  ...v,
  notify: true,
  line: P.card.notifyLine,
  brochure: false,
  // Mode, Medium and Batch starts: the start reads "Get notified" in place of a date (user 2026-12-22, "add start date in this and in it
  // keep it as get notified"), in the order the strip shows them, so its last-item spacing falls on the last one shown
  strip: ['mode', 'medium', 'start'].map((k) => (v.strip ?? []).find((f) => f.k === k)).filter(Boolean).map((f) => (f.k === 'start' ? { ...f, label: 'Batch starts', val: P.card.notifyStart } : f)),
  modes: null, addon: null, price: null, start: null, facts: [],
  included: null, includes: [], content: [], schedule: null, books: null, instructors: [], join: null, vs: null, compare: null, reader: false,
  // no reviews (user 2026-12-22, "lets remove review"), and with them the rating, whose every line links to them (the card's, the bar's)
  reviews: null, rating: null,
});

export const coursePages = (now = new Date()) => [...programmes.map(programmeView), ...[...COURSES, ...CSAT_V2].map((it) => courseView(it, now))];
