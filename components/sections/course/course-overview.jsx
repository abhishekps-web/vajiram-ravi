import SectionLabel from '@/components/ui/section-label';
import { BOX, BOX_H, ANCHOR, d } from './shared';

export default function CourseOverview({ v }) {
  if (!v.overview) return null;
  return (
    <div id="overview" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <SectionLabel reveal={false}>{v.overview.eyebrow}</SectionLabel>
      <h2 className={`${BOX_H} cu:mt-(--hd-lbl,16px) cu:text-balance`}>{v.overview.title}</h2>
      <div className="rv" style={d(0.12)}>
        <p className="cu:mt-4 cu:mb-0 cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty">{v.overview.lead}</p>
        <ul className="cu:grid cu:gap-2.5 cu:mt-5 cu:mb-0 cu:p-0 cu:list-none">
          {v.overview.pillars.map(([b, t], i) => (
            <li key={b} className="rv cu:relative cu:pl-5 cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty cu:before:content-[''] cu:before:absolute cu:before:left-0.5 cu:before:top-[.62em] cu:before:size-[7px] cu:before:rotate-45 cu:before:bg-(--brand)" style={d(0.26 + i * 0.07)}>
              <b className="cu:font-semibold cu:text-(--ink)">{b}.</b> {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
