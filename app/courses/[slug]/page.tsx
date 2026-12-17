import { notFound } from "next/navigation";
import NavigationBar from "@/components/layout/navigation-bar";
import Footer from "@/components/layout/footer";
import CourseDetail from "@/components/sections/course-detail";
import Stylesheet from "@/components/ui/stylesheet";
import TalkToUs from "@/components/sections/home/talk-to-us";
import CourseRelated from "@/components/sections/course/course-related";
import { coursePages, COURSE_PAGE } from "@/lib/data/course-details";

/**
 * The course pages (user 2026-12-01, after a Udemy course page): one per programme in programmes.ts and one per course in
 * course-finder.json ("for now make one page for every course"), both rendered by CourseDetail from lib/data/course-details.js.
 * Built at build time; any other slug is a 404.
 */
export const dynamicParams = false;

const PAGES = coursePages();
const BY_SLUG = new Map(PAGES.map((v) => [v.slug, v]));
if (BY_SLUG.size !== PAGES.length) throw new Error("Two course pages share a slug");

export function generateStaticParams() {
  return PAGES.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const v = BY_SLUG.get((await params).slug);
  return v ? { title: `${v.title} | Vajiram & Ravi IAS Institute`, description: v.line || undefined, ...(v.noindex && { robots: { index: false, follow: false } }) } : {};
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const v = BY_SLUG.get((await params).slug);
  if (!v) notFound();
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
