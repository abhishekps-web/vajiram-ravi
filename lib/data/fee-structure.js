// The fee structure page (app/fee-structure): every course on /courses with its fee and duration, in the course finder's ten
// categories and order (user 2026-12-07, "use these"): the courses, their names, modes, fees and durations are the course finder's
// (course-finder.json, the same as the /courses cards), so the two pages agree. The live site's fee page
// (vajiramandravi.com/ias-fees-structure, read 7 Dec 2026) is kept below (LIVE) only to fill a fee or duration the course finder
// leaves empty, and to add a fee's variants (GS + CSAT, with or without evaluation) where its first figure is the course finder's.
//
// To confirm with the client: the course finder and the live fee page disagree on some fees (StepUp Mentorship ₹58,000 vs ₹65,000, and
// the live FAQ says ₹85,000); this page follows the course finder.
// The live fee page (dated 03-11-2026) still lists the GS programme as 2027 and the 2-year Fledgling course as 2028; the live course
// pages (read 21 Dec 2026) have moved on, and the GS rows and FAQ answers below follow them (user 2026-12-21, "fix it"): GS 2028,
// classroom ₹1,80,000 / ₹1,95,000 with CSAT, LIVE-Online ₹1,60,000 / ₹1,75,000 with CSAT (the fee page says ₹1,80,000 / ₹1,95,000 for
// both); Fledgling 2029, fees unchanged.
// Philosophy and Law optional (classroom) and a few others have no fee in either; they show a dash, as do courses with no duration.

import DATA from './course-finder.json';
import { GROUPS, MODES } from './course-finder';
import { courseSlug, durText } from '../course-format';
import { courseView } from './course-details';

