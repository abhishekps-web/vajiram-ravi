import { ICONS } from '@/components/sections/home/why-choose';
import { BOX, BOX_H, ANCHOR, INC_LEAD, d } from './shared';

const PANEL = 'cu:mt-7 cu:grid cu:grid-cols-2 cu:gap-x-10 cu:gap-y-7 cu:m-0 cu:p-8 cu:list-none cu:rounded-(--r-box,16px) cu:bg-[#FBF6EE] cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:max-[760px]:grid-cols-1 cu:max-[760px]:p-5 cu:max-[760px]:gap-y-5';
const ITEM = 'cu:group cu:flex cu:items-start cu:gap-4';
const ICON = 'cu:shrink-0 cu:size-12 cu:text-(--brand) cu:[transition:transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translateY(-3px)_rotate(-4deg)]';
const T = 'cu:m-0 cu:[font:600_17px/1.35_var(--f)] cu:text-(--ink)';
const P = 'cu:mt-1 cu:mb-0 cu:[font:400_15px/1.55_var(--f)] cu:text-(--body) cu:text-pretty';

export default function CourseFit({ v }) {
  if (!v.fit) return null;
  const x = v.fit;
  return (
    <div id="fit" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <h2 className={BOX_H}>{x.title}</h2>
      <p className={INC_LEAD}>{x.lead}</p>
      <ul className={`rv ${PANEL}`} style={d(0.12)}>
        {x.items.map(([icon, t, p], i) => (
          <li key={t} className={`rv ${ITEM}`} style={d(0.16 + (i % 2) * 0.06 + Math.floor(i / 2) * 0.06)}>
            <svg className={ICON} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{ICONS[icon]}</svg>
            <div>
              <h3 className={T}>{t}</h3>
              <p className={P}>{p}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
