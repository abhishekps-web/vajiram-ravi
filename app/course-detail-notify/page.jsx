import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import CourseDetail from '@/components/sections/course-detail';
import Stylesheet from '@/components/ui/stylesheet';
import TalkToUs from '@/components/sections/home/talk-to-us';
import CourseRelated from '@/components/sections/course/course-related';
import { coursePages, notifyView, COURSE_PAGE } from '@/lib/data/course-details';

// The course detail notify page (user 2026-12-22): the page for a course with the listings' "Notify me" badge, a clone of
// /courses/upsc-gs-course with what an upcoming batch cannot show yet taken out (`notifyView`, lib/data/course-details.js: no brochure,
// batch start, duration, class time, mode switch, plan or price; Notify me in Enroll now's place; no What's included, Curriculum,
// schedule, Yellow Books, Instructors, Fee and how to join, the two programmes side by side or the sample pages). The template for review,
// not indexed; a course page takes it once it is chosen which courses use it (CourseDetail's view through `notifyView`).
const SOURCE = 'upsc-gs-course';
const view = () => notifyView(coursePages().find((v) => v.slug === SOURCE));

export function generateMetadata() {
  const v = view();
  return { title: `${v.title} | Vajiram & Ravi IAS Institute`, description: v.line || undefined, robots: { index: false, follow: false } };
}

export default function CourseDetailNotifyPage() {
  const v = view();
  return (
    <>
      <NavigationBar />
      <main id="top" className="course-page">
        <Stylesheet href="/css/course-finder.css" />
        <CourseDetail view={v} />
        <CourseRelated v={v} />
        <TalkToUs p="c-" source="course-page" vertical preset={v.preset} title={COURSE_PAGE.counsel.title} intro={COURSE_PAGE.counsel.intro} />
      </main>
      <Footer />
    </>
  );
}
