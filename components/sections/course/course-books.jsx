import { BOX, BOX_H, ANCHOR, INC_LEAD, d } from './shared';

const GRID = 'cu:grid cu:grid-cols-4 cu:gap-x-6 cu:gap-y-10 cu:mt-7 cu:mb-0 cu:p-0 cu:list-none cu:max-[900px]:grid-cols-3 cu:max-[560px]:grid-cols-2 cu:max-[560px]:gap-x-4';
const ITEM = 'cu:group cu:min-w-0 cu:text-center';
const SHELF = 'cu:grid cu:items-end cu:justify-items-center cu:pt-6 cu:pb-4';
const BOOK = [
  'cu:relative cu:[grid-area:1/1] cu:w-[68%] cu:aspect-[3/4] cu:rounded-[2px_7px_7px_2px] cu:overflow-hidden cu:bg-[#F6E08A] cu:border cu:border-solid cu:border-[rgba(31,19,16,.12)]',
  'cu:[box-shadow:0_8px_18px_rgba(31,19,16,.16),0_20px_42px_rgba(31,19,16,.14)] cu:origin-bottom cu:[transform:var(--r)] cu:[@media(hover:none)]:group-[.in]:[transform:var(--t)]',
  'cu:[transition:transform_.5s_cubic-bezier(.2,.7,.3,1),box-shadow_.5s_cubic-bezier(.2,.7,.3,1)] cu:motion-reduce:transition-none',
  'cu:fine:group-hover:[transform:translateY(-14px)_var(--t)] cu:fine:group-hover:[box-shadow:0_14px_26px_rgba(31,19,16,.2),0_30px_56px_rgba(31,19,16,.18)]',
  'cu:before:absolute cu:before:z-1 cu:before:inset-y-0 cu:before:left-0 cu:before:w-1.5 cu:before:bg-[linear-gradient(90deg,rgba(31,19,16,.22),rgba(31,19,16,0))] cu:before:content-[""]',
  'cu:after:absolute cu:after:z-1 cu:after:inset-0 cu:after:bg-[linear-gradient(120deg,rgba(255,255,255,.22),rgba(255,255,255,0)_38%)] cu:after:content-[""]',
  'cu:[&_img]:block cu:[&_img]:size-full cu:[&_img]:object-cover',
].join(' ');
const T = 'cu:block cu:mt-3 cu:[font:700_15px/1.35_var(--f)] cu:text-(--ink) cu:text-balance';
const S = 'cu:block cu:mt-1 cu:[font:400_13px/1.4_var(--f)] cu:text-(--body)';

const FAN = {
  1: [['none', 'none', 1]],
  2: [['translateX(-9%) rotate(-4deg) translateY(2px)', 'translateX(-22%) rotate(-7deg) translateY(6px)', 1], ['none', 'translateX(22%) rotate(6deg) translateY(-4px)', 2]],
  3: [['translateX(-10%) rotate(-4deg) translateY(3px)', 'translateX(-40%) rotate(-11deg) translateY(12px)', 1], ['none', 'translateY(-8px)', 3], ['translateX(10%) rotate(4deg) translateY(3px)', 'translateX(40%) rotate(11deg) translateY(12px)', 2]],
};

export default function CourseBooks({ v }) {
  if (!v.books) return null;
  const b = v.books;
  return (
    <div id="books" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <h2 className={BOX_H}>{b.title}</h2>
      <p className={INC_LEAD}>{b.lead}</p>
      <ul className={GRID}>
        {b.items.map(([slug, title, n, line], i) => (
          <li key={slug} className={`rv ${ITEM}`} style={d(0.08 + (i % 4) * 0.05)}>
            <span className={SHELF} aria-hidden="true">
              {FAN[n].map(([r, t, z], k) => (
                <span key={k} className={BOOK} style={{ zIndex: z, '--r': r, '--t': t }}>
                  <img src={`/assets/img/books/${slug}-1.webp`} alt="" width="340" height="452" loading="lazy" decoding="async" />
                </span>
              ))}
            </span>
            <b className={T}>{title}</b>
            <span className={S}>{line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
