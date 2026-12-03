import Button from '@/components/ui/button';
import { BOX, BOX_H, ANCHOR, INC_LEAD, TB_WRAP, TB, TB_HEAD, TB_GROUP, TB_KIND, TB_TITLE, TB_TR, TB_TH_ROW, TB_TD, TB_CUR, TB_CUR_HEAD, TB_SEP, TB_FEE, TB_TAG, d } from './shared';

export default function CourseCompare({ v }) {
  if (!v.compare) return null;
  const c = v.compare;
  const cols = c.groups.flatMap((g, gi) => g.cols.map((x, i) => ({ ...x, sep: gi > 0 && i === 0 })));
  const cls = (base, x, cur = TB_CUR) => [base, x.sep && TB_SEP, x.current && cur].filter(Boolean).join(' ');
  const val = (k, x) => {
    if (k === 'fee') return x.fee ? <span className={TB_FEE}><b>{x.fee}</b> {c.gst}</span> : null;
    return x[k];
  };
  return (
    <div id="compare" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <h2 className={BOX_H}>{c.title}</h2>
      <p className={INC_LEAD}>{c.lead}</p>
      <div className={`rv ${TB_WRAP} cu:mt-7`} style={d(0.12)} tabIndex={0} role="region" aria-label={c.region}>
        <table className={`${TB} cu:min-w-[760px]`}>
          <thead>
            <tr>
              <td className={TB_GROUP}></td>
              {c.groups.map((g, gi) => (
                <th key={g.key} scope="colgroup" colSpan={g.cols.length} className={`${TB_GROUP}${gi > 0 ? ` ${TB_SEP}` : ''}`}>{g.label}</th>
              ))}
            </tr>
            <tr>
              <td className={TB_HEAD}></td>
              {cols.map((x) => (
                <th key={x.href} scope="col" className={cls(`${TB_HEAD} cu:align-top`, x, TB_CUR_HEAD)}>
                  <span className={TB_KIND}>{x.kind}</span>
                  <span className={TB_TITLE}>{x.title}</span>
                  {x.current && <span className={TB_TAG}>{c.currentLabel}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(c.rows).map(([k, label]) => (
              <tr key={k} className={TB_TR}>
                <th scope="row" className={`${TB_TH_ROW} cu:align-middle!`}>{label}</th>
                {cols.map((x) => <td key={x.href} className={cls(`${TB_TD} cu:align-middle!`, x)}>{val(k, x)}</td>)}
              </tr>
            ))}
            <tr className={TB_TR}>
              <td className={TB_TH_ROW}></td>
              {cols.map((x) => (
                <td key={x.href} className={cls(`${TB_TD} cu:py-4`, x)}>
                  {x.current ? null : <Button href={x.href} variant="link" size="sm" iconEnd="arrow">{c.view}</Button>}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