export const FEE_PAGE = {
  title: 'UPSC Coaching Fee Structure, IAS Course Fees in Delhi | Vajiram & Ravi IAS Institute',
  description: 'Vajiram & Ravi UPSC course fees, classroom and LIVE-Online: General Studies, CSAT, mentorship, Prelims and Mains test series, optional subjects and modules, with each course’s duration.',
  crumbs: [['/', 'Home'], ['/fee-structure', 'Fee structure']],
  // the official page's title (user 2026-12-09, "update the fee structure title to this"; was 'UPSC coaching fee structure')
  heading: 'UPSC Coaching Fees Structure, IAS Course Fees in Delhi',
  intro: 'The fee and duration of every Vajiram & Ravi programme, in the classroom and LIVE-Online, so you can plan your preparation and your budget.',
  // the byline under the lede, as on /disclaimer (user 2026-12-09, "can we add these details to fee structure page"): the disclaimer's
  // author and date, to confirm with the content team; the read time counted from the page's text at 220 words a minute (904 words
  // shown, 9 Dec 2026)
  by: 'Vajiram Content Team', // the author page's name (user 2026-12-15, was VR Content Team)
  byHref: '/vajiram-content-team/',
  updated: '2026-11-03',
  updatedText: '3 November 2026',   // the live page's date (03-11-2026, read 21 Dec 2026; was 20 October 2026)
  readTime: '4 min read',
  modesLabel: 'Mode of learning',
  modes: MODES,
  note: 'Fees are revised from time to time.',
  noun: ['course', 'courses'],
  card: { fee: 'Fee', gst: 'incl. GST', noFee: 'Fee on request', duration: 'Duration', noDur: 'Duration to be announced', features: 'Key features', view: 'View course' },
  // the official page's table of contents and sections, verbatim (user 2026-12-08, "this is the table of content", with a
  // screenshot of the live page's four entries; read 8 Dec 2026). The side index lists them; each is a section of the page.
  sideTitle: 'On this content',
  toc: [
    { id: 'structure', label: 'Vajiram & Ravi UPSC Coaching Fees Structure' },
    // the official offline and online tables are one here (client feedback, user 2026-12-18: "Combine the offline and online tables
    // into a single table by merging common columns and eliminating redundant information"), under the two official titles joined
    { id: 'fees', label: 'Vajiram & Ravi IAS Coaching Fees for Offline and Online Classes' },
    { id: 'faqs', label: 'UPSC Coaching Fees Structure FAQs' },
  ],
  // the same entries as chips on phones and tablets, short (ours, user 2026-12-09, "optimize the 3 pages for mobile")
  chips: { fees: 'Fees', structure: 'About the fees', updates: 'Latest updates', faqs: 'FAQs' },
  // the official intro (above its table of contents) and the section's own two paragraphs, together under this heading (user
  // 2026-12-08, "combine both and add it in the Vajiram & Ravi UPSC Coaching Fees Structure"), with the official bold lead-in and
  // its "IAS coaching institutes in Delhi" link (to our homepage). A paragraph is a string or an array of strings, {b} and {a, href}.
  structure: [
    [{ b: 'Vajiram & Ravi' }, ' offers different UPSC courses with fees based on the programme, duration, and mode of learning. Vajiram and Ravi\'s fee structure can help aspirants plan their journey effectively, ensuring they receive the right guidance within their budget. Delhi has long been a hub for IAS coaching, attracting thousands of aspirants each year due to its renowned institutes and comprehensive study programs. However, one of the key factors that students consider when choosing the right coaching center is the fees of IAS coaching.'],
    ['Vajiram & Ravi is one of the most prestigious ', { a: 'IAS coaching institutes in Delhi', href: '/' }, ', known for its comprehensive and structured approach to UPSC preparation. With over five decades of experience, it has produced many successful candidates, including top rankers, making it a preferred choice among UPSC aspirants.'],
    'Vajiram & Ravi Programmes offers flexible learning options, including both classroom and online modes, along with a strong faculty, well-researched study material, and regular test series, making it one of the best institutes for IAS coaching in Delhi.',
  ],
  // the official sections' two leads in one, and their shared note once (client feedback, user 2026-12-18)
  fees: {
    lead: 'Vajiram & Ravi offers offline classroom programmes and online courses with different fees and durations, depending on the programme. The table below provides each course\'s fee in both modes and its duration, to help students compare the available options.',
    note: 'Note: Actual fee may vary as updated from time to time.',
  },
  // the fee table (user 2026-12-08, "use table itself"; one table for both modes since 2026-12-18): the official columns. A fee or a
  // duration that differs by mode is a line per mode, labelled; a course run in one mode only is labelled so
  table: { course: 'Course Name', fee: 'Fee Structure', duration: 'Duration', none: '–', noneSr: 'Not given',   // a fee or duration the live page leaves as "-"
 noFee: 'Fee on request', offShort: 'Offline', onShort: 'Online', offOnly: 'Offline only', onOnly: 'Online only', both: 'Offline & online',
    // the search and Mode filter over the table and its Enquire buttons (client feedback, user 2026-12-18); on phones Mode is a filter icon button (user 2026-12-21)
    search: 'Search courses', searchShort: 'Search', mode: 'Mode', modeAll: 'All modes', count: '{n} of {t} courses', noMatch: 'No courses match your search or filter.', clear: 'Clear filters', enquire: 'Enquire', enquireLabel: 'Enquire about a course',
    // the sort beside Mode (user 2026-12-21, "we need to add a sort to filter from A - Z and vice versa"): the page's own order first
    sort: 'Sort', sortDefault: 'Default order', sortAz: 'A – Z', sortZa: 'Z – A',
    // the two fee columns and the duration under each name (user 2026-12-21)
    offFee: 'Offline fee', onFee: 'Online fee', notOffered: 'Not offered', durSr: 'Duration' },
  // each category's card head colour (user 2026-12-08, "each card has a different color", after the homepage Batches cards):
  // the Batches family colours (BFAM / BATCH_GROUPS, lib/data/batches.js) where a family matches, three more for the rest
  tones: {
    gs: '#C64613', 'csat-interview': '#8A5A2B', mentorship: '#3F5B87', 'mains-ts': '#326F66', 'prelims-ts': '#B47A20',
    module: '#9D485B', optional: '#6A5A9C', 'optional-ts': '#7A4F8C', crash: '#2F6F86', 'ifos-postal': '#4E7340',
    // the split groups (2026-12-18) keep their pair's colour
    csat: '#8A5A2B', interview: '#8A5A2B', enrichment: '#2F6F86', ifos: '#4E7340', postal: '#4E7340',
  },
  help: { k: 'Talk to us', t: 'Not sure which programme fits?', p: 'Get a free session with our expert counsellor, with no pressure to enrol.', cta: 'Talk to a counsellor' },
};

