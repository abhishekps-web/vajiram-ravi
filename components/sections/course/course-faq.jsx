import { FaqItem, FaqCta } from '@/components/sections/home/faq';
import { FAQ_SECTION, FAQS } from '@/lib/data/faq';
import { BOX, BOX_H, ANCHOR, INC_LEAD, d } from './shared';

const FAQ_BOX = 'cu:[background:none]! cu:text-left';
const FAQ_LIST = 'qas cu:mt-6! cu:mx-0! cu:max-w-none! cu:w-full';

export default function CourseFaq() {
  return (
    <div id="faq" className={`rv ${BOX} ${ANCHOR} ${FAQ_BOX}`} style={d(0.05)} aria-labelledby="faqH">
      <h2 id="faqH" className={BOX_H}>{FAQ_SECTION.title}</h2>
      <p className={INC_LEAD}>{FAQ_SECTION.intro}</p>
      <FaqCta more className="cu:flex cu:justify-start! cu:mt-5!" d=".12s" />
      <div className={FAQ_LIST} id="faqList">
        {FAQS.map((it) => <FaqItem key={it.q} item={it} />)}
      </div>
    </div>
  );
}
