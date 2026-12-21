import { CENTRE } from './contact.js';

export const FAQ_SECTION = {
  title: 'Frequently asked questions',
  // the counsellor button in a photo hero on phones (HeroCounsellor, text-page.jsx: /fee-structure, /grievance-redressal, /upsc-syllabus)
  ctaLabel: 'Talk to a counsellor: a free session with our expert counsellor',
  intro: 'Still unsure? A counsellor can help, with no pressure to enroll.',
  cta: 'Talk to a counsellor',
  all: 'See all FAQs',
};

export const FAQ_PAGE = {
  title: 'FAQs | Vajiram & Ravi IAS Institute',
  description: 'Answers to common questions about Vajiram & Ravi: our UPSC CSE programmes, classroom and LIVE-Online classes, Hindi medium, test series, batches, registration and how to reach us.',
  crumbs: [['/', 'Home'], ['/faqs', 'FAQs']],
  heading: 'Frequently asked questions',
  intro: 'The institute, programmes, classes, test series and admissions, answered.',
  sideTitle: 'Topics',
  help: { k: 'Talk to us', t: 'Still have a question?', p: 'Get a free session with our expert counsellor, with no pressure to enroll.' },
};

export const FAQ_GROUPS = [
  {
    id: 'about',
    tab: 'About us',
    t: 'About Vajiram & Ravi',
    sub: 'The institute, its history and its results.',
    items: [
      { home: 1, q: 'Which coaching is best for UPSC?', a: 'Vajiram & Ravi is renowned for its comprehensive and structured approach, making it one of the top choices for UPSC coaching in India.' },
      { q: 'When was Vajiram & Ravi founded?', a: 'In 1976, in New Delhi, by Professor P. Velayutham. For nearly five decades the institute has prepared aspirants for all three stages of the Civil Services Examination: the Preliminary Test, the Main Examination and the Personality Test.', link: { label: 'About us', href: '/about' } },
      { q: 'What results have your students achieved?', a: 'In UPSC CSE 2025, all ten of the top ten ranks and 36 of the top 50 were prepared with us, and a Vajiram & Ravi student has been AIR 1 in every UPSC result since 2016.', link: { label: 'See our toppers', href: '/toppers' } },
      { q: 'Does Vajiram & Ravi have other branches?', a: 'No. Vajiram & Ravi, also known as Vajiram & Rao or Vajiram, teaches only at its own centres and has no other branches. Any other institute using the name is not part of Vajiram & Ravi.' },
    ],
  },
  {
    id: 'courses',
    tab: 'Courses',
    t: 'Courses and programmes',
    sub: 'What we teach, and where to begin.',
    items: [
      { home: 2, q: 'When should I start preparing for UPSC?', a: 'Graduates usually join the 1-year GS Prelims cum Mains Programme. College students can start earlier with the 2-year Fledgling programme, which spreads the syllabus across their degree.' },
      { q: 'Which programmes do you offer?', a: 'Twelve UPSC CSE programmes, from the General Studies foundation course and CSAT to the optional subjects, Prelims and Mains test series, mentorship and interview guidance.', link: { label: 'Browse all courses', href: '/courses' } },
      { home: 3, q: 'What does the GS Prelims cum Mains Programme include?', a: 'Daily classes across the full General Studies syllabus, printed study material, Prelims and Mains tests, and mentoring, in the classroom or LIVE-Online.' },
      { home: 5, q: 'Do you offer coaching for optional subjects?', a: 'Yes. Optional coaching runs for 20 to 30 weeks in subjects including Geography, History, Sociology, Psychology, Economics and Political Science, with an Optional Test Series alongside.' },
      { q: 'Do you have a course for CSAT?', a: 'Yes. The CSAT Course prepares you for Prelims Paper II, which is qualifying at 33% but has to be cleared, and a CSAT Test Series runs alongside it.' },
      { q: 'Is there a mentorship programme?', a: 'Yes. The StepUp Mentorship Programme pairs regular tests with a personal mentor who keeps your plan on track week by week, from Prelims to Mains, in English or Hindi.' },
      { home: 6, q: 'How do you prepare students for the UPSC interview?', a: 'The Interview Guidance Programme (IGP) prepares you for the Personality Test with mock interviews and DAF preparation, so you face the board with structure and confidence. There is a programme for the IFoS interview too.' },
    ],
  },
  {
    id: 'classes',
    tab: 'Classes',
    t: 'Classes and study material',
    sub: 'Classroom or online, English or Hindi.',
    items: [
      { q: 'Can I study online?', a: 'Yes. Our programmes run in the classroom in New Delhi and LIVE-Online, with the same teachers and the same tests.' },
      { home: 4, q: 'Can I prepare in Hindi medium?', a: 'Yes. Vajiram & Ravi teaches in English and Hindi, with Hindi-medium mentorship and a Mains Test Series in Hindi.' },
      { q: 'Is study material included?', a: 'Yes. Notes, test series and interview preparation are all in one place, and the GS Prelims cum Mains Programme comes with printed study material.' },
      { q: 'Do you have free study resources?', a: 'Yes: daily current affairs, The Recitals monthly magazine, previous year papers with the answer key, infographics, Kurukshetra Magazine and Prelims quick revision notes, all free.', link: { label: 'Study materials', href: '/#resources' } },
      { q: 'Is there a Vajiram & Ravi app?', a: 'Yes. Search for Vajiram IAS on the App Store or Google Play.' },
    ],
  },
  {
    id: 'tests',
    tab: 'Test series',
    t: 'Test series',
    sub: 'Practice for Prelims, Mains and your optional.',
    items: [
      { home: 7, q: 'Can I join a test series without a full course?', a: 'Yes. The Prelims, Mains and Optional test series can be taken on their own, alongside your own preparation.' },
      { q: 'Which test series do you have for Prelims?', a: 'The PowerUp Prelims Test Series, the PowerUp Current Affairs Test Series and Prelims CAMP: full-length tests with the reasoning behind every answer, plus current affairs.' },
      { q: 'Which test series do you have for Mains?', a: 'The Sure Shot Mains Programme (also in Hindi), Mains CAMP, the Essay Test Series and Sure Shot PYQ Dominator. You write to time, then read what an evaluator would change.' },
      { q: 'How close are your tests to the real paper?', a: '59 questions in Prelims 2025 came from our test series.' },
    ],
  },
  {
    id: 'admissions',
    tab: 'Admissions',
    t: 'Admissions and contact',
    sub: 'Batches, registration and where to find us.',
    items: [
      { q: 'When do the next batches start?', a: 'Every batch that has not started yet, with its start date, is on the Upcoming batches page.', link: { label: 'Upcoming batches', href: '/upcoming-batches' } },
      { q: 'How do I register for a batch?', a: `Register online, or call ${CENTRE.phone.label} for registration or seat allotment, Monday to Saturday, 9 am to 7 pm.` },
      { q: 'Can I speak to someone before I enroll?', a: 'Yes. Book a free call with a Vajiram & Ravi counsellor, with no pressure to enroll.', link: { label: 'Talk to a counsellor', href: '/#contact' } },
      { q: 'Where is the institute?', a: `${CENTRE.address}, ${CENTRE.near.join(' ')}. We are open ${CENTRE.hours.replace('Mon – Sat', 'Monday to Saturday')}.`, link: { label: 'Open in Google Maps', href: CENTRE.maps, external: true } },
      { q: 'How can I contact you?', a: `Call ${CENTRE.phone.label} or email ${CENTRE.email}, Monday to Saturday, 9 am to 7 pm.` },
    ],
  },
];

export const faqSlug = q => q.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export const FAQ_ALL = FAQ_GROUPS.flatMap(g => g.items.map(it => ({ ...it, topic: g.id })));

export const FAQS = FAQ_ALL.filter(i => i.home).sort((a, b) => a.home - b.home);
