import Tabs, { initTabs } from '@/components/ui/tabs';
import { FaqItem, FaqCta } from '@/components/sections/home/faq';
import { FAQ_SECTION, FAQ_GROUPS } from '@/lib/data/faq';

export default function CourseFaq({ v }) {
  const groups = v?.faq ?? FAQ_GROUPS;
  return (
    <div id="faq" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)] cu:[background:none]! cu:text-left" style={{ '--d': '0.05s' }} aria-labelledby="faqH" data-course-faq>
      <h2 id="faqH" className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{FAQ_SECTION.title}</h2>
      <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty">{FAQ_SECTION.intro}</p>
      <FaqCta more className="cu:flex cu:justify-start! cu:mt-5!" d=".12s" />
      <Tabs className="cu:mt-6 cu:max-w-full" label={FAQ_SECTION.title} items={groups.map((g) => ({ id: g.id, label: g.tab, domId: `faqT-${g.id}` }))} />
      {groups.map((g, i) => (
        <div key={g.id} role="tabpanel" id={`faqP-${g.id}`} aria-labelledby={`faqT-${g.id}`} hidden={i > 0 || undefined} data-faq-panel={g.id} className="qas cu:mt-6! cu:mx-0! cu:max-w-none! cu:w-full cu:[&[hidden]]:hidden!">
          {g.items.map((it) => <FaqItem key={it.q} item={it} />)}
        </div>
      ))}
    </div>
  );
}

export function initCourseFaq() {
  const box = document.querySelector('[data-course-faq]');
  const bar = box?.querySelector('.tabs');
  if (!bar || bar.dataset.bound) return;
  bar.dataset.bound = '1';
  const panels = [...box.querySelectorAll('[data-faq-panel]')];
  initTabs(bar, {
    onSelect: (id) => {
      panels.forEach((p) => { p.hidden = p.dataset.faqPanel !== id; });
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      box.querySelectorAll(`[data-faq-panel="${id}"] > details`).forEach((r, i) => {
        r.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: Math.min(i, 6) * 50, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
      });
    },
  });
}
