// "Straight from the toppers themselves." on the course pages (user 2026-12-03, taken from Kevin's /kevin-course-detail/ #proof):
// photos, admission forms and handwritten notes [file, caption, w, h], the caption one field (name, rank, year: "Ritika Pandey, AIR 185, CSE 2025"); videos from VIDEOS (lib/data/videos.js).
import { VIDEOS } from './videos';

const IMG = '/assets/img/proof/';

export const COURSE_PROOF = {
  title: 'Straight from the toppers themselves.',
  lead: 'Admission forms with personal details masked, notes in their own hand, and what they told us on camera.',
  label: 'Kinds of proof',
  tabs: [
    { id: 'photos', label: 'Topper photos', note: '' },
    { id: 'videos', label: 'Topper videos', note: '' },
    { id: 'forms', label: 'Admission forms', note: 'The form each of them filled when they joined. Personal details are blurred out.' },
    { id: 'notes', label: 'Written testimonials', note: 'Notes toppers wrote by hand, scanned as written.' },
  ],
  photos: [
    ['ritika-pandey-1.jpg', 'Ritika Pandey, AIR 185, CSE 2025', 696, 682],
    ['ritika-pandey-2.jpg', 'Ritika Pandey, AIR 185, CSE 2025', 696, 690],
    ['ritika-pandey-3.jpg', 'Ritika Pandey, AIR 185, CSE 2025', 680, 682],
    ['felicitation-1.jpg', 'Felicitation at the centre, CSE 2025', 900, 900],
    ['felicitation-2.jpg', 'Felicitation at the centre, CSE 2025', 900, 900],
    ['felicitation-3.jpg', 'Felicitation at the centre, CSE 2025', 900, 900],
    ['felicitation-4.jpg', 'Felicitation at the centre, CSE 2025', 900, 900],
    ['felicitation-5.jpg', 'Felicitation at the centre, CSE 2025', 387, 516],
    ['felicitation-6.jpg', 'Felicitation at the centre, CSE 2025', 516, 387],
  ].map(([f, ...r]) => [IMG + f, ...r]),
  videos: VIDEOS,
  forms: [
    ['shruti-sharma-air-1-1.jpg', 'Shruti Sharma, AIR 1, CSE 2021', 936, 1300],
    ['ankita-agarwal-air-2-1.jpg', 'Ankita Agarwal, AIR 2, CSE 2021', 928, 1304],
    ['aishwarya-verma-air-4-1.jpg', 'Aishwarya Verma, AIR 4, CSE 2021', 928, 1328],
    ['yaksh-chaudhary-air-6-1.jpg', 'Yaksh Chaudhary, AIR 6, CSE 2021', 944, 1310],
    ['preetam-kumar-air-9-1.jpg', 'Preetam Kumar, AIR 9, CSE 2021', 932, 1310],
    ['harkeerat-singh-randhawa-air-10-1.jpg', 'Harkeerat Singh Randhawa, AIR 10, CSE 2021', 930, 1326],
  ].map(([f, ...r]) => [`${IMG}forms/${f}`, ...r]),
  notes: [
    ['prakhya-1.jpg', 'Prakhya, AIR 265, CSE 2025', 338, 414],
    ['harshvardhan-patil-1.jpg', 'Harshvardhan Patil, AIR 349, CSE 2025', 458, 240],
    ['shiksha-pathak-1.jpg', 'Shiksha Pathak, CSE 2025', 372, 314],
  ].map(([f, ...r]) => [`${IMG}notes/${f}`, ...r]),
  formAlt: (c) => `Admission form, personal details blurred: ${c}`,
  noteAlt: (c) => `A note written by hand: ${c}`,
  play: (v) => `Play: ${v.name}, AIR ${v.rank}, ${v.title}`,
  close: 'Close video',
  prev: 'Previous',
  next: 'Next',
};
