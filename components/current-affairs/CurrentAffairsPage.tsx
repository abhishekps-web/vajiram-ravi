import type { CSSProperties } from "react";
import AboutReveal from "./AboutReveal";
import AboutTilt from "./AboutTilt";
import FolderFloat from "./FolderFloat";
import CaBehaviour from "./CaBehaviour";
import WhyChoose from "./WhyChoose";
import NavigationBar from "@/components/layout/navigation-bar";
import PageHero from "@/components/ui/page-hero";
import FaqSection from "@/components/ui/faq";
import Button from "@/components/ui/button";
import CarouselDots from "@/components/ui/carousel-dots";
import { frBenefits, frFaq, frHero, frMaterials, frReadMore, frRole, frSources } from "@/lib/data/current-affairs";
import "./team-globals.css";
import "./base.css";
import "./shared.css";
import "./about.css";
import "./kevin-parts.css";
import "./current-affairs.css";

/** A part that rises in as it comes into view, after `d` seconds (AboutReveal adds `in`). */
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** A link to another site opens in a new tab and its name says so. */
const NEW_TAB = " (opens in a new tab)";

type FolderItem = { title: string; text: string; tag: string; cta: string; href: string; photo?: string; icon?: string };

/**
 * Kevin's homepage folder card (kevin-parts.css, under .kv .kv-res): the material standing in a manila folder (its cut-out, or a
 * sheet of paper with its icon), then its tag, title, sentence and the white pill button. The materials and the sources both use it.
 */
function Folder({ item: m, i }: { item: FolderItem; i: number }) {
  return (
    <li className="sm__card sm__card--res rf" style={{ "--i": i } as CSSProperties}>
      <span className="rf__back" aria-hidden="true" />
      <div className="rmk rmk--photo" aria-hidden="true">
        <div className="rmk__obj">
          {m.photo ? (
            <img src={m.photo} alt="" width={640} height={410} loading="lazy" decoding="async" />
          ) : (
            <span className="fr-doc">
              <span className="fr-doc__ic" style={{ backgroundImage: `url(${m.icon})` }} />
              <i />
              <i />
              <i />
              <i />
            </span>
          )}
        </div>
      </div>
      <div className="rf__front">
        <span className="rf__tag">{m.tag}</span>
        <h3 className="sm__t">{m.title}</h3>
        <p className="sm__d">{m.text}</p>
        <div className="rf__stub">
          <Button href={m.href} onDark target="_blank" iconEnd="arrow" className="sm__act" ariaLabel={`${m.cta}: ${m.title}${NEW_TAB}`}>
            {m.cta}
          </Button>
        </div>
      </div>
    </li>
  );
}

/** His listing pages' breadcrumb (Courses, FAQs, Upcoming batches): Home, then this page. */
const CRUMBS = [["/", "Home"], ["/study-materials", "Study material"]];   // every crumb a link, the current page too (user 2026-12-09)

/**
 * The Current affairs page (/study-materials, was /current-affairs; built as the Free Resources page in Solomon's repo, /free-resources there, and
 * moved here on 7 Dec 2026; Figma 1361:38711, 21 Nov 2026): its words and order from the design.
 * 7 Dec 2026 (the user): the page head as the course index's (his PageHero: breadcrumb, title, introduction, the collage at the
 * sides), this site's header, FAQ and footer, and no
 * eyebrow labels anywhere on the page.
 *   1. the head: his PageHero
 *   2. all study materials: Kevin's Free resources section (kevin-parts.css, under .kv), the manila folders with the material
 *      standing in each, its tag, title, sentence and the white pill button
 *   3. the sources: the course detail page's darker beige, plain, the four sources as the materials' folder cards
 *   4. why it matters: the team homepage's "Why Vajiram & Ravi" cards (WhyChoose, its copy here), under a centred head
 *   5. the role of study material: the course detail page's numbered points (its "How the programme helps"), beside a photograph
 *   6. FAQs: his FAQ section (components/ui/faq: the heading and introduction, the rows; no button, 7 Dec 2026)
 * The footer follows outside it (app/study-materials) and the root layout adds the floating WhatsApp button.
 */
