// vajiramandravi.com/courses/upsc-mains-optional-subject-test-series/, read on 2026-12-18. Every live card carries the same five points,
// so they share one tab with the live "Features of our Optional Test Series" list, each point once. The live page has no FAQs
export default {
  meta: {
    title: 'Best UPSC Optional Test Series 2027 for IAS Mains Exam',
    description: 'UPSC Optional Test Series 2027 includes both full-length & sectional tests, helping students prepare for Mains Exam. Check Best Optional Test Series in India for IAS Exam',
  },
  title: 'UPSC Optional Test Series 2027',
  courses: {
    title: 'Choose your Optional Test Series',
    lead: 'UPSC Optional Test Series by Vajiram & Ravi provides structured answer-writing practice, detailed evaluations and expert feedback to help aspirants improve their Optional subject performance. The Sociology, Law, Mathematics, Agriculture, History, Anthropology, PSIR and Public Administration Optional Test Series offer targeted practice, performance assessment and answer-writing improvement for better Optional scores.',
    // live card order; the Geography Optional Comprehensive Test Series 2026–27 & 2027–28 card (…/geography-tests/) has no course card yet
    list: [
      'upsc-mains-optional-subject-test-series-agriculture-year-long',
      'upsc-mains-optional-subject-test-series-sociology-tests',
      'upsc-mains-optional-subject-test-series-law-optional',
      'upsc-mains-optional-subject-test-series-mathematics-tests',
      'upsc-mains-optional-subject-test-series-agriculture-tests',
      'upsc-mains-optional-subject-test-series-history-tests',
      'upsc-mains-optional-subject-test-series-anthropology-tests',
      'upsc-mains-optional-subject-test-series-psir-tests',
      'upsc-mains-optional-subject-test-series-economics-tests',
      'upsc-mains-optional-subject-test-series-public-administration-pubad-tests',
      'upsc-mains-optional-subject-test-series-mathematics-tests-2026-27',
      'upsc-mains-optional-subject-test-series-philosophy-tests',
      'upsc-mains-optional-subject-test-series-commerce-accountancy-tests',
      'upsc-mains-optional-subject-test-series-psychology-tests',
      'upsc-mains-optional-subject-test-series-medical-science-tests',
    ],
  },
  blocks: [
    // the live "UPSC Optional Test Series 2027" and its list of subjects
    {
      type: 'text', id: 'test-subjects', tab: 'About',
      title: 'About the UPSC Optional Test Series 2027',
      lead: 'Crafted to help you master your chosen optional subject and maximise your score in the Civil Services Examination. Optional subjects can significantly affect your overall ranking, so the series aims at comprehensive preparation and in-depth understanding.',
      paragraphs: ['At Vajiram & Ravi, we offer the UPSC Optional Test Series 2027 in:'],
      list: ['Anthropology', 'History', 'Mathematics', 'Public Administration', 'PSIR', 'Law', 'Medical Science', 'Sociology', 'Psychology', 'Philosophy', 'Geography', 'Commerce and Accountancy', 'Economics'],
    },
    // the live "Optional Test Series 2027" and its features, merged with the cards' points
    {
      type: 'included', tab: 'Features',
      title: 'What you get in the Optional Test Series 2027',
      label: 'Choose a course',
      lead: 'Full-length and sectional tests to prepare you thoroughly for the UPSC Civil Services Main Exam 2027. The primary goal: helping you master the art of answer writing.',
      tabs: [
        { id: 'all-subjects', label: 'All optional subjects', items: [
          ['Full', 'Length & sectional', 'Tests', 'The series comprises sectional and full-length tests.'],
          ['Both', 'Modes', 'Mode', 'Available in both online and offline modes.'],
          ['UPSC', 'Pattern', 'Questions', 'Based on the current UPSC CSE pattern, curated by highly qualified and experienced faculty.'],
          ['3', 'Dimensions', 'Evaluation', 'Answers are assessed for their content, structure and flow.', ['Concepts', 'Structure', 'Language']],
          ['Tiered', 'Review', 'Cross-checking', 'Many levels of assessment and cross-checking deepen the evaluation.', ['Evaluator', 'Reviewer', 'Final Markup']],
          ['Answer', 'Writing', 'Focus', 'Improves your ability to write answers in a sustainable and comprehensive manner.'],
          ['Personal', 'Feedback', 'Feedback', 'Constructive, personalised feedback to help you write answers effectively and holistically.'],
          ['In-depth', 'Discussion', 'Test discussion', 'A thorough discussion of each test by the experienced optional faculty.'],
        ] },
      ],
    },
    {
      type: 'panel', id: 'best-features', tab: 'Why choose',
      title: 'Best Optional Test Series for UPSC Mains',
      lead: 'A structured and focused approach to mastering your optional subject, to build your confidence and competence. Join us and move closer to your goal of success in the Civil Services Examination.',
      items: [
        ['syllabus', 'Comprehensive coverage', 'Each test is designed to cover the entire syllabus of the optional subject, for a robust understanding of every topic.'],
        ['bulb', 'Quality questions', 'A mix of conceptual and applied questions, mirroring the complexity and variety of the actual UPSC exam.'],
        ['answer', 'Model answers', 'Detailed model answers and explanations for each question show the ideal approach and content required.'],
        ['target', 'Performance analysis', 'Thorough analysis and feedback highlight your strengths and areas for improvement, to fine-tune your preparation.'],
        ['mentor', 'Expert guidance', 'Experienced faculty who specialise in your optional subject help you navigate tricky concepts and develop effective strategies.'],
        ['calendar', 'Continuous improvement', 'Regular tests and assessments keep you consistently improving and on track with your preparation.'],
      ],
    },
    {
      type: 'text', id: 'mains-optional', tab: 'Mains',
      title: 'UPSC Mains Optional Test Series',
      paragraphs: [
        'Expertly designed to elevate your preparation for the Optional Subject, which plays a critical role in your final ranking, with thorough preparation and deep insights into your chosen subject. Each test covers the entire syllabus, with a mix of conceptual, analytical and applied questions that reflect the complexity and diversity of the actual UPSC Mains exam. Every question comes with a model answer and extensive explanations of the ideal approach and content the examiners expect.',
        'A structured, focused and intensive approach to help you excel in your optional subject, boost your overall score in the Civil Services Examination and increase your chances of success in the UPSC Mains.',
      ],
    },
  ],
  // the live "Check Our Other UPSC Courses" links in its order, each as that category's course card, as on GS Foundation. Its "UPSC Optional
  // Test Series 2027" link is this page
  more: {
    title: 'Check our other UPSC courses',
    dots: 'Choose a position in our other UPSC courses',
    list: [
      'upsc-gs-course', 'prelims-test-series-powerup', 'upsc-mains-test-series', 'upsc-csat-course', 'upsc-mentorship-program',
      'upsc-optional-subject-courses-sociology-classes', 'interview-guidance-program-upsc-cse',
      'upsc-module-courses-current-affairs-course', 'upsc-module-courses-ethics-course-for-upsc',
    ],
  },
};
