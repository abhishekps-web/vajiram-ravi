// The course category pages (user 2026-12-17, client feedback: "Add a 'View all' CTA for each course category that links to the new URL
// or page displaying all courses in that category"), one per group of the course finder that has a `page` (GROUPS, course-finder.js): the
// slug is the live site's own, so the address keeps its search ranking.
// THE COPY IS THE LIVE PAGE'S, vajiramandravi.com/courses/<page>/, and nothing from elsewhere (user 2026-12-17, "do not add any content that
// come form outside this source"), cut short since the same day ("the whole page looks too texty lets cut short the body and in card
// without loosing its meaning"): every fact and figure stays, a point is made once, and no sentence claims more than the live one. The
// course cards themselves are the site's own.
import DATA from '@/lib/data/course-finder.json';
import { GROUPS } from '@/lib/data/course-finder';
import { courseSlug } from '@/lib/course-format';
import { MAINS_EVALUATION } from '@/lib/data/course-details';
// the other categories, one file each, from their live pages (lib/data/categories/, read 2026-12-18)
import optional from '@/lib/data/categories/optional';
import csat from '@/lib/data/categories/csat';
import interview from '@/lib/data/categories/interview';
import mentorship from '@/lib/data/categories/mentorship';
import optionalTs from '@/lib/data/categories/optional-ts';
import mainsTs from '@/lib/data/categories/mains-ts';
import prelimsTs from '@/lib/data/categories/prelims-ts';
import module from '@/lib/data/categories/module';
import crash from '@/lib/data/categories/crash';
import enrichment from '@/lib/data/categories/enrichment';
import ifos from '@/lib/data/categories/ifos';
import postal from '@/lib/data/categories/postal';

export const CATEGORY_PAGE = {
  index: 'On this page',   // the side rail's title
  // the breadcrumb over the page's h1 (the page's own title is its last crumb)
  crumbs: [['/', 'Home'], ['/courses', 'All courses']],
  // the pills over the course cards, the listing page's (CourseFinder.jsx `TABS`)
  status: { label: 'Filter courses', tabs: [['all', 'All'], ['new', 'New'], ['upcoming', 'Upcoming']],
    // the search before the pills (user 2026-12-21, "need to add search here")
    search: 'Search courses', none: 'No courses match your search.', clear: 'Clear search',
    // the empty state when the search finds nothing (user 2026-12-22, "we need a better empty state", after Codecademy's, Uxcel's and
    // Gusto's no-results screens on Mobbin): what was typed, a tip, Clear search, the counsellor
    noneTitle: 'No courses match', noneHint: 'Check the spelling, or try a shorter word such as “GS”, “online” or “Hindi”.',
    noneHelp: 'Not sure which course fits?', noneHelpCta: 'Talk to a counsellor' },
  // the banner under it: /courses' own card, word for word
  help: { k: 'Talk to us', t: 'Not sure which course fits?', p: 'Get a free session with our expert counsellor to guide you.', short: 'Talk to us', label: 'Talk to us: a free session with our expert counsellor', cta: 'Talk to a counsellor' },
  // section id: label. `choose` and `why-choose`, not `courses` and `why`: those ids carry the homepage's own rules
  tabs: { choose: 'Courses', overview: 'About', included: 'What you get', subjects: 'Subjects', fit: 'Who should join', 'why-choose': 'Why choose us', join: 'Admission', faq: 'FAQs' },
  counsel: { title: 'Still unsure about the course?', intro: 'Secure your spot now. Get a free counselling session from our experts' },
};

