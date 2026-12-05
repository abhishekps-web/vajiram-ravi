import { notFound } from 'next/navigation';
import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import MagazinePage from '@/components/sections/magazine/magazine-page';
import { magazineView, magazineSlugs } from '@/lib/data/magazines';

// The study-material magazine pages (user 2026-12-05), at the official site's URLs (/upsc-study-materials/<slug>/), one per
// entry in MAGAZINES. Built at build time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return magazineSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const v = magazineView((await params).slug);
  return v ? { title: v.meta.title, description: v.meta.description } : {};
}

export default async function Page({ params }) {
  const v = magazineView((await params).slug);
  if (!v) notFound();
  return (
    <>
      <NavigationBar />
      <main id="top" className="course-page">
        <MagazinePage v={v} />
      </main>
      <Footer />
    </>
  );
}
