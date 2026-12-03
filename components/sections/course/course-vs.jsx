import { BOX, BOX_H, ANCHOR, INC_LEAD, d, SX_WRAP, SX_TABLE, SX_BLOCK, SX_TR, SX_CELL, SX_FIRST, SX_HEAD, SX_HERE, SX_HERE_HEAD, SX_K, SX_K_HERE, SX_T, SX_ROW_H, SX_MARK, SX_ICON, SX_TICK, SX_TICK_I, SX_DASH, SX_DASH_I, sxIc } from './shared';

const NOTE = 'cu:mt-4 cu:mb-0 cu:[font:400_14px/1.5_var(--f)] cu:text-(--body)';

export default function CourseVs({ v }) {
  if (!v.vs) return null;
  const x = v.vs;
  return (
    <div id="vs" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <h2 className={`${BOX_H} cu:text-balance`}>{x.title}</h2>
      <p className={INC_LEAD}>{x.lead}</p>
      <div className={`rv ${SX_WRAP}`} style={d(0.12)}>
        <table className={SX_TABLE}>
          <caption className="cu:sr-only">{x.caption}</caption>
          <thead className={SX_BLOCK}>
            <tr className={SX_TR}>
              <td className={`${SX_CELL} ${SX_FIRST} ${SX_HEAD} cu:max-[860px]:hidden`} />
              <th scope="col" className={`${SX_CELL} ${SX_HEAD} ${SX_HERE} ${SX_HERE_HEAD}`}><span className={`${SX_K} ${SX_K_HERE}`}>{x.us[0]}</span><span className={SX_T}>{x.us[1]}</span></th>
              <th scope="col" className={`${SX_CELL} ${SX_HEAD}`}><span className={SX_K}>{x.them[0]}</span><span className={SX_T}>{x.them[1]}</span></th>
            </tr>
          </thead>
          <tbody className={SX_BLOCK}>
            {x.rows.map(([k, us, them]) => (
              <tr key={k} className={SX_TR}>
                <th scope="row" className={`${SX_CELL} ${SX_FIRST} ${SX_ROW_H}`}>{k}</th>
                <td className={`${SX_CELL} ${SX_MARK} ${SX_HERE} ${SX_TICK}`}><span className={`${SX_ICON} ${SX_TICK_I}`}>{sxIc('M4.5 8.2l2.3 2.3 4.7-5')}</span><span className="cu:sr-only">{x.us[1]}: </span>{us}</td>
                <td className={`${SX_CELL} ${SX_MARK} ${SX_DASH}`}><span className={`${SX_ICON} ${SX_DASH_I}`}>{sxIc('M5 8h6')}</span><span className="cu:sr-only">{x.them[1]}: </span>{them}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={NOTE}>{x.note}</p>
    </div>
  );
}
