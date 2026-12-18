import { DISCLAIMER_DUMMY } from './legal-disclaimer';

// /disclaimer (user 2026-12-08, "use the same content provided in the vajiram website", "use the same layout as well just
// text"): the official vajiramandravi.com/disclaimer/ page, verbatim and as plain text (it carries the Grievance Redressal
// text). Don't edit the copy; report changes. The official mailto misspells the address ("vajiramandrravi"); the correct one is used.
export const DISCLAIMER_PAGE = {
  // at /grievance-redressal (user 2026-12-09, "wire this page to the footer and update the route name to Grievance Redressal"; was /disclaimer, which redirects there), titled and crumbed to match
  title: 'Grievance Redressal - Vajiram and Ravi',
  description: 'Grievance Redressal at Vajiram & Ravi: how students can raise a grievance about academics, examinations, administration, fees or campus facilities.',
  crumbs: [['/', 'Home'], ['/grievance-redressal', 'Grievance Redressal']],
  // the hero title (user 2026-12-09, "change this to Grievance Redressal"; was 'Disclaimer', still the breadcrumb and page title)
  heading: 'Grievance Redressal',
  docTitle: 'Grievance Redressal – Vajiram & Ravi',
  by: 'Vajiram Content Team', // the author page's name (user 2026-12-15, was VR Content Team)
  byHref: '/vajiram-content-team/',
  updated: '2026-10-20',
  updatedText: '20 October 2026',
  readTime: '5 min read',
  // the disclaimer and this page are one page (user 2026-12-18, "note that disclaimer and grivence rederssal are the same page"): the
  // disclaimer's dummy opening and sections (lib/data/legal-disclaimer.js, TextPage's `parts`), then the official text below as the
  // last section, "Grievance Redressal", with the contact table under it. `paragraphs` and `contact` stay the official copy.
  intro: DISCLAIMER_DUMMY.intro,
  // the page's contents and its two parts (user 2026-12-08, "add a table of content and talk to us banner in the left"): the official
  // page has no headings; "Grievance Redressal" is its own title line, "Who to contact" ours (report it to the content team)
  sideTitle: 'On this content',
  sections: { text: 'Grievance Redressal', contact: 'Who to contact' },
  paragraphs: [
    'At Vajiram & Ravi, we acknowledge that students may, from time to time, encounter difficulties pertaining to academics, examinations, administration, fees, or campus facilities. Such issues are recognized as inherent to the functioning of educational institutions, and we remain committed to addressing them with due diligence and consideration.',
    'Vajiram & Ravi is committed to maintaining a professional, respectful, and conducive learning environment for all students. In the event of any grievance or concern, students are advised to submit their complaint through the designated official grievance channel.',
    'The institution shall review all grievances objectively and undertake reasonable efforts to provide an appropriate and timely resolution in accordance with its policies.',
    'Feedback received from students shall be considered constructive and may be utilized by the institution for continuous improvement of its academic and administrative processes.',
  ],
  contact: [
    ['Person Incharge', 'Mr. Elangovan', null, 'Administrative Officer'],
    ['Email', 'contact@vajiramandravi.com', 'mailto:contact@vajiramandravi.com'],
    ['Management', 'Vajiram and Ravi IAS Study Centre LLP'],
  ],
};
DISCLAIMER_PAGE.parts = [
  ...DISCLAIMER_DUMMY.parts,
  { id: 'grievance', title: DISCLAIMER_PAGE.sections.text, short: DISCLAIMER_PAGE.sections.text, paragraphs: DISCLAIMER_PAGE.paragraphs, contact: DISCLAIMER_PAGE.contact },
];
