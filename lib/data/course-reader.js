const IMG = '/assets/img/sample-reader/sure-shot-2027/';

export const COURSE_READER = {
  title: 'See the material first.',
  lead: 'Sample pages, two at a time. Read them here or download them, no form.',
  name: 'Sure Shot Test Series 2027: Mains reflections',
  file: 'vajiram-ravi-sure-shot-2027-sample-pages',
  download: 'Download',
  downloadLabel: 'Download these sample pages as a PDF',
  preparing: 'Preparing…',
  retry: 'Try again',
  full: 'Full screen',
  exitFull: 'Exit full screen',
  prev: 'Previous pages',
  next: 'Next pages',
  of: 'of',
  alt: 'Sample page',
  pages: Array.from({ length: 13 }, (_, i) => `${IMG}p${String(i + 1).padStart(2, '0')}.webp`),
};
