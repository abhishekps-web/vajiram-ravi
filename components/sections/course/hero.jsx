import { HeroArt } from '@/components/ui/page-hero';
import Button from '@/components/ui/button';
import { DL_DISC, DL_ROLL } from '@/components/sections/magazine/magazine-actions';
import { COURSE_PAGE as P } from '@/lib/data/course-details';

// The hero band is the site's own light page hero (client fixes PDF point 1, "Hero is dark maroon ... Use the light hero as in our
// approved course page"; user 2026-12-08, "use lighter hero so we shoud take a lighter hero from our design"): the ground of the
// shared `PageHero` (components/ui/page-hero.jsx), which every other inner page already wears — /courses, /faqs, /infographics,
// /answer-sheets, /gs-postal-books and the study-material magazines. `--hero-beige` #F3E8D6 with the grayscale collage panels
// (`HeroArt`, the same component) at the screen's two edges, and the copy in PageHero's own ink, #2A1A0C over #3A2410.
// It replaces the site's orange band (2026-12-07), which replaced the dark maroon one. The two before it were a ground of our own
// and the Talk to us orange; this one is neither invented nor borrowed from a section that means something else: it is the hero
// the system already has, so a visitor coming from /courses stays on one ground.
const GROUND = 'cu:before:bg-[#D95A2E]';
// The band runs the full screen (the column plus 100vw each side) and up behind the header, so the collage sits in a box that is
// exactly the screen: the column starts `--px` from the screen's left edge at every width (60px at 1440, half the overflow past the
// 1440 cap on wider screens), so the box starts --px to the left of the header and is 100vw wide. Centring it on the header with
// calc(50% - 50vw) put it on the column's centre, not the screen's, and pushed the left panel 234px off the screen at 1440.
// the collage at 55% of PageHero's .11 here, about .06 (user 2026-12-08, "the background image opacity can be reduced"); the other
// PageHero pages keep theirs
const ART_BOX = 'cu:opacity-[.55] cu:pointer-events-none cu:absolute cu:-z-1 cu:overflow-hidden cu:left-[calc(var(--px)*-1)] cu:w-screen cu:top-[calc(-32px_-_var(--hdr-h)_-_var(--hdr-gap))]';

const MODES = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4.5" width="18" height="12" rx="2" /><path d="M8 20h8M12 16.5V20" /></svg>;
const CLOCK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></svg>;
const ICON = { modes: MODES, globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></svg>, clock: CLOCK };

const HOME = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 10.5 12 3.5l8.5 7" /><path d="M5.5 9v10.5h13V9" /><path d="M10 19.5v-5.5h4v5.5" /></svg>;
const SEP = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m9 6 6 6-6 6" /></svg>;
const BACK_ARROW = <span className="cu:grid cu:place-items-center cu:size-6 cu:shrink-0 cu:rounded-full cu:bg-(--brand) cu:text-[#FFF8EE] cu:[transition:background-color_.3s_var(--ease)] cu:group-hover:bg-[#2A1A0C] cu:group-focus-visible:bg-[#2A1A0C] cu:motion-reduce:transition-none" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="m15 18-6-6 6-6" /></svg></span>;
const BACK = 'rv cu:group cu:flex cu:w-fit cu:-mt-1 cu:min-[761px]:hidden! cu:items-center cu:gap-2 cu:h-6 cu:[font:600_16px/24px_var(--f)] cu:text-white cu:no-underline cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-white cu:[&_svg]:size-3.5 cu:[&_svg]:shrink-0 cu:[&_svg]:[transition:transform_.3s_var(--ease)] cu:fine:hover:[&_svg]:[transform:translateX(-2px)] cu:motion-reduce:[&_svg]:transition-none';
const BACK_T = 'cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:group-hover:[background-size:100%_1px] cu:group-focus-visible:[background-size:100%_1px]';

