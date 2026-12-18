import { notFound } from "next/navigation";
import NavigationBar from "@/components/layout/navigation-bar";
import Footer from "@/components/layout/footer";
import CourseDetail from "@/components/sections/course-detail";
import Stylesheet from "@/components/ui/stylesheet";
import TalkToUs from "@/components/sections/home/talk-to-us";
import CourseRelated from "@/components/sections/course/course-related";
import CourseCategory, { categoryLd } from "@/components/sections/course-category";
import { coursePages, COURSE_PAGE } from "@/lib/data/course-details";
import { categoryPages, CATEGORY_PAGE } from "@/lib/data/course-categories";

/**
 * The course pages (user 2026-12-01, after a Udemy course page): one per programme in programmes.ts and one per course in
 * course-finder.json ("for now make one page for every course"), both rendered by CourseDetail from lib/data/course-details.js.
 * Built at build time; any other slug is a 404.
 */
export const dynamicParams = false;

// the category pages (user 2026-12-17), e.g. /courses/upsc-general-studies: every course of one category, at the live site's own address
const CATEGORIES = new Map(categoryPages().map((c) => [c.slug, c]));
// a programme page whose name gives a category's live address (Prelims test series, Mains test series) gives way to the category page
// (user 2026-12-18, the other category pages at the live addresses); nothing on the site links to those programme pages
const PAGES = coursePages().filter((v) => !CATEGORIES.has(v.slug));
const BY_SLUG = new Map(PAGES.map((v) => [v.slug, v]));
if (BY_SLUG.size !== PAGES.length || PAGES.some((v) => CATEGORIES.has(v.slug))) throw new Error("Two course pages share a slug");

export function generateStaticParams() {
  return [...PAGES, ...CATEGORIES.values()].map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CATEGORIES.get(slug);
  if (c) return c.meta;
  const v = BY_SLUG.get(slug);
  return v ? { title: `${v.title} | Vajiram & Ravi IAS Institute`, description: v.line || undefined, ...(v.noindex && { robots: { index: false, follow: false } }) } : {};
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CATEGORIES.get(slug);
  if (c) {
    return (
      <>
        <NavigationBar />
        <main id="top" className="course-page">
          <Stylesheet href="/css/course-finder.css" />
          {/* no hero band (client feedback, user 2026-12-18, "remove this element so it feels less like a secondary page"): the
              breadcrumb and the h1 open the content column, over the course cards (CourseCategory) */}
          <CourseCategory v={c} />
          <CourseRelated v={c} />
          <TalkToUs p="c-" source="course-category" vertical preset={c.title} title={CATEGORY_PAGE.counsel.title} intro={CATEGORY_PAGE.counsel.intro} />
        </main>
        <Footer />
        {c.faq?.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: categoryLd(c) }} />}
      </>
    );
  }
  const v = BY_SLUG.get(slug);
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