export default function CurrentAffairsPage() {
  return (
    <>
      <NavigationBar />
      <div className="cf-page ab-page fr-page">
        <main id="top" className="ab fr course-page">
          {/* 1. the head: the course index's */}
          {/* (no Read more under the introduction: user 2026-12-09, "remove this from study materials hero section") */}
          {/* the materials section's introduction joins the hero lede, and that section has no heading of its own (user 2026-12-10, "can we
              merge this to the sub heading in the hero and remove it from here"; "Free collections, all in one place" and its line) */}
          <PageHero id="frHero" crumbs={CRUMBS} eyebrow={null} title={frHero.title}>{frHero.intro} {frMaterials.intro}</PageHero>

          <div className="kv">
            {/* 2. all study materials: Kevin's Free resources section */}
            <section className="sm kv-res fr-mats" id="materials" aria-label={frMaterials.label}>
              <div className="sm__in">
                {/* on phones a swipe row with the homepage Resources' dots (user 2026-12-08, mobile pass; was nine folders stacked,
                    about 4,400px); from 761px the grid as before, the dots hidden */}
                <div className="fr-mcar" data-car data-car-name="Materials">
                  <ul className="sm__grid sm__grid--res rise" data-car-track>
                    {frMaterials.items.map((m, i) => <Folder key={m.title} item={m} i={i} />)}
                  </ul>
                  <div className="fr-car__dots fr-mcar__dots">
                    <CarouselDots tone="light" label={frReadMore.materials} labels={frMaterials.items.map((m) => m.title)} active={0} onSelect={undefined} fillRef={undefined} fillProps={undefined} className="" />
                  </div>
                </div>
              </div>
            </section>

            {/* 3. the sources: on the course detail page's darker beige, the materials' folder cards */}
            <section className="fr-band" aria-labelledby="frSrc">
              {/* the words in a reading column on the left: the heading, the first paragraph as a lead and the rest under it */}
              <div className="fr-band__copy" id="frSrcCopy">
                <h2 id="frSrc" className="h2 h2--sec rv" style={d(0.12)}>
                  {frSources.heading}
                </h2>
                {/* on phones the first three lines (the first sentence), the rest behind Read more (user 2026-12-10, "after the first sentence we can
                    add a read more link button"; it had been removed on 2026-12-09, "remove the read more"): the magazine hero intro's Read more,
                    its markup and initMagazineIntro (site-wide), which eases the text open and turns the chevron. From 761px all of it shows and
                    the button is hidden (current-affairs.css) */}
                <div id="frSrcText" className="fr-band__rmbox" data-mag-intro="">
                  <div data-mag-intro-text="">
                    <p className="fr-band__lede rv" style={d(0.2)}>
                      {frSources.paragraphs[0]}
                    </p>
                    <div className="fr-band__more rv" style={d(0.26)}>
                      {frSources.paragraphs.slice(1).map((p) => (
                        <p key={p.slice(0, 24)}>{p}</p>
                      ))}
                    </div>
                  </div>
                  <button type="button" className="fr-band__rm" data-mag-intro-btn="" data-more={frReadMore.more} data-less={frReadMore.less} aria-expanded="false" aria-controls="frSrcText">
                    <span>{frReadMore.more}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                </div>
              </div>
              {/* the four sources beside it as folder cards like the materials' (7 Dec 2026, the user), in a carousel a page of two at a time
                  (one and a part on phones): the course detail page's rail, a track that snaps card by card, with his round arrows at
                  its sides and his dots under it (CaBehaviour moves them). .kv-res carries the folders' styles and hover (FolderFloat) */}
              <div className="kv-res fr-srcs-wrap fr-car" data-car>
                <ul className="sm__grid sm__grid--res rise fr-srcs" data-car-track aria-label={frSources.heading} tabIndex={0}>
                  {frSources.items.map((s, i) => <Folder key={s.title} item={s} i={i} />)}
                </ul>
                <div className="fr-car__arrows">
                  <button type="button" className="fr-car__arrow" data-car-btn data-dir="-1" aria-label="Previous sources"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 8h-11M7.4 3.6C6.6 5.9 4.8 7.4 2.5 8c2.3.6 4.1 2.1 4.9 4.4" /></svg></button>
                  <button type="button" className="fr-car__arrow" data-car-btn data-dir="1" aria-label="Next sources"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h11M8.6 3.6c.8 2.3 2.6 3.8 4.9 4.4-2.3.6-4.1 2.1-4.9 4.4" /></svg></button>
                </div>
                <div className="fr-car__dots">
                  <CarouselDots tone="light" label="Choose sources" labels={frSources.items.map((_, i) => `Sources ${i + 1}`)} active={0} onSelect={undefined} fillRef={undefined} fillProps={undefined} className="" />
                </div>
              </div>
            </section>
          </div>

          {/* 4. why it matters: the homepage's own "Why Vajiram & Ravi" cards (its WhyChoose, copied here; 26 Nov 2026, Abhishek: "use
              this card style from homepage for study material benefit section"), under a centred head, each with its icon */}
          <div className="team-scope fr-team">
            <WhyChoose
              id="benefits"
              reasons={frBenefits.items.map((b) => ({ t: b.title, d: b.text, img: b.icon })) as any}
              head={
                <header className="ab-centred">
                  <h2 id="benefits-legacyH" className="h2 h2--sec rv" style={d(0.12)}>
                    {frBenefits.heading}
                  </h2>
                  <p className="intro rv" style={d(0.2)}>
                    {frBenefits.intro}
                  </p>
                </header>
              }
            />
          </div>

          <div className="kv">
            {/* 5. the role of study material: the course page's "Enrol in five steps" card (course/course-join.jsx; user 2026-12-08,
                "change the layout to look like this"): the brand-orange box with the jaali, the title in white, the points numbered 01-03 */}
            <section className="fr-sec fr-role2" aria-labelledby="frRole">
              <div className="fr-steps rv" style={d(0.12)}>
                <h2 id="frRole" className="fr-steps__t">{frRole.heading}</h2>
                <ol className="fr-steps__list">
                  {frRole.points.map((p, i) => (
                    <li key={p.title} className="rv" style={d(0.16 + 0.07 * i)}>
                      <span className="fr-steps__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h3>{p.title}</h3>
                        <p>{p.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </div>

          {/* 6. FAQs: his FAQ section, as on his homepage */}
          <FaqSection id="faq" headingId="frFaq" title={frFaq.heading} intro={frFaq.intro} items={frFaq.items} cta={false} contact={undefined} />
        </main>
      </div>
      <AboutReveal />
      <AboutTilt />
      <FolderFloat />
      <CaBehaviour />
    </>
  );
}