export default function CourseHero({ v }) {
  return (
    <header className={`cu:[grid-area:hero] cu:relative cu:text-white cu:pb-[32px] cu:max-[1100px]:pb-0 cu:max-[760px]:pb-6 cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:bottom-[-56px] cu:before:top-[calc(-32px_-_var(--hdr-h)_-_var(--hdr-gap))] ${GROUND} cu:max-[1100px]:before:bottom-0${v.strip?.length > 1 ? ' cu:before:bottom-0! cu:min-[1101px]:before:bottom-[-8px]! cu:max-[760px]:before:bottom-[-8px]!' : ''}`}>
      <span className={`${ART_BOX} ${v.strip?.length > 1 ? 'cu:bottom-0' : 'cu:bottom-[-56px] cu:max-[1100px]:bottom-0'}`} aria-hidden="true"><HeroArt /></span>
      <a href={P.back.href} className={BACK} style={{ '--d': '0.02s' }} data-course-back="">
        {BACK_ARROW}
        <span className={BACK_T}>{P.back.label}</span>
      </a>
      <nav aria-label="Breadcrumb" className="rv cu:max-[760px]:hidden" style={{ '--d': '0.02s' }}>
        <ol className="cu:flex cu:flex-wrap cu:items-center cu:gap-x-1 cu:gap-y-1 cu:m-0 cu:p-0 cu:list-none cu:[font:600_14px/20px_var(--f)] cu:[&>li]:flex cu:[&>li]:items-center cu:[&>li]:h-5 cu:text-[rgba(255,255,255,.78)]">
          <li><a className="cu:flex cu:items-center cu:text-white cu:rounded-sm cu:[transition:color_.25s_var(--ease)] cu:hover:text-white cu:focus-visible:text-white cu:[&_svg]:size-4 cu:[&_svg]:-mt-px cu:[&_svg]:[transition:transform_.3s_var(--ease)] cu:hover:[&_svg]:[transform:translateY(-2px)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-white" href="/" aria-label={P.home} title={P.home}>{HOME}</a></li>
          <li aria-hidden="true" className="cu:[&_svg]:size-3.5 cu:text-[rgba(255,255,255,.65)]">{SEP}</li>
          <li><a className="cu:text-white cu:no-underline cu:underline cu:decoration-[rgba(255,255,255,.5)] cu:underline-offset-4 cu:[transition:color_.25s_var(--ease),text-decoration-color_.25s_var(--ease)] cu:hover:text-white cu:hover:decoration-white cu:focus-visible:text-white cu:focus-visible:decoration-white" href="/courses">{P.courses}</a></li>
          <li aria-hidden="true" className="cu:[&_svg]:size-3.5 cu:text-[rgba(255,255,255,.65)]">{SEP}</li>
          <li className="cu:min-w-0 cu:max-w-[48ch] cu:max-[640px]:max-w-full">{/* the current course, the page itself: plain text marked aria-current, not a link (user 2026-12-09, "the recitals is the current page so it wont be clickable") */}
            <span aria-current="page" lang={v.lang} title={v.title} className="cu:block cu:truncate cu:text-[rgba(255,255,255,.78)]">{v.title}</span></li>
        </ol>
      </nav>
      <div className="cu:flex cu:flex-col">
      <div className="cu:flex cu:flex-col cu:items-start">
      <h1 id="courseH" lang={v.lang} className="rv cu:mt-8 cu:max-[760px]:mt-[20px] cu:mb-0 cu:max-w-[12.5em] cu:[font:600_clamp(30px,3.2vw,46px)/1.12_var(--f)] cu:tracking-[-.015em] cu:text-balance" style={{ '--d': '0.1s' }}>{v.title}</h1>
      {v.line && <p className="rv cu:mt-3 cu:mb-0 cu:max-w-[700px] cu:[font:400_19px/1.55_var(--f)] cu:text-white cu:text-pretty cu:max-[640px]:text-[17px]" style={{ '--d': '0.18s' }}>{v.line}{v.notify && <>{' '}{BELL}</>}</p>}
      {v.badge && (
        <div className="rv cu:flex cu:flex-wrap cu:items-center cu:gap-x-4 cu:gap-y-3 cu:mt-5" style={{ '--d': '0.24s' }}>
          <span className="cu:inline-flex cu:items-center cu:h-7 cu:px-3 cu:rounded-md cu:bg-(--brand) cu:text-white cu:[font:700_12px/1_var(--f)] cu:tracking-[.08em] cu:uppercase">{v.badge}</span>
        </div>
      )}
      {v.meta.length > 0 && <ul className="rv cu:flex cu:flex-wrap cu:gap-x-6 cu:gap-y-2 cu:mt-4 cu:mb-0 cu:p-0 cu:list-none cu:[font:500_14px/1.4_var(--f)] cu:text-white" style={{ '--d': '0.3s' }}>
        {v.meta.map((m) => (
          <li key={m.icon} className="cu:inline-flex cu:items-center cu:gap-2 cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:text-[rgba(255,255,255,.82)]">{ICON[m.icon]}<span>{m.sr && <span className="cu:sr-only">{m.sr}: </span>}{m.text}</span></li>
        ))}
      </ul>}
      {/* no rating line on the notify page (user 2026-12-22, "remove": the 4.7, stars and reviews under its lede) */}
      {v.rating && !v.notify && (
        <p className="rv cu:mt-4 cu:mb-0" style={{ '--d': '0.26s' }}>
          <a className="cu:group cu:inline-flex cu:flex-wrap cu:items-center cu:gap-x-2.5 cu:gap-y-1 cu:no-underline cu:[font:500_15px/1.3_var(--f)] cu:text-white cu:rounded-md cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-white" href="#reviews" data-local="">
            <span className="cu:sr-only">{v.rating.sr}</span>
            <b className="cu:[font:700_17px/1_var(--f)] cu:text-white" aria-hidden="true">{v.rating.value}</b>
            <span className="cu:relative cu:inline-flex cu:text-[rgba(255,255,255,.45)] cu:[&_svg]:size-[17px]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg></span>)}
              {/* the filled stars a bright gold yellow (user 2026-12-21, "what if the stars were yellow", "make the yellow bright and pop";
                  they were white), lifted off the orange by a soft dark shadow; the unfilled part stays white at 45% */}
              <span className="cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#FFD60A] cu:[filter:drop-shadow(0_1px_1.5px_rgba(90,25,0,.45))] cu:[&_svg]:size-[17px] cu:[&_svg]:shrink-0 cu:[animation:courseStars_1.1s_.5s_var(--ease,ease)_both] cu:motion-reduce:animation-none" style={{ width: `${(parseFloat(v.rating.value) / 5) * 100}%` }}>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg></span>)}</span>
            </span>
            <span className="cu:underline cu:decoration-[rgba(255,255,255,.55)] cu:underline-offset-4 cu:[transition:color_.25s_var(--ease),text-decoration-color_.25s_var(--ease)] cu:group-hover:text-white cu:group-hover:decoration-white cu:group-focus-visible:text-white" aria-hidden="true">{v.rating.label}</span>
          </a>
        </p>
      )}
      {/* from 1101px, under the rating (user 2026-12-21, "add a download brochure cta here with download icon", then "use the white button
          with red icon"): the white button on the orange ground, its brand disc carrying the download glyph, rolling down on hover (the GS Mains Probable download buttons'
          DL_DISC / DL_ROLL); it opens the brochure form, as the fee card's Download brochure row does. Below 1101px the pair under it
          has its own Download brochure */}
      {v.brochure && (
        <p className="rv cu:mt-5 cu:mb-0 cu:max-[1100px]:hidden" style={{ '--d': '0.32s' }}>
          <Button variant="white" onDark size="sm" discIcons={DL_DISC} className={`btn--fit ${DL_ROLL}`} data-brochure-open="">{P.hero.brochure}</Button>
        </p>
      )}
      {v.brochure ? (
        <div className={`rv cu:grid cu:w-full cu:grid-cols-2 cu:gap-2.5 cu:max-w-[420px] cu:mt-5 cu:max-[359px]:grid-cols-1 cu:min-[1101px]:hidden ${PAIR}`} style={{ '--d': '0.32s' }}>
          {/* "Get brochure" with its disc, the download glyph rolling down as on the desktop button above (user 2026-12-21, "change this
              to get brochure and add the icons too"), and "Talk to counsellor" without one (user 2026-12-22, "remove the icon from this") */}
          <Button onDark size="sm" fullWidth shadow={false} discIcons={DL_DISC} className={`cu:[--btn-px:8px]! cu:max-[400px]:[--btn-fs:15px]! ${DL_ROLL}`} data-brochure-open="">{P.hero.brochure}</Button>
          <Button href="/#contact" variant="outline" onDark size="sm" fullWidth shadow={false} className="cu:[--btn-px:8px]! cu:[--btn-bg:transparent]! cu:max-[400px]:[--btn-fs:15px]!" data-talk="expert">{P.hero.enquire}</Button>
        </div>
      ) : (
        <p className="rv cu:mt-5 cu:mb-0 cu:min-[1101px]:hidden" style={{ '--d': '0.32s' }}>
          <Button href="/#contact" variant="outline" onDark size="sm" iconEnd="arrow" className="btn--fit cu:[--btn-bg:transparent]! cu:[--btn-bg-hover:transparent]! cu:max-[359px]:inline-flex! cu:max-[359px]:w-auto! cu:max-[359px]:gap-[10px]! cu:max-[359px]:ps-[18px]! cu:max-[359px]:pe-1!" shadow={false} data-talk="expert">{P.hero.enquire}</Button>
        </p>
      )}
      </div>
      {v.strip?.length > 1 && (() => { const shown = v.strip.filter((f) => !f.phone).map((f) => f.k).sort((a, b) => ORDER_KEYS.indexOf(a) - ORDER_KEYS.indexOf(b)); const edge = [shown[0], shown.at(-1)];
      // two facts (the notify page's Mode and Medium, user 2026-12-22): the strip fits them, side by side, not spread to the column's ends
      // and on the notify page, Mode, Batch starts (Get notified) and Medium, in one compact card (user 2026-12-22)
      const few = shown.length < 3 || v.notify; return (
        <ul className={`rv cu:relative cu:mt-10 cu:max-[1100px]:mt-6 ${few ? 'cu:min-[761px]:w-fit ' : ''}cu:flex cu:flex-wrap cu:gap-y-5 cu:m-0 cu:px-6 cu:py-5 cu:list-none cu:rounded-2xl cu:bg-white cu:shadow-[0_2px_12px_rgba(45,18,4,.08)] cu:max-[760px]:grid cu:max-[760px]:grid-cols-2 cu:max-[760px]:gap-y-6 cu:max-[640px]:px-5`} style={{ '--d': '0.3s' }}>
          {v.strip.map((f, i) => (
            <li key={f.k} className={`rv ${FACT_ORDER[f.k] || ''} ${f.phone || few ? '' : SPREAD} ${few ? '' : f.k === edge[0] ? SPREAD_FIRST : f.k === edge[1] ? SPREAD_LAST : ''} cu:group/fact cu:relative cu:min-w-0 cu:pr-8 cu:mr-8 cu:min-[1101px]:pr-[clamp(12px,2.2vw_-_8px,32px)] cu:min-[1101px]:mr-[clamp(12px,2.2vw_-_8px,32px)] cu:border-0 cu:border-solid cu:border-[rgba(42,26,12,.14)] cu:last:pr-0 cu:last:mr-0 cu:min-[761px]:border-r cu:min-[761px]:last:border-r-0 cu:min-[761px]:[&:nth-last-child(2):has(+[data-hero-fee])]:pr-0 cu:min-[761px]:[&:nth-last-child(2):has(+[data-hero-fee])]:mr-0 cu:min-[761px]:[&:nth-last-child(2):has(+[data-hero-fee])]:border-r-0 cu:max-[760px]:mr-0 cu:max-[760px]:pr-4 cu:max-[760px]:even:pr-0 cu:max-[760px]:even:pl-5 cu:max-[760px]:odd:border-r cu:max-[760px]:even:border-r-0 cu:max-[760px]:last:border-r-0${f.phone ? ' cu:min-[761px]:hidden' : ''}`} style={{ '--d': `${0.42 + i * 0.07}s` }} data-hero-fee={f.phone ? '' : undefined}>
              <span className="cu:flex cu:items-center cu:gap-1.5 cu:[font:500_13.5px/1.3_var(--f)] cu:text-[#6B5A4E]"><svg className="cu:size-4 cu:shrink-0 cu:text-(--brand) cu:translate-y-[-1.5px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={FACT_ICON[f.k === 'mode' && /online/i.test(f.val) ? 'online' : f.k] || FACT_ICON.dot} /></svg><span data-hero-fee-k={f.phone ? '' : undefined}>{f.label}</span></span>
              <b className="cu:relative cu:block cu:w-fit cu:mt-1.5 cu:whitespace-nowrap cu:[font:500_clamp(20px,1.6vw,24px)/1.15_var(--f-title,Georgia),serif] cu:tracking-[-.01em] cu:text-[#2A1A0C] cu:[transition:translate_.35s_cubic-bezier(.22,1,.36,1)] cu:fine:group-hover/fact:[translate:0_-3px] cu:after:content-[''] cu:after:absolute cu:after:inset-x-0 cu:after:-bottom-[6px] cu:after:h-[2px] cu:after:bg-(--brand) cu:after:origin-left cu:after:[transform:scaleX(0)] cu:after:[transition:transform_.45s_cubic-bezier(.7,0,.2,1)] cu:fine:group-hover/fact:after:[transform:scaleX(1)] cu:motion-reduce:transition-none cu:motion-reduce:after:transition-none" data-hero-fee-v={f.phone ? '' : undefined}>{f.val}</b>
              {f.sub && <span className="cu:block cu:mt-1 cu:[font:400_13.5px/1.4_var(--f)] cu:text-[#6B5A4E]">{f.sub}</span>}
            </li>
          ))}
        </ul>
      ); })()}
      </div>
    </header>
  );
}

