// The About page (app/about): its words, figures and photographs, top to bottom (from the soloboy branch, About Us – Figma
// "Vajiram & Ravi Website", 1445; ported 30 Nov 2026). Its components only import from here.

// the head: the tag over the title, and the institute's photograph under it
export const ABOUT_HEAD = {
  tag: 'Est. 1976 · New Delhi',
  title: 'Preparing India’s civil servants since 1976.',
  photo: {
    "src": "/assets/img/about/institute.webp",
    "alt": "The Vajiram & Ravi institute in New Delhi, students walking out past the plants at its entrance",
    "width": 1584,
    "height": 672
  },
};

// the four figures over the photograph's foot (HeroIntro's Stats)
export const ABOUT_STATS = [
  {
    "fig": "50+",
    "lines": [
      "Years",
      "since 1976"
    ]
  },
  {
    "fig": "10/10",
    "lines": [
      "Top ten ranks",
      "in CSE 2025"
    ]
  },
  {
    "fig": "36/50",
    "lines": [
      "Of the top 50",
      "in CSE 2025"
    ]
  },
  {
    "fig": "30",
    "lines": [
      "GS educators",
      "and mentors"
    ]
  }
];

// who we are (HeroIntro with `about`)
export const ABOUT_WHO = {
  label: 'Who we are',
  title: 'Excellence in UPSC coaching, at every stage.',
  intro: 'Since 1976, Vajiram & Ravi has been synonymous with excellence in Civil Services Examination coaching, preparing aspirants for all three stages of the UPSC exam: the Preliminary Test, the Main Examination and the Personality Test. With nearly five decades of experience, we have shaped the careers of countless IAS, IFS, IPS and other Central Services officers, and our students consistently secure top ranks, often within the first ten positions.',
};

// how it started (WhyChoose with `legacy` and `photos`): the story, and the photographs taking turns in its frame (`name` labels
// each one's dot, `pos` places it in the 3:4 frame)
export const ABOUT_STORY = {
  "label": "Since 1976",
  "title": "How it started.",
  "body": [
    "Professor P. Velayutham founded Vajiram & Ravi in 1976. His academic background, including a diploma in International Law from the International Court of Justice, The Hague, laid the foundation for the institute.",
    "With nearly five decades of experience, Vajiram & Ravi has shaped the careers of countless IAS, IFS, IPS and other Central Services officers. The institute boasts a remarkable track record, with many students consistently securing top ranks, often within the first ten positions."
  ]
};
export const ABOUT_PHOTOS = [
  {
    "src": "/assets/img/photos/institute-exterior.webp",
    "alt": "Our campus at Old Rajinder Nagar, New Delhi: the Vajiram & Ravi building, its sign reading \"Institute for IAS Exam\"",
    "w": 900,
    "h": 1200,
    "name": "the institute"
  },
  {
    "src": "/assets/img/about/slide-building.webp",
    "alt": "The Vajiram & Ravi building",
    "w": 1200,
    "h": 903,
    "name": "the building",
    "pos": "62% 50%"
  },
  {
    "src": "/assets/img/about/slide-lecture.webp",
    "alt": "A classroom lecture",
    "w": 1024,
    "h": 461,
    "name": "a lecture",
    "pos": "4% 50%"
  },
  {
    "src": "/assets/img/about/slide-library.webp",
    "alt": "Students in the library",
    "w": 1200,
    "h": 805,
    "name": "the library",
    "pos": "48% 50%"
  },
  {
    "src": "/assets/img/about/campus-sunlit.webp",
    "alt": "Students outside the Vajiram & Ravi institute entrance, its sign reading “Institute for IAS Examination, since 1976”",
    "w": 1672,
    "h": 941,
    "name": "the entrance",
    "pos": "82% 50%"
  }
];

// our values: the head, then the values as photograph panels that open under the pointer (ValuesPanels)
export const ABOUT_VALUES = {
  label: "Our values",
  title: "A holistic approach to education.",
  intro: "We focus not only on imparting knowledge, but on inspiring students to reach their highest potential — so they are ready for the exam, and for careers as administrators who shape the future of India’s public administration.",
  items: [
    {
      "title": "Knowledge, taught in depth",
      "text": "Every subject is taught by specialists, so aspirants build a clear understanding of the syllabus for every stage of the exam.",
      "photo": {
        "src": "/assets/img/about/values/why-2-faculty.webp",
        "width": 1100,
        "height": 733,
        "alt": "An educator teaching at the board"
      }
    },
    {
      "title": "Inspiration and motivation",
      "text": "We inspire and motivate students to reach their highest potential, through a preparation that can run for months and years.",
      "photo": {
        "src": "/assets/img/about/values/why-3-guidance.webp",
        "width": 1100,
        "height": 733,
        "alt": "An aspirant in a guidance session"
      }
    },
    {
      "title": "Engaging study material",
      "text": "Our faculty write study material that keeps students engaged with the syllabus, rather than buried in it.",
      "photo": {
        "src": "/assets/img/about/values/why-4-study-material.webp",
        "width": 1100,
        "height": 733,
        "alt": "Vajiram & Ravi study material and notes"
      }
    },
    {
      "title": "A stimulating learning environment",
      "text": "Classrooms and mentoring built so students stay focused, ask questions and keep improving.",
      "photo": {
        "src": "/assets/img/about/values/why-6-classroom-online.webp",
        "width": 1100,
        "height": 733,
        "alt": "A classroom of aspirants in a lecture"
      }
    },
    {
      "title": "Excellence and innovation",
      "text": "An unwavering commitment to quality that has guided aspirants towards the civil services for nearly five decades.",
      "photo": {
        "src": "/assets/img/about/values/why-1-track-record.webp",
        "width": 1100,
        "height": 733,
        "alt": "The Vajiram & Ravi building"
      }
    }
  ],
};

// the people who lead Vajiram & Ravi, as portraits (Leaders)
export const ABOUT_LEADERS = {
  label: "Leadership",
  heading: "The people who lead Vajiram & Ravi.",
  leaders: [
    {
      "name": "Prof. P. Velayutham",
      "role": "Founding Director",
      "bio": "Founded Vajiram & Ravi in New Delhi in 1976 to prepare aspirants for all three stages of the Civil Services Examination. He studied history, economics and law in Madras, economics in London, and international law at The Hague.",
      "photo": {
        "src": "/assets/img/about/leader-velayutham.webp",
        "width": 1152,
        "height": 928,
        "alt": "Prof. P. Velayutham"
      }
    },
    {
      "name": "P.S. Ravindran",
      "role": "Director",
      "bio": "Leads the institute’s academic programmes, from General Studies to the optionals and the interview, across its classroom and LIVE-Online batches. He holds an M.A. and an LL.B.",
      "photo": {
        "src": "/assets/img/about/leader-ps-ravindran.webp",
        "width": 1152,
        "height": 928,
        "alt": "P.S. Ravindran"
      }
    },
    {
      "name": "Arjun Ravindran",
      "role": "Additional Director",
      "bio": "Works with faculty and the student services team on how courses are planned, scheduled and supported for aspirants at every stage. He holds an M.Sc. and an LL.B.",
      "photo": {
        "src": "/assets/img/about/leader-arjun-ravindran.webp",
        "width": 1152,
        "height": 928,
        "alt": "Arjun Ravindran"
      }
    }
  ],
};

// the note under the card
export const ABOUT_NOTICE = 'Vajiram & Ravi — also known as Vajiram & Rao or Vajiram — teaches only at its own centres listed above, and has no other branches.';
