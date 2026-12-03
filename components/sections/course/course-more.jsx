import Button from '@/components/ui/button';
import CourseCard from '@/components/ui/course-card';
import { BOX, BOX_H, ANCHOR, svg, d } from './shared';

const CARDS = 'cu:mt-6! cu:grid-cols-[repeat(auto-fill,minmax(240px,1fr))]! cu:max-[560px]:grid-cols-1!';
const BUILT = new Date();
const LIST = 'cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.08)]';
const ROW = [
  'cu:group cu:flex cu:items-center cu:gap-4 cu:py-4 cu:no-underline cu:text-(--ink) cu:[font:500_16px/1.4_var(--f)]',
  'cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:[transition:color_.25s_var(--ease)] cu:hover:text-(--brand) cu:focus-visible:text-(--brand) cu:focus-visible:outline-none',
].join(' ');
const ROW_N = 'cu:shrink-0 cu:grid cu:place-items-center cu:size-8 cu:rounded-full cu:bg-[#F3E8D6] cu:text-[#7A2A0A] cu:[font:700_13px/1_var(--f)] cu:[transition:background-color_.25s_var(--ease),color_.25s_var(--ease)] cu:group-hover:bg-(--brand) cu:group-hover:text-white cu:group-focus-visible:bg-(--brand) cu:group-focus-visible:text-white';
const ROW_GO = 'cu:ml-auto cu:shrink-0 cu:size-4 cu:text-(--brand) cu:opacity-0 cu:[transform:translateX(-6px)] cu:[transition:opacity_.25s_var(--ease),transform_.3s_var(--ease)] cu:group-hover:opacity-100 cu:group-hover:[transform:none] cu:group-focus-visible:opacity-100 cu:group-focus-visible:[transform:none]';
const GO = svg(<path d="M5 12h14M13 6l6 6-6 6" />, { className: ROW_GO });

export default function CourseMore({ v }) {
  if (!v.list.length || v.cards) return null;
  return (
    <div id="more" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <h2 className={BOX_H}>{v.listTitle}</h2>
      {v.cards ? (
        <div className={`cf-grid ${CARDS}`}>
          {v.cards.map((it) => <CourseCard key={it.id} it={it} now={BUILT} />)}
        </div>
      ) : (
      <ol className={LIST}>
        {v.list.map((x, i) => (
          <li key={x.href + i} className="rv" style={d(0.1 + i * 0.05)}>
            <a className={ROW} href={x.href}>
              <span className={ROW_N}>{String(i + 1).padStart(2, '0')}</span>
              <span lang={x.lang}>{x.label}</span>
              {GO}
            </a>
          </li>
        ))}
      </ol>
      )}
      {v.listMore && (
        <div className="rv cu:mt-5" style={d(0.1)}>
          <Button variant="secondary" size="sm" href={v.listMore.href} iconEnd="arrow">{v.listMore.label}</Button>
        </div>
      )}
    </div>
  );
}
