import Button from '@/components/ui/button';
import Tabs, { initTabs } from '@/components/ui/tabs';

export default function CourseCompare({ v }) {
  if (!v.compare) return null;
  const c = v.compare;
  const rowVal = (k, x) => (k === 'teaching'
    ? x.teaching.map(([b, rest]) => <span key={b} className="cu:block cu:[&+&]:mt-1.5 cu:[&_b]:font-semibold"><b>{b}</b>{rest}</span>)
    : x[k]);
  return (
    <div id="compare" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} data-compare>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance">{c.title}</h2>
      <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty">{c.lead}</p>
      <Tabs className="cu:mt-6 cu:max-w-full" label={c.tabsLabel} value={c.open} items={c.groups.map((g) => ({ id: g.key, label: g.label, domId: `cmpT-${g.key}` }))} />
      {c.groups.map((g) => (
        <div key={g.key} role="tabpanel" id={`cmp-${g.key}`} aria-labelledby={`cmpT-${g.key}`} hidden={g.key !== c.open || undefined} data-compare-panel={g.key} className="rv cu:mt-7 cu:overflow-hidden cu:border cu:border-solid cu:border-[#EADBC4] cu:rounded-[12px] cu:bg-white" style={{ '--d': '0.12s' }}>
          <table className="cu:w-full cu:border-separate cu:[border-spacing:0] cu:table-fixed cu:max-[860px]:block">
            <caption className="cu:sr-only">{`${c.title}: ${g.label}`}</caption>
            <thead className="cu:max-[860px]:block">
              <tr className="cu:max-[860px]:grid cu:max-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <td className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:w-[22%] cu:pl-[30px]! cu:max-[860px]:w-auto cu:max-[860px]:pl-4! cu:pt-[26px]! cu:pb-[22px]! cu:align-bottom! cu:max-[860px]:hidden" />
                {g.cols.map((x) => (
                  <th key={x.href} scope="col" className={`cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:pt-[26px]! cu:pb-[22px]! cu:align-bottom! cu:align-top! ${x.current ? `cu:bg-[#FFF8F0] cu:border-b-[#F3E2CF] cu:shadow-[inset_0_3px_0_var(--brand)]` : ''}`}>
                    <span className={`cu:block cu:[font:600_11px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#8A776A]${x.current ? ` cu:text-(--brand)` : ''}`}>{x.kind}</span>
                    <span className="cu:block cu:mt-2 cu:[font:500_22px/1.25_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.005em] cu:text-(--ink) cu:max-[860px]:text-[18px]">{x.title}</span>
                    <span className="cu:block cu:mt-2 cu:[font:400_13px/1.5_var(--f)] cu:text-(--body)">{x.facts.join(' · ')}</span>
                    {x.fee && <span className="cu:block cu:mt-3 cu:[font:400_13px/1.4_var(--f)] cu:text-(--body) cu:[&_b]:[font:700_22px/1.2_var(--f)] cu:[&_b]:text-(--ink) cu:[&_b]:mr-1.5"><b>{x.fee}</b>{c.gst}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="cu:max-[860px]:block">
              {Object.entries(c.rows).map(([k, label]) => (
                <tr key={k} className="cu:max-[860px]:grid cu:max-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  <th scope="row" className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:w-[22%] cu:pl-[30px]! cu:max-[860px]:w-auto cu:max-[860px]:pl-4! cu:[font:500_17px/1.35_var(--f-title,Newsreader,Georgia),serif]! cu:text-(--ink)! cu:max-[860px]:col-span-full cu:max-[860px]:pt-3.5 cu:max-[860px]:pb-2.5 cu:max-[860px]:border-b-0 cu:max-[860px]:bg-[#FCF8F2] cu:max-[860px]:text-[16px]!">{label}</th>
                  {g.cols.map((x) => (
                    <td key={x.href} className={`cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:text-(--ink)! ${x.current ? 'cu:bg-[#FFF8F0] cu:border-b-[#F3E2CF]' : ''}`}>
                      <span className="cu:sr-only">{x.title}: </span>{rowVal(k, x)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="cu:max-[860px]:grid cu:max-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <td className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:w-[22%] cu:pl-[30px]! cu:max-[860px]:w-auto cu:max-[860px]:pl-4! cu:max-[860px]:hidden" />
                {g.cols.map((x) => (
                  <td key={x.href} className={`cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:py-5! ${x.current ? 'cu:bg-[#FFF8F0] cu:border-b-[#F3E2CF]' : ''}`}>
                    {x.current
                      ? <Button href="#contact" data-talk size="sm" iconEnd="arrow">{c.enrol}</Button>
                      : <Button href={x.href} variant="outline" size="sm" iconEnd="arrow">{c.view}</Button>}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export function initCourseCompare() {
  const box = document.querySelector('[data-compare]');
  const bar = box?.querySelector('.tabs');
  if (!bar || bar.dataset.bound) return;
  bar.dataset.bound = '1';
  const panels = [...box.querySelectorAll('[data-compare-panel]')];
  initTabs(bar, {
    onSelect: (id) => {
      panels.forEach((p) => {
        p.hidden = p.dataset.comparePanel !== id;
        if (!p.hidden) p.classList.add('in');
      });
    },
  });
}
