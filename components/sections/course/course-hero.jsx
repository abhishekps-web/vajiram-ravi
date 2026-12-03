import { COURSE_PAGE as P } from '@/lib/data/course-details';
import { FIVE, GLOBE, svg, d } from './shared';

const HERO = [
  'cu:[grid-area:hero] cu:relative cu:pb-9 cu:text-[#FFF8EE] cu:max-[1100px]:pb-7',
  "cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:bottom-[-56px]",
  'cu:before:top-[calc(var(--sec-y)*-.65_-_var(--hdr-h)_-_var(--hdr-gap))] cu:before:bg-[linear-gradient(115deg,#8A300B_0%,#6A2408_55%,#511B06_100%)]',
  'cu:max-[1100px]:before:bottom-0',
].join(' ');
const RATE = 'cu:group cu:inline-flex cu:flex-wrap cu:items-center cu:gap-x-2.5 cu:gap-y-1 cu:no-underline cu:[font:500_15px/1.3_var(--f)] cu:text-[rgba(255,248,238,.78)] cu:rounded-md cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-[#FFD48A]';
const RATE_L = 'cu:underline cu:decoration-[rgba(255,248,238,.35)] cu:underline-offset-4 cu:[transition:color_.25s_var(--ease),text-decoration-color_.25s_var(--ease)] cu:group-hover:text-[#FFD48A] cu:group-hover:decoration-[#FFD48A] cu:group-focus-visible:text-[#FFD48A]';
const RATE_N = 'cu:[font:700_17px/1_var(--f)] cu:text-[#FFC25C]';
const STARS = 'cu:relative cu:inline-flex cu:text-[rgba(255,248,238,.22)] cu:[&_svg]:size-[17px]';
const STARS_ON = 'cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#FFC25C] cu:[&_svg]:size-[17px] cu:[&_svg]:shrink-0 cu:[animation:courseStars_1.1s_.5s_var(--ease,ease)_both] cu:motion-reduce:animation-none';
const GLOW = 'cu:pointer-events-none cu:absolute cu:-z-1 cu:right-[-30vw] cu:top-[-120px] cu:size-[620px] cu:rounded-full cu:bg-[radial-gradient(closest-side,rgba(194,65,12,.12),transparent)] cu:max-[1100px]:hidden';
const CRUMBS = 'cu:flex cu:flex-wrap cu:items-center cu:gap-x-2.5 cu:gap-y-1 cu:m-0 cu:p-0 cu:list-none cu:[font:600_14px/1.4_var(--f)] cu:text-[rgba(255,248,238,.55)]';
const CRUMB_A = 'cu:text-[#FFD48A] cu:no-underline cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:hover:[background-size:100%_1px] cu:focus-visible:[background-size:100%_1px] cu:focus-visible:outline-none';
const TITLE = 'cu:mt-4 cu:mb-0 cu:max-w-[820px] cu:[font:500_clamp(32px,3.4vw,48px)/1.08_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.02em] cu:text-balance';
const LEDE = 'cu:mt-3 cu:mb-0 cu:max-w-[700px] cu:[font:400_19px/1.55_var(--f)] cu:text-[rgba(255,248,238,.82)] cu:text-pretty cu:max-[640px]:text-[17px]';
const BADGE = 'cu:inline-flex cu:items-center cu:h-7 cu:px-3 cu:rounded-md cu:bg-[#FFD48A] cu:text-[#2B1206] cu:[font:700_12px/1_var(--f)] cu:tracking-[.08em] cu:uppercase';
const META = 'cu:flex cu:flex-wrap cu:gap-x-6 cu:gap-y-2 cu:mt-4 cu:mb-0 cu:p-0 cu:list-none cu:[font:500_14px/1.4_var(--f)] cu:text-[rgba(255,248,238,.78)]';
const META_I = 'cu:inline-flex cu:items-center cu:gap-2 cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:text-[#FFD48A]';
const FACTS = 'cu:flex cu:flex-wrap cu:gap-y-5 cu:m-0 cu:p-0 cu:list-none';
const FACTS_BOX = 'cu:mt-9';
const FACT_K = 'cu:block cu:[font:500_13.5px/1.3_var(--f)] cu:text-[rgba(255,248,238,.6)]';
const FACT_S = 'cu:block cu:mt-1 cu:[font:400_13.5px/1.4_var(--f)] cu:text-[rgba(255,248,238,.6)]';
const FACT_V = 'cu:block cu:mt-1.5 cu:whitespace-nowrap cu:[font:500_clamp(21px,1.7vw,24px)/1.15_var(--f-title,Georgia),serif] cu:tracking-[-.01em] cu:text-[#FFF8EE]';
const FACT_LI = 'cu:min-w-0 cu:pr-8 cu:mr-8 cu:border-0 cu:border-r cu:border-solid cu:border-[rgba(255,248,238,.16)] cu:last:pr-0 cu:last:mr-0 cu:last:border-r-0 cu:max-[640px]:basis-full cu:max-[640px]:pr-0 cu:max-[640px]:mr-0 cu:max-[640px]:border-r-0';
const MODES = svg(<><rect x="3" y="4.5" width="18" height="12" rx="2" /><path d="M8 20h8M12 16.5V20" /></>);
const CLOCK = svg(<><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></>);
const ICON = { modes: MODES, globe: GLOBE, clock: CLOCK };

