import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import Stylesheet from '@/components/ui/stylesheet';
import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import { Breadcrumb } from '@/components/ui/page-hero';
import Faculties from '@/components/sections/home/faculties';
import ContactUs from '@/components/sections/home/contact-us';
import AboutStats from '@/components/about/AboutStats';
import AboutIntro from '@/components/about/AboutIntro';
import AboutStory from '@/components/about/AboutStory';
import ValuesPanels from '@/components/about/ValuesPanels';
import Leaders from '@/components/about/Leaders';
import AboutBehaviour from '@/components/about/AboutBehaviour';
import { ABOUT_HEAD, ABOUT_VALUES, ABOUT_NOTICE } from '@/lib/data/about';

export const metadata = {
  title: 'About us | Vajiram & Ravi IAS Institute',
  description: 'Vajiram & Ravi has prepared aspirants for the UPSC Civil Services Examination since 1976: how it started, our values, the people who lead the institute, our educators and where we teach.',
};

// The About page (Figma "Vajiram & Ravi Website", About Us – 1445; from the soloboy branch, 30 Nov 2026): the head (the crumb, the
// tag, the title) over the institute's photograph with four figures on its foot, then who we are, how it started (its photographs
// taking turns), our values (photograph panels that open under the pointer), the people who lead Vajiram & Ravi (portraits), the
// educators and Contact us (the homepage's own sections), and the note that there are no other branches. Header and footer are the
// site's. Words and photographs: lib/data/about.js. Styles: public/css/about.css (and the sections' own).
export default function AboutPage() {
  const head = ABOUT_HEAD;
  return (
    <>
      <NavigationBar />
      <Stylesheet href="/css/about.css" />
      <main id="top" className="ab ab-page course-page">
        <SectionWrapper id="about-head" labelledBy="aboutH" compact className="ab-head cu:max-[640px]:pt-7!">
          <span className="ab-head__bg ab-head__bg--l" aria-hidden="true" />
          <span className="ab-head__bg" aria-hidden="true" />
          {/* the shared breadcrumb, the course detail page's (user 2026-12-09, "use the same style as the bread crumb in the course detail
              page … in all the page"); was .ab-crumb, Home / About us */}
          <Breadcrumb crumbs={[['/', 'Home'], ['/about', 'About us']]} center />
          <div className="ab-head__tag">
            <SectionLabel align="center" tone="dark">{head.tag}</SectionLabel>
          </div>
          <h1 id="aboutH" className="h2 h2--sec rv ab-head__h" style={{ '--d': '.1s' }}>{head.title.replace(head.accent, '')}<span className="ab-head__accent">{head.accent}</span></h1>
        </SectionWrapper>

        <figure className="ab-hero-photo">
          <div className="ab-hero-photo__in">
            <img src={head.photo.src} alt={head.photo.alt} width={head.photo.width} height={head.photo.height} fetchPriority="high" />
            <div className="ab-hero-photo__stats">
              <AboutStats />
            </div>
          </div>
        </figure>

        <AboutIntro />
        <AboutStory />
        <SectionWrapper id="values" labelledBy="valuesH" column className="ab-values">
          <header className="ab-centred">
            {/* no eyebrow (user 2026-12-09, "remove" on the About page's Faculty, Our values and Since 1976 eyebrows; ABOUT_VALUES.label stays in the data) */}
            <h2 id="valuesH" className="h2 h2--sec rv cu:mt-0!" style={{ '--d': '.12s' }}>{ABOUT_VALUES.title}</h2>
            <p className="intro rv" style={{ '--d': '.2s' }}>{ABOUT_VALUES.intro}</p>
          </header>
          <ValuesPanels />
        </SectionWrapper>
        <Leaders />

        {/* the Faculty eyebrow back (user 2026-12-11, "add an eyebrow for faculty"; removed 2026-12-09), as Who we are and Leadership */}
        <Faculties column />
        <ContactUs />
        <SectionWrapper id="branches" noTop className="ab-notes" aria-label="Branches">
          {/* the official "Place of functioning" and "Disclaimer" (user 2026-12-09, "make sure the contents are same") */}
          {/* both in one box, no diamond marks (user 2026-12-09, "merge these as a single container, remove the diamond icon too") */}
          <div className="ab-notice ab-notice--one rv">
            {ABOUT_NOTICE.map(([label, text]) => (
              <p key={label}><b>{label}:</b> {text}</p>
            ))}
          </div>
        </SectionWrapper>
      </main>
      <Footer />
      <AboutBehaviour />
    </>
  );
}