// A row: its classroom version (c) and its LIVE-Online version (o), each [name, slug or null, fees, duration or null]; fees is a list
// of [amount, what it covers], amount null when no fee is given. A row with only one version is offered in that mode only.
const same = (name, slug, fees, dur = null) => ({ c: [name, slug, fees, dur], o: [name, slug, fees, dur] });
const f = (n, label) => [n, label];

// The live fee page's rows (classroom c, LIVE-Online o: [name, course slug, fees, duration]), used only to fill in (see the top).
const LIVE = [
  {
    // the live course pages' (see the top), not the fee page's 2027 and ₹1,80,000 / ₹1,95,000 online
    c: ['UPSC General Studies Prelims cum Mains Classroom Programme 2028', 'upsc-gs-course', [f('1,80,000', 'GS'), f('1,95,000', 'GS + CSAT')], '11 months'],
    o: ['UPSC General Studies Prelims cum Mains Online Programme 2028', 'upsc-gs-online-course', [f('1,60,000', 'GS'), f('1,75,000', 'GS + CSAT')], '11 months'],
  },
  {
    c: ['UPSC GS 2 Years PCM Fledgling Classroom Course 2029', '2-year-upsc-course', [f('2,45,000')], '2 years'],
    o: ['UPSC GS 2 Years PCM Fledgling Online Course 2029', '2-year-upsc-online-course', [f('2,25,000')], '2 years'],
  },
  {
    c: ['CSAT Classroom Course for UPSC 2027', 'upsc-csat-course', [f('18,000')], '3.5 months'],
    o: ['CSAT LIVE-Online Course for UPSC 2027', 'upsc-csat-online-course', [f('18,000')], '3.5 months'],
  },
  same('UPSC Mentorship Programme 2027: StepUp Mentorship', 'upsc-mentorship-program', [f('65,000')]),
  same('स्टेपअप मेंटरशिप प्रोग्राम 2027 (Hindi Medium)', 'upsc-mentorship-program-hindi-medium', [f('40,000', '15% discount')]),
  same('StepUp Mains Advance (GS Mains Crash Course)', null, [f('10,000')]),
  { c: ['PowerUp Current Affairs Test Series 2027', 'prelims-test-series-powerup-current-affairs', [f('6,000')], null], o: ['PowerUp Current Affairs Test Series 2027', 'prelims-test-series-powerup-current-affairs', [f('5,000')], null] },
  { c: ['PowerUp Prelims Test Series 2027', 'prelims-test-series-powerup', [f('14,000')], null], o: ['PowerUp Prelims Test Series 2027', 'prelims-test-series-powerup', [f('12,500')], null] },
  { c: ['PowerUp Prelims Combo Programme 2027', 'prelims-test-series-powerup-prelims-combo', [f('17,000')], null], o: ['PowerUp Prelims Combo Programme 2027', 'prelims-test-series-powerup-prelims-combo', [f('15,000')], null] },
  { c: ['Agriculture Optional Coaching 2027', 'upsc-optional-subject-courses-agriculture-classes', [f('54,000')], '20 weeks'] },
  { c: ['Philosophy Optional Coaching 2027', 'upsc-optional-subject-courses-philosophy-classes', [f(null)], '20 weeks'] },
  { c: ['Commerce and Accountancy Optional Coaching 2027', 'upsc-optional-subject-courses-commerce-and-accountancy-classes', [f('54,000')], '20 weeks'] },
  { c: ['Economics Optional Coaching 2027', 'upsc-optional-subject-courses-economics-classes', [f('54,000')], '24 weeks'] },
  { c: ['Geography Optional Coaching 2027', 'upsc-optional-subject-courses-geography-classes', [f('54,000')], '20 weeks'] },
  { c: ['History Optional Coaching 2027', 'upsc-optional-subject-courses-history-classes', [f('54,000')], '24 weeks'] },
  { c: ['Mathematics Optional Coaching 2027', 'upsc-optional-subject-courses-mathematics-classes', [f('64,000')], '30 weeks'] },
  { c: ['Political Science and International Relations (PSIR) Optional Coaching 2027', 'upsc-optional-subject-courses-psir-political-science-and-international-relations-classes', [f('54,000')], '22 weeks'] },
  { c: ['Public Administration Optional Coaching 2027', 'upsc-optional-subject-courses-public-administration-classes', [f('54,000')], '20 weeks'] },
  { c: ['Psychology Optional Coaching 2027', 'upsc-optional-subject-courses-psychology-classes', [f('54,000')], '24 weeks'] },
  { c: ['Sociology Optional Coaching 2027', 'upsc-optional-subject-courses-sociology-classes', [f('54,000')], '20 weeks'] },
  { c: ['Anthropology Optional Coaching 2027', 'upsc-optional-subject-courses-anthropology-classes', [f('54,000')], '24 weeks'] },
  { c: ['Law Optional Coaching 2027', 'upsc-optional-subject-courses-law-classes', [f(null)], null] },
  { o: ['History Optional Online Coaching 2027', 'upsc-optional-subject-courses-history-online-classes', [f('50,000')], '24 weeks'] },
  { o: ['PSIR Optional Online Coaching 2027', 'upsc-optional-subject-courses-psir-online-classes', [f('50,000')], '22 weeks'] },
  { o: ['Geography Optional Online Coaching 2027', 'upsc-optional-subject-courses-geography-online-classes', [f('50,000')], '20 weeks'] },
  { o: ['Public Administration Optional Online Coaching 2027', 'upsc-optional-subject-courses-public-administration-online-classes', [f('50,000')], '20 weeks'] },
  { o: ['Mathematics Optional Online Coaching 2027', 'upsc-optional-subject-courses-mathematics-online-classes', [f('60,000')], '30 weeks'] },
  { o: ['Philosophy Optional Online Coaching 2027', 'upsc-optional-subject-courses-philosophy-online-classes', [f('44,000')], '20 weeks'] },
  { o: ['Agriculture Optional Online Coaching 2027', 'upsc-optional-subject-courses-agriculture-online-classes', [f('50,000')], '20 weeks'] },
  { o: ['Commerce and Accountancy Optional Online Coaching 2027', 'upsc-optional-subject-courses-commerce-accountancy-online-classes', [f('50,000')], '20 weeks'] },
  { o: ['Economics Optional Online Coaching 2027', 'upsc-optional-subject-courses-economics-online-classes', [f('50,000')], '20 weeks'] },
  { o: ['Sociology Optional Online Coaching 2027', 'upsc-optional-subject-courses-sociology-online-classes', [f('50,000')], '20 weeks'] },
  { o: ['Psychology Optional Online Coaching 2027', 'upsc-optional-subject-courses-psychology-online-classes', [f('50,000')], '24 weeks'] },
  { o: ['Law Optional LIVE-Online Course 2027', 'upsc-optional-subject-courses-law-online-classes', [f('50,000')], null] },
  { o: ['Anthropology Optional Online Coaching 2027', 'upsc-optional-subject-courses-anthropology-online-classes', [f('50,000')], '24 weeks'] },
  same('UPSC Mains Test Series 2027: Sure Shot Mains Programme', 'upsc-mains-test-series', [f('27,000')]),
  same('श्योर शॉट मुख्य परीक्षा कार्यक्रम 2027 (Hindi)', 'upsc-mains-test-series-hindi-medium', [f('15,000')]),
  same('Mains Camp Rehearsals 2026 (English and Hindi Medium)', 'mains-test-series-mains-rehearsal', [f('3,500', 'with evaluation'), f('600', 'without evaluation')]),
  same('UPSC Mains CAMP Test Series 2026', 'mains-test-series-camp-mains', [f('10,000', 'Premium'), f('5,000', 'Self-evaluation')]),
  same('Sure Shot Seniors Super 50', null, [f('7,000')]),
  same('Sure Shot Mains 2026 (Full Length Tests)', 'mains-test-series-sure-shot-flt', [f('7,500')]),
  same('Sure Shot Mains Test Series 2026 (Full Version)', 'mains-test-series-sure-shot-full-version', [f('14,000')]),
  same('Sure Shot PYQ Dominator 2027', 'mains-test-series-sureshot-pyq-dominator', [f('24,500')]),
  same('Ranker’s Programme 2026', 'upsc-module-courses-upsc-rankers-program', [f('6,000')]),
  same('SMART Current Affairs Programme for UPSC Prelims and Mains 2027', 'upsc-module-courses-current-affairs-course', [f('28,000')]),
  same('Economics Module for General Studies 2027', 'upsc-module-courses-general-studies-economics-module-for-upsc', [f('22,000')]),
  same('Ethics Crash Course 2026', 'upsc-module-courses-upsc-ethics-crash-course-2026', [f('8,000')]),
  same('Ethics Answer Writing Enrichment Programme 2026', 'upsc-module-courses-ethics-writing-program', [f('10,000')]),
  same('Master Course on PSIR Answer Writing', null, [f('8,500')], '26 weeks'),
  same('Sociology Optional Enrichment 2026', 'optional-enrichment-course-upsc-sociology', [f('17,000')], '14 weeks'),
  same('History Optional Enrichment and Mentorship Course', 'optional-enrichment-course-upsc-history', [f('17,000')], '4 months'),
  same('Anthropology Optional Enrichment Programme 2026', 'optional-enrichment-course-upsc-anthropology', [f('17,000')]),
  { o: ['Public Administration Enrichment cum Mentorship 2026', 'optional-enrichment-course-upsc-public-administration', [f('17,000')], '3 months'] },
];
const LIVE_BY_SLUG = new Map(LIVE.flatMap(r => [r.c, r.o]).filter(v => v && v[1]).map(([, slug, fees, dur]) => [slug, { fees, dur }]));

