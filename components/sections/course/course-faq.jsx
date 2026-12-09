import { FaqTabs } from '@/components/ui/faq';
import { FAQ_SECTION, FAQ_GROUPS } from '@/lib/data/faq';
import SectionHead from '@/components/ui/section-head';

export default function CourseFaq({ v }) {
  return (
    <div id="faq" className="rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)] cu:[background:none]! cu:text-left" style={{ '--d': '0.05s' }} aria-labelledby="faqH">
      <SectionHead id="faqH" title={FAQ_SECTION.title} lead={FAQ_SECTION.intro} />
      <FaqTabs groups={v?.faq ?? FAQ_GROUPS} />
    </div>
  );
}
