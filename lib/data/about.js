// The About page (app/about): its words, figures and photographs, top to bottom (from the soloboy branch, About Us – Figma
// "Vajiram & Ravi Website", 1445; ported 30 Nov 2026). Its components only import from here.

// the head: the tag over the title, and the institute's photograph under it
export const ABOUT_HEAD = {
  tag: 'Who we are', // user 2026-12-10, the head's tag (was "Est. 1976 · New Delhi")
  // the page title (user 2026-12-10, "best IAS coaching centre in Delhi"; was the official "About Vajiram & Ravi")
  title: 'Best IAS Coaching Centre in Delhi',
  // the part of the title in brand orange, as the homepage Toppers heading's second line on the same beige (user 2026-12-09)
  accent: 'in Delhi',
  photo: {
    "src": "/assets/img/about/institute.webp",
    "alt": "The Vajiram & Ravi institute in New Delhi, students walking out past the plants at its entrance",
    "width": 1584,
    "height": 672
  },
};

// the four figures over the photograph's foot (HeroIntro's Stats)
// only figures the official About us page states (user 2026-12-09): established in 1976, all three levels of the UPSC exam, a
// minimum of two specialists for each subject, about thirty GS educators and mentors (the CSE 2025 ranks were not on it)
export const ABOUT_STATS = [
  {
    "fig": "1976",
    "lines": [
      "Established by",
      "Prof. P. Velayutham"
    ]
  },
  {
    "fig": "3",
    "lines": [
      "Levels of the",
      "UPSC exam"
    ]
  },
  {
    "fig": "2",
    "lines": [
      "Specialists at least,",
      "for each subject"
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
  // no eyebrow on the page (user 2026-12-10, "remove Who we are")
  label: 'Who we are',
  // the title in the official words ("synonymous with excellence in Civil Services Examination coaching"); the official first paragraph
  title: 'Excellence in Civil Services Examination coaching.',
  intro: "Since its establishment in 1976 by the distinguished Professor P. Velayutham, Vajiram & Ravi has been synonymous with excellence in Civil Services Examination coaching. Professor Velayutham's impressive academic background, including a diploma in International Law from the International Court of Justice, The Hague, laid the foundation for an institute dedicated to preparing aspirants for all three levels of the UPSC exam—Preliminary Test, Main Examination, and Personality Test.",
};

// how it started (WhyChoose with `legacy` and `photos`): the story, and the photographs taking turns in its frame (`name` labels
// each one's dot, `pos` places it in the 3:4 frame)
export const ABOUT_STORY = {
  "label": "Est. 1976 · New Delhi", // the eyebrow (user 2026-12-10; was "Since 1976", hidden)
  // the official second paragraph, the first sentence of the third and of the last, verbatim; the title in their words
  "title": "Nearly five decades of experience.",
  "body": [
    "With nearly five decades of experience, Vajiram & Ravi has shaped the careers of countless IAS, IFS, IPS, and other Central Services officers. The institute boasts a remarkable track record, with many students consistently securing top ranks, often within the first ten positions.",
    "The cornerstone of this institute's success lies in its exceptional faculty, comprising highly qualified and experienced teachers from Central Universities and other prestigious institutions.",
    "Vajiram & Ravi continues to be a beacon of quality education, consistently guiding young aspirants towards their dreams of becoming influential civil servants."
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
  // the official About us page (vajiramandravi.com/about-us/, read 9 Dec 2026), verbatim: each panel one of its sentences, its title in the sentence's own words
  intro: "What sets Vajiram & Ravi Institute apart is its holistic approach to education.",
  items: [
    {
      "title": "Taught by specialists",
      "text": "Each subject is taught by a minimum of two specialists,while General Studies benefits from the expertise of about thirty dedicated educators and mentors.",
      "photo": {
        "src": "/assets/img/about/values/why-2-faculty.webp",
        "width": 1100,
        "height": 733,
        "alt": "An educator teaching at the board"
      }
    },
    {
      "title": "Inspiration and motivation",
      "text": "The institute focuses not only on imparting knowledge but also on inspiring and motivating students to reach their highest potential.",
      "photo": {
        "src": "/assets/img/about/values/why-3-guidance.webp",
        "width": 1100,
        "height": 733,
        "alt": "An aspirant in a guidance session"
      }
    },
    {
      "title": "Engaging study material",
      "text": "The faculty's dedication to creating engaging study material and fostering a stimulating learning environment ensures that students are well-prepared to excel in their exams and future careers as top-notch administrators.",
      "photo": {
        "src": "/assets/img/about/values/why-4-study-material.webp",
        "width": 1100,
        "height": 733,
        "alt": "Vajiram & Ravi study material and notes"
      }
    },
    {
      "title": "Classroom and LIVE-Online",
      "text": "The institute offers both CLASSROOM and LIVE-ONLINE programs, providing flexible learning options to meet the diverse needs of aspirants nationwide. This commitment to accessibility and quality education has cemented the institute's reputation as an unchallenged leader in UPSC Civil Services Exam coaching.",
      "photo": {
        "src": "/assets/img/about/values/why-6-classroom-online.webp",
        "width": 1100,
        "height": 733,
        "alt": "A classroom of aspirants in a lecture"
      }
    },
    {
      "title": "Excellence and innovation",
      "text": "Its unwavering commitment to excellence and innovation remains instrumental in shaping the future of India's public administration.",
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
  // the name kept whole, non-breaking spaces (user 2026-12-11, "keep the name Vajiram and Ravi in the 2 line": phones broke it after Vajiram)
  heading: "The people who lead Vajiram\u00a0&\u00a0Ravi.",
  leaders: [
    {
      "name": "Prof. P. Velayutham",
      "role": "Founding Director",
      // the official qualifications, verbatim (the earlier bios described roles the official page does not state)
      "bio": "M.A. (Hist), M.A.(Econ), B.L., Dip.Pol. & Pub. Admn.(Madras), M.Sc.(Econ.)(London), Dip.I.A.(London Institute of World Affairs), Diplome ‘de l’ Academie de Droit International de la Haya (The Hague)",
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
      "bio": "M.A., LL.B.",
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
      "bio": "M.Sc., LL.B.",
      "photo": {
        "src": "/assets/img/about/leader-arjun-ravindran.webp",
        "width": 1152,
        "height": 928,
        "alt": "Arjun Ravindran"
      }
    }
  ],
};

// the notes under the card: the official "Place of functioning" and "Disclaimer", verbatim ([label, text]; the earlier line said
// "its own centres listed above", where the official page says New Delhi only)
export const ABOUT_NOTICE = [
  ['Place of functioning', 'The Institute imparts guidance at New Delhi only. The Institute does not have any branch office anywhere in India other than New Delhi for providing guidance for the Civil Services Examination.'],
  ['Disclaimer', 'Vajiram & Ravi , Vajiram & Rao or Vajiram has its office and operated only at Old Rajinder Nagar, New Delhi. We do not have branches at any other place other than in New Delhi.'],
];