const amount = fee => (fee || '').replace(/^₹\s*/, '').trim() || null;

// A course's key features are its course page's "This course includes" list (courseView in course-details.js), without the
// line on its batches' modes (the mode switch says that). Server only: the page passes the list to the cards (fee-structure-page.jsx).
const NO_FEATURE = new Set(['device']);

/** Every course on /courses, in the course finder's order, as { id, cat (its category's id), k (classroom, online or both), name,
 *  href, lang, dur, fees: [[amount or null, what it covers]], features: [line] } for the fee cards. */
export const feeCourses = () => DATA.items.map(it => {
  const slug = courseSlug(it), live = LIVE_BY_SLUG.get(slug), n = amount(it.fee);
  const fees = n ? (live && live.fees[0][0] === n ? live.fees : [f(n)]) : (live ? live.fees : [f(null)]);
  return {
    id: it.id, cat: GROUPS.find(g => g.fams.includes(it.f))?.id ?? null, k: it.k,
    name: it.t, href: `/courses/${slug}`, lang: it.l === 'hi' ? 'hi' : undefined,
    dur: durText(it.dur || live?.dur || '') || null, fees,
    features: courseView(it).includes.filter(([icon]) => !NO_FEATURE.has(icon)).map(([, line]) => line),
  };
}).filter(c => c.cat);

