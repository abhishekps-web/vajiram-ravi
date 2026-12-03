import { COURSE_PAGE as P } from '@/lib/data/course-details';
import { BOX, BOX_H, ANCHOR, CHECK, GLOBE, svg, d } from './shared';

const INCS = 'cu:grid cu:grid-cols-2 cu:gap-x-10 cu:gap-y-3.5 cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:max-[760px]:grid-cols-1';
const INCS_I = 'cu:flex cu:items-start cu:gap-3.5 cu:[font:400_15.5px/1.45_var(--f)] cu:text-(--body) cu:[&_svg]:mt-[1px] cu:[&_svg]:size-[18px] cu:[&_svg]:shrink-0 cu:[&_svg]:text-(--ink) cu:[&_svg]:[stroke-width:1.6]';
const CAL = svg(<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>);
const INC_ICON = {
  lecture: svg(<><rect x="3" y="4.5" width="18" height="13" rx="2" /><path d="M10 8.5v5l4-2.5z" /><path d="M8 21h8" /></>),
  book: svg(<><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></>),
  magazine: svg(<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7.5h8M8 11.5h8M8 15.5h5" /></>),
  test: svg(<><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 11l2 2 4-4M9 17h6" /></>),
  pen: svg(<><path d="M15.5 4.5l4 4L9 19H5v-4z" /><path d="M13.5 6.5l4 4" /></>),
  device: svg(<><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5h2" /></>),
  calendar: CAL,
  check: svg(<><circle cx="12" cy="12" r="9" /><path d="M8.5 12.2l2.4 2.4 4.6-4.8" /></>),
  mentor: svg(<><circle cx="12" cy="8" r="3.5" /><path d="M5 20.5c.9-3.6 3.6-5.5 7-5.5s6.1 1.9 7 5.5" /></>),
  mic: svg(<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></>),
  globe: GLOBE,
  mail: svg(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" /></>),
};

export default function CourseIncludes({ v }) {
  if (v.included || !v.includes.length) return null;
  return (
    <div id="includes" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <h2 className={BOX_H}>{P.includesTitle}</h2>
      <ul className={INCS}>
        {v.includes.map(([icon, t], i) => (
          <li key={t} className={`rv ${INCS_I}`} style={d(0.1 + i * 0.05)}>{INC_ICON[icon] ?? CHECK}<span>{t}</span></li>
        ))}
      </ul>
    </div>
  );
}
