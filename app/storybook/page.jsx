import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import Stylesheet from '@/components/ui/stylesheet';
import Storybook from '@/components/sections/storybook';
import StorybookBehaviour from '@/components/sections/storybook-behaviour';
import { STORYBOOK_META } from '@/lib/data/storybook';

export const metadata = STORYBOOK_META;

export default function StorybookPage() {
  return (
    <>
      <NavigationBar />
      <Stylesheet href="/css/course-finder.css" />
      <Stylesheet href="/css/storybook.css" />
      <main id="top" className="sb">
        <Storybook />
      </main>
      <Footer />
      <StorybookBehaviour />
    </>
  );
}