/** The official page's two tables as one (client feedback, user 2026-12-18), in its order: each row { name, href, lang, off, on, dur },
 *  off / on the fees in that mode ([[amount or null, what it covers]]) or null when the course is not run in it, dur [offline, online]
 *  (one value when they agree), same when its fees are the same in both (one cell across the two columns). A course in both modes is one row: one name without the mode word ("Classroom", "Online",
 *  "LIVE-Online"), linked to its classroom page (its mode switch leads to the online one), or to its only page. The optional subjects
 *  are separate rows on the official page, classroom and online apart; they are paired here by subject. Server only. */
export const feeTables = () => {
  const pages = new Set(DATA.items.map(courseSlug));
  const href = v => (v && v[1] && pages.has(v[1]) ? `/courses/${v[1]}` : null);
  const plain = n => n.replace(/\s*\b(?:LIVE-Online|Online|Classroom)\b/g, '').replace(/\s+/g, ' ').trim();
  const subject = n => (/ Optional /.test(n) ? (n.match(/\((\w+)\)/)?.[1] || n.split(' Optional ')[0]).toLowerCase() : null);
  const rows = LIVE.map(r => ({ c: r.c, o: r.o }));
  rows.forEach(r => {
    if (!r.c || r.o) return;
    const k = subject(r.c[0]), m = k && rows.find(x => !x.c && x.o && subject(x.o[0]) === k);
    if (m) { r.o = m.o; m.gone = true; }
  });
  return rows.filter(r => !r.gone).map(({ c, o }) => {
    const name = c ? (o && o[0] !== c[0] ? plain(c[0]) : c[0]) : o[0];
    const dur = v => (v && v[3] ? durText(v[3]) || v[3] : null);
    const ds = [c && dur(c), o && dur(o)];
    return { name, href: href(c) || href(o), lang: /[ऀ-ॿ]/.test(name) ? 'hi' : undefined, off: c ? c[2] : null, on: o ? o[2] : null, same: !!(c && o) && JSON.stringify(c[2]) === JSON.stringify(o[2]), dur: c && o && ds[0] !== ds[1] ? ds : [ds[0] ?? ds[1]] };
  });
};

