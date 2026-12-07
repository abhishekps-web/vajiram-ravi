import Button from '@/components/ui/button';
import { COURSE_PAGE as P } from '@/lib/data/course-details';

// The hero band's ground (user 2026-12-07, "we already have a different orange bg which we are using", with a screenshot of the
// Talk to us section): the site's own orange, the exact ground of home/talk-to-us.jsx (and the /courses featured box, .cf-feat) —
// the two radial warms over the 135deg #E8683A → #D45A2A → #C24E22 ramp, with the jaali lattice at .14 over it. It replaces the
// dark maroon band, and the cream → orange gradient tried before it, which was a colour of our own and not on the site.
const GROUND = 'cu:before:[background:radial-gradient(48%_60%_at_85%_20%,rgba(255,190,130,.3),transparent_70%),radial-gradient(45%_55%_at_8%_100%,rgba(170,70,30,.25),transparent_70%),linear-gradient(135deg,#E8683A_0%,#D45A2A_55%,#C24E22_100%)]';
// The lattice runs the whole band, not the content column, or its box clips as a rectangle on the ground. Talk to us masks it clear of
// its copy with a radial in per cent of its own box; over a band that is the column plus 200vw that mask would hide it everywhere, so
// the radius is in vw here: clear to 28vw each side of the middle, fading in to the edges of the screen (user 2026-12-07, "the
// baground pattern is iverpowering and makes it hard to read", then "fix the background pattern clipping issues").
const LATTICE = "cu:after:content-[''] cu:after:absolute cu:after:-z-1 cu:after:left-[-100vw] cu:after:right-[-100vw] cu:after:bottom-[-56px] cu:after:top-[calc(-32px_-_var(--hdr-h)_-_var(--hdr-gap))] cu:max-[1100px]:after:bottom-0 cu:after:pointer-events-none cu:after:opacity-[.14] cu:after:[background:url(/assets/img/patterns/jaali.svg)_0_0/44px_44px_repeat] cu:max-[640px]:after:[background-size:32px_32px] cu:after:[mask:radial-gradient(70vw_72%_at_50%_55%,transparent_40%,#000_100%)]";

const MODES = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4.5" width="18" height="12" rx="2" /><path d="M8 20h8M12 16.5V20" /></svg>;
const CLOCK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></svg>;
const ICON = { modes: MODES, globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></svg>, clock: CLOCK };

const HOME = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 10.5 12 3.5l8.5 7" /><path d="M5.5 9v10.5h13V9" /><path d="M10 19.5v-5.5h4v5.5" /></svg>;
const SEP = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m9 6 6 6-6 6" /></svg>;
const BACK_ARROW = <span className="cu:grid cu:place-items-center cu:size-6 cu:shrink-0 cu:rounded-full cu:bg-[#FFD48A] cu:text-[#782909] cu:[transition:background-color_.3s_var(--ease)] cu:group-hover:bg-white cu:group-focus-visible:bg-white cu:motion-reduce:transition-none" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="m15 18-6-6 6-6" /></svg></span>;
const BACK = 'rv cu:group cu:inline-flex cu:min-[761px]:hidden! cu:items-center cu:gap-2 cu:h-6 cu:[font:600_16px/24px_var(--f)] cu:text-[#FFD48A] cu:no-underline cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-[#FFD48A] cu:[&_svg]:size-3.5 cu:[&_svg]:shrink-0 cu:[&_svg]:[transition:transform_.3s_var(--ease)] cu:fine:hover:[&_svg]:[transform:translateX(-2px)] cu:motion-reduce:[&_svg]:transition-none';
const BACK_T = 'cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:group-hover:[background-size:100%_1px] cu:group-focus-visible:[background-size:100%_1px]';

