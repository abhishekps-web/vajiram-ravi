import { BOX, BOX_H, ANCHOR, INC_LEAD, TB_WRAP, TB, TB_HEAD, TB_KIND, TB_TITLE, TB_TR, TB_TH_ROW, TB_TD, TB_CUR, TB_CUR_HEAD, d } from './shared';

export default function CourseVs({ v }) {
  if (!v.vs) return null;
  return (
    <div id="vs" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <h2 className={`${BOX_H} cu:text-balance`}>{v.vs.title}</h2>
      <p className={INC_LEAD}>{v.vs.lead}</p>
      <div className={`rv ${TB_WRAP} cu:mt-7`} style={d(0.12)} tabIndex={0} role="region" aria-label={v.vs.region}>
        <table className={`${TB} cu:min-w-[620px]`}>
          <thead>
            <tr>
              <th scope="col" className={TB_HEAD}><span className={TB_KIND}>{v.vs.head[0]}</span></th>
              <th scope="col" className={`${TB_HEAD} ${TB_CUR_HEAD}`}>
                <span className={`${TB_TITLE} cu:flex! cu:items-center cu:gap-2.5`}><img src="/assets/img/brand/logo-emblem.webp" alt="" width="30" height="30" className="cu:size-[30px] cu:object-contain" loading="lazy" decoding="async" />{v.vs.head[1]}</span>
              </th>
              <th scope="col" className={TB_HEAD}><span className={TB_TITLE}>{v.vs.head[2]}</span></th>
            </tr>
          </thead>
          <tbody>
            {v.vs.rows.map(([k, us, them]) => (
              <tr key={k} className={TB_TR}>
                <th scope="row" className={TB_TH_ROW}>{k}</th>
                <td className={`${TB_TD} ${TB_CUR}`}>{us}</td>
                <td className={TB_TD}>{them}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
