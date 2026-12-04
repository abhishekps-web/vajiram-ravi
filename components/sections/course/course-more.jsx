import Button from '@/components/ui/button';
import CourseCard from '@/components/ui/course-card';

const BUILT = new Date();
const GO = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="cu:ml-auto cu:shrink-0 cu:size-4 cu:text-(--brand) cu:opacity-0 cu:[transform:translateX(-6px)] cu:[transition:opacity_.25s_var(--ease),transform_.3s_var(--ease)] cu:group-hover:opacity-100 cu:group-hover:[transform:none] cu:group-focus-visible:opacity-100 cu:group-focus-visible:[transform:none]"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export default function CourseMore({ v }) {
  if (!v.list.length || v.cards) return null;
  return (
    <div id="more" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{v.listTitle}</h2>
      {v.cards ? (
        <div className="cf-grid cu:mt-6! cu:grid-cols-[repeat(auto-fill,minmax(240px,1fr))]! cu:max-[560px]:grid-cols-1!">
          {v.cards.map((it) => <CourseCard key={it.id} it={it} now={BUILT} />)}
        </div>
      ) : (
      <ol className="cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.08)]">
        {v.list.map((x, i) => (
          <li key={x.href + i} className="rv" style={{ '--d': `${0.1 + i * 0.05}s` }}>
            <a className="cu:group cu:flex cu:items-center cu:gap-4 cu:py-4 cu:no-underline cu:text-(--ink) cu:[font:500_16px/1.4_var(--f)] cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:[transition:color_.25s_var(--ease)] cu:hover:text-(--brand) cu:focus-visible:text-(--brand) cu:focus-visible:outline-none" href={x.href}>
              <span className="cu:shrink-0 cu:grid cu:place-items-center cu:size-8 cu:rounded-full cu:bg-[#F3E8D6] cu:text-[#7A2A0A] cu:[font:700_13px/1_var(--f)] cu:[transition:background-color_.25s_var(--ease),color_.25s_var(--ease)] cu:group-hover:bg-(--brand) cu:group-hover:text-white cu:group-focus-visible:bg-(--brand) cu:group-focus-visible:text-white">{String(i + 1).padStart(2, '0')}</span>
              <span lang={x.lang}>{x.label}</span>
              {GO}
            </a>
          </li>
        ))}
      </ol>
      )}
      {v.listMore && (
        <div className="rv cu:mt-5" style={{ '--d': '0.1s' }}>
          <Button variant="secondary" size="sm" href={v.listMore.href} iconEnd="arrow">{v.listMore.label}</Button>
        </div>
      )}
    </div>
  );
}
