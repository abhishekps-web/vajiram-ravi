// The counsellor form: call-back times and its messages (TalkToUs.jsx).

export const TIMES = ['Morning, 9 am to 12 pm', 'Afternoon, 12 pm to 4 pm', 'Evening, 4 pm to 7 pm'];

// the official contact form's call times (vajiramandravi.com/contact-vajiram-and-ravi/, read 2026-12-11: 9 AM - 12 PM, 12 PM - 3 PM,
// 3 PM - 7 PM); the contact page's form uses these (user 2026-12-11, "use the same preference from the website")
export const TIMES_OFFICIAL = ['Morning, 9 am to 12 pm', 'Afternoon, 12 pm to 3 pm', 'Evening, 3 pm to 7 pm'];

export const MSG = {
  fName: 'Enter your name.',
  fPhone: 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.',
  fEmail: 'Enter an email like name@example.com, or leave it blank.',
  fProg: 'Choose a programme, or "Not sure yet".',
  fTime: 'Choose a time for the call.',
  fQuery: 'Tell us your query in a few words.',
};

export const MSG_EMAIL_REQUIRED = 'Enter an email like name@example.com.';

export const SUPPORT_FORM = {
  title: 'Tell us how we can help',
  fields: {
    sName: { label: 'Name', say: "Hi, I'm ", placeholder: 'your full name' },
    sEmail: { label: 'Email ID', say: 'or email me on ', placeholder: 'you@email.com' },
    sPhone: { label: 'Phone number', say: 'Please call me on ', placeholder: '10-digit mobile' },
    sQuery: { label: 'Your message', say: 'My message', placeholder: 'tell us in a few words' },
  },
  submit: 'Send my query',
};

export const SUPPORT_MSG = {
  sName: 'Enter your name.',
  sEmail: 'Enter an email like name@example.com.',
  sPhone: 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.',
  sQuery: 'Tell us your query in a few words.',
};

export const TALK_MODAL = {
  close: 'Close',
  // "Notify me" on an upcoming course's card: the same form without the call time
  notify: { title: 'Get notified about this course', prog: 'and I want updates on ', phone: 'Please message me on ', submit: 'Notify me', source: 'notify-me', toast: 'You\'re on the list. We\'ll let you know.' },
  // "Enquire" on a row of the fee table (/fee-structure): the course is chosen for the visitor
  titles: { expert: 'Set up a session with our counsellor', enquire: 'Enquire about this course' },
  photo: { src: '/assets/img/photos/why-3-guidance.webp', alt: 'A Vajiram & Ravi counsellor going through a study plan with an aspirant', w: 1536, h: 1024 },
};
