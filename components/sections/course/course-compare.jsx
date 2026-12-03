import Button from '@/components/ui/button';
import Tabs, { initTabs } from '@/components/ui/tabs';
import { BOX, BOX_H, ANCHOR, INC_LEAD, INC_TABS, d, SX_WRAP, SX_TABLE, SX_BLOCK, SX_TR, SX_CELL, SX_FIRST, SX_HEAD, SX_HERE, SX_HERE_HEAD, SX_K, SX_K_HERE, SX_T, SX_ROW_H } from './shared';

const FACTS = 'cu:block cu:mt-2 cu:[font:400_13px/1.5_var(--f)] cu:text-(--body)';
const FEE = 'cu:block cu:mt-3 cu:[font:400_13px/1.4_var(--f)] cu:text-(--body) cu:[&_b]:[font:700_22px/1.2_var(--f)] cu:[&_b]:text-(--ink) cu:[&_b]:mr-1.5';
const VAL = 'cu:text-(--ink)!';
const LINE = 'cu:block cu:[&+&]:mt-1.5 cu:[&_b]:font-semibold';
const ACT = 'cu:py-5!';

export default function CourseCompare({ v }) {
  if (!v.compare) return null;
  const c = v.compare;
  const rowVal = (k, x) => (k === 'teaching'
    ? x.teaching.map(([b, rest]) => <span key={b} className={LINE}><b>{b}</b>{rest}</span>)
    : x[k]);
  return (
    <div id="compare" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)} data-compare>
      <h2 className={`${BOX_H} cu:text-balance`}>{c.title}</h2>
      <p className={INC_LEAD}>{c.lead}</p>
      <Tabs className={INC_TABS} label={c.tabsLabel} value={c.open} items={c.groups.map((g) => ({ id: g.key, label: g.label, domId: `cmpT-${g.key}` }))} />
      {c.groups.map((g) => (
        <div key={g.key} role="tabpanel" id={`cmp-${g.key}`} aria-labelledby={`cmpT-${g.key}`} hidden={g.key !== c.open || undefined} data-compare-panel={g.key} className={`rv ${SX_WRAP}`} style={d(0.12)}>
          <table className={SX_TABLE}>
            <caption className="cu:sr-only">{`${c.title}: ${g.label}`}</caption>
            <thead className={SX_BLOCK}>
              <tr className={SX_TR}>
                <td className={`${SX_CELL} ${SX_FIRST} ${SX_HEAD} cu:max-[860px]:hidden`} />
                {g.cols.map((x) => (
                  <th key={x.href} scope="col" className={`${SX_CELL} ${SX_HEAD} cu:align-top! ${x.current ? `${SX_HERE} ${SX_HERE_HEAD}` : ''}`}>
                    <span className={`${SX_K}${x.current ? ` ${SX_K_HERE}` : ''}`}>{x.kind}</span>
                    <span className={SX_T}>{x.title}</span>
                    <span className={FACTS}>{x.facts.join(' · ')}</span>
                    {x.fee && <span className={FEE}><b>{x.fee}</b>{c.gst}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={SX_BLOCK}>
              {Object.entries(c.rows).map(([k, label]) => (
                <tr key={k} className={SX_TR}>
                  <th scope="row" className={`${SX_CELL} ${SX_FIRST} ${SX_ROW_H}`}>{label}</th>
                  {g.cols.map((x) => (
                    <td key={x.href} className={`${SX_CELL} ${VAL} ${x.current ? SX_HERE : ''}`}>
                      <span className="cu:sr-only">{x.title}: </span>{rowVal(k, x)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className={SX_TR}>
                <td className={`${SX_CELL} ${SX_FIRST} cu:max-[860px]:hidden`} />
                {g.cols.map((x) => (
                  <td key={x.href} className={`${SX_CELL} ${ACT} ${x.current ? SX_HERE : ''}`}>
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
