// The infographics page (app/upsc-study-materials/infographics/page.jsx, components/ui/download-grid.jsx): the infographics, covers in public/assets/img/infographics/.

const PDF = 'https://vajiramandravi.sgp1.cdn.digitaloceanspaces.com/strapi/';

export const INFOGRAPHICS_PAGE = {
  title: 'Infographics for UPSC | Vajiram & Ravi IAS Institute',
  description: 'Free UPSC infographics from Vajiram & Ravi: syllabus topics condensed into one visual, free to download as PDF.',
  crumbs: [['/', 'Home'], ['/study-materials', 'Study materials'], ['/upsc-study-materials/infographics', 'Infographics']],
  heading: 'Infographics',
  intro: 'Syllabus topics condensed into one visual, free to download.',
  action: 'View PDF',
};

// Each card opens its PDF in a new tab through Google's viewer: the CDN serves most of these files as binary/octet-stream, which browsers
// download instead of showing (user 2026-12-08, "use google viewer"). inline: the file is served as application/pdf, so it links straight to it
// (the browser's own viewer). big: not served as a PDF and over Google's limit (it fails from about 20MB), so it links straight to the
// file; the button still says View PDF (user 2026-12-10), though the browser downloads it.
export const INFOGRAPHICS = [
  { title: 'Earthquake', cover: 'earthquake', pdf: 'EARTHQUAKE_227053b526.pdf' },
  { title: 'Self Help Groups', cover: 'self-help-groups', pdf: 'SHG_1_1d5f5b0b6d.pdf' },
  { title: 'Indian Diaspora', cover: 'indian-diaspora', pdf: 'indian_diaspora_infographic_d0cc9817bb.pdf' },
  { title: 'Nanotechnology', cover: 'nanotechnology', pdf: 'nanotech_infographic_f81d221cb8.pdf' },
  { title: 'Indus Valley Civilization', cover: 'indus-valley-civilization', pdf: 'ivc_infographic_organized_47cf89f3ea.pdf' },
  { title: 'All About Floods', cover: 'all-about-floods', pdf: 'flood_infographic_v2_51adf49e49.pdf', big: true },
  { title: 'All About Elephants', cover: 'all-about-elephants', pdf: 'all_about_elephant_23f6c9d0c2.pdf' },
  { title: 'Criminalisation of Politics', cover: 'criminalisation-of-politics', pdf: 'criminalisation_of_politics_166b109576.pdf' },
  { title: 'Food Processing Industry in India', cover: 'food-processing-industry-in-india', pdf: 'Food_Processing_Industry_9b55b3289a.pdf' },
  { title: 'INC Session', cover: 'inc-session', pdf: 'inc_sessions_71806a01b1.pdf' },
  { title: 'Cybersecurity in India', cover: 'cybersecurity-in-india', pdf: 'cybersecurity_in_India_2cf14d48dc.pdf' },
  { title: 'Oil and Petroleum', cover: 'oil-and-petroleum', pdf: 'state_of_oil_in_india_c5cad21bac.pdf' },
].map(m => ({ ...m, cover: `/assets/img/infographics/${m.cover}.webp`, pdf: PDF + m.pdf }));
