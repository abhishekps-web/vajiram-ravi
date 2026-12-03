import SectionLabel from '@/components/ui/section-label';
import { BOX, BOX_H, ANCHOR, d } from './shared';

const OV_LEAD = 'cu:mt-4 cu:mb-0 cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty';
const OV_PILLARS = 'cu:grid cu:gap-2.5 cu:mt-5 cu:mb-0 cu:p-0 cu:list-none';
const OV_PILLAR = "cu:relative cu:pl-5 cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty cu:before:content-[''] cu:before:absolute cu:before:left-0.5 cu:before:top-[.62em] cu:before:size-[7px] cu:before:rotate-45 cu:before:bg-(--brand)";
const OV_B = 'cu:font-semibold cu:text-(--ink)';

export default function CourseOverview({ v }) {
  if (!v.overview) return null;
  return (
    <div id="overview" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <SectionLabel reveal={false}>{v.overview.eyebrow}</SectionLabel>
      <h2 className={`${BOX_H} cu:mt-(--hd-lbl,16px) cu:text-balance`}>{v.overview.title}</h2>
      <div className="rv" style={d(0.12)}>
        <p className={OV_LEAD}>{v.overview.lead}</p>
        <ul className={OV_PILLARS}>
          {v.overview.pillars.map(([b, t], i) => (
            <li key={b} className={`rv ${OV_PILLAR}`} style={d(0.26 + i * 0.07)}>
              <b className={OV_B}>{b}.</b> {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