export default function CourseHero({ v }) {
  return (
    <header className={`${HERO}${v.strip?.length > 1 ? ' cu:before:bottom-0!' : ''}`}>
      <span className={GLOW} aria-hidden="true"></span>
      <nav aria-label="Breadcrumb" className="rv" style={d(0.02)}>
        <ol className={CRUMBS}>
          <li><a className={CRUMB_A} href="/">{P.home}</a></li>
          <li aria-hidden="true">›</li>
          <li><a className={CRUMB_A} href="/courses">{P.courses}</a></li>
          <li aria-hidden="true">›</li>
          <li><a className={CRUMB_A} href={v.crumb.href}>{v.crumb.label}</a></li>
        </ol>
      </nav>
      <h1 id="courseH" lang={v.lang} className={`rv ${TITLE}`} style={d(0.1)}>{v.title}</h1>
      {v.line && <p className={`rv ${LEDE}`} style={d(0.18)}>{v.line}</p>}
      {v.badge && (
        <div className="rv cu:flex cu:flex-wrap cu:items-center cu:gap-x-4 cu:gap-y-3 cu:mt-5" style={d(0.24)}>
          <span className={BADGE}>{v.badge}</span>
        </div>
      )}
      {v.meta.length > 0 && <ul className={`rv ${META}`} style={d(0.3)}>
        {v.meta.map((m) => (
          <li key={m.icon} className={META_I}>{ICON[m.icon]}<span>{m.sr && <span className="cu:sr-only">{m.sr}: </span>}{m.text}</span></li>
        ))}
      </ul>}
      {v.rating && (
        <p className="rv cu:mt-4 cu:mb-0" style={d(0.26)}>
          <a className={RATE} href="#reviews" data-local="">
            <span className="cu:sr-only">{v.rating.sr}</span>
            <b className={RATE_N} aria-hidden="true">{v.rating.value}</b>
            <span className={STARS} aria-hidden="true">
              {FIVE}
              <span className={STARS_ON} style={{ width: `${(parseFloat(v.rating.value) / 5) * 100}%` }}>{FIVE}</span>
            </span>
            <span className={RATE_L} aria-hidden="true">{v.rating.label}</span>
          </a>
        </p>
      )}
      {v.strip?.length > 1 && (
        <ul className={`rv ${FACTS_BOX} ${FACTS}`} style={d(0.3)}>
          {v.strip.map((f, i) => (
            <li key={f.label} className={`rv ${FACT_LI}`} style={d(0.42 + i * 0.07)}>
              <span className={FACT_K}>{f.label}</span>
              <b className={FACT_V}>{f.val}</b>
              {f.sub && <span className={FACT_S}>{f.sub}</span>}
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