// "Latest UPSC Exam 2027 Updates", the official page's box under its FAQs (user 2026-12-09, "this section is missing add this section
// back"), verbatim from the official site's own feed (vajiramandravi.com/upsc-exam/wp-json/upsc/v1/latest-updates, read 9 Dec 2026; it
// is shared by the official articles and changes there: copy it again when it does). Each line is Rich runs: text, { a, href }. Links to
// pages this site has are local (IGP, Mains Test Series and Mentorship course pages, The Recitals, the syllabus, previous year papers,
// the homepage for "Best UPSC Coaching in India"); the rest go to the official site, in a new tab.
const VR = 'https://vajiramandravi.com';
export const FEE_UPDATES = {
  title: 'Latest UPSC Exam 2027 Updates',
  updated: 'Last updated on Nov, 2026',
  items: [
    [{ a: 'UPSC Interview 2026', href: `${VR}/upsc-exam/upsc-interview/` }, ' is scheduled from 7 December 2026 to 12 February 2027.'],
    [{ a: 'UPSC Interview Guidance Programme (IGP) 2026', href: '/courses/interview-guidance-program-upsc-cse' }, ' by Vajiram & Ravi helps aspirants prepare confidently for the UPSC Personality Test.'],
    [{ a: 'UPSC DAF 2026', href: `${VR}/upsc-exam/daf-upsc/` }, ' application form is available from 11 to 25 November 2026, till 6:00 PM.'],
    [{ a: 'UPSC 2027', href: `${VR}/upsc-exam/upsc-2027/` }, ' Notification will be released on 13 January 2027 at upsconline.nic.in.'],
    ['Download ', { a: 'PIB PRiSM Monthly Magazine 2026', href: `${VR}/pib-monthly-magazine-prism/` }, ' here.'],
    ['Check ', { a: 'UPSC Monthly Current Affairs Magazine The Recitals', href: '/upsc-study-materials/monthly-current-affairs-magazine' }, ' here.'],
    ['Check out the latest ', { a: 'UPSC Syllabus', href: '/upsc-syllabus/' }, ' here.'],
    [{ a: 'UPSC Calendar 2027', href: `${VR}/upsc-exam/upsc-calendar/` }, ' has been released.'],
    ['Enroll in Vajiram & Ravi’s ', { a: 'UPSC Mains Test Series 2027', href: '/courses/upsc-mains-test-series' }, ' for structured answer writing practice, expert evaluation, and exam-oriented feedback.'],
    ['Join Vajiram & Ravi’s ', { a: 'UPSC Mentorship Program 2027', href: '/courses/upsc-mentorship-program' }, ' for personalized guidance, strategy planning, and one-to-one support from experienced mentors.'],
    ['Go through the ', { a: 'UPSC Mains Previous Year Papers', href: '/upsc-previous-year-papers/' }, ' to enhance your preparation.'],
    ['UPSC has released ', { a: 'UPSC Toppers List 2025', href: `${VR}/upsc-exam/upsc-toppers-list/` }, ' with the Civil Services final result on its official website.'],
    ['Also check ', { a: 'Best UPSC Coaching in India', href: '/' }],
  ],
};

