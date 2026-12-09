// The Related posts row (components/sections/related-posts.jsx) on /fee-structure. Three cards only (user 2026-12-09, "the related
// content only need to show UPSC Exam 2027, UPSC Courses, UPSC Notes"; it was the UPSC syllabus page's 24 "Other Related Posts of
// UPSC 2027"). UPSC Exam 2027 and UPSC Notes open the official pages, with their official covers (og:image, 9 Dec 2026); UPSC Courses
// opens our /courses, with the official homepage cover (Best IAS Coaching in Delhi, the Yellow Books). Covers 720x432 in
// public/assets/img/articles/related/. [title, href, image]
export const RELATED_POSTS = {
  title: 'Other Related Posts of UPSC 2027',
  items: [
    ['UPSC Exam 2027', 'https://vajiramandravi.com/upsc-exam/upsc-2027/', '/assets/img/articles/related/upsc-exam-2027.webp'],
    ['UPSC Courses', '/courses', '/assets/img/articles/related/upsc-courses.webp'],
    ['UPSC Notes', 'https://vajiramandravi.com/upsc-exam/upsc-notes/', '/assets/img/articles/related/upsc-notes.webp'],
  ],
};
