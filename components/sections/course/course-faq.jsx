import { FaqCta, FaqTabs } from '@/components/ui/faq';
import { FAQ_SECTION, FAQ_GROUPS } from '@/lib/data/faq';

export default function CourseFaq({ v }) {
  return (
    <div id="faq" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)] cu:[background:none]! cu:text-left cu:[&_.qa_summary]:[font:600_18px/1.4_var(--f)]! cu:[&_.qa_summary]:tracking-normal!" style={{ '--d': '0.05s' }} aria-labelledby="faqH">
      <h2 id="faqH" className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{FAQ_SECTION.title}</h2>
      <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{FAQ_SECTION.intro}</p>
      <FaqCta more className="cu:flex cu:justify-start! cu:mt-5!" d=".12s" />
      <FaqTabs groups={v?.faq ?? FAQ_GROUPS} />
    </div>
  );
}
