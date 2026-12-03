import Button from '@/components/ui/button';
import { setOpen, isOpen } from '@/components/ui/accordion';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import { BOX, BOX_H, ANCHOR, svg, d } from './shared';

const CC_HEAD = 'cu:flex cu:flex-wrap cu:items-end cu:justify-between cu:gap-x-6 cu:gap-y-2 cu:mt-3';
const CC_LEAD = 'cu:m-0 cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty';
const CC_COUNT = 'cu:block cu:mt-1 cu:font-semibold cu:text-(--ink)';
const CC_ALL = 'cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:700_14.5px/1.5_var(--f)] cu:text-(--brand) cu:underline cu:decoration-transparent cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:hover:decoration-current cu:focus-visible:decoration-current cu:focus-visible:outline-none';
const CC_LIST = 'cu:mt-3 cu:border-0 cu:border-y cu:border-solid cu:border-[rgba(45,18,4,.12)] cu:[&>details+details]:[border-top:1px_solid_rgba(45,18,4,.12)]';
const CC_SEC = 'cu:group/sec';
const CC_SUMMARY = [
  'cu:flex cu:items-center cu:gap-3 cu:py-4 cu:cursor-pointer cu:list-none cu:[&::-webkit-details-marker]:hidden',
  'cu:[&_span]:[transition:color_.25s_var(--ease)] cu:hover:[&_span]:text-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const CC_CHEV = 'cu:size-4 cu:shrink-0 cu:text-(--ink) cu:[transition:transform_.3s_var(--ease)] cu:group-open/sec:[transform:rotate(180deg)] cu:group-[.is-closing]/sec:[transform:none]! cu:motion-reduce:transition-none';
const CC_T = 'cu:flex-1 cu:min-w-0 cu:[font:700_15.5px/1.4_var(--f)] cu:text-(--ink)';
const CC_N = 'cu:shrink-0 cu:[font:400_14px/1.4_var(--f)] cu:text-(--body)';
const CC_ITEMS = 'cu:grid cu:grid-cols-3 cu:gap-x-8 cu:gap-y-2.5 cu:m-0 cu:pl-7 cu:pr-0 cu:pt-1 cu:pb-5 cu:list-none cu:max-[900px]:grid-cols-2 cu:max-[640px]:grid-cols-1';
const CC_ITEM = 'cu:relative cu:pl-5 cu:[font:400_15px/1.5_var(--f)] cu:text-(--ink) cu:before:absolute cu:before:left-0.5 cu:before:top-[.5em] cu:before:size-[7px] cu:before:rotate-45 cu:before:bg-(--brand) cu:before:content-[""]';
const CC_MORE = 'cu:mt-4';
const CHEV = svg(<path d="M6 9l6 6 6-6" />);
const SHOWN_SECTIONS = 10;

export default function CourseCurriculum({ v }) {
  if (!v.content.length) return null;
  const topics = v.content.reduce((n, [, t]) => n + t.length, 0);
  return (
    <div id="content" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)} data-cc>
      <h2 className={BOX_H}>{P.contentTitle}</h2>
      <div className={CC_HEAD}>
        <p className={CC_LEAD}>{P.contentLead}<span className={CC_COUNT}>{P.contentSummary(v.content.length, topics)}</span></p>
        <button type="button" className={CC_ALL} data-cc-all data-expand={P.expandAll} data-collapse={P.collapseAll}>{P.expandAll}</button>
      </div>
      <div className={CC_LIST}>
        {v.content.map(([title, items], i) => (
          <details key={title} className={CC_SEC} hidden={i >= SHOWN_SECTIONS} data-cc-sec data-acc>
            <summary className={CC_SUMMARY}>
              <span className={CC_CHEV}>{CHEV}</span>
              <span className={CC_T}>{title}</span>
              <span className={CC_N}>{P.topics(items.length)}</span>
            </summary>
            <ul className={CC_ITEMS}>
              {items.map((t) => <li key={t} className={CC_ITEM}>{t}</li>)}
            </ul>
          </details>
        ))}
      </div>
      {v.content.length > SHOWN_SECTIONS && (
        <div className={CC_MORE} data-cc-more>
          <Button variant="outline" size="sm" fullWidth shadow={false}>{P.moreSections(v.content.length - SHOWN_SECTIONS)}</Button>
        </div>
      )}
    </div>
  );
}

export function initCourseCurriculum() {
  const cc = document.querySelector('[data-cc]');
  if (!cc || cc.dataset.bound) return;
  cc.dataset.bound = '';
  const secs = [...cc.querySelectorAll('[data-cc-sec]')];
  const toggle = cc.querySelector('[data-cc-all]');
  const more = cc.querySelector('[data-cc-more]');
  const expanded = () => secs.filter((x) => !x.hidden).every(isOpen);
  const sync = () => {
    const on = expanded();
    toggle.textContent = on ? toggle.dataset.collapse : toggle.dataset.expand;
    toggle.setAttribute('aria-expanded', String(on));
  };
  const showAll = () => {
    secs.forEach((x) => { x.hidden = false; });
    if (more) more.hidden = true;
  };
  toggle.addEventListener('click', () => {
    const open = !expanded();
    if (open) showAll();
    secs.forEach((x) => setOpen(x, open));
    sync();
  });
  more?.querySelector('button')?.addEventListener('click', () => { showAll(); sync(); });
  cc.addEventListener('acc:change', sync);
  sync();
}
