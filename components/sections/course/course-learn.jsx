import { COURSE_PAGE as P } from '@/lib/data/course-details';
import { BOX, BOX_H, ANCHOR, CHECK, d } from './shared';

const LEARN = 'cu:grid cu:grid-cols-2 cu:gap-x-8 cu:gap-y-4 cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:max-[760px]:grid-cols-1';
const LEARN_I = 'cu:flex cu:gap-3 cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:[&_svg]:mt-1 cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:text-(--brand)';

export default function CourseLearn({ v }) {
  if (v.overview || !v.learn.length) return null;
  return (
    <div id="learn" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <h2 className={BOX_H}>{P.learnTitle}</h2>
      <ul className={LEARN}>
        {v.learn.map((t, i) => (
          <li key={t} className={`rv ${LEARN_I}`} style={d(0.1 + i * 0.06)}>{CHECK}<span>{t}</span></li>
        ))}
      </ul>
    </div>
  );
}
