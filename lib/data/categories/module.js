// vajiramandravi.com/courses/upsc-module-courses/, read on 2026-12-18. The live page is its h1 and ten course cards only (no intro, no
// sections, no FAQs, no links list), so its one section is the cards' own points, a tab a card
export default {
  meta: { title: 'Module Courses', description: 'Module Courses' },
  title: 'UPSC Module Courses',
  courses: {
    title: 'Choose your module course',
    // live card order. Ethics Module 2027 and Ethics Marks Improvement Program 2026 both link to …/ethics-course-for-upsc/, so that card
    // shows once, at the first's place
    list: [
      'upsc-module-courses-prelims-current-affairs-programme',
      'upsc-module-courses-current-affairs-course',
      'upsc-module-courses-ethics-writing-program',
      'upsc-module-courses-general-studies-economics-module-for-upsc',
      'upsc-module-courses-ethics-course-for-upsc',
      'upsc-module-courses-essay-course',
      'upsc-module-courses-upsc-rankers-program',
      'upsc-module-courses-mains-current-affairs-programme',
      'upsc-module-courses-upsc-ethics-crash-course-2026',
    ],
  },
  blocks: [
    {
      type: 'included', tab: 'What you get',
      title: 'What you get in each module course',
      label: 'Choose a course',
      tabs: [
        { id: 'smart-prelims', label: 'SMART Prelims', items: [
          ['Key', 'Topics', 'Coverage', 'Covers key current affairs topics comprehensively.'],
          ['In-depth', 'Analysis', 'Analysis', 'Issues analysed in depth, with varied perspectives and solutions.'],
          ['Regular', 'MCQ tests', 'Tests', 'To assess your current affairs knowledge.'],
          ['Current', 'Events', 'Questions', 'Prepares you for question types based on current events.'],
          ['Monthly', 'The Recitals', 'Study material', 'The monthly magazine The Recitals and handouts for additional support.'],
        ] },
        { id: 'smart-ca', label: 'SMART Prelims & Mains', items: [
          ['Prelims', 'Mains, Interview', 'Coverage', 'Current affairs coverage across Prelims, Mains and Interviews.'],
          ['Static', 'Syllabus', 'Integration', 'Current issues integrated with the static syllabus for a complete understanding.'],
          ['Quality', 'Sources', 'Sources', 'High-quality content from The Hindu, PIB, Yojana and more.'],
          ['Regular', 'Practice', 'Answer writing', 'Regular practice to enhance your answer writing with current events.'],
          ['New', 'And experienced', 'Who it suits', 'Tailored to the needs of both new and experienced aspirants.'],
        ] },
        { id: 'ethics-writing', label: 'Ethics Answer Writing', items: [
          ['8', 'Case study sessions', 'Case studies', 'Dedicated sessions covering PYQ themes comprehensively.'],
          ['6', 'Section A sessions', 'Section A', 'Dedicated thematic question and answer sessions based on PYQs.'],
          ['6 + 8', 'Mini tests', 'Practice', 'Comprehensive practice: 6 mini tests of Section A and 8 of Section B.'],
          ['Full', 'Length tests', 'Tests', 'Full Length Tests are included.'],
          ['Decision', 'Frameworks', 'Approach', 'Apply practical decision-making frameworks to add depth and dimension to your answers.'],
        ] },
        { id: 'economics', label: 'Economics', items: [
          ['Basics', 'To Budget', 'Coverage', 'Economics basics, current issues, the Economic Survey and Budget analysis.'],
          ['Each', 'Lecture', 'Handouts', 'Handouts after each lecture, covering the Economics syllabus.'],
          ['Chapter', 'MCQs', 'MCQs', 'Chapter-specific MCQs for topic review and clarity.'],
          ['Concise', 'Answers', 'Answer writing', 'Answer writing practice for concise, effective responses.'],
          ['Both', 'Modes', 'Mode', 'Available in Classroom and LIVE-Online modes.'],
        ] },
        { id: 'ethics-module', label: 'Ethics Module', items: [
          ['Clear', 'Concepts', 'Concepts', 'Specially designed to strengthen conceptual clarity.'],
          ['Mini', 'Tests', 'Answer writing', 'Mini tests-cum-answer writing sessions.'],
          ['Test', 'Series', 'Tests', 'A structured test series.'],
          ['Value', 'Added notes', 'Study material', 'Value added notes.'],
          ['1:1', 'Mentorship', 'Mentoring', 'One-on-one mentorship.'],
        ] },
        { id: 'essay', label: 'Essay', items: [
          ['Varied', 'Themes', 'Classes', 'Classes cover various essay themes comprehensively.'],
          ['Concise', 'Handouts', 'Study material', 'Exam-ready content for each theme.'],
          ['Special', 'Focus', 'Focus', 'On philosophical and quote-based essays.'],
          ['Mini', 'Assignments', 'Practice', 'Help you refine your essay writing skills.'],
          ['Detailed', 'Evaluation', 'Tests', 'Tests offer exam-like practice with detailed evaluation.'],
        ] },
        { id: 'rankers', label: 'Ranker’s Programme', items: [
          ['Rank', 'Improvement', 'Goal', 'Helps improve your performance and rank.'],
          ['SMART', 'Current affairs', 'Current affairs', 'The SMART Current Affairs Programme.'],
          ['Essay', 'Programme', 'Essay', 'The Essay Programme.'],
          ['Sureshot', 'Mains tests', 'Tests', 'The Sureshot Mains Test Series, with mentorship.'],
        ] },
        { id: 'smart-mains', label: 'SMART Mains', items: [
          ['Value', 'Addition', 'Coverage', 'Comprehensive coverage and value addition.'],
          ['Rigorous', 'Schedule', 'Schedule', 'A rigorous schedule.'],
          ['Study', 'Material', 'Resources', 'Resources and study material.'],
          ['Dynamic', 'Assessment', 'Feedback', 'Dynamic assessment and feedback.'],
          ['Holistic', 'Preparation', 'Approach', 'Holistic preparation.'],
        ] },
        { id: 'ethics-crash', label: 'Ethics Crash Course', items: [
          ['6', 'Concept classes', 'Classes', 'Structured concept classes.'],
          ['6', 'Writing sessions', 'Answer writing', 'Intensive answer writing sessions via mini tests.'],
          ['4 + 3', 'Sessions', 'Theory and cases', '4 theory and 3 case study sessions.'],
          ['3 + 2', 'Tests', 'Tests', '3 half-length and 2 full-length tests.'],
          ['1:1', 'Mentorship', 'Mentoring', 'Personalised 1:1 mentorship.'],
          ['Value', 'Addition', 'Revision', 'Value addition and revision sessions.'],
        ] },
        { id: 'ethics-marks', label: 'Ethics Marks Improvement', items: [
          ['Full', 'Syllabus', 'Classes', 'Classes cover the full Ethics syllabus with interlinkages.'],
          ['PYQ', 'Case studies', 'Case studies', 'Case study sessions focus on PYQs and decision-making.'],
          ['Q&A', 'Section A', 'Section A', 'Q&A sessions for Section A with key PYQ themes.'],
          ['Enriched', 'Content', 'Content', 'Enriched with keywords, examples and diagrams.'],
        ] },
      ],
    },
  ],
};
