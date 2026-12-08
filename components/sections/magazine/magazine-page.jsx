import SectionWrapper from '@/components/ui/section-wrapper';
import MagazineHero, { initMagazineIntro, initMagazineVideo } from '@/components/sections/magazine/magazine-hero';
import MagazineArchive from '@/components/sections/magazine/magazine-archive';
import { initMagazineActions } from '@/components/sections/magazine/magazine-actions';
import { MagazineInside, MagazineUse, MagazineWhy, MagazineFaq, MagazineRelated } from '@/components/sections/magazine/magazine-sections';
import '@/app/tailwind-sections.css';

// The study-material magazine template (user 2026-12-05): The Recitals first, then the Yojana and Kurukshetra summaries with their
// own data. The client artifact's IA (9soKXEEPHSmZGgv66aMChA; user 2026-12-05, "follow this exact IA"): the latest issue and the
// official intro (hero), the archive, how to use it, what's inside, why monthly, what to read alongside, then the FAQs.

export { initMagazineActions, initMagazineIntro, initMagazineVideo };

export default function MagazinePage({ v }) {
  return (
    <>
      <MagazineHero v={v} />
      {/* noBottom: Read alongside's own top (58.5px + its title's 18px) is the space under the last section here, 77px, in step with
          the 82px between the sections in this column; with this section's bottom too it was 167px (user 2026-12-05, "is this space
          … correct"). The Why section is no band any more (user 2026-12-08) */}
      <SectionWrapper id="read" labelledBy={v.archive ? 'issuesH' : 'whyH'} noBottom={!!v.related} className="cu:[overflow-x:clip] cu:flex cu:flex-col cu:gap-8 cu:max-[640px]:gap-7">
        {/* The Analyst has an archive with no files yet (its daily handouts, under the official page's month / year picker) */}
        {v.archive && <MagazineArchive issues={v.issues} years={v.archive.years || v.years} latestKeys={v.latestKeys} name={v.coverName} unit={v.unit} title={v.archive.title} lead={v.archive.lead} edition={!!v.edition} a4={!!v.a4} plain={!!v.archive.plain} empty={v.archive.empty} filter={v.archive.filter} />}
        {/* How to use and the FAQs only where the magazine has copy for them (GS Mains Probable has none, user 2026-12-07); What's
            inside before How to use where the official page has them that way (`insideFirst`: Economic Survey) */}
        {v.insideFirst && v.inside && <MagazineInside v={v} />}
        {v.use && <MagazineUse v={v} />}
        {!v.insideFirst && v.inside && <MagazineInside v={v} />}
        <MagazineWhy v={v} />
      </SectionWrapper>
      {/* Read alongside only where the entry has one (GS Mains Probable has none: official information only, user 2026-12-08); without
          it the column keeps its own bottom space */}
      {v.related && <MagazineRelated v={v} />}
      {v.faq && (
        <SectionWrapper id="questions" labelledBy="faqH" compact>
          <MagazineFaq v={v} />
        </SectionWrapper>
      )}
    </>
  );
}
