// vajiramandravi.com/courses/upsc-indian-forest-service-ifos-coaching/, read on 2026-12-18 (the live page has no meta description and no FAQ)
export default {
  meta: { title: 'UPSC IFoS Coaching', description: '' },
  title: 'UPSC IFoS Coaching',
  courses: {
    title: 'Choose your IFoS course',
    list: [
      'upsc-indian-forest-service-ifos-coaching-forestry', 'upsc-indian-forest-service-ifos-coaching-forestry-tests',
      'upsc-indian-forest-service-ifos-coaching-geology', 'upsc-indian-forest-service-ifos-coaching-geology-tests',
      'interview-guidance-program-ifos',
    ],
  },
  blocks: [
    // the live course cards' own points, a tab a card
    { type: 'included', tab: 'What you get', title: 'What you get in each course', label: 'Choose a course', tabs: [
      { id: 'forestry', label: 'Forestry Optional', items: [
        ['Printed', 'Subject books', 'Study material', 'Printed subject books for reference.'],
        ['Sectional', '& full-length', 'Tests', 'The programme includes sectional and full-length tests.'],
        ['Daily', 'Answer writing', 'Practice', 'Daily answer writing practice is part of the classroom programme.'],
        ['UPSC', 'Previous year questions', 'Discussions', 'Discussions on UPSC previous year questions and core forestry subjects.'],
        ['1:1', 'Mentoring', 'Mentoring', 'One-on-one mentoring with faculty for personalised guidance.'],
      ] },
      { id: 'forestry-tests', label: 'Forestry Test Series', items: [
        ['Forestry', 'Papers', 'Scores', 'Improving scores in Forestry Papers can boost your IFoS result.'],
        ['Writing', 'Skills', 'Focus', 'Focus on writing skills, knowledge, structure and time management.'],
        ['IFoS', '& State Forest Service', 'Who', 'Ideal for IFoS or State Forest Service PSC aspirants.'],
        ['10', 'Days', 'Feedback', 'Tests, with feedback within 10 days of submission.'],
        ['Daily', 'Answer writing', 'Practice', 'Daily answer writing practice, with faculty-led discussions.'],
      ] },
      { id: 'geology', label: 'Geology Optional', items: [
        ['Printed', 'Subject books', 'Study material', 'Printed subject books for reference.'],
        ['Sectional', '& full-length', 'Tests', 'The programme includes sectional and full-length tests.'],
        ['Daily', 'Answer writing', 'Practice', 'Daily answer writing practice is part of the classroom programme.'],
        ['UPSC', 'Previous year questions', 'Discussions', 'Discussions on UPSC previous year questions and core Geology subjects.'],
        ['1:1', 'Mentoring', 'Mentoring', 'One-on-one mentoring with faculty for personalised guidance.'],
      ] },
      { id: 'geology-tests', label: 'Geology Test Series', items: [
        ['Geology', 'Papers', 'Scores', 'Improving scores in Geology Papers can boost your IFoS result.'],
        ['Writing', 'Skills', 'Focus', 'Focus on writing skills, knowledge, structure and time management.'],
        ['IFoS', '& State Forest Service', 'Who', 'Ideal for IFoS or State Forest Service PSC aspirants.'],
        ['10', 'Days', 'Feedback', 'Tests, with feedback within 10 days of submission.'],
        ['Daily', 'Answer writing', 'Practice', 'Daily answer writing practice, with faculty-led discussions.'],
      ] },
      { id: 'interview', label: 'Interview Guidance', items: [
        ['DAF-II', 'Filling classes', 'Classes', 'DAF-II filling classes.'],
        ['IFoS', 'Interview prep', 'Interview', 'IFoS Interview Prep.'],
        ['Forest', 'Administration', 'Classes', 'Forest Administration classes.'],
        ['Personal', 'Sittings', 'Mentoring', 'Personal sittings with Mr. R. Karthikeyan.'],
        ['Mock', 'Interviews', 'Assessment', 'Mock Interviews with post-interview assessments.'],
      ] },
    ] },
    // "Indian Forest Service (IFoS) Coaching" and its "What is Indian Forest Service (IFS)?"
    { type: 'text', id: 'what-is-ifs', tab: 'About', title: 'What is Indian Forest Service (IFS)?', paragraphs: [
      ['The ', { a: 'Indian Forest Service', href: 'https://vajiramandravi.com/upsc-exam/ifos-indian-forest-service/' }, ' (IFoS) is one of the prestigious services in India, conducted by UPSC to recruit candidates for the country’s forestry services. Along with the Indian Administrative Service (IAS) and Indian Police Service (IPS), it is one of the three All India Services, categorised under the Civil Services of India.'],
      'IFS officers are assigned to different state and joint cadres, serving under both the State and Central Governments. Their primary responsibility is to implement the National Forest Policy, which aims to ensure environmental stability and ecological balance. They enjoy a considerable degree of autonomy and authority within their domains, and hold top-level positions in the state forest department.',
      'Overall, the Indian Forest Service plays a crucial role in the conservation and management of forests, contributing to environmental stability and ecological harmony in the country.',
    ] },
    { type: 'panel', id: 'ifs-roles', tab: 'Roles', title: 'Roles and responsibilities of Indian Forest Service (IFS) officials',
      lead: 'IFS officials are entrusted with crucial roles and responsibilities to ensure the protection and preservation of India’s diverse forest ecosystems.',
      items: [
        ['pillars', 'Forest Management', 'Planning, implementation and monitoring of forest-related activities for ecological balance and sustainable practices.'],
        ['place', 'Wildlife Conservation', 'Protection of wildlife, habitat preservation, anti-poaching efforts and biodiversity conservation.'],
        ['choose', 'Forest Development and Utilisation', 'Promoting responsible forest-based industries and sustainable utilisation of forest resources.'],
        ['bulb', 'Forest Research and Planning', 'Conducting scientific studies, gathering data, and formulating conservation and development strategies.'],
        ['people', 'Community Engagement and Forest Rights', 'Engaging with local communities, promoting livelihoods, and ensuring forest rights of tribal and forest-dwelling communities.'],
        ['target', 'Forest Law Enforcement', 'Enforcing forest laws, investigating offences, and combating illegal activities like encroachment and wildlife trafficking.'],
        ['together', 'International Collaboration', 'Representing India globally, collaborating with international organisations on conservation issues.'],
        ['notes', 'Policy Formulation and Implementation', 'Contributing to policy development and monitoring its implementation for effective conservation.'],
        ['shield', 'Disaster Management and Fire Control', 'Managing forest fires and natural disasters, and addressing climate change impacts on forests.'],
        ['cap', 'Public Awareness and Education', 'Creating awareness about forests, biodiversity and environmental conservation through outreach programmes and education.'],
      ] },
    // "Indian Forest Service (IFoS) Examination Eligibility" and "Number of Attempts", which follows it
    { type: 'panel', id: 'ifos-eligibility', tab: 'Eligibility', title: 'IFoS examination eligibility and number of attempts', items: [
      ['place', 'Nationality', 'A citizen of India; a subject of Nepal or Bhutan; a Tibetan refugee who came to India before January 1, 1962, intending to settle permanently in India; or a person of Indian origin who has migrated from Pakistan, Burma, Sri Lanka, East African countries of Kenya, Uganda, the United Republic of Tanzania, Zambia, Malawi, Zaire, Ethiopia, or Vietnam, intending to settle permanently in India.'],
      ['calendar', 'Age limit', 'At least 21 years, and at most 32 for the General category. Relaxations for reserved categories as per government norms: up to 35 years for OBC (Other Backward Classes); 37 for SC/ST (Scheduled Castes/Scheduled Tribes), Ex-servicemen, and Defense Services Personnel disabled in operations during hostilities with any foreign country or in a disturbed area and released as a consequence thereof; and 42 for Persons with Benchmark Disabilities (PwBD).'],
      ['degree', 'Educational qualifications', 'A Bachelor’s degree with at least one of Animal Husbandry & Veterinary Science, Botany, Chemistry, Geology, Mathematics, Physics, Statistics or Zoology, or a Bachelor’s degree in Agriculture, Forestry or Engineering, from a recognised university. Candidates in the final year of the qualifying examination who meet all other conditions can apply provisionally.'],
      ['people', 'Physical standards', 'Standards of height, chest girth, chest expansion and vision. The detailed standards are in the official UPSC notification.'],
      ['replay', 'Number of attempts', 'Varies by category: six for General, nine for OBC, and no restriction on the number of attempts for SC/ST.'],
    ] },
    // "Indian Forest Service (IFoS) Examination Pattern" and its "Stage 1: Preliminary Examination"
    { type: 'text', id: 'exam-pattern', tab: 'Exam pattern', title: 'Indian Forest Service (IFoS) examination pattern',
      lead: 'A highly competitive and prestigious examination conducted by the Union Public Service Commission (UPSC) to select candidates for the Indian Forest Service. Its three stages test the knowledge, aptitude and skills of candidates aspiring to join the forest services of India.',
      paragraphs: [
        'Stage 1, the Preliminary Examination, is the first stage of selection. It has two objective-type papers, General Studies Paper-I and General Studies Paper-II. Paper-II is a qualifying paper, with minimum qualifying marks fixed at 33%. The UPSC IFoS prelims exam is the same as the UPSC IAS Prelims exam.',
      ],
      list: [
        'General Studies Paper-I: 2 hours, 200 marks. Current events, History of India and Indian National Movement, Indian and World Geography, Indian Polity and Governance, Economic and Social Development, Environmental Ecology, Biodiversity, and Climate Change, General Science.',
        'General Studies Paper-II: 2 hours, 200 marks. Comprehension, Interpersonal skills including communication skills, Logical reasoning and analytical ability, Decision-making and problem-solving, General mental ability, Basic numeracy, Data interpretation, English language comprehension skills.',
      ],
      after: ['Note: The marks obtained in the Preliminary Examination are not counted for the final selection; they serve as a screening test for the Main Examination.'] },
    // "Stage 2: Main Examination", and the One Pagers link that follows it
    { type: 'text', id: 'ifos-mains', tab: 'Mains', title: 'Stage 2: Main Examination',
      lead: 'Candidates who qualify in the Preliminary Examination can appear for the IFoS Main Examination: six descriptive papers, designed to assess depth of understanding, analytical ability and writing skills.',
      list: [
        'Paper I, General English: 3 hours, 300 marks. Essay writing, Comprehension, Precis writing, Usage, Vocabulary, Grammar, etc.',
        'Paper II, General Knowledge: 3 hours, 300 marks. Current events, Indian polity and governance, History of India and Indian National Movement, Geography of India and the world, General Science, Environment and Ecology, Technology, Economy, etc.',
        'Papers III, IV, V and VI: any two subjects from the optional subjects, 3 hours and 200 marks each paper. Agriculture, Agricultural Engineering, Animal Husbandry & Veterinary Science, Botany, Chemistry, Chemical Engineering, Civil Engineering, Forestry, Geology, Mathematics, Mechanical Engineering, Physics, Statistics, and Zoology.',
      ],
      after: [
        'These combinations of subjects are not allowed: Agriculture and Agricultural Engineering; Agriculture and Animal Husbandry & Veterinary Science; Agriculture and Forestry; Chemistry and Chemical Engineering; Mathematics and Statistics; and more than one of the Engineering subjects, viz. Agricultural Engineering, Chemical Engineering, Civil Engineering and Mechanical Engineering.',
        [{ a: 'Click Here to Download One Pagers for IFoS Exam', href: 'https://bit.ly/onepager-ifs2023' }],
      ] },
    // "3: Personality Test (Interview)", with its note
    { type: 'text', id: 'ifos-interview', tab: 'Interview', title: 'Stage 3: Personality Test (Interview)',
      lead: 'Candidates who qualify in the Main Examination are shortlisted for the Personality Test, the Interview. It assesses the candidate’s overall personality, leadership qualities, social traits and intellectual curiosity.',
      list: [
        'Duration: approximately 30 minutes',
        'Total marks: 300',
        'Topics covered: General Awareness, Current affairs, Personality traits, Communication skills, Analytical and logical ability, Environmental issues, etc.',
      ],
      after: ['Note: The final merit list is prepared on the candidate’s performance in the Main Examination and the Personality Test.'] },
    // the training paragraphs and the counselling form link, which close the live Stage 3 section (no heading of their own there)
    { type: 'text', id: 'ifos-training', tab: 'Training', title: 'Training after selection for the Indian Forest Service',
      paragraphs: ['Upon selection for the Indian Forest Service, candidates undergo a comprehensive training programme of 2 years.'],
      list: [
        'Initial Training: after clearing the interview, officer trainees begin with a 15-week training programme at the Lal Bahadur Shastri National Academy of Administration (LBSNAA), on foundational knowledge and skills in administration and governance.',
        'Forest-specific Training: officer trainees then move to the Indira Gandhi National Forest Academy, which specialises in comprehensive training in forestry and related subjects.',
      ],
      after: [
        'On successful completion of the training programme, officer trainees are awarded the MSc degree in Forestry by the Forest Research Institute.',
        ['For Counselling, please request a call-back by filling up this Form: ', { a: 'Click Here', href: 'https://docs.google.com/forms/d/e/1FAIpQLSeY3YOS_rcv-qzYECT-CeiTw3sCrZ-geNi0CqRBpybB7gbU3g/viewform' }],
      ] },
  ],
};