export default function CourseHero({ v }) {
  return (
    <header className={`cu:[grid-area:hero] cu:relative cu:text-[#FFF8EE] cu:pb-[32px] cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:bottom-[-56px] cu:before:top-[calc(-32px_-_var(--hdr-h)_-_var(--hdr-gap))] ${GROUND} ${LATTICE} cu:max-[1100px]:before:bottom-0${v.strip?.length > 1 ? ' cu:before:bottom-0! cu:after:bottom-0!' : ''}`}>
      <span className="cu:pointer-events-none cu:absolute cu:-z-1 cu:right-[-30vw] cu:top-[-120px] cu:size-[620px] cu:rounded-full cu:bg-[radial-gradient(closest-side,rgba(194,65,12,.12),transparent)] cu:max-[1100px]:hidden" aria-hidden="true"></span>
      <a href={P.back.href} className={BACK} style={{ '--d': '0.02s' }} data-course-back="">
        {BACK_ARROW}
        <span className={BACK_T}>{P.back.label}</span>
      </a>
      <nav aria-label="Breadcrumb" className="rv cu:max-[760px]:hidden" style={{ '--d': '0.02s' }}>
        <ol className="cu:flex cu:flex-wrap cu:items-center cu:gap-x-1 cu:gap-y-1 cu:m-0 cu:p-0 cu:list-none cu:[font:600_14px/20px_var(--f)] cu:[&>li]:flex cu:[&>li]:items-center cu:[&>li]:h-5 cu:text-[rgba(255,248,238,.62)]">
          <li><a className="cu:flex cu:items-center cu:text-[#FFD48A] cu:rounded-sm cu:[&_svg]:size-4 cu:[&_svg]:-mt-px cu:[&_svg]:[transition:transform_.3s_var(--ease)] cu:hover:[&_svg]:[transform:translateY(-2px)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-[#FFD48A]" href="/" aria-label={P.home} title={P.home}>{HOME}</a></li>
          <li aria-hidden="true" className="cu:[&_svg]:size-3.5 cu:text-[rgba(255,248,238,.5)]">{SEP}</li>
          <li><a className="cu:text-[#FFD48A] cu:no-underline cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:hover:[background-size:100%_1px] cu:focus-visible:[background-size:100%_1px] cu:focus-visible:outline-none" href="/courses">{P.courses}</a></li>
          <li aria-hidden="true" className="cu:[&_svg]:size-3.5 cu:text-[rgba(255,248,238,.5)]">{SEP}</li>
          <li className="cu:min-w-0 cu:max-w-[48ch] cu:max-[640px]:max-w-full"><span aria-current="page" lang={v.lang} title={v.title} className="cu:block cu:truncate cu:text-[rgba(255,248,238,.72)]">{v.title}</span></li>
        </ol>
      </nav>
      <div className="cu:flex cu:flex-col">
      <div className="cu:flex cu:flex-col cu:items-start">
      <h1 id="courseH" lang={v.lang} className="rv cu:mt-8 cu:max-[760px]:mt-4 cu:mb-0 cu:max-w-[820px] cu:[font:500_clamp(32px,3.4vw,48px)/1.08_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.02em] cu:text-balance" style={{ '--d': '0.1s' }}>{v.title}</h1>
      {v.line && <p className="rv cu:mt-3 cu:mb-0 cu:max-w-[700px] cu:[font:400_19px/1.55_var(--f)] cu:text-[rgba(255,248,238,.94)] cu:text-pretty cu:max-[640px]:text-[17px]" style={{ '--d': '0.18s' }}>{v.line}</p>}
      {v.badge && (
        <div className="rv cu:flex cu:flex-wrap cu:items-center cu:gap-x-4 cu:gap-y-3 cu:mt-5" style={{ '--d': '0.24s' }}>
          <span className="cu:inline-flex cu:items-center cu:h-7 cu:px-3 cu:rounded-md cu:bg-[#FFD48A] cu:text-[#2B1206] cu:[font:700_12px/1_var(--f)] cu:tracking-[.08em] cu:uppercase">{v.badge}</span>
        </div>
      )}
      {v.meta.length > 0 && <ul className="rv cu:flex cu:flex-wrap cu:gap-x-6 cu:gap-y-2 cu:mt-4 cu:mb-0 cu:p-0 cu:list-none cu:[font:500_14px/1.4_var(--f)] cu:text-[rgba(255,248,238,.88)]" style={{ '--d': '0.3s' }}>
        {v.meta.map((m) => (
          <li key={m.icon} className="cu:inline-flex cu:items-center cu:gap-2 cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:text-[rgba(255,248,238,.72)]">{ICON[m.icon]}<span>{m.sr && <span className="cu:sr-only">{m.sr}: </span>}{m.text}</span></li>
        ))}
      </ul>}
      {v.rating && (
        <p className="rv cu:mt-4 cu:mb-0" style={{ '--d': '0.26s' }}>
          <a className="cu:group cu:inline-flex cu:flex-wrap cu:items-center cu:gap-x-2.5 cu:gap-y-1 cu:no-underline cu:[font:500_15px/1.3_var(--f)] cu:text-[rgba(255,248,238,.88)] cu:rounded-md cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-[#FFD48A]" href="#reviews" data-local="">
            <span className="cu:sr-only">{v.rating.sr}</span>
            <b className="cu:[font:700_17px/1_var(--f)] cu:text-[#FFF8EE]" aria-hidden="true">{v.rating.value}</b>
            <span className="cu:relative cu:inline-flex cu:text-[rgba(255,248,238,.3)] cu:[&_svg]:size-[17px]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg></span>)}
              <span className="cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#FFF8EE] cu:[&_svg]:size-[17px] cu:[&_svg]:shrink-0 cu:[animation:courseStars_1.1s_.5s_var(--ease,ease)_both] cu:motion-reduce:animation-none" style={{ width: `${(parseFloat(v.rating.value) / 5) * 100}%` }}>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg></span>)}</span>
            </span>
            <span className="cu:underline cu:decoration-[rgba(255,248,238,.5)] cu:underline-offset-4 cu:[transition:color_.25s_var(--ease),text-decoration-color_.25s_var(--ease)] cu:group-hover:text-[#FFD48A] cu:group-hover:decoration-[#FFD48A] cu:group-focus-visible:text-[#FFD48A]" aria-hidden="true">{v.rating.label}</span>
          </a>
        </p>
      )}
      {P.hero.call && (
        <p className="rv cu:mt-6 cu:mb-0" style={{ '--d': '0.32s' }}>
          <Button variant="link" size="sm" onDark iconEnd="arrow" href="/#contact" data-talk="" className="cu:[--btn-fg:#FFF8EE]! cu:[--btn-fg-hover:#fff]!">{P.hero.call}</Button>
        </p>
      )}
      </div>
      {v.strip?.length > 1 && (
        <ul className="rv cu:mt-10 cu:pt-7 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(255,248,238,.18)] cu:flex cu:flex-wrap cu:gap-y-5 cu:m-0 cu:p-0 cu:list-none cu:max-[760px]:grid cu:max-[760px]:grid-cols-2 cu:max-[760px]:gap-y-6" style={{ '--d': '0.3s' }}>
          {v.strip.map((f, i) => (
            <li key={f.k} className={`rv cu:min-w-0 cu:pr-8 cu:mr-8 cu:border-0 cu:border-r cu:border-solid cu:border-[rgba(255,248,238,.24)] cu:last:pr-0 cu:last:mr-0 cu:last:border-r-0 cu:min-[761px]:[&:nth-last-child(2):has(+[data-hero-fee])]:pr-0 cu:min-[761px]:[&:nth-last-child(2):has(+[data-hero-fee])]:mr-0 cu:min-[761px]:[&:nth-last-child(2):has(+[data-hero-fee])]:border-r-0 cu:max-[760px]:mr-0 cu:max-[760px]:pr-4 cu:max-[760px]:even:pr-0 cu:max-[760px]:even:pl-5 cu:max-[760px]:odd:border-r cu:max-[760px]:even:border-r-0 cu:max-[760px]:last:border-r-0${f.phone ? ' cu:min-[761px]:hidden' : ''}`} style={{ '--d': `${0.42 + i * 0.07}s` }} data-hero-fee={f.phone ? '' : undefined}>
              <span className="cu:block cu:[font:500_13.5px/1.3_var(--f)] cu:text-[rgba(255,248,238,.75)]" data-hero-fee-k={f.phone ? '' : undefined}>{f.label}</span>
              <b className="cu:block cu:mt-1.5 cu:whitespace-nowrap cu:[font:500_clamp(21px,1.7vw,24px)/1.15_var(--f-title,Georgia),serif] cu:tracking-[-.01em] cu:text-[#FFF8EE]" data-hero-fee-v={f.phone ? '' : undefined}>{f.val}</b>
              {f.sub && <span className="cu:block cu:mt-1 cu:[font:400_13.5px/1.4_var(--f)] cu:text-[rgba(255,248,238,.75)]">{f.sub}</span>}
            </li>
          ))}
        </ul>
      )}
      </div>
    </header>
  );
}

let backBound = false;
export function initCourseBack() {
  if (backBound) return;
  backBound = true;
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('[data-course-back]');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    let ref = null;
    try { ref = document.referrer && new URL(document.referrer); } catch { ref = null; }
    if (!ref || ref.origin !== location.origin) return;
    e.preventDefault();
    history.go(-((history.state?.back || 0) + 1));
  });
}
