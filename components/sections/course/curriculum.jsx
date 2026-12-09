import { setOpen, isOpen } from '@/components/ui/accordion';
import { COURSE_PAGE as P } from '@/lib/data/course-details';

const BOX = 'rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]';
const TITLE = 'cu:m-0 cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)';
const HEAD = 'cu:flex cu:flex-wrap cu:items-end cu:justify-between cu:gap-x-6 cu:gap-y-2 cu:mt-(--hd-in)';
const LEAD = 'cu:m-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty';
const ALL = 'cu:group cu:ml-auto cu:inline-flex cu:items-center cu:gap-1.5 cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:600_14px/1.5_var(--f)] cu:text-(--brand) cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)';
const ALL_T = 'cu:underline cu:decoration-transparent cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:fine:group-hover:decoration-current';
const FOLD = 'cu:[transform-box:fill-box] cu:origin-center cu:[transition:transform_.4s_cubic-bezier(.65,0,.35,1)] cu:motion-reduce:transition-none cu:group-aria-expanded:[transform:scaleY(-1)]';
const FOLD_UP = `${FOLD} cu:fine:group-hover:[transform:translateY(-1px)] cu:fine:group-aria-expanded:group-hover:[transform:translateY(1px)_scaleY(-1)]`;
const FOLD_DOWN = `${FOLD} cu:fine:group-hover:[transform:translateY(1px)] cu:fine:group-aria-expanded:group-hover:[transform:translateY(-1px)_scaleY(-1)]`;
const LIST = 'cu:mt-3 cu:border-0 cu:border-y cu:border-solid cu:border-[rgba(45,18,4,.12)] cu:[&>details+details]:[border-top:1px_solid_rgba(45,18,4,.12)]';
const SUM = 'cu:group/sum cu:flex cu:items-center cu:gap-3 cu:py-4 cu:cursor-pointer cu:list-none cu:[&::-webkit-details-marker]:hidden cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
const CHEV = 'cu:size-4 cu:shrink-0 cu:text-(--brand) cu:[transition:transform_.3s_var(--ease)] cu:group-open/sec:[transform:rotate(180deg)] cu:group-[.is-closing]/sec:[transform:none]! cu:motion-reduce:transition-none';
const SEC_T = 'cu:flex-1 cu:min-w-0 cu:[font:600_18px/1.35_var(--f)] cu:text-(--ink) cu:[transition:color_.25s_var(--ease)] cu:fine:group-hover/sum:text-(--brand)';
const SEC_N = 'cu:shrink-0 cu:[font:400_14px/1.4_var(--f)] cu:text-(--body)';
// two columns in every section (user 2026-12-08, "make it two column in all curriculum"; was three, two from 900px): topics like
// "Constitutional framework and evolution" wrapped in the third-width columns. Phones keep one.
const TOPICS = 'cu:grid cu:grid-cols-2 cu:gap-x-8 cu:gap-y-2.5 cu:m-0 cu:pl-7 cu:pr-0 cu:pt-1 cu:pb-5 cu:list-none cu:max-[640px]:grid-cols-1';
const TOPIC = "cu:relative cu:pl-5 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--ink) cu:before:absolute cu:before:left-0.5 cu:before:top-[.5em] cu:before:size-[7px] cu:before:rotate-45 cu:before:bg-(--brand) cu:before:content-['']";

const UNFOLD = (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="cu:shrink-0">
    <path d="M4.5 6L8 2.5 11.5 6" className={FOLD_UP} />
    <path d="M4.5 10L8 13.5 11.5 10" className={FOLD_DOWN} />
  </svg>
);
const CHEVRON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={CHEV}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function CourseCurriculum({ v }) {
  if (!v.content.length) return null;
  const topics = v.content.reduce((n, [, t]) => n + t.length, 0);
  return (
    <div id="content" className={BOX} style={{ '--d': '0.05s' }} data-cc>
      <h2 className={TITLE}>{P.contentTitle}</h2>
      <div className={HEAD}>
        <p className={LEAD}>{P.contentLead(v.content.length, topics)}</p>
        <button type="button" aria-expanded="false" className={ALL} data-cc-all data-expand={P.expandAll} data-collapse={P.collapseAll}>
          <span className={ALL_T} data-cc-all-t>{P.expandAll}</span>
          {UNFOLD}
        </button>
      </div>
      <div className={LIST}>
        {v.content.map(([title, items]) => (
          <details key={title} className="cu:group/sec" data-cc-sec data-acc>
            <summary className={SUM}>
              {CHEVRON}
              <span className={SEC_T}>{title}</span>
              <span className={SEC_N}>{P.topics(items.length)}</span>
            </summary>
            <ul className={TOPICS}>
              {items.map((t) => <li key={t} className={TOPIC}>{t}</li>)}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}

export function initCourseCurriculum() {
  const cc = document.querySelector('[data-cc]');
  if (!cc || cc.dataset.bound) return;
  cc.dataset.bound = '';
  const secs = [...cc.querySelectorAll('[data-cc-sec]')];
  const toggle = cc.querySelector('[data-cc-all]');
  const label = toggle.querySelector('[data-cc-all-t]');
  const sync = () => {
    const on = secs.every(isOpen);
    label.textContent = on ? toggle.dataset.collapse : toggle.dataset.expand;
    toggle.setAttribute('aria-expanded', String(on));
  };
  toggle.addEventListener('click', () => {
    const open = !secs.every(isOpen);
    secs.forEach((x) => setOpen(x, open));
    sync();
  });
  cc.addEventListener('acc:change', sync);
  sync();
}
