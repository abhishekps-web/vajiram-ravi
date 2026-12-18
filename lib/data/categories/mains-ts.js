// vajiramandravi.com/courses/mains-test-series/ (UPSC Mains Test Series), read on 2026-12-18
export default {
  meta: {
    title: 'UPSC Mains Test Series 2027 by Vajiram and Ravi',
    description: 'Join Best UPSC Mains Test Series by Vajiram & Ravi for structured answer writing practice, expert evaluation, and effective time management strategies.',
  },
  title: 'UPSC Mains Test Series',
  // the live page has no introduction under its h1. Its seventh card, श्योर शॉट मुख्य परीक्षा कार्यक्रम 2028
  // (/courses/mains-test-series/upsc-mains-test-series-hindi-medium-2028/), has no course card here yet: its points are its tab in `included`
  courses: {
    title: 'Choose your Mains test series',
    list: [
      'upsc-mains-test-series', 'upsc-mains-test-series-hindi-medium', 'mains-test-series-camp-mains', 'mains-test-series-sureshot-pyq-dominator',
      'mains-test-series-sure-shot', 'mains-test-series-sureshot', 'mains-test-series-essay', 'mains-test-series-mains-rehearsal', 'mains-test-series-sureshot-pyqs',
    ],
  },
  blocks: [
    // "Best UPSC Mains Test Series"
    {
      type: 'overview', tab: 'About',
      title: ['Best UPSC', 'Mains Test Series'],
      lead: 'The UPSC Mains Test Series 2026 mimics the actual Civil Services Mains examination: its format, its time constraints and the difficulty level of its questions.',
      pillars: [
        ['Know the exam', 'Become familiar with the exam pattern, practise answer writing and manage your time effectively in the actual exam.'],
        ['Assess yourself', 'Across a series of tests, evaluate your own performance and identify your strengths and weaknesses.'],
        ['Improve where it counts', 'This self-assessment is crucial for making targeted improvements in your preparation strategy.'],
      ],
    },
    // the course cards' own points, a tab a course; the 2027 and 2028 Sure Shot programmes, and the two PYQ Dominator batches, list the same points
    {
      type: 'included', tab: 'What you get',
      title: 'What you get in each test series',
      label: 'Choose a course',
      lead: 'The features of each Mains test series.',
      tabs: [
        { id: 'sure-shot', label: 'Sure Shot 2027 & 2028', items: [
          ['Comprehensive', 'Tests', 'Tests', 'With comprehensive syllabus coverage, GS and Current Affairs.'],
          ['10', 'Recorded lectures', 'Lectures', 'On answer writing enhancement.'],
          ['UPSC', 'Level evaluation', 'Evaluation', 'Detailed, UPSC-level evaluation and feedback, on time.'],
          ['1:1', 'Mentorship', 'Mentoring', 'Personalised attention: one-to-one mentorship and post-test evaluation sessions.'],
          ['Report', 'Card', 'Tracking', 'A report card for performance tracking.'],
        ] },
        { id: 'sure-shot-hindi-2027', label: 'श्योर शॉट 2027', items: [
          ['40', 'टेस्ट', 'टेस्ट', 'व्यापक टेस्ट'],
          ['असीमित', 'मेंटरशिप', 'मेंटरशिप', 'असीमित मेंटरशिप — सीधे रैंकर्स से'],
          ['UPSC', 'स्तरीय', 'मूल्यांकन', 'UPSC-स्तरीय मूल्यांकन'],
          ['7', 'दिन', 'फीडबैक', '7-दिवसीय फीडबैक गारंटी'],
        ] },
        { id: 'camp', label: 'Mains CAMP 2027', items: [
          ['10+', 'Strategy sessions', 'Sessions', 'On templates & key topics.'],
          ['1:1', 'Mentorship', 'Mentoring', 'Personalised one-on-one mentorship.'],
          ['Rankers', '& experts', 'Evaluation', 'Detailed evaluation by a team of rankers and subject experts.'],
        ] },
        { id: 'pyq-dominator', label: 'PYQ Dominator', items: [
          ['PYQs', 'Decoded', 'Approach', 'Decode PYQs like toppers with Sureshot PYQ Dominator.'],
          ['Theme', 'Based tests', 'Tests', 'Before & after Prelims.'],
          ['Live', 'Workshops', 'Workshops', 'For each GS topic, on Zoom.'],
          ['Structured', 'Notes', 'Notes', 'Brainstorming-based structured note preparation.'],
          ['1:1', 'Mentoring', 'Mentoring', 'Sessions for a personalised strategy.'],
        ] },
        { id: 'seniors', label: 'For Seniors', items: [
          ['Tailored', 'Programme', 'Programme', 'For UPSC Mains aspirants, with comprehensive tests for exam proficiency.'],
          ['PYQ', 'Based lectures', 'Lectures', 'On contemporary and PYQ-based Mains topics.'],
          ['3', 'Tests', 'Mentoring', 'Progress reports and mentorship after every three tests.'],
          ['Weekly', 'Sessions', 'Support', 'For doubt resolution and strategy.'],
          ['Rankers', '& officers', 'Interaction', 'Interactions with rank holders and IAS/IPS officers.'],
          ['Online', 'Classes', 'Answer writing', 'To enhance answer writing skills.'],
        ] },
        { id: 'sure-shot-hindi-2028', label: 'श्योर शॉट 2028', items: [
          ['44', 'टेस्ट्स', 'टेस्ट', '4 चरणों में तैयारी'],
          ['पूरी', 'फ्लेक्सिबिलिटी', 'टेस्ट', 'टेस्ट लिखने में पूरी फ्लेक्सिबिलिटी'],
          ['असीमित', 'मेंटरशिप', 'मेंटरशिप', 'रैंकर्स, प्रोग्राम हेड्स एवं सीनियर मेंटर्स द्वारा असीमित व्यक्तिगत मेंटरशिप'],
          ['90+', 'कक्षाएँ', 'कक्षाएँ', 'विशेष कक्षाएँ – टेस्ट से पहले चर्चा, उत्तर लेखन एवं टेस्ट के बाद विश्लेषण'],
          ['7', 'दिन', 'फीडबैक', '7 दिनों में विस्तृत फीडबैक'],
        ] },
        { id: 'essay', label: 'Essay 2027', items: [
          ['Flexible', 'Submission', 'Submission', 'Flexible submission.'],
          ['7', 'Days', 'Evaluation', 'Quick evaluation: feedback within 7 days of submission.'],
          ['Both', 'Modes', 'Mode', 'Submit online or offline, at the Vajiram & Ravi Centre.'],
        ] },
        { id: 'rehearsals', label: 'Camp Rehearsals 2026', items: [
          ['5', 'Simulation tests', 'Tests', 'Mains simulation tests, including Essay: full-length, full-syllabus papers.'],
          ['Real', 'Exam conditions', 'Conditions', 'Same-day, back-to-back papers, exactly like the actual UPSC Mains.'],
          ['2', 'Papers a day', 'Stamina', 'Time & stamina training builds the endurance they need.'],
          ['3', 'Days', 'Format', 'A compact format: 7th, 8th & 9th August 2026.'],
        ] },
      ],
    },
    // "UPSC Mains Test Series Online"
    {
      type: 'text', id: 'online-mode', tab: 'Online',
      title: 'UPSC Mains Test Series online',
      lead: 'Comprehensive practice and feedback that mirror the actual exam environment.',
      paragraphs: ['In online mode, we help you overcome the challenges aspirants face:'],
      list: [
        'A foundational understanding of how to structure an efficient answer',
        'Comprehensive coverage of significant national and international issues pertinent to the UPSC Mains Exam 2026 and 2027',
        'The ability to prioritise your knowledge',
        'Time management skills to answer all 20 questions in three hours',
        'The practice of writing continuously for three hours',
        'The ability to think critically and holistically',
        'The presentational skills to use charts, graphs and maps when relevant',
      ],
    },
    // "UPSC Mains Answer Writing Test Series"
    {
      type: 'panel', id: 'answer-writing', tab: 'Benefits',
      title: 'UPSC Mains answer writing test series',
      lead: 'Joining a UPSC Mains Answer Writing Test Series for UPSC Mains 2026 offers several benefits.',
      items: [
        ['board', 'A simulated exam environment', 'Experience the actual UPSC Mains exam pattern, time constraints and question formats.'],
        ['target', 'Strengths and weaknesses', 'Regular tests and evaluations show them across subjects and areas, so you focus on what needs improvement.'],
        ['clock', 'Time management', 'Crucial for completing the Mains exam within the allocated time.'],
        ['answer', 'Answer writing practice', 'A critical skill in Mains, and vital for scoring well: ample opportunities to practise and improve it.'],
        ['mentor', 'Feedback and guidance', 'Constructive feedback from experienced mentors and faculty helps you understand your mistakes and develop better strategies.'],
        ['replay', 'Revision and recall', 'Regular tests help you revise and recall important topics, so you retain knowledge and concepts effectively.'],
      ],
    },
    // "Mains Test Series for UPSC"
    {
      type: 'text', id: 'how-it-helps', tab: 'How it helps',
      title: 'Mains Test Series for UPSC',
      lead: 'Every year aspirants join the UPSC Mains Test Series 2026 to raise their answer writing efficiency and their chances of clearing the Main Exam 2026. It has grown to be a crucial resource for all top rankers.',
      paragraphs: ['Mains Test Series for UPSC 2026 will help you:'],
      list: [
        'Master the art of writing answers',
        'Revise the syllabus comprehensively',
        'Enhance contextual, structural and language competency',
        'Strengthen understanding and conceptual clarity',
        'Strategise your preparation with mentor support and guidance',
        'Identify your specific strengths and weaknesses',
        'Get detailed feedback, explanation classes & model answer papers',
      ],
    },
    // its "Evaluation Methodology"
    {
      type: 'text', id: 'evaluation-method', tab: 'Evaluation',
      title: 'Evaluation methodology',
      paragraphs: [
        'Answer sheets are evaluated using the "Competency Prism (Contextual, Succinct, Relevant, Meaningful)", the guidelines our team of experienced evaluators and reviewers follow for every answer sheet.',
        'The evaluation assesses answers in three dimensions:',
      ],
      list: ['Concepts', 'Structure', 'Language'],
      after: [
        'The focus is on useful feedback specific to your answer sheet, so you understand exactly what earned you those marks and what did not.',
        'A tiered system offers many levels of assessment and cross-checking, for a deeper evaluation: Evaluator - Reviewer - Final Markup.',
      ],
    },
    // "Mentor Support and Guidance in Mains Test Series"
    {
      type: 'cards', id: 'mentor-support', tab: 'Mentoring',
      title: 'Mentor support and guidance in Mains Test Series',
      lead: 'With an expert team, mentors evaluate your performance and fine-tune your strategy for the best approach possible. Mentor support is offered offline, online and by telephone.',
      items: [
        ['target', 'Build on strengths', 'Recognising your strengths and suggesting how to build on them.'],
        ['bulb', 'Improve shortcomings', 'Pointing out your shortcomings and suggesting ways to improve them.'],
        ['calendar', 'Individualised strategic planning', 'To strengthen your Main Exam preparation.'],
        ['answer', 'Answer writing strategies', 'Help with answer writing strategies and your progress in them.'],
      ],
    },
  ],
  // the live page has no FAQs and no list of other courses
};