// The official page's FAQs, verbatim (user 2026-12-08, the page reworked to the official one's sections). Q5's ₹85,000 disagrees
// with the table's ₹65,000 on the official page itself: reported, not changed.
export const FEE_FAQ_LIVE = {
  title: 'UPSC Coaching Fees Structure FAQs',
  items: [
    { q: 'What is the UPSC fee structure at Vajiram & Ravi?', a: 'The Vajiram & Ravi UPSC fee structure varies by programme, duration, and mode of learning. Fees range from short-term test series and modules to comprehensive General Studies and two-year programmes.' },
    // these two follow the live course pages, as the table does (2026-12-21; the fee page's own answers still say 2027 / 2028)
    { q: 'What is the fee for the Vajiram & Ravi General Studies Programme 2028?', a: 'The UPSC General Studies Prelims Cum Mains Programme 2028 fee is ₹1,80,000 for GS and ₹1,95,000 for GS + CSAT for the offline programme, and ₹1,60,000 for GS and ₹1,75,000 for GS + CSAT for the online programme.' },
    { q: 'What is the fee for the Vajiram & Ravi 2-Year UPSC Course?', a: 'The 2-Year PCM Fledgling Course 2029 costs ₹2,45,000 for offline classes and ₹2,25,000 for online classes.' },
    { q: 'What is the fee for the Vajiram & Ravi CSAT Course?', a: 'The CSAT Classroom Course for UPSC 2027 and CSAT LIVE-Online Course for UPSC 2027 are priced at ₹18,000, with a duration of approximately 3.5 months.' },
    { q: 'How much does the Vajiram & Ravi UPSC Mentorship Programme cost?', a: 'The StepUp Mentorship Programme 2027 is priced at ₹85,000. A separate Hindi-medium StepUp Mentorship Programme is provided at ₹40,000 with a 15% discount.' },
    { q: 'Does Vajiram & Ravi offer online and offline UPSC courses?', a: 'Yes, Vajiram & Ravi offers both offline classroom and online programmes. Students can choose between the two modes depending on their preferred learning style, location, schedule, and course requirements.' },
  ],
};

export const FEE_FAQ = {
  title: 'Fee structure FAQs',
  intro: 'Fees, modes and what the main programmes cost.',
  items: [
    { q: 'What is the UPSC fee structure at Vajiram & Ravi?', a: 'The fee depends on the programme, its duration and the mode of learning. Programmes range from short test series and modules to the General Studies programme and the two-year course.' },
    { q: 'What is the fee for the General Studies Programme 2027?', a: 'The GS Prelims & Mains Classroom Programme is ₹1,80,000, or ₹1,95,000 with CSAT. The LIVE-Online programme is ₹1,60,000.' },
    { q: 'What is the fee for the 2-year UPSC course?', a: 'The 2 Years PCM Fledgling Course 2028 is ₹2,45,000 in the classroom and ₹2,25,000 LIVE-Online.' },
    { q: 'What is the fee for the CSAT course?', a: 'The CSAT Course for UPSC 2027 is ₹18,000, in the classroom and LIVE-Online, and runs for about 3.5 months.' },
    { q: 'How much does the UPSC Mentorship Programme cost?', a: 'The StepUp Mentorship Programme 2027 is ₹58,000. The Hindi-medium StepUp Mentorship Programme is ₹40,000, with a 15% discount.' },
    { q: 'Does Vajiram & Ravi offer online and classroom UPSC courses?', a: 'Yes. Most programmes run both in the classroom and LIVE-Online, so you can choose by how you like to learn, where you live and your schedule.' },
  ],
};
