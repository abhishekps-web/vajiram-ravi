import Tabs, { initTabs } from '@/components/ui/tabs';
import { FaqItem, FaqCta } from '@/components/sections/home/faq';
import { FAQ_SECTION, FAQ_GROUPS } from '@/lib/data/faq';
import { BOX, BOX_H, ANCHOR, INC_LEAD, INC_TABS, d } from './shared';

const FAQ_BOX = 'cu:[background:none]! cu:text-left';
const FAQ_LIST = 'qas cu:mt-6! cu:mx-0! cu:max-w-none! cu:w-full cu:[&[hidden]]:hidden!';

export default function CourseFaq({ v }) {
  const groups = v?.faq ?? FAQ_GROUPS;
  return (
    <div id="faq" className={`rv ${BOX} ${ANCHOR} ${FAQ_BOX}`} style={d(0.05)} aria-labelledby="faqH" data-course-faq>
      <h2 id="faqH" className={BOX_H}>{FAQ_SECTION.title}</h2>
      <p className={INC_LEAD}>{FAQ_SECTION.intro}</p>
      <FaqCta more className="cu:flex cu:justify-start! cu:mt-5!" d=".12s" />
      <Tabs className={INC_TABS} label={FAQ_SECTION.title} items={groups.map((g) => ({ id: g.id, label: g.tab, domId: `faqT-${g.id}` }))} />
      {groups.map((g, i) => (
        <div key={g.id} role="tabpanel" id={`faqP-${g.id}`} aria-labelledby={`faqT-${g.id}`} hidden={i > 0 || undefined} data-faq-panel={g.id} className={FAQ_LIST}>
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
