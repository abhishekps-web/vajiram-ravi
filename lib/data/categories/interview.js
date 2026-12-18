// The live page vajiramandravi.com/courses/interview-guidance-program/, read on 2026-12-18
export default {
  meta: {
    title: 'UPSC Interview Guidance Program 2026, UPSC IGP',
    description: 'Vajiram & Ravi offers the Interview Guidance Program (IGP) for UPSC 2026. Attend a free mock interview to evaluate your thinking and decision-making skills.',
  },
  title: 'UPSC Interview Guidance Program 2026, UPSC IGP',
  courses: {
    title: 'Choose your interview guidance programme',
    lead: 'Vajiram and Ravi’s UPSC Interview Guidance Program provides expert mentorship, personality development and mock interview practice, to help you perform confidently in the Personality Test. The UPSC CSE Interview Guidance Programme (online and offline) and the IFoS Interview Guidance Programme offer one-on-one guidance, mock interviews, DAF-based discussions and expert feedback to improve your communication skills, confidence and interview performance.',
    list: ['interview-guidance-program-upsc-cse', 'interview-guidance-program-ifos'],
  },
  blocks: [
    // "UPSC Interview Guidance Program 2026"
    {
      type: 'overview', tab: 'About',
      title: ['About the', 'UPSC Interview Guidance Program 2026'],
      lead: 'A Personality Test grooming programme to help you prepare for the final round of UPSC CSE 2026. It starts on 11th November 2026 and runs till the last day of the UPSC Interview.',
      pillars: [
        ['More than an interview', 'The UPSC Personality Test assesses your mental alertness, critical thinking, leadership and moral integrity.'],
        ['Society and current affairs', 'It evaluates your ability to connect with society’s needs, stay updated on current affairs and engage meaningfully with modern developments.'],
        ['Honesty and preparation', 'Honesty is key, but thorough self-evaluation and preparation are crucial to meet the board’s expectations.'],
      ],
    },
    // "About Interview Guidance Program (IGP)", with its links
    {
      type: 'text', id: 'about-igp', tab: 'About IGP',
      title: 'About the Interview Guidance Programme (IGP)',
      paragraphs: ['The programme helps you develop analytical, clear and logical exposition, variety and depth of interest, ability for social cohesion, leadership, intellectual and moral integrity, and a balance of judgement. Its features:'],
      list: [
        [{ a: 'UPSC DAF', href: 'https://vajiramandravi.com/upsc-exam/daf-upsc/' }, ' filling sessions by expert faculty members'],
        ['Classes on ', { a: 'UPSC current affairs', href: 'https://vajiramandravi.com/current-affairs/' }],
        ['Free ', { a: 'Mock UPSC Interview', href: 'https://vajiramandravi.com/courses/interview-guidance-program/upsc-cse/' }, ' sessions for practice under the guidance of bureaucrats'],
        'Personalised feedback',
      ],
    },
    // the two live cards' points, a tab a card
    {
      type: 'included', tab: 'What you get',
      title: 'What you get in each programme',
      label: 'Choose a course',
      tabs: [
        { id: 'upsc-cse', label: 'UPSC CSE', items: [
          ['DAF-II', 'Guidance', 'DAF', 'Guidance on DAF-II filling.'],
          ['1', 'Mock interview', 'Practice', 'One mock interview with a panel.'],
          ['Personal', 'Feedback', 'Feedback', 'Personalised feedback and guidance.'],
          ['Current', 'Affairs', 'Classes', 'Dedicated current affairs classes on important topics.'],
        ] },
        { id: 'ifos', label: 'IFoS', items: [
          ['DAF-II', 'Filling classes', 'DAF', 'DAF-II filling classes.'],
          ['IFoS', 'Interview prep', 'Interview', 'IFoS interview preparation.'],
          ['Forest', 'Administration', 'Classes', 'Forest Administration classes.'],
          ['Personal', 'Sittings', 'Mentor', 'Personal sittings with Mr. R. Karthikeyan.'],
          ['Mock', 'Interviews', 'Practice', 'Mock interviews with post-interview assessments.'],
        ] },
      ],
    },
    // "UPSC IGP 2026"
    {
      type: 'cards', id: 'igp-panel', tab: 'IGP Panel',
      title: 'UPSC IGP 2026',
      lead: 'Led by Vajiram & Ravi, designed to help you present your best self.',
      items: [
        ['medal', 'Years of mentoring toppers', 'Including helping students improve their interview scores.'],
        ['shield', 'Honest guidance', 'The UPSC IGP Panel gives you honest and straightforward guidance.'],
        ['target', 'Well prepared for the board', 'So you can face the interview board with confidence.'],
      ],
    },
  ],
  // the live page has no FAQ
  // the live "Check Our Other UPSC Courses" links in order, each as that category's course card (as on GS); its UPSC Interview Guidance
  // Program link is this page
  more: {
    title: 'Check our other UPSC courses',
    dots: 'Choose a position in our other UPSC courses',
    list: [
      'upsc-gs-course', 'prelims-test-series-powerup', 'upsc-mains-test-series', 'upsc-csat-course', 'upsc-mentorship-program',
      'upsc-optional-subject-courses-sociology-classes', 'upsc-mains-optional-subject-test-series-sociology-tests',
      'upsc-module-courses-current-affairs-course', 'upsc-module-courses-ethics-course-for-upsc',
    ],
  },
};