const CONTENT = {
  optional: optional, csat: csat, interview: interview, mentorship: mentorship, 'optional-ts': optionalTs, 'mains-ts': mainsTs, 'prelims-ts': prelimsTs, module: module, crash: crash, enrichment: enrichment, ifos: ifos, postal: postal,
  gs: {
    meta: {
      title: 'Best UPSC GS Foundation Course for UPSC CSE 2027',
      description: 'Vajiram & Ravi offers Best UPSC Foundation Course in India in both online & offline mode. Check out GS Foundation Course for UPSC exam 2026-2027',
    },
    title: 'UPSC GS Foundation Course - PCM',
    // the site's own course card, with its fee, timings and batch start (user 2026-12-17, "revert the change done on these course cards")
    // the cards' title and the line under it come from GROUPS in `view`; the page's h1 is `title` above, read by search engines and
    // screen readers only
    courses: {
      title: 'Choose your GS Foundation course',
      list: ['upsc-gs-course', 'upsc-gs-online-course', '2-year-upsc-course', '2-year-upsc-online-course'],
    },
    // the live page's own introduction and its paragraph on the course's benefits (user 2026-12-17, with a shot of each: "we need to add a about
    // section for the course under the Choose your GS Foundation course"), in the course page's overview (CourseOverview). The line that sat
    // under the course cards' title is the first point here
    overview: {
      title: ['About the', 'UPSC GS Foundation Course'],
      lead: 'UPSC General Studies PCM Course by Vajiram & Ravi provides comprehensive Prelims and Mains preparation, conceptual clarity, and structured classroom learning to help aspirants build a strong foundation for the Civil Services Examination.',
      // no photo beside the points (user 2026-12-18, "remove this image"); under them the Mains evaluation infographic (ABOUT_IMAGE)
      pillars: [
        ['Two programmes, online and offline', 'GS Prelims & Mains Classroom Programme 2027 and GS 2-Year Fledgling Prelims & Mains Classroom Programme 2028 offer complete syllabus coverage, expert guidance, current affairs integration, and regular assessments for effective exam preparation.'],
        ['Every essential subject', 'It covers all the essential subjects and topics that are included in the UPSC Civil Services Preliminary and Mains Examinations.'],
        ['A thorough understanding', 'It also ensures that candidates receive a thorough understanding of all subjects required for the Exam.'],
      ],
    },
    // the live page's two feature lists and its course cards' points, in the course page's What's included (CourseIncluded): a tab a course
    // or year, [figure, its unit, what it is, the rest] a row
    included: {
      title: 'What you get in each course',
      label: 'Choose a course',
      lead: 'The GS Foundation Course runs 10-11 months, for CSE 2027. The 2 Years Foundation Course is for CSE 2028, and its first year builds your basics.',
      tabs: [
        { id: 'full', label: '11-Month Course', items: [
          ['300+', 'Lectures', 'Classes', '900+ teaching hours, 2.5 hours a day through the week.'],
          ['18', 'Yellow Books', 'Study material', 'On the entire GS syllabus, and The Recitals every month.'],
          ['30', 'Prelims Tests', 'Tests', 'On GS and current affairs.'],
          ['6', 'Months', 'Mains', 'Extended Mains support.'],
          ['Basic', 'Mentoring', 'Support', 'For doubts and strategy, with recorded classes and free interview guidance.'],
        ] },
        { id: 'first', label: '2-Year Course: Year 1', items: [
          ['125', 'Lectures', 'Classes', '400+ teaching hours, 5-6 days a week.'],
          ['6', 'Orange Books', 'Study material', 'With lecture notes, class handouts and The Recitals every month.'],
          ['Weekly', 'MCQ tests', 'Tests', 'MCQ tests every week.'],
          ['Model', 'Answers', 'Mains', 'Answer Writing Programme with feedback and model answers.'],
          ['Mentor', 'Support', 'Support', 'With recorded lectures and the student portal.'],
        ] },
        { id: 'second', label: '2-Year Course: Year 2', items: [
          ['300', 'Lectures', 'Classes', '900+ teaching hours, 2.5 hours a day, 7 days a week.'],
          ['18', 'Yellow Books', 'Study material', 'On the full GS syllabus.'],
          ['30', 'Prelims Tests', 'Tests', 'On GS and current affairs, with explanations.'],
          ['6', 'More months', 'Mains', 'Answer writing with evaluator feedback, and 6 more months of Mains support.'],
          ['Mentor', 'Support', 'Support', 'With recorded lectures.'],
        ] },
      ],
    },
    // the live page's "What is the UPSC Foundation Course?" and its note; the covers are the institute's own General Studies books
    subjects: {
      title: 'What is the UPSC Foundation Course?',
      lead: 'A structured coaching programme that takes you through every subject of the UPSC syllabus, for Prelims and Mains, from the basics to advanced levels.',
      covers: [['History', 'modern-india-1'], ['Polity', 'polity-governance-1'], ['Economy', 'indian-economy-1'], ['Geography', 'geography-1'], ['Environment', 'environment-ecology-1'], ['Science & Technology', 'science-technology-1'], ['Current Affairs', 'the-recitals-1']],
      note: {
        t: 'Why a strong GS foundation is essential for UPSC CSE',
        p: 'Prelims and Mains test a wide range of subjects. A solid foundation gives you a roadmap to cover and revise the entire syllabus.',
        points: [['syllabus', 'Understand concepts deeply'], ['news', 'Connect them with current affairs'], ['answer', 'Write effective answers in Mains']],
      },
    },
    fit: {
      title: 'Who should join the UPSC GS Foundation Course?',
      items: [
        ['cap', 'Beginners and first‑time aspirants', 'Learn the full GS syllabus from the basics, in a clear and structured way.'],
        ['clock', 'College students and working professionals', 'Planned classes, study materials and online support help you manage your time.'],
        ['target', 'Repeat aspirants', 'Revise important topics, fill learning gaps and improve in both Prelims and Mains.'],
      ],
    },
    // the live page's "Why Choose Vajiram & Ravi" and "Best UPSC Foundation Course in Delhi", each point once
    why: {
      title: 'Why choose Vajiram & Ravi for UPSC GS coaching?',
      lead: 'The best UPSC Foundation Course in Delhi, from one of the most trusted names in GS coaching.',
      items: [
        ['mentor', 'Experienced faculty', 'They share how UPSC thinks and evaluates answers. Their regular feedback keeps you aligned with the exam pattern.'],
        ['medal', 'Consistent results and rankers', 'Successful candidates year after year, many with top ranks in the Civil Services Examination.'],
        ['together', 'Prelims and Mains, equally', 'Objective practice for Prelims, and analytical and answer-writing skills for Mains.'],
        ['bulb', 'Concepts linked to current affairs', 'Subject fundamentals first, then current events, with The Recitals magazine every month.'],
        ['calendar', 'Structured teaching', 'Structured pedagogy, quality study material and regular updates to match the UPSC exam pattern.'],
        ['place', 'Location advantage', 'In Old Rajinder Nagar, the hub for UPSC preparation, with libraries, bookshops and peer study groups nearby.'],
      ],
    },
    join: {
      title: 'Admission process for the UPSC Foundation Course',
      steps: [
        ['Choose your course', 'Select the GS Foundation Course you want on our website.'],
        ['Fill the admission form', 'Online, with your personal and academic details.'],
        ['Upload your documents', 'ID proof, a photograph, and the PAN Card of the student or parent.'],
        ['Pay the course fees', 'Through the available online payment options.'],
        ['Receive your batch details', 'With study materials, online lectures and mentoring sessions.'],
        ['Start your preparation', 'With structured guidance and resources from the institute.'],
      ],
    },
    faqTitle: 'UPSC GS Foundation Course FAQs',
    // the live page's seven questions, word for word, in topic tabs as on the course page
    faq: [
      { id: 'course', tab: 'The course', items: [
          { q: 'What are foundation courses in UPSC?', a: 'Foundation courses in UPSC are long-term, structured programs designed to help aspirants build a strong base in General Studies.' },
          { q: 'Is the foundation course enough for UPSC?', a: 'A foundation course builds a strong conceptual base, but aspirants also need regular self-study, revision, test practice, and optional subject preparation to succeed in UPSC.' },
          { q: 'How long is the UPSC Foundation course?', a: 'Vajiram & Ravi offers 10-11 month programmes and 2-year comprehensive foundation courses, depending on the aspirant’s preparation timeline and requirements.' },
          { q: 'Is this GS coaching helpful for both Prelims and Mains?', a: 'Yes, the courses are designed to cover Prelims-focused MCQs, Mains answer-writing practice, and current affairs integration, ensuring preparation for both stages of the UPSC CSE.' },
      ] },
      { id: 'why', tab: 'Why Vajiram & Ravi', items: [
          { q: 'Why is Vajiram & Ravi considered the best GS coaching for UPSC?', a: 'Vajiram & Ravi is known for its experienced faculty, high-quality study materials, structured teaching, and consistent UPSC results. Its comprehensive approach ensures that students are well-prepared for all stages of the exam.' },
          { q: 'Which coaching is best for UPSC GS?', a: 'Vajiram & Ravi is one of the best coaching institutes for UPSC GS due to its experienced faculty, comprehensive syllabus coverage, and consistent results.' },
      ] },
      { id: 'fee', tab: 'Fee', items: [
          { q: 'What is the Fee Structure of the Vajiram & Ravi GS course?', a: 'The UPSC foundation course fees for Vajiram & Ravi’s General Studies programmes vary by duration and mode.' },
      ] },
    ],
    // the live page's ten links in its order, each as that category's own course card in the course page's Related courses row (user
    // 2026-12-17, with a shot of it: "Check our other UPSC courses should use this layout"). Its first link, UPSC Foundation Course, is this page
    more: {
      title: 'Check our other UPSC courses',
      dots: 'Choose a position in our other UPSC courses',
      list: [
        'prelims-test-series-powerup', 'upsc-mains-test-series', 'upsc-csat-course', 'upsc-mentorship-program',
        'upsc-optional-subject-courses-sociology-classes', 'upsc-mains-optional-subject-test-series-sociology-tests',
        'interview-guidance-program-upsc-cse', 'upsc-module-courses-current-affairs-course', 'upsc-module-courses-ethics-course-for-upsc',
      ],
    },
  },
};

