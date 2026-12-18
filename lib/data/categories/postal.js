// vajiramandravi.com/courses/upsc-postal-courses/, read on 2026-12-18. One course card, whose nine points are What you get. The live
// page has no FAQs and no "Check our other UPSC courses" links. Its query email is Cloudflare-protected in the live HTML; decoded here
// Links go to our own page where the site has one (GS postal books, The Recitals, the syllabus), else the live page in a new tab.
// Each material's fee is its section's `fee` box (user 2026-12-18, "need to highlight this"); the note is the live terms' "inclusive of GST &
// postal charges"
export default {
  meta: {
    title: 'UPSC Study Material, Postal Course for IAS Preparation',
    description: 'UPSC Study Material for all subjects & stages of CSE exam is available here. Get best UPSC study material here in the form of UPSC Postal Course for IAS preparation.',
  },
  title: 'Postal Course',
  courses: {
    title: 'Choose your postal course',
    list: ['upsc-gs-postal-books'],
  },
  blocks: [
    // the live course card's points, each once
    {
      type: 'included', tab: 'What you get',
      title: 'What you get in the Postal Course',
      label: 'Choose a course',
      tabs: [
        { id: 'postal', label: 'Postal Course', items: [
          ['UPSC', 'Exam pattern', 'Design', 'Tailored to the UPSC exam pattern, with simplified content for both Prelims & Mains.'],
          ['Authentic', 'Sources', 'Data', 'Valuable data from authentic sources.'],
          ['Mind', 'Maps', 'Visuals', 'Diagrams & Mind Maps for easy understanding.'],
          ['Updated', 'Content', 'Updates', 'Revised and updated to reflect current developments.'],
          ['PYQ', 'Analysis', 'Practice', 'Thorough analysis of PYQs at the end of each chapter.'],
          ['Focused', 'Learning', 'Revision', 'Ideal for focused learning and efficient revision.'],
          ['Expert', 'Authors', 'Faculty', 'Crafted by subject-matter experts under core faculty guidance.'],
          ['FREE', 'Shipment', 'Delivery', 'Accessible via FREE shipment.'],
        ] },
      ],
    },
    // the live "UPSC Study Material, Postal Course for IAS Preparation" and its two links
    {
      type: 'text', id: 'study-material', tab: 'About',
      title: 'UPSC Study Material, Postal Course for IAS Preparation',
      paragraphs: [
        'Vajiram and Ravi offers UPSC Study Material for General Studies subjects, including Indian History, Polity and Economy, and for Current Affairs. You can also get notes for CSAT and optional subjects here, for comprehensive preparation for the Prelims and Mains exams. The details of each UPSC Postal Course are below.',
      ],
      list: [
        [{ a: 'General Studies Postal Books', href: '/gs-postal-books' }],
        [{ a: 'Monthly Current Affairs Magazine', href: '/upsc-study-materials/monthly-current-affairs-magazine' }],
      ],
    },
    // the live "UPSC Study Material for General Studies (Prelims-cum-Mains)"
    {
      type: 'text', id: 'gs-material', tab: 'General Studies',
      title: 'UPSC Study Material for General Studies (Prelims-cum-Mains)',
      paragraphs: [
        ['Postal/Correspondence books (volumes) cover the majority of the diverse areas of the ', { a: 'UPSC Civil Service Syllabus', href: '/upsc-syllabus' }, '. The books are delivered periodically, as and when they are updated and printed: generally in 5-6 instalments till April 2027, approximately 5,000 printed pages in all.'],
      ],
      fee: { value: '₹12,000', label: 'Fee for General Studies (PCM)', note: 'Incl. GST and postal charges' },
    },
    // the live "Current Affairs Magazine"
    {
      type: 'text', id: 'current-affairs', tab: 'Current Affairs',
      title: 'Current Affairs Magazine',
      paragraphs: [
        ['Current issues are an important source of information for competitive examinations, including the Civil Services Examination. ', { a: 'Current Affairs', href: 'https://vajiramandravi.com/current-affairs/' }, ' form a vital part of preparation for the ', { a: 'Civil Services Examination', href: 'https://vajiramandravi.com/upsc-exam/' }, ', for the Prelim Exam, Main Exam & Interview, and need to be followed systematically and meticulously.'],
        'Vajiram & Ravi’s Postal/Correspondence current affairs is the necessary compilation of current events, published monthly. A 1-year subscription of 12 monthly copies, in original printed magazine style, is available from May 2026 to April 2027.',
      ],
      fee: { value: '₹1,500', label: 'Fee for the 1-year subscription', note: 'Incl. GST and postal charges' },
    },
    // the live "UPSC CSAT Study Material"
    {
      type: 'text', id: 'csat-material', tab: 'CSAT',
      title: 'UPSC CSAT Study Material',
      paragraphs: [
        ['The UPSC study material for ', { a: 'CSAT', href: 'https://vajiramandravi.com/upsc-exam/csat/' }, ' consists of volumes on Quantitative Ability + Quantitative Ability and Data Interpretation Work Book, Comprehension Work Books, and Logical Reasoning + Logical Reasoning Work Book.'],
        'The Aptitude Test (CSAT) material runs to around 1300 pages.',
      ],
      fee: { value: '₹1,200', label: 'Fee for the CSAT material', note: 'Incl. GST and postal charges' },
    },
    // the live "UPSC Study Material Courses & Combos"
    {
      type: 'text', id: 'course-combos', tab: 'Courses & combos',
      title: 'UPSC Study Material Courses & Combos',
      list: [
        'General Studies (GS): Rs 12000',
        'Prelims Paper II (CSAT): Rs 1200',
        'Current Affairs: Rs 1500',
        'Public Administration: Rs 1700',
        'General Studies (GS) + Current Affairs Combo: Rs 13000',
        'General Studies (GS) + CSAT Combo: Rs 13000',
      ],
    },
    // the live "Public Administration Optional Study Material"
    {
      type: 'text', id: 'pubad-material', tab: 'Public Administration',
      title: 'Public Administration Optional Study Material',
      paragraphs: [
        'A total of 4 volumes cover Papers I and II in Public Administration. The material runs into more than 1800 pages, with about 30 diagrams to illustrate it.',
      ],
      fee: { value: '₹1,700', label: 'Fee for Public Administration', note: 'Incl. GST and postal charges' },
    },
    // the live "UPSC Study Material - Terms and Conditions": its "Other Information" list, then its "Terms & Conditions" list and email
    {
      type: 'text', id: 'terms-conditions', tab: 'Terms',
      title: 'UPSC Study Material - Terms and Conditions',
      lead: 'Other information',
      list: [
        'Delivery in India only.',
        'The fee mentioned above for each material is inclusive of GST & postal charges.',
        'After payment is approved, we take a week to process the first shipment.',
        'Study material is available in English only.',
        'Material bought at the institute and delivered by hand has to be picked up from the institute periodically, when it is ready.',
      ],
    },
    {
      type: 'text', id: 'payment-terms', tab: 'Payment terms',
      title: 'Terms & Conditions',
      list: [
        'Online applications include additional Internet handling charges other than GST and postal charges. Failure to transact payment is the concern of your debit/credit card bank.',
        'During online payment, if your bank has approved the payment but the transaction does not show successful confirmation, your payment will be refunded to your debit/credit card account automatically within 15 working days. Please treat this type of transaction as non-payment: no study material will be issued against it.',
      ],
      after: [
        'Use the transaction reference no. for any further query.',
        ['For any query regarding postal coaching, kindly email ', { a: 'vrpostal@gmail.com', href: 'mailto:vrpostal@gmail.com' }, '.'],
      ],
    },
  ],
};
