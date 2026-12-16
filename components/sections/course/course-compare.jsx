import Button from '@/components/ui/button';
import Tabs, { initTabs } from '@/components/ui/tabs';
import SectionHead from '@/components/ui/section-head';
import { T_H2_COURSE } from '@/components/ui/type';

export default function CourseCompare({ v }) {
  if (!v.compare) return null;
  const c = v.compare;
  const rowVal = (k, x) => (k === 'teaching'
    ? x.teaching.map(([b, rest]) => <span key={b} className="cu:block cu:[&+&]:mt-1.5 cu:[&_b]:font-semibold"><b>{b}</b>{rest}</span>)
    : x[k]);
  return (
    <div id="compare" className="rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} data-compare>
      <SectionHead titleFont={T_H2_COURSE} title={c.title} lead={c.lead} leadWidth={v.leadWide ? '' : undefined} />
      {/* one group (the CSAT pages: Classroom beside LIVE-Online) needs no tabs */}
      {c.groups.length > 1 && <Tabs className="cu:mt-(--hd-gap) cu:max-w-full" label={c.tabsLabel} value={c.open} items={c.groups.map((g) => ({ id: g.key, label: g.label, domId: `cmpT-${g.key}` }))} />}
      {c.groups.map((g) => (
        <div key={g.key} role={c.groups.length > 1 ? 'tabpanel' : undefined} id={`cmp-${g.key}`} aria-labelledby={c.groups.length > 1 ? `cmpT-${g.key}` : undefined} hidden={g.key !== c.open || undefined} data-compare-panel={g.key} className="rv cu:mt-7 cu:overflow-hidden cu:border cu:border-solid cu:border-[#EADBC4] cu:rounded-[12px] cu:bg-white" style={{ '--d': '0.12s' }}>
          <table className="cu:w-full cu:border-separate cu:[border-spacing:0] cu:table-fixed cu:max-[860px]:block">
            <caption className="cu:sr-only">{`${c.title}: ${g.label}`}</caption>
            <thead className="cu:max-[860px]:block">
              <tr className="cu:max-[860px]:grid cu:max-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <td className="cu:w-[22%] cu:px-[26px] cu:pl-[30px] cu:pt-[26px] cu:pb-[22px] cu:border-0 cu:border-b cu:border-solid cu:border-b-[#EADBC4] cu:max-[860px]:hidden" />
                {g.cols.map((x) => (
                  <th key={x.href} scope="col" className={`cu:text-left cu:align-top cu:px-[26px] cu:pt-[26px] cu:pb-[22px] cu:border-0 cu:border-b cu:border-solid cu:border-b-[#EADBC4] cu:border-l cu:border-solid cu:border-l-[#EADBC4] cu:max-[860px]:[&:nth-child(2)]:border-l-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:text-[14.5px] ${x.current ? 'cu:bg-[#FFF8F0] cu:shadow-[inset_0_3px_0_var(--brand)]' : ''}`}>
                    <span className={`cu:block cu:[font:600_11px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase ${x.current ? 'cu:text-(--brand)' : 'cu:text-[#8A776A]'}`}>{x.kind}</span>
                    <span className="cu:block cu:mt-2 cu:[font:600_19px/1.3_var(--f)] cu:text-(--ink) cu:max-[860px]:text-[16.5px]">{x.title}</span>
                    <span className="cu:block cu:mt-2 cu:[font:400_13px/1.5_var(--f)] cu:text-(--body)">{x.facts.join(' · ')}</span>
                    {x.fee && <span className="cu:block cu:mt-3 cu:[font:400_13px/1.4_var(--f)] cu:text-(--body) cu:[&_b]:[font:700_22px/1.2_var(--f)] cu:[&_b]:text-(--ink) cu:[&_b]:mr-1.5"><b>{x.fee}</b>{c.gst}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="cu:max-[860px]:block">
              {Object.entries(c.rows).map(([k, label]) => (
                <tr key={k} className="cu:max-[860px]:grid cu:max-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  <th scope="row" className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:pl-[30px] cu:w-[22%] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[tr:last-child>&]:border-b-0 cu:[font:500_17px/1.35_var(--f-title,Newsreader,Georgia),serif] cu:text-(--ink) cu:max-[860px]:w-auto cu:max-[860px]:col-span-full cu:max-[860px]:px-4 cu:max-[860px]:pt-3.5 cu:max-[860px]:pb-2.5 cu:max-[860px]:border-b! cu:max-[860px]:border-b-[#EADBC4] cu:max-[860px]:bg-[#FCF8F2] cu:max-[860px]:text-[16px]">{label}</th>
                  {g.cols.map((x) => (
                    <td key={x.href} className={`cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:border-l cu:border-solid cu:border-l-[#EADBC4] cu:max-[860px]:[&:nth-child(2)]:border-l-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--ink) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 ${x.current ? 'cu:bg-[#FFF8F0] cu:border-b-[#F3E2CF]' : ''}`}>
                      <span className="cu:sr-only">{x.title}: </span>{rowVal(k, x)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="cu:max-[860px]:grid cu:max-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <td className="cu:w-[22%] cu:px-[26px] cu:pl-[30px] cu:border-0 cu:max-[860px]:hidden" />
                {g.cols.map((x) => (
                  <td key={x.href} className={`cu:text-left cu:align-top cu:px-[26px] cu:py-5 cu:border-0 cu:border-l cu:border-solid cu:border-l-[#EADBC4] cu:max-[860px]:[&:nth-child(2)]:border-l-0 cu:max-[860px]:px-4 ${x.current ? 'cu:bg-[#FFF8F0]' : ''}`}>
                    {x.current
                      ? <Button href="#contact" data-talk size="sm" iconEnd="arrow" className="cu:max-[640px]:[&>.btn\_\_disc]:hidden!">{c.enrol}</Button>
                      : <Button href={x.href} variant="outline" size="sm" iconEnd="arrow" className="cu:max-[640px]:[&>.btn\_\_disc]:hidden!">{c.view}</Button>}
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