const must = (v, what) => { if (!v) throw new Error(`Course categories (lib/data/course-categories.js): no ${what}`); return v; };
const bySlug = (slug) => must(DATA.items.find((it) => courseSlug(it) === slug), `course "${slug}"`);

// GS Foundation's sections, written before `blocks`, in its order (the other pages give `blocks`, the live page's sections in its order)
const LEGACY = [['overview', 'overview'], ['included', 'included'], ['subjects', 'subjects'], ['fit', 'cards', 'fit'], ['why', 'panel', 'why-choose'], ['join', 'steps']];
const ID = { overview: 'overview', included: 'included', subjects: 'subjects', steps: 'join' };
const blocksOf = (c) => (c.blocks || LEGACY.filter(([k]) => c[k]).map(([k, type, id]) => ({ ...c[k], type, ...(id && { id }) })))
  .map((b) => ({ ...b, id: ID[b.type] || must(b.id, `id for a "${b.type}" section`), tab: b.tab || CATEGORY_PAGE.tabs[ID[b.type] || b.id] || must(null, `tab for "${b.id}"`) }));

// the intro under a page's h1 joins its About section, first (user 2026-12-18, "we can combine this with the about", on CSAT): the
// course cards then stand under their title alone, as on GS; a page with no About keeps it over the cards
const withIntro = (blocks, intro) => {
  const i = intro ? blocks.findIndex((b) => b.tab === 'About' && (b.type === 'overview' || b.type === 'text')) : -1;
  if (i < 0) return [blocks, intro];
  const b = blocks[i];
  const into = b.type === 'overview' ? { ...b, lead: [intro, ...[].concat(b.lead || [])] } : b.lead ? { ...b, lead: intro, paragraphs: [b.lead, ...(b.paragraphs || [])] } : { ...b, paragraphs: [intro, ...(b.paragraphs || [])] };
  return [blocks.map((x, j) => (j === i ? into : x)), undefined];
};

