import NavigationBar from '@/components/layout/navigation-bar';
import Footer from '@/components/layout/footer';
import '@/app/tailwind-sections.css';
import Stylesheet from '@/components/ui/stylesheet';
import PageHero from '@/components/ui/page-hero';
import FeeStructurePage from '@/components/sections/fee-structure-page';
import { Byline } from '@/components/sections/text-page';
import { FEE_PAGE as P, FEE_FAQ_LIVE as FAQ, feeTables } from '@/lib/data/fee-structure';
import { ABOUT_HEAD } from '@/lib/data/about';

const HERO_PHOTO = ABOUT_HEAD.photo;

// The fee structure page (user 2026-12-07/08, from vajiramandravi.com/ias-fees-structure): the page head, then the official page's four
// sections beside its table of contents (components/sections/fee-structure-page.jsx): the fee structure, the offline and online fee tables
// and the FAQs. The root layout adds WhatsApp.
// Plain ground: the sheet pattern (v25.css .sheet::before) is hidden on this page's sections (user 2026-12-07).
export const metadata = { title: P.title, description: P.description };

const LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.items.map(it => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
};

export default function Page() {
  return (
    <>
      <Stylesheet href="/css/course-finder.css" />
      <NavigationBar />
      <main id="top" className="course-page cu:[&_.sheet]:before:hidden! cu:min-[1024px]:[&_#feeHero]:py-0! cu:min-[1024px]:[&_#feeHero]:pr-0! cu:[&_#feeHero_div:has(>img)]:rounded-none!">
        {/* no lede (user 2026-12-09, "remove the body on hero"; P.intro stays in the data), only the /disclaimer byline under the
            title, as on the disclaimer and accommodation heroes; all left aligned (user 2026-12-09, "align everything to the left") */}
        {/* the About page's photograph of the institute on the right (user 2026-12-09), from 1024px */}
        <PageHero id="feeHero" align="left" size="course" inner="cu:min-[1024px]:py-[calc(var(--sec-y)*.5)]" crumbs={P.crumbs} title={P.heading}
          media={<img src={HERO_PHOTO.src} alt={HERO_PHOTO.alt} width={HERO_PHOTO.width} height={HERO_PHOTO.height} loading="eager" decoding="async" className="cu:aspect-[16/10] cu:[object-position:60%_50%]" />}><span aria-hidden="true" className="cu:relative cu:flex cu:items-center cu:h-2 cu:mb-5 cu:max-w-[640px] cu:after:content-[''] cu:after:h-px cu:after:flex-1 cu:after:bg-[linear-gradient(90deg,rgba(194,65,12,.45),rgba(194,65,12,0))] cu:after:origin-left cu:[html.js_.rv:not(.in)_&]:after:[transform:scaleX(0)] cu:[.in_&]:after:[transition:transform_.9s_cubic-bezier(.7,0,.2,1)_.35s] cu:motion-reduce:after:transition-none!"></span><Byline page={P} className="cu:justify-start!" /></PageHero>
        <FeeStructurePage page={P} tables={feeTables()} faq={FAQ} />
        {/* no Related posts carousel here (user 2026-12-09, "hide this section in fee structure"): RelatedPosts
            (components/sections/related-posts.jsx) and its data stay, ready to bring back */}
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, '\\u003c') }} />
    </>
  );
}
