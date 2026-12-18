import { CENTRE } from '@/lib/data/contact';

// The disclaimer's dummy sections (client feedback, user 2026-12-18, "Create a disclaimer page with dummy content (final content to be
// provided later)"), shown on the Grievance Redressal page: the disclaimer and Grievance Redressal are one page (user 2026-12-18, "note that
// disclaimer and grivence rederssal are the same page"; the official site's /disclaimer carried the Grievance Redressal text), so these
// parts come first there and the official grievance text closes it (lib/data/disclaimer.js).
// DUMMY COPY: every line below is a placeholder written for the layout, not legal text from Vajiram & Ravi. Replace it with the client's
// final wording when it arrives; keep the keys. Its parts follow the disclaimer pages studied on Mobbin the same day (Fiverr, Campsite,
// Customer.io, MasterClass, Mailchimp): a short opening, then one plain heading per topic (general information, accuracy, no guarantee,
// links, copyright, liability, changes). The topics a coaching institute adds to those (no affiliation with UPSC, fees and batches that
// change, no guaranteed selection, study material from public sources) are ours. The contact table is the grievance section's.
export const DISCLAIMER_DUMMY = {
  // the opening, under the hero, above the first part (no heading, not in the contents)
  intro: [
    'This disclaimer applies to this website and to every page, course listing, fee table, result, study material, video and download Vajiram & Ravi publishes on it. By using the website, you accept the terms below. If you do not agree with them, please do not use the website.',
  ],
  // each part: id (the section's #disclaimer-<id> and the contents entry), title (its heading), short (the contents label), paragraphs
  // (strings, or arrays of strings, { b } bold runs and { a, href } links), list (optional bullet points after them), contact (optional
  // [label, value, href?, sub?] rows in the contact table)
  parts: [
    {
      id: 'general', title: 'General information only', short: 'General information',
      paragraphs: [
        'The information on this website is published to help aspirants understand our courses and prepare for the UPSC Civil Services Examination and related exams. It is general guidance and does not replace professional, legal, career or financial advice for your own situation.',
      ],
    },
    {
      id: 'upsc', title: 'No affiliation with UPSC', short: 'No UPSC affiliation',
      paragraphs: [
        'Vajiram & Ravi is a private institute. It is not part of, affiliated with or endorsed by the Union Public Service Commission (UPSC) or any government department.',
        ['Exam dates, eligibility, the syllabus and the pattern of the examination are decided by UPSC alone. Always confirm them in the latest official notification on ', { a: 'upsc.gov.in', href: 'https://upsc.gov.in' }, ' before you apply.'],
      ],
    },
    {
      id: 'courses', title: 'Course, fee and batch details', short: 'Course and fee details',
      paragraphs: [
        'We work to keep course details current, but fees, durations, batch dates, timings, faculty and modes of study may change without notice. What we confirm to you in writing at the time of admission is final.',
        ['The fees shown on the ', { a: 'fee structure', href: '/fee-structure' }, ' page and on course pages are indicative; the actual fee may vary as updated from time to time.'],
      ],
    },
    {
      id: 'results', title: 'No guarantee of results', short: 'No guarantee of results',
      paragraphs: [
        'Success in the Civil Services Examination depends on each candidate’s own preparation, effort and performance. Joining a course, using our material or following our guidance does not guarantee selection, a rank or a particular score.',
        'The toppers and results shown on this website are those of past students, published with their consent. They describe what those students achieved, not what any future student will achieve.',
      ],
    },
    {
      id: 'material', title: 'Study material and current affairs', short: 'Study material',
      paragraphs: [
        'Our study material, current affairs notes and magazine summaries are prepared by our faculty from publicly available sources, such as newspapers and government publications. We review them carefully, but errors or omissions can occur, and facts can change after publication.',
        ['For exam-related facts, rely on the official source. If you find an error, please tell us at ', { a: CENTRE.email, href: `mailto:${CENTRE.email}` }, ' so we can correct it.'],
      ],
    },
    {
      id: 'links', title: 'Links to other websites', short: 'Other websites',
      paragraphs: [
        'This website links to websites we do not control, such as official government pages, YouTube and newspapers. We are not responsible for their content, availability or privacy practices, and a link does not mean we endorse them.',
      ],
    },
    {
      id: 'copyright', title: 'Copyright and trademarks', short: 'Copyright',
      paragraphs: [
        'The name and logo of Vajiram & Ravi, and the text, study material, videos and designs on this website, belong to Vajiram & Ravi unless stated otherwise. You may use them for your own preparation. You may not copy, resell, share or publish them, in print or online, without our written permission.',
      ],
    },
    {
      id: 'liability', title: 'Liability and governing law', short: 'Liability and law',
      paragraphs: [
        'This website is provided as it is. To the extent the law allows, Vajiram & Ravi is not liable for any loss or damage that arises from using the website or relying on its content, including:',
      ],
      list: [
        'errors, omissions or out-of-date information',
        'the website being unavailable, slow or interrupted',
        'viruses or other harmful code from linked websites',
      ],
      after: [
        'This disclaimer is governed by the laws of India, and any dispute about it is subject to the courts at New Delhi.',
      ],
    },
    {
      id: 'changes', title: 'Changes to this disclaimer', short: 'Changes',
      paragraphs: [
        'We may update this disclaimer from time to time. The date under the page title shows when it last changed. If you keep using the website after a change, you accept the updated disclaimer.',
      ],
    },
  ],
};