// GS Foundation's order on every page (user 2026-12-18, "take gs foundation as reference point, after the about all these course
// catogery should show what get or the course features"): the cards, the About, What you get (`included`), then the rest in the live order
const gsOrder = (blocks) => {
  const about = blocks.find((b) => b.tab === 'About' && (b.type === 'overview' || b.type === 'text'));
  const inc = blocks.find((b) => b.type === 'included');
  // a page whose live features are a list of their own (Mentorship, user 2026-12-18) marks it `features`: it comes first after the About
  const feat = blocks.find((b) => b.features && b !== inc);
  return [about, feat, inc, ...blocks.filter((b) => b !== about && b !== inc && b !== feat)].filter(Boolean);
};

// every category page's About ends with the GS course page's Mains evaluation infographic, opening large on a click (user 2026-12-18,
// on GS Foundation, then "update this change in all the category detail course pages"); an About with its own `image` keeps it.
// Module Courses has no About (its live page is the cards alone), so no infographic
const ABOUT_IMAGE = MAINS_EVALUATION;
const withImage = (blocks) => {
  const i = blocks.findIndex((b) => b.tab === 'About' && (b.type === 'overview' || b.type === 'text'));
  return blocks.map((b, j) => (j === i && !b.image ? { ...b, image: ABOUT_IMAGE } : b));
};

const view = (g) => {
  const c = must(CONTENT[g.id], `content for "${g.id}"`);
  const [found, lead] = withIntro(blocksOf(c), c.courses.lead);
  const blocks = withImage(gsOrder(found));
  return {
    ...c,
    id: g.id, slug: g.page, label: g.label,
    meta: c.meta,
    blocks,
    // the cards' title and the line under it are the category's on /courses (GROUPS `label` and `sub`; user 2026-12-18, "use the same
    // name as in the course listing", then "instead of Choose your GS Foundation course use the same body as in the course listing page"),
    // so each content file's own `courses.title` ("Choose your … course") is no longer shown
    courses: { ...c.courses, heading: g.label, title: g.sub, lead, list: c.courses.list.map(bySlug) },
    related: c.more ? { title: c.more.title, lead: null, dots: c.more.dots } : null,
    cards: c.more ? c.more.list.map(bySlug) : [],
    chapters: [['choose', CATEGORY_PAGE.tabs.choose], ...blocks.map((x) => [x.id, x.tab]), ...(c.faq?.length ? [['faq', CATEGORY_PAGE.tabs.faq]] : [])].map(([id, label]) => [1, id, label]),
  };
};

export const categoryPages = () => GROUPS.filter((g) => g.page).map(view);
