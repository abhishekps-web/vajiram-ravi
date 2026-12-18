// The live page vajiramandravi.com/courses/mentorship-programs/, read on 2026-12-18
export default {
  meta: {
    title: 'UPSC Mentorship Programme',
    description: 'UPSC Mentorship Program by Vajiram & Ravi offers personalised guidance, customised study plans and expert faculty to help you prepare effectively for the UPSC Exam.',
  },
  title: 'UPSC Mentorship Programme',
  // the live cards in their order; StepUp Mentorship Programme 2028 (English and Hindi) and StepUp Mains Advance 2027 have no card of ours,
  // their points are in What you get
  courses: {
    title: 'Choose your mentorship programme',
    list: ['upsc-mentorship-program', 'upsc-mentorship-program-hindi-medium', 'mentorship-programs-prodigy-mentorship', 'mentorship-programs-step-up', 'mentorship-programs-step-up-hindi'],
  },
  blocks: [
    // "Mentorship Program for UPSC"
    {
      type: 'overview', tab: 'About',
      title: ['About the', 'UPSC Mentorship Programme'],
      lead: 'The Vajiram & Ravi Mentorship Program for UPSC guides aspirants through the Prelims and Mains stages of the examination.',
      pillars: [
        ['Expert mentors', 'Experts in their subjects, well versed with the UPSC syllabus and exam patterns.'],
        ['One-on-one mentorship', 'Personalised hand holding and targeted feedback to help you overcome your drawbacks and weak spots.'],
      ],
    },
    // "UPSC Mentorship Program"
    {
      type: 'cards', id: 'personal-mentor', tab: 'Your mentor',
      title: 'A personal mentor at every step',
      lead: 'The programme covers the syllabus for both Prelims and Mains, with a personal mentor guiding each student throughout the preparation.',
      items: [
        ['mentor', 'A personal mentor', 'Assigned to every student, for guidance at each step of preparation.'],
        ['calendar', 'Weekly and monthly study plans', 'Curated by your mentor around your individual strengths and weaknesses.'],
        ['target', 'Realistic goals', 'Personalised support, constant motivation and realistic goals can help you achieve desirable results with clarity and confidence.'],
      ],
    },
    // "UPSC Mentorship Program Online"
    {
      type: 'panel', id: 'online-mentorship', tab: 'Online',
      title: 'UPSC Mentorship Programme online',
      lead: 'Vajiram & Ravi offers its Mentorship Program for UPSC in a hybrid mode, offline and online.',
      items: [
        ['place', 'No geographical barriers', 'The online mode helps you overcome geographical barriers.'],
        ['clock', 'Less travel', 'Connect with your mentors regularly, without the time spent travelling.'],
        ['live', 'For working professionals', 'Especially useful if job commitments keep you from being physically present.'],
        ['together', 'Same benefits as offline', 'The online programme offers all the benefits of the offline mode.'],
      ],
    },
    // "UPSC Mentorship Program Features": the live intro and its 14 points as a diamond list, as on the website (user 2026-12-18, "can be
    // shown as like in the website with diamond points"); `features` puts it right after the About
    {
      type: 'text', id: 'programme-features', tab: 'Features', features: true,
      title: 'UPSC Mentorship Programme features',
      lead: 'Vajiram & Ravi UPSC Mentorship Programme offers a four-layered UPSC Mentorship: personal mentorship, and mentoring by IAS/IPS officers, faculty members and subject experts. It offers the following features.',
      list: [
        'Personalised one-on-one mentorship by experienced Vajiram mentors with interview expertise',
        'Comprehensive monitoring and guidance from seasoned mentors throughout the journey',
        'Expert faculty assistance for Prelims, Mains, Essays and Current Affairs preparation',
        'Strategic insights from IAS/IPS toppers to refine preparation strategies',
        'Customised study plans with weekly, monthly and quarterly targets for consistent progress',
        'Group mentoring sessions on key skills like note-making, revisions and time management',
        'Access to thematic videos and workbooks for in-depth topic coverage and concise notes',
        'Current Affairs module',
        'Essay module',
        'Special CSAT sessions offering reasoning, aptitude and comprehension tips',
        'Prelims CAMP',
        'Mains Test Series',
        'Prelims and Mains workbooks designed for effective note-making and application-based learning',
        'Exclusive access to Vajiram’s student portal',
      ],
    },
    // the cards' own points ("What you get in each programme") are off this page (user 2026-12-18, "we can remove this table form UPSC
    // Mentorship Programme"); kept in the scratchpad as mentorship-included-removed.js

    // "UPSC Mains Mentorship"
    {
      type: 'text', id: 'mains-mentorship', tab: 'Mains',
      title: 'UPSC Mains Mentorship',
      paragraphs: ['A part of the UPSC Mentorship Programme: answer writing practice and the UPSC Mains Test Series, with detailed evaluation.'],
    },
  ],
  // the live page has no FAQ and no "Check our other UPSC courses" links
};
