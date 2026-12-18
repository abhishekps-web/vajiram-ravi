// The live page vajiramandravi.com/courses/upsc-crash-courses/ (Optional Subject Crash Course), read on 2026-12-18
export default {
  meta: { title: 'Optional Subject Crash Course', description: 'Optional Subject Crash Course' },
  title: 'Optional Subject Crash Course',
  // the live page has no introduction under its h1: its four paragraphs sit after the cards (the overview here)
  courses: {
    title: 'Choose your Optional crash course',
    list: [
      'upsc-crash-courses-sociology-course', 'upsc-optional-subject-courses-medical-science-crash-course', 'upsc-crash-courses-history-course',
      'upsc-crash-courses-political-science-international-relations-course', 'upsc-crash-courses-mathematics-course',
      'upsc-crash-courses-commerce-and-accountancy-course',
    ],
  },
  blocks: [
    // the four paragraphs after the cards
    {
      type: 'overview', tab: 'About',
      title: ['About the', 'Optional Subject Crash Course'],
      lead: 'The UPSC Civil Services Exam is highly competitive, and candidates spend years mastering its subjects. In the Mains, your Optional Subject Papers 1 & 2 are crucial and can significantly impact your final rank: choosing the right Optional and focusing your preparation can be the key to a top rank.',
      pillars: [
        ['For UPSC Mains 2026', 'With UPSC Mains 2026 approaching, the Optional Subject Crash Courses 2026 are designed to help you excel in your chosen Optional Subject.'],
        ['Classes with a Test Series', 'Classroom sessions combined with a comprehensive Test Series, to optimise your Optional preparation under the guidance of our expert faculty.'],
        ['Experienced faculty', 'In-depth understanding of concepts, effective study strategies and targeted resources, through engaging lectures, interactive sessions and personalised guidance, to help you navigate your Optional with confidence.'],
      ],
    },
    // the course cards' own points, a tab a course in the cards' order
    {
      type: 'included', tab: 'What you get',
      title: 'What you get in each crash course',
      label: 'Choose a course',
      tabs: [
        { id: 'sociology', label: 'Sociology', items: [
          ['Sectional', '& full-length', 'Tests', 'Sectional and full-length tests.'],
          ['UPSC', 'Pattern', 'Questions', 'Questions based on UPSC patterns, curated by experienced faculty.'],
          ['Multi-tier', 'Assessment', 'Evaluation', 'Evaluation focuses on multi-tier assessment.'],
          ['Model', 'Answers', 'Discussion', 'Thorough test discussions and detailed model answers for each test.'],
          ['PYQs', 'Key topics', 'Classes', 'Classes covering key topics and PYQs.'],
          ['Both', 'Modes', 'Mode', 'Available in offline and online mode.'],
        ] },
        { id: 'medical-science', label: 'Medical Science', items: [
          ['50', 'Sessions', 'Classes', 'Interactive sessions with a focus on flowcharts, case studies and answer writing.'],
          ['Full', 'Syllabus', 'Coverage', 'Comprehensive coverage of the UPSC Medical Science Optional syllabus.'],
          ['Expert', 'Faculty', 'Faculty', 'Guidance on key topics like anatomy, biochemistry and pharmacology.'],
          ['Regular', 'Tests', 'Tests', 'Sectional tests and personalised feedback for performance tracking.'],
          ['Updated', 'Material', 'Study material', 'Updated study materials to boost your UPSC preparation effectively.'],
        ] },
        { id: 'history', label: 'History', items: [
          ['Sectional', '& full-length', 'Tests', 'Sectional and full-length tests.'],
          ['UPSC', 'Pattern', 'Questions', 'Questions based on UPSC patterns, curated by experienced faculty.'],
          ['Multi-tier', 'Assessment', 'Evaluation', 'Evaluation focuses on multi-tier assessment.'],
          ['Model', 'Answers', 'Discussion', 'Thorough test discussions and detailed model answers for each test.'],
          ['PYQs', 'Key topics', 'Classes', 'Classes covering key topics and PYQs.'],
        ] },
        { id: 'psir', label: 'PSIR', items: [
          ['Sectional', '& full-length', 'Tests', 'Sectional and full-length tests.'],
          ['UPSC', 'Pattern', 'Questions', 'Questions based on UPSC patterns, curated by experienced faculty.'],
          ['Multi-tier', 'Assessment', 'Evaluation', 'Evaluation focuses on multi-tier assessment.'],
          ['Model', 'Answers', 'Discussion', 'Thorough test discussions and detailed model answers for each test.'],
          ['PYQs', 'Key topics', 'Classes', 'Classes covering key topics and PYQs.'],
          ['Both', 'Modes', 'Mode', 'Available in offline and online mode.'],
        ] },
        { id: 'mathematics', label: 'Mathematics', items: [
          ['Sectional', '& full-length', 'Tests', 'Sectional and full-length tests.'],
          ['UPSC', 'Pattern', 'Questions', 'Questions based on UPSC patterns, curated by experienced faculty.'],
          ['Multi-tier', 'Assessment', 'Evaluation', 'Evaluation focuses on multi-tier assessment.'],
          ['Model', 'Answers', 'Discussion', 'Thorough test discussions and detailed model answers for each test.'],
          ['PYQs', 'Key topics', 'Classes', 'Classes covering key topics and PYQs.'],
          ['Both', 'Modes', 'Mode', 'Available in offline and online mode.'],
        ] },
        { id: 'commerce', label: 'Commerce & Accountancy', items: [
          ['Sectional', '& full-length', 'Tests', 'Sectional and full-length tests.'],
          ['UPSC', 'Pattern', 'Questions', 'Questions based on UPSC patterns, curated by experienced faculty.'],
          ['Multi-tier', 'Assessment', 'Evaluation', 'Evaluation focuses on multi-tier assessment.'],
          ['Model', 'Answers', 'Discussion', 'Thorough test discussions and detailed model answers for each test.'],
          ['PYQs', 'Key topics', 'Classes', 'Classes covering key topics and PYQs.'],
          ['Both', 'Modes', 'Mode', 'Available in offline and online mode.'],
        ] },
      ],
    },
    // "Crash Courses are available for the following UPSC Optional Subjects:", its thirteen subjects in the live order
    {
      type: 'text', id: 'crash-subjects', tab: 'Subjects',
      title: 'Crash courses are available for the following UPSC Optional Subjects',
      list: [
        'Anthropology', 'Agriculture', 'Public Administration', 'Political Science & International Relations', 'Mathematics', 'Geography', 'Sociology',
        'Philosophy', 'History', 'Economics', 'Psychology', 'Commerce & Accountancy', 'Medical Science',
      ],
    },
    // "Benefits of Joining an Optional Subject Crash Course for UPSC Mains 2024": its two opening paragraphs and its closing one in the lead,
    // its five points as the panel
    {
      type: 'panel', id: 'crash-benefits', tab: 'Benefits',
      title: 'Benefits of joining an Optional Subject Crash Course for UPSC Mains 2024',
      lead: 'Aspirants rightly put much effort into General Studies, but neglecting the Optional Subject can be a critical misstep: a strategically chosen Optional, with focused preparation, can significantly enhance your final rank. With our faculty’s expertise, targeted study materials and a structured approach, a crash course helps you enhance your knowledge, manage your time and approach the exam with confidence: preparation that plays a pivotal role in securing a rank in the UPSC CSE.',
      items: [
        ['target', 'Targeted learning and enhanced understanding', 'Crafted for the specific demands of your Optional, with concentrated guidance and a curated selection of resources for a deeper grasp of key concepts.'],
        ['mentor', 'Expert faculty and valued mentorship', 'Our highly experienced faculty, with an in-depth understanding of the subject, give invaluable insights, answer your queries precisely and equip you with effective study strategies.'],
        ['syllabus', 'Comprehensive subject coverage', 'Classroom sessions combined with a comprehensive test series cover the entire syllabus, leaving no gaps in your preparation.'],
        ['clock', 'Enhanced time management skills', 'Structured study schedules and strategically timed practice tests help you manage your time, optimise your preparation and maximise learning.'],
        ['pass', 'Confidence through regular assessment', 'Regular assessments and constructive feedback show where to improve and build the confidence to approach the exam with composure and focus.'],
      ],
    },
  ],
};
