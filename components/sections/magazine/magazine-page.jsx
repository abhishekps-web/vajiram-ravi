import SectionWrapper from '@/components/ui/section-wrapper';
import MagazineHero, { initMagazineIntro, initMagazineVideo } from '@/components/sections/magazine/magazine-hero';
import MagazineArchive from '@/components/sections/magazine/magazine-archive';
import { initMagazineActions } from '@/components/sections/magazine/magazine-actions';
import { MagazineInside, MagazineUse, MagazineWhy, MagazineFaq, MagazineRelated, initMagazineUse } from '@/components/sections/magazine/magazine-sections';
import '@/app/tailwind-sections.css';

// The study-material magazine template (user 2026-12-05): The Recitals first, then the Yojana and Kurukshetra summaries with their
// own data. The client artifact's IA (9soKXEEPHSmZGgv66aMChA; user 2026-12-05, "follow this exact IA"): the latest issue and the
// official intro (hero), the archive, how to use it, what's inside, why monthly, what to read alongside, then the FAQs.

export { initMagazineActions, initMagazineIntro, initMagazineVideo, initMagazineUse };

export default function MagazinePage({ v }) {
  return (
    <>
      <MagazineHero v={v} />
      {/* Every section is its own SectionWrapper (user 2026-12-09, "use section wrapper for all sections in this page"; they were
          sections in one #read wrapper). `column` by place: 64px between them (56px on phones), as on the course page; the first
          keeps the full --sec-y under the hero card (90px to its title at 1440), the last the full --sec-y before the footer, or none
          (noBottom) where Read alongside follows: its own top (58.5px + its title's 18px) is the space there, 77px (user 2026-12-05,
          "is this space … correct": 167px with both).
          The Analyst's archive has its daily handouts; How to use and What's inside only where the magazine has copy for them (GS
          Mains Probable has none, user 2026-12-07); What's inside first where the official page has it so (`insideFirst`: Economic
          Survey). */}
      {[
        v.archive && ((wrap) => <MagazineArchive key="issues" wrap={wrap} issues={v.issues} years={v.archive.years || v.years} latestKeys={v.latestKeys} name={v.coverName} unit={v.unit} title={v.archive.title} lead={v.archive.lead} edition={!!v.edition} a4={!!v.a4} plain={!!v.archive.plain} empty={v.archive.empty} filter={v.archive.filter} topics={!!v.archive.topics} search={!!v.archive.search} compact={v.archive.sheet === 'compact'} />),
        v.insideFirst && v.inside && ((wrap) => <MagazineInside key="inside" v={v} wrap={wrap} />),
        v.use && ((wrap) => <MagazineUse key="use" v={v} wrap={wrap} />),
        !v.insideFirst && v.inside && ((wrap) => <MagazineInside key="inside" v={v} wrap={wrap} />),
        // the photograph-and-story section only where the entry has one (The Analyst's benefits moved to the Why cards, 2026-12-10)
        v.why && ((wrap) => <MagazineWhy key="why" v={v} wrap={wrap} />),
      ].filter(Boolean).map((section, i, all) => {
        const first = i === 0;
        const last = i === all.length - 1;
        // Read alongside is a beige band now (user 2026-12-10, "add a background colour in here"), so the column keeps its bottom space
        // before it (it was noBottom while the two shared the cream)
        return section({ column: first && last ? 'only' : first ? 'first' : last ? 'last' : true });
      })}
      {/* Read alongside only where the entry has one (GS Mains Probable has none: official information only, user 2026-12-08); without
          it the column keeps its own bottom space */}
      {v.related && <MagazineRelated v={v} />}
      {v.faq && (
        <SectionWrapper id="questions" labelledBy="faqH" compact={!v.related} className="cu:[--hd-in:var(--hd-in-sm)]">
          <MagazineFaq v={v} />
        </SectionWrapper>
      )}
    </>
  );
}