const SPREAD = 'cu:min-[1340px]:mr-0 cu:min-[1340px]:px-[clamp(12px,2.2vw_-_8px,32px)] cu:min-[1340px]:grow cu:min-[1340px]:grid cu:min-[1340px]:justify-center cu:min-[1340px]:content-start';
const SPREAD_FIRST = 'cu:min-[1340px]:pl-0 cu:min-[1340px]:grow-[.5] cu:min-[1340px]:justify-start';
const SPREAD_LAST = 'cu:min-[1340px]:pr-0 cu:min-[1340px]:grow-[.5] cu:min-[1340px]:justify-end';
const ORDER_KEYS = ['mode', 'medium', 'start', 'dur', 'time', 'fee'];

const FACT_ORDER = {
  mode: 'cu:min-[761px]:order-1',
  medium: 'cu:min-[761px]:order-2',
  start: 'cu:min-[761px]:order-3',
  dur: 'cu:min-[761px]:order-4',
  time: 'cu:min-[761px]:order-5',
  fee: 'cu:min-[761px]:order-6',
};

// the brochure / counsellor pair under 1101px with their discs (user 2026-12-21, "add the icons too"): the empty column that balances a
// full-width disc button gives way first, so each label keeps 10px from its disc (the Free resources cards' rule, buttons.css #resGrid);
// one under the other below 360px, as before (with the counsellor's arrow too, user 2026-12-21, they stacked below 460px)
const PAIR = String.raw`cu:[&_.btn--disc]:[grid-template-columns:minmax(0,var(--btn-disc))_minmax(max-content,1fr)_var(--btn-disc)]! cu:[&_.btn\_\_label]:px-2.5`;
// the notify page's ringing bell after its "Coming soon" line (user 2026-12-22, "add a animated bell icon here"): the listings' Notify me
// bell (course-card.jsx), white as the line (user 2026-12-22, "white"; the stars' yellow for a turn), 20px; it rings every few seconds (`.cf-bell`, course-finder.css)
const BELL = (
  <span className="cf-bell cu:ml-1 cu:align-[-5px] cu:text-white" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false" className="cu:block cu:overflow-visible">
      <path d="M18 8.4C18 6.7 17.37 5.07 16.24 3.87C15.12 2.67 13.59 2 12 2C10.41 2 8.88 2.67 7.76 3.87C6.63 5.07 6 6.7 6 8.4C6 15.87 3 18 3 18H21C21 18 18 15.87 18 8.4Z" fill="currentColor" fillOpacity=".25" />
      <path className="cf-bell__clap" d="M13.73 21C13.55 21.3 13.3 21.55 13 21.73C12.69 21.9 12.35 22 12 22C11.65 22 11.31 21.9 11 21.73C10.7 21.55 10.45 21.3 10.27 21" />
    </svg>
  </span>
);
const FACT_ICON = {
  mode: 'M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M9.5 10.5h5',
  online: 'M3 4.5h18v11H3zM8.5 20h7M12 15.5V20',
  medium: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.5 9h17M3.5 15h17M12 3c2.3 2.6 3.5 5.6 3.5 9s-1.2 6.4-3.5 9c-2.3-2.6-3.5-5.6-3.5-9s1.2-6.4 3.5-9z',
  start: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  dur: 'M6.5 3h11M6.5 21h11M7.5 3c0 4.5 4.5 5.5 4.5 9s-4.5 4.5-4.5 9M16.5 3c0 4.5-4.5 5.5-4.5 9s4.5 4.5 4.5 9',
  time: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5V12l3 2',
  fee: 'M7 5h10M7 9h10M8 5c3.5 0 5.5 1.6 5.5 4S11.5 13 8 13h-1l7.5 7',
  dot: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
};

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
