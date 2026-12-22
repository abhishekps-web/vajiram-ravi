import { T_BODY } from '@/components/ui/type';
import { FEE_UPDATES as U } from '@/lib/data/fee-structure';
import '@/app/tailwind-sections.css';

export const LATEST_UPDATES_TITLE = U.title;

// the box's pieces are shared with the syllabus page's related posts (article-page.jsx `Related`, user 2026-12-21, "use this for Other
// Related Posts of UPSC 2027"): the card, its title, a diamond-led line and its brand links
export const UPDATES_BOX = 'cu:p-8 cu:max-[640px]:p-4 cu:rounded-(--r-card,16px) cu:bg-[#FBF6EE] cu:border cu:border-[#EADBC4]';
export const LINK = 'cu:font-semibold cu:text-(--brand) cu:no-underline cu:pb-[2px] cu:[box-decoration-break:clone] cu:[background:linear-gradient(currentColor,currentColor)_0_calc(100%_-_5px)/0_1.5px_no-repeat] cu:[transition:background-size_.4s_var(--btn-pop)] cu:hover:bg-size-[100%_1.5px] cu:focus-visible:bg-size-[100%_1.5px] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-sm';
export const TITLE = 'cf-group__t cu:font-medium! cu:[font-size:clamp(26px,2.8vw,40px)]!';
const CLOCK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
export const DIAMOND = <span className="cu:block cu:size-[7px] cu:mt-[calc(.5lh-3.5px)] cu:ml-0.5 cu:bg-(--brand) cu:rotate-45" aria-hidden="true" />;
export const LI = `cu:grid cu:grid-cols-[12px_minmax(0,1fr)] cu:gap-3 cu:m-0 ${T_BODY} cu:max-w-none!`;

function Rich({ p }) {
  return p.map((r, i) => (typeof r === 'string' ? r
    : /^https?:/.test(r.href)
      ? <a key={i} href={r.href} className={LINK} target="_blank" rel="noopener">{r.a}<span className="vh"> (opens in a new tab)</span></a>
      : <a key={i} href={r.href} className={LINK}>{r.a}</a>));
}

export default function LatestUpdates({ id, headingId, className = '' }) {
  return (
    <section id={id} className={`cf-group ${className}`} aria-labelledby={headingId}>
      <div className={`rv ${UPDATES_BOX}`}>
        <header className="cf-group__head rv"><h2 id={headingId} className={TITLE}>{U.title}</h2></header>
        <p className="cu:mt-3 cu:mb-0 cu:flex cu:items-center cu:gap-2 cu:[font:500_14px/1.4_var(--f)] cu:text-[#6B5A4E] cu:[&_svg]:size-4 cu:[&_svg]:shrink-0">{CLOCK}{U.updated}</p>
        <ul className="cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:grid cu:gap-3.5">
          {U.items.map((it, i) => <li key={i} className={LI}>{DIAMOND}<span><Rich p={it} /></span></li>)}
        </ul>
      </div>
    </section>
  );
}
