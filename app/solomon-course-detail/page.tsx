import type { Metadata } from "next";
import CourseDetailPage from "@/components/solomon-course-detail/CourseDetailPage";
import Footer from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "UPSC GS Course 2027 | Vajiram & Ravi IAS Institute",
  description:
    "The complete General Studies Prelims cum Mains classroom programme: 300+ lectures across 11 months, 18 Yellow Books, 30 Prelims tests and a free Mains Support Programme.",
};

/**
 * Solomon's course detail page for UPSC GS Course 2027 (first built at /courses/upsc-gs-course in his repo, reviewed at
 * vajiramadravi-git-about-page-vonnue3.vercel.app/courses/upsc-gs-course), added here at its own address so it can be pulled and
 * compared; it does not replace /courses/[slug]. Built from this site's own components and stylesheets, with the header, the
 * footer and (from the root layout) the WhatsApp button.
 */
export default function SolomonCourseDetailRoute() {
  return (
    <>
      <CourseDetailPage />
      <Footer />
    </>
  );
}
