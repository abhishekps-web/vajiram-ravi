// vajiramandravi.com/courses/upsc-optional-subject-courses/, read on 2026-12-18. Each subject's Classroom and LIVE-Online cards carry the
// same points (the online ones drop "Flexibility with both modes"), so What you get has one tab a subject, the cards' points each once.
// The FAQs are the live page's (its CMS data and FAQPage JSON-LD), word for word
export default {
  meta: {
    title: 'UPSC Optional Subject Coaching for IAS 2027',
    description: 'Join Vajiram & Ravi UPSC optional courses with flexible online and offline modes, complete syllabus coverage, and expert guidance for better Mains performance.',
  },
  title: 'Best UPSC Optional Subjects Coaching 2027',
  courses: {
    title: 'Choose your optional subject course',
    lead: 'UPSC Optional Subject Coaching by Vajiram and Ravi provides subject-specific guidance, expert faculty support and structured preparation to help aspirants excel in the Optional paper. Agriculture, Philosophy, Commerce and Accountancy, Economics, Geography, History, Mathematics, PSIR, Public Administration, Psychology, Sociology, Law and Anthropology Optional Coaching are available online and offline, with in-depth coverage, answer-writing practice and conceptual clarity.',
    // live card order: the thirteen Classroom courses, then the thirteen LIVE-Online ones
    list: [
      'upsc-optional-subject-courses-agriculture-classes',
      'upsc-optional-subject-courses-philosophy-classes',
      'upsc-optional-subject-courses-commerce-and-accountancy-classes',
      'upsc-optional-subject-courses-economics-classes',
      'upsc-optional-subject-courses-geography-classes',
      'upsc-optional-subject-courses-history-classes',
      'upsc-optional-subject-courses-mathematics-classes',
      'upsc-optional-subject-courses-psir-political-science-and-international-relations-classes',
      'upsc-optional-subject-courses-public-administration-classes',
      'upsc-optional-subject-courses-psychology-classes',
      'upsc-optional-subject-courses-sociology-classes',
      'upsc-optional-subject-courses-law-classes',
      'upsc-optional-subject-courses-anthropology-classes',
      'upsc-optional-subject-courses-history-online-classes',
      'upsc-optional-subject-courses-psir-online-classes',
      'upsc-optional-subject-courses-geography-online-classes',
      'upsc-optional-subject-courses-public-administration-online-classes',
      'upsc-optional-subject-courses-mathematics-online-classes',
      'upsc-optional-subject-courses-anthropology-online-classes',
      'upsc-optional-subject-courses-philosophy-online-classes',
      'upsc-optional-subject-courses-agriculture-online-classes',
      'upsc-optional-subject-courses-commerce-accountancy-online-classes',
      'upsc-optional-subject-courses-economics-online-classes',
      'upsc-optional-subject-courses-sociology-online-classes',
      'upsc-optional-subject-courses-psychology-online-classes',
      'upsc-optional-subject-courses-law-online-classes',
    ],
  },
  blocks: [
    // the live course cards' points, a tab a subject in the cards' order
    {
      type: 'included', tab: 'What you get',
      title: 'What you get in each optional course',
      label: 'Choose a subject',
      lead: 'Choose a subject to see what its Classroom and LIVE-Online courses offer.',
      tabs: [
        { id: 'agriculture', label: 'Agriculture', items: [
          ['2', 'Papers', 'Coverage', 'In-depth coverage of Paper I and II with PYQ analysis.'],
          ['Daily', 'Answer writing', 'Practice', 'Daily answer writing practice to refine presentation skills.'],
          ['15', 'Unit-wise tests', 'Tests', 'For ongoing assessment of progress.'],
          ['Dedicated', 'Doubt sessions', 'Doubts', 'Doubt-solving sessions during and after classes.', ['Personalised one-on-one doubt discussions']],
          ['16', 'Books', 'Study material', 'Meticulously researched study materials, a 16-book set.'],
        ] },
        { id: 'philosophy', label: 'Philosophy', items: [
          ['2.5', 'Hours a day', 'Classes', '6 days a week, covering both Paper I & II comprehensively.'],
          ['Clear', 'Explanations', 'Concepts', 'Clear and concise explanations of complex philosophical concepts, for easy understanding.'],
          ['Regular', 'Answer writing', 'Practice', 'Answer writing practice and class tests, with personalised feedback for improvement.'],
          ['Real-life', 'Examples', 'Approach', 'To connect philosophical theories with practical applications.'],
        ] },
        { id: 'commerce-accountancy', label: 'Commerce & Accountancy', items: [
          ['2', 'Papers', 'Coverage', 'Complete coverage of Paper I and II with PYQ discussions.'],
          ['2.5', 'Hours a day', 'Classes', 'Structured classes, 6 days a week, for thorough preparation.'],
          ['Integrated', 'Answer writing', 'Practice', 'Answer writing practice to enhance writing skills.'],
          ['Regular', 'Class tests', 'Tests', 'For continuous assessment and focused feedback.'],
          ['Both', 'Modes', 'Mode', 'Classroom and Live-Online learning options.'],
        ] },
        { id: 'economics', label: 'Economics', items: [
          ['2.5', 'Hours a day', 'Classes', '6 days a week, for complete syllabus coverage.'],
          ['Simple', 'Explanations', 'Concepts', 'Simplified explanations of complex concepts, for clarity.'],
          ['Regular', 'Answer writing', 'Practice', 'Answer writing practice with previous year questions.'],
          ['Linked', 'Topics', 'Approach', 'Interconnected topics for a holistic understanding of economics.'],
          ['Both', 'Modes', 'Mode', 'Flexible Classroom and Live-Online formats.'],
        ] },
        { id: 'geography', label: 'Geography', items: [
          ['2.5', 'Hours a day', 'Classes', '6 days a week, for thorough coverage of Papers I & II.'],
          ['Clear', 'Explanations', 'Concepts', 'Complex concepts explained with practical examples.'],
          ['Extensive', 'Coverage', 'Topics', 'With current affairs, case studies, maps and diagrams.'],
          ['Regular', 'Class tests', 'Answer writing', 'Integrated answer writing practice, with class tests and feedback.'],
          ['Both', 'Modes', 'Mode', 'Classroom and live-online formats.'],
        ] },
        { id: 'history', label: 'History', items: [
          ['2', 'Papers', 'Coverage', 'Complete coverage of Paper I and II with PYQ discussions.'],
          ['2.5', 'Hours a day', 'Classes', 'Structured classes, 6 days a week, for thorough preparation.'],
          ['Integrated', 'Answer writing', 'Practice', 'Answer writing practice to enhance writing skills.'],
          ['Regular', 'Class tests', 'Tests', 'For continuous assessment and focused feedback.'],
          ['Both', 'Modes', 'Mode', 'Classroom and Live-Online learning options.'],
        ] },
        { id: 'mathematics', label: 'Mathematics', items: [
          ['2.5', 'Hours a day', 'Classes', 'Structured sessions, 6 days a week, covering both Paper I & II.'],
          ['Clear', 'Explanations', 'Concepts', 'Easy-to-understand explanations of complex mathematical concepts.'],
          ['Regular', 'Answer writing', 'Practice', 'Integrated throughout the course to enhance exam readiness.'],
          ['Interactive', 'Learning', 'Approach', 'Active participation and collaborative problem-solving.'],
        ] },
        { id: 'psir', label: 'PSIR', items: [
          ['Strategic', 'Sessions', 'Classes', 'Classroom sessions focused on conceptual clarity and current issues.'],
          ['Concise', 'Study material', 'Study material', 'Lucid explanations, concise study materials and exam-ready content.'],
          ['PSIR', 'Mentorship', 'Mentoring', 'Personalised guidance throughout the preparation.'],
          ['Regular', 'Tests', 'Answer writing', 'Integrated answer writing practice, regular tests and focused feedback.'],
          ['Both', 'Modes', 'Mode', 'Classroom and live-online formats.'],
        ] },
        { id: 'public-administration', label: 'Public Administration', items: [
          ['2.5', 'Hours a day', 'Classes', '6 days a week, covering both Papers I & II comprehensively.'],
          ['Clear', 'Explanations', 'Concepts', 'Complex concepts explained with practical examples.'],
          ['3', 'Class tests', 'Tests', 'With feedback, and integrated answer writing practice.'],
          ['Concise', 'Study material', 'Study material', 'Well-researched, with up-to-date content.'],
        ] },
        { id: 'psychology', label: 'Psychology', items: [
          ['2.5', 'Hours a day', 'Classes', '6 days a week, covering both Paper I & II comprehensively.'],
          ['Simple', 'Explanations', 'Concepts', 'Clear and simple explanations of complex psychological concepts.'],
          ['Regular', 'Answer writing', 'Practice', 'Integrated into the course to enhance response quality.'],
          ['Everyday', 'Examples', 'Approach', 'To help you relate to and apply psychological theories.'],
        ] },
        { id: 'sociology', label: 'Sociology', items: [
          ['2.5', 'Hours a day', 'Classes', 'Daily sessions, 6 days a week, for in-depth learning of Paper I & II.'],
          ['Complete', 'Syllabus', 'Coverage', 'With a focus on conceptual clarity and sociological theories.'],
          ['Clear', 'Explanations', 'Concepts', 'Practical examples and clear explanations for a deep understanding of key concepts.'],
          ['Regular', 'Class tests', 'Answer writing', 'Integrated answer writing practice, with class tests and feedback.'],
          ['Both', 'Modes', 'Mode', 'Classroom and live-online formats.'],
        ] },
        { id: 'law', label: 'Law', items: [
          ['2', 'Papers', 'Coverage', 'Complete coverage of Paper I and II with PYQ discussions.'],
          ['2.5', 'Hours a day', 'Classes', 'Structured classes, 6 days a week, for thorough preparation.'],
          ['Integrated', 'Answer writing', 'Practice', 'Answer writing practice to enhance writing skills.'],
          ['Regular', 'Class tests', 'Tests', 'For continuous assessment and focused feedback.'],
          ['Both', 'Modes', 'Mode', 'Classroom and Live-Online learning options.'],
        ] },
        { id: 'anthropology', label: 'Anthropology', items: [
          ['2.5', 'Hours a day', 'Classes', '6 days a week, with comprehensive coverage of Paper I & II.'],
          ['Clear', 'Explanations', 'Concepts', 'Complex anthropological concepts explained with practical, real-life examples.'],
          ['Regular', 'Class tests', 'Answer writing', 'Integrated answer writing practice, with class tests and feedback for improvement.'],
          ['Special', 'Focus', 'Focus', 'On physical anthropology, theories and PYQ discussions.'],
          ['Both', 'Modes', 'Mode', 'Classroom and live-online formats.'],
        ] },
      ],
    },
    // the live paragraph after the cards (it has no heading there) and its counselling form link
    {
      type: 'text', id: 'optional-coaching', tab: 'Why it matters',
      title: 'Choosing the best UPSC Optional Coaching',
      paragraphs: [
        'Preparing for the Civil Services Examination needs the right strategy, and choosing the best UPSC Optional Coaching is crucial, as it significantly impacts your Mains score. A structured optional course helps with syllabus coverage, answer writing and conceptual clarity. Our UPSC Optional Courses cater to both beginners and advanced aspirants, with expert guidance, updated study material, and classroom or online learning options.',
      ],
      after: [
        ['For counselling, please request a call-back by filling up this form: ', { a: 'Click here', href: 'https://forms.gle/mUP1jenn8RMxuWyo9' }],
      ],
    },
    // the live "What is an Optional Subject in UPSC CSE?"
    {
      type: 'overview', tab: 'About',
      title: ['What is an Optional Subject', 'in UPSC CSE?'],
      lead: 'In the UPSC Civil Services Examination, every candidate chooses one optional subject for the Mains stage. It becomes a key scoring area and can greatly impact your final result.',
      pillars: [
        ['Two papers, 500 marks', 'Paper I and Paper II carry 250 marks each: together, 500 marks of the total Mains score.'],
        ['Graduation-level syllabus', 'The syllabus is at the graduation level, so a deep understanding of concepts is required.'],
        ['Choosing the right course', 'Choosing the right optional course for UPSC depends on your interest, background, and the availability of proper guidance.'],
      ],
    },
    // the live "Why Choose Our UPSC Optional Coaching?"
    {
      type: 'panel', id: 'why-choose', tab: 'Why choose us',
      title: 'Why choose our UPSC Optional Coaching?',
      lead: 'It makes your preparation more effective and less stressful, with complete support at every stage of preparation.',
      items: [
        ['mentor', 'Experienced faculty', 'Years of experience teaching and mentoring UPSC aspirants. They explain complex topics in a simple, easy-to-understand way.'],
        ['syllabus', 'Complete syllabus coverage', 'The entire syllabus is covered in a detailed, structured way, so no topic is left behind.'],
        ['answer', 'Focus on answer writing', 'Special attention to answer writing practice, which is crucial for scoring high marks in Mains.'],
        ['notes', 'Updated study material', 'Well-researched, updated notes based on the latest UPSC exam pattern and previous years’ questions.'],
        ['target', 'Personal guidance', 'Mentors give individual support to help you improve weak areas and stay on track.'],
        ['choose', 'Flexible learning options', 'Choose classroom programmes or UPSC optional coaching online, as is convenient for you.'],
      ],
    },
    // the live "Features of Our UPSC Optional Course"
    {
      type: 'cards', id: 'course-features', tab: 'Features',
      title: 'Features of our UPSC Optional Course',
      lead: 'Expert-led classes, razor-sharp concepts and a proven strategy to boost your Mains score.',
      items: [
        ['pillars', 'Structured course plan', 'The syllabus is divided into small, manageable topics, easier to understand and revise.'],
        ['board', 'Detailed classroom teaching', 'Each topic is explained in depth, with examples and proper explanations.'],
        ['target', 'Regular tests and practice', 'Topic-wise and full-length tests to evaluate your preparation.'],
        ['answer', 'Answer writing sessions', 'Dedicated sessions on writing effective, high-scoring answers.'],
        ['bulb', 'Doubt clearing sessions', 'Regular sessions to solve your queries and strengthen understanding.'],
        ['together', 'Integration with current affairs', 'Important current topics are linked with the optional subject, to make answers more relevant.'],
      ],
    },
    // the live "How to Enroll in UPSC Optional Courses?"
    {
      type: 'steps', tab: 'Admission',
      title: 'How to enroll in UPSC Optional Courses?',
      lead: 'An easy, quick process. Online or offline, enrolling correctly gives you full access to study material, expert guidance and test series.',
      steps: [
        ['Go to the course page', 'Visit the official website, vajiramandravi.com, and click “All Courses” in the main menu.'],
        ['Choose your optional subject', 'Click “Optional Subject Programme” in the sidebar and choose the subject that suits your interest and background.'],
        ['Pick your learning mode', 'Online classes or offline UPSC optional coaching, as is convenient for you.'],
        ['Review course information', 'Read details like course duration, syllabus coverage and features.'],
        ['Fill out the registration form', 'With your personal details, such as name, phone number and email.'],
        ['Complete the fee payment', 'Pay the course fee with the available payment methods to confirm your seat.'],
        ['Receive enrollment confirmation', 'By email/SMS, with login details or the class schedule.'],
        ['Start attending classes', 'Begin your UPSC Optional Coaching classes and follow the study plan regularly.'],
      ],
    },
  ],
  faqTitle: 'UPSC Optional Subjects Course FAQs',
  // the live page's six questions, word for word, in two topic tabs
  faq: [
    { id: 'subject', tab: 'The optional', items: [
      { q: 'Which optional subject is best for UPSC?', a: 'The best optional subject depends on your interest, background, and scoring potential, not a fixed choice.' },
      { q: 'Is optional subject difficult in UPSC?', a: 'The optional subject can be challenging but becomes manageable with the right UPSC optional coaching and practice.' },
      { q: 'How important is answer writing for optional subjects?', a: 'Answer writing is very important to score high marks in any UPSC Optional Course.' },
    ] },
    { id: 'coaching', tab: 'Coaching', items: [
      { q: 'Can beginners join UPSC optional courses?', a: 'Yes, beginners can join UPSC optional courses, as they start from basic concepts.' },
      { q: 'Is UPSC optional coaching necessary?', a: 'UPSC optional coaching is not compulsory, but it is highly beneficial, as it provides structured guidance, expert teaching, updated study material, and regular answer writing practice, which significantly improves your chances of scoring high in the optional subject.' },
      { q: 'Can I prepare for the optional subject along with GS?', a: 'Yes, you can prepare your optional along with GS by following a proper study plan.' },
    ] },
  ],
  // the live page's ten links in its order, as GS maps them; its sixth, UPSC Optional Subject Coaching, is this page
  more: {
    title: 'Check our other UPSC courses',
    dots: 'Choose a position in our other UPSC courses',
    list: [
      'upsc-gs-course', 'prelims-test-series-powerup', 'upsc-mains-test-series', 'upsc-csat-course', 'upsc-mentorship-program',
      'upsc-mains-optional-subject-test-series-sociology-tests', 'interview-guidance-program-upsc-cse',
      'upsc-module-courses-current-affairs-course', 'upsc-module-courses-ethics-course-for-upsc',
    ],
  },
};
