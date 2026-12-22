import Button from '@/components/ui/button';
import Cover, { coverLook } from '@/components/sections/CourseFinder/Cover';
import { WA_ICON } from '@/components/layout/whatsapp-button';
import { whatsappAbout } from '@/lib/data/contact';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import '@/app/tailwind-sections.css';

// the brochure as a tab tucked behind the card's top, on the Who it's for panel's paper (`--paper`: #FBF7EC with its grain, the hairline
// and inner white line of `paper-card`; user 2026-12-22, "can we use this colour for the banner?"; sand #F6E6D2 before) (user 2026-12-22, "we need to change the layout of the banner to like this": a sketch of
// a darker rounded card behind a lighter one, its top showing above): a sand strip, the card's width and top corners, whose foot runs one
// card radius under the white card, so 48px of it shows above the card and its colour fills round the card's rounded top corners. The
// small brochure booklet (its back page tilting out on hover), "Download brochure", and a white disc with the brand download glyph that
// rolls down on hover; a soft shadow up from the card's top edge lays the card over it (user 2026-12-22, "can we add a small amount of
// shadow here": the third value in the card's shadow, 0 -5px 12px -6px at .16); the whole strip opens the brochure form, and on a mouse it rises 3px out from behind the card. It stays hidden
// behind the card (its 48px kept, so the card never moves) until the hero's own Get brochure button has scrolled away under the header,
// then slides up out from behind the card, and back down when that button returns (user 2026-12-22, "at initial state the banner will not
// be visible, since we already show the get brochure in the hero … when we scroll past the hero the banner can pop up"; `initCourseCard`
// sets data-on and lifts inert). Its content runs edge to edge (centred for a turn, user 2026-12-22, then "revert the alignment change"). Before: a rounded
// banner inside the card, above the cover (user 2026-12-21, "place the banner here"), a white pill on the cover, a strip at the foot.
// the batch line the notify pop-up keeps for a notify page: its mode, as the listings' badge sends "Classroom, …"
export const notifyBatch = (v) => [v.strip?.find((f) => f.k === 'mode')?.val, P.card.notifySoon].filter(Boolean).join(', ');

function Brochure({ course }) {
  if (!course.brochure) return null;
  return (
    <button type="button" className="cu:group/bro cu:relative cu:z-0 cu:flex cu:items-center cu:gap-3 cu:w-full cu:m-0 cu:mb-[calc(var(--r-box,16px)*-1)] cu:ps-4 cu:pe-2 cu:pt-2 cu:pb-[calc(var(--r-box,16px)+8px)] cu:rounded-t-[var(--r-box,16px)] cu:border-0 cu:[background:var(--paper)] cu:shadow-[0_0_0_1px_rgba(120,95,55,.16),inset_0_0_0_1px_rgba(255,255,255,.7),0_10px_26px_-18px_rgba(60,25,5,.35)] cu:text-left cu:cursor-pointer cu:[translate:0_48px] cu:opacity-0 cu:pointer-events-none cu:[transition:background-color_.3s_var(--ease),translate_.45s_cubic-bezier(.2,.8,.2,1),opacity_.25s_var(--ease)] cu:data-[on]:[translate:0_0] cu:data-[on]:opacity-100 cu:data-[on]:pointer-events-auto cu:fine:data-[on]:hover:[background:linear-gradient(rgba(120,95,55,.07),rgba(120,95,55,.07)),var(--paper)] cu:fine:data-[on]:hover:[translate:0_-3px] cu:active:[background:linear-gradient(rgba(120,95,55,.07),rgba(120,95,55,.07)),var(--paper)] cu:motion-reduce:transition-none cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-(--brand)" inert data-brochure-open="" data-brochure-tab="">
      <svg className="cu:shrink-0 cu:w-[22px] cu:h-[26px] cu:overflow-visible" viewBox="0 0 34 40" fill="none" aria-hidden="true" focusable="false">
        <rect x="6" y="3" width="25" height="34" rx="2.5" fill="#fff" stroke="#E9CDAE" className="cu:origin-bottom-left cu:[transform-box:fill-box] cu:[transition:rotate_.45s_var(--ease)] cu:fine:group-hover/bro:rotate-[9deg] cu:motion-reduce:transition-none" />
        <rect x="3" y="3" width="25" height="34" rx="2.5" fill="#C2410C" />
        <path d="M6.5 3v34" stroke="#8A300B" strokeOpacity=".55" />
        <path d="M11 12.5h12M11 16.5h8" stroke="#FFE1C7" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M17 24.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="#FEAA1C" />
      </svg>
      {/* the label alone (user 2026-12-21, "it can be just download brochure"; "Course details in one PDF" beside it before) */}
      <span className="cu:min-w-0 cu:flex-1 cu:[font:700_14.5px/1.3_var(--f)] cu:text-(--ink)">{P.card.brochure}</span>
      <span className="cu:relative cu:shrink-0 cu:grid cu:place-items-center cu:size-8 cu:rounded-full cu:overflow-hidden cu:bg-white cu:text-(--brand) cu:shadow-[inset_0_0_0_1px_rgba(194,65,12,.22)] cu:[transition:background-color_.3s_var(--ease),color_.3s_var(--ease)] cu:fine:group-hover/bro:bg-(--brand) cu:fine:group-hover/bro:text-white cu:motion-reduce:transition-none cu:[&>svg]:[grid-area:1/1] cu:[&>svg]:size-full cu:[&>svg]:[transition:translate_.45s_cubic-bezier(.7,0,.2,1)] cu:motion-reduce:[&>svg]:transition-none cu:[&>svg+svg]:[translate:0_-100%] cu:fine:group-hover/bro:[&>svg]:[translate:0_100%] cu:fine:group-hover/bro:[&>svg+svg]:[translate:0_0]" aria-hidden="true">
        {[0, 1].map((k) => <svg key={k} viewBox="-12 -12 48 48" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" /></svg>)}
      </span>
    </button>
  );
}

export default function CourseFeeCard({ course, className = '', style }) {
  const [day, mon] = course.start?.label === 'Batch starts' ? course.start.val.split(' ') : [];
  const startsOn = mon && P.card.starts(`${mon} ${day}`);
  return (
    // below 1101px the card is pulled 16px up under the hero's facts strip (CARD_PLACE, course-detail.jsx); with the tab on it, 28px down
    // so the whole tab shows, 12px under the strip
    <div className={`cu:relative ${course.brochure ? 'cu:max-[1100px]:mt-7' : ''} ${className}`}>
    <Brochure course={course} />
    <aside className={`rv cu:@container cu:relative cu:z-1 cu:overflow-hidden cu:rounded-(--r-box,16px) cu:bg-white cu:border-0 cu:shadow-[0_20px_42px_-24px_rgba(60,25,5,.28),0_6px_14px_-8px_rgba(60,25,5,.14),0_-5px_12px_-6px_rgba(60,25,5,.16)]`} style={style} aria-label={P.card.fee} data-course-card>
      {course.photo?.src && (
        <div className="cu:grid cu:grid-rows-[1fr] cu:min-[1101px]:[transition:grid-template-rows_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:min-[1101px]:in-data-[scrolled]:grid-rows-[0fr]" data-course-photo>
          <figure className="cu:group cu:relative cu:block cu:min-h-0 cu:overflow-hidden cu:m-0 cu:px-3 cu:pt-3 cu:min-[1101px]:[transition:padding-top_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:min-[1101px]:in-data-[scrolled]:pt-0">
            <div className="cu:relative cu:block cu:aspect-[820/280] cu:overflow-hidden cu:rounded-xl cu:bg-[#6A2408] cu:[transform:translateZ(0)]">
              {course.cover ? <Cover it={course.cover} /> : <img className="cu:block cu:size-full cu:object-cover cu:[transition:transform_.7s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.05)]" src={course.photo.src} alt={course.photo.alt} width={course.photo.width} height={course.photo.height} decoding="async" fetchPriority="high" />}
              <div className="cu:absolute cu:top-2.5 cu:right-2.5 cu:z-2 cu:flex cu:items-center cu:gap-2">
                <span className="cu:px-2.5 cu:py-1 cu:rounded-full cu:bg-white cu:[font:600_12.5px/1_var(--f)] cu:text-(--brand) cu:opacity-0 cu:[transition:opacity_.25s_var(--ease)] cu:data-[on]:opacity-100" role="status" data-course-share-note>{''}</span>
                <Button variant="ghost" onDark size="sm" iconOnly iconStart={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4" /></svg>} shadow={false} className="cu:[--btn-h:36px]! cu:[--btn-ic:17px]! cu:[--btn-bg:rgba(43,18,6,.28)]! cu:[--btn-fg:#fff]! cu:[--btn-edge:inset_0_0_0_1px_rgba(255,248,238,.45)]! cu:[--btn-bg-hover:#fff]! cu:[--btn-fg-hover:var(--brand)]! cu:[--btn-edge-hover:inset_0_0_0_1px_#fff]!" ariaLabel={P.card.share} data-course-share={`/courses/${course.slug}`} data-copied={P.card.copied} />
              </div>
            </div>
          </figure>
        </div>
      )}
      {course.title && (
        <div className="cu:hidden cu:min-[1101px]:grid cu:grid-rows-[0fr] cu:[transition:grid-template-rows_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:in-data-[scrolled]:grid-rows-[1fr]" data-course-sum inert>
          <div className="cu:min-h-0 cu:overflow-hidden">
            <div className="cu:flex cu:items-stretch cu:gap-3 cu:pl-8 cu:pr-[22px] cu:pt-7 cu:pb-[18px] cu:box-border cu:min-h-[calc(12px+(100cqw-24px)*312/820)] cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:opacity-0 cu:[transform:translateY(-6px)] cu:[transition:opacity_.4s_var(--ease),transform_.5s_var(--ease)] cu:motion-reduce:transition-none cu:in-data-[scrolled]:opacity-100 cu:in-data-[scrolled]:[transform:none]">
              <div className="cu:min-w-0 cu:flex-1 cu:flex cu:flex-col cu:justify-between cu:gap-2">
                {course.cover && <p className="cu:m-0 cu:[font:600_11.5px/1.35_var(--f)] cu:uppercase cu:tracking-[.06em]" style={{ color: coverLook(course.cover)[0] }} aria-hidden="true">{coverLook(course.cover)[1]}</p>}
                <div>
                <p className="cu:m-0 cu:[font:700_21px/1.15_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.015em] cu:text-(--ink) cu:text-balance cu:line-clamp-2" lang={course.lang} aria-hidden="true">{course.title}</p>
                {course.rating && (
                  <p className="cu:flex cu:items-center cu:gap-1.5 cu:whitespace-nowrap cu:mt-1.5 cu:mb-0 cu:[font:500_13px/1.3_var(--f)] cu:text-(--body)">
                    <a className="cu:group/rate cu:inline-flex cu:items-center cu:gap-1.5 cu:text-inherit cu:no-underline cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)" href="#reviews" data-local="">
                      <span className="cu:sr-only">{course.rating.sr}</span>
                      <b className="cu:[font:700_13.5px/1_var(--f)] cu:text-[#B4690E]" aria-hidden="true">{course.rating.value}</b>
                      <span className="cu:relative cu:inline-flex cu:text-[rgba(45,18,4,.16)] cu:[&_svg]:size-[13px]" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg></span>)}<span className="cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#B4690E] cu:[&_svg]:size-[13px] cu:[&_svg]:shrink-0" style={{ width: `${(parseFloat(course.rating.value) / 5) * 100}%` }}>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg></span>)}</span></span>
                      <span className="cu:underline cu:decoration-[rgba(45,18,4,.25)] cu:underline-offset-[3px] cu:[transition:color_.25s_var(--ease),text-decoration-color_.25s_var(--ease)] cu:fine:group-hover/rate:text-(--brand) cu:fine:group-hover/rate:decoration-(--brand)" aria-hidden="true">{course.rating.label}</span>
                    </a>
                  </p>
                )}
                </div>
              </div>
              <span className="cu:relative cu:shrink-0 cu:self-start cu:-mt-1.5">
                <span className="cu:absolute cu:right-full cu:top-1/2 cu:mr-2 cu:-translate-y-1/2 cu:whitespace-nowrap cu:px-2.5 cu:py-1 cu:rounded-full cu:bg-white cu:shadow-[0_6px_16px_-8px_rgba(60,25,5,.35)] cu:[font:600_12.5px/1_var(--f)] cu:text-(--brand) cu:pointer-events-none cu:opacity-0 cu:[transition:opacity_.25s_var(--ease)] cu:data-[on]:opacity-100" role="status" data-course-share-note>{''}</span>
                <Button variant="ghost" size="sm" iconOnly iconStart={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4" /></svg>} shadow={false} className="cu:[--btn-h:34px]! cu:[--btn-ic:16px]! cu:[--btn-fg:var(--body)]! cu:[--btn-edge:inset_0_0_0_1px_rgba(45,18,4,.14)]!" ariaLabel={P.card.share} data-course-share={`/courses/${course.slug}`} data-copied={P.card.copied} />
              </span>
            </div>
          </div>
        </div>
      )}
      <div className="cu:px-5 cu:pt-4 cu:pb-5">
        {!course.photo?.src && (
          <div className="cu:flex cu:items-center cu:justify-end cu:gap-3 cu:-mt-2 cu:-mr-2">
            <div className="cu:flex cu:items-center cu:gap-2">
              <span className="cu:[font:600_13px/1_var(--f)] cu:text-(--brand) cu:opacity-0 cu:[transition:opacity_.25s_var(--ease)] cu:data-[on]:opacity-100" role="status" data-course-share-note>{''}</span>
              <Button variant="ghost" size="sm" iconOnly iconStart={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4" /></svg>} shadow={false} className="cu:[--btn-h:34px]! cu:[--btn-ic:16px]! cu:[--btn-fg:var(--body)]! cu:[--btn-edge:inset_0_0_0_1px_rgba(45,18,4,.14)]!" ariaLabel={P.card.share} data-course-share={`/courses/${course.slug}`} data-copied={P.card.copied} />
            </div>
          </div>
        )}
        {course.modes && (
          <>
            <p className="cu:mt-4 cu:first:mt-0 cu:mb-0 cu:[font:600_15px/1.3_var(--f)] cu:text-(--ink)" id="courseChooseK">{P.card.choose}</p>
            <nav className="cu:flex cu:gap-1 cu:mt-2 cu:p-1 cu:rounded-[14px] cu:bg-[#F9F0E4]" aria-labelledby="courseChooseK">
              {course.modes.map((m) => (
                <a key={m.href} className="cu:flex-1 cu:min-w-0 cu:inline-flex cu:items-center cu:justify-center cu:h-10 cu:px-3 cu:rounded-[10px] cu:no-underline cu:whitespace-nowrap cu:[font:600_15px/1_var(--f)] cu:text-(--ink) cu:[transition:background-color_.3s_var(--ease),color_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:hover:bg-[rgba(194,65,12,.08)] cu:fine:hover:text-(--brand) cu:aria-[current=page]:bg-(--brand) cu:aria-[current=page]:text-white cu:aria-[current=page]:cursor-default cu:fine:aria-[current=page]:hover:bg-(--brand) cu:fine:aria-[current=page]:hover:text-white cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-(--brand)" href={m.href} aria-current={m.current ? 'page' : undefined} data-course-mode="">{m.label}</a>
              ))}
            </nav>
          </>
        )}
        {course.addon && course.price && (
          <>
            <div className="cu:grid cu:grid-cols-2 cu:gap-2 cu:mt-2 cu:[&:has(>:only-child)]:grid-cols-1" role="radiogroup" aria-label={P.card.addon.label}>
              {course.addon.map((o, i) => (
                <label key={o.id} className="cu:group/plan cu:relative cu:flex cu:flex-col cu:px-3.5 cu:pt-3 cu:pb-2.5 cu:rounded-xl cu:cursor-pointer cu:bg-white cu:border-[1.5px] cu:border-solid cu:border-[rgba(45,18,4,.14)] cu:[transition:border-color_.3s_var(--ease),background-color_.3s_var(--ease),box-shadow_.35s_var(--ease)] cu:motion-reduce:transition-none cu:fine:hover:border-[rgba(194,65,12,.5)] cu:fine:hover:bg-[#FFFAF6] cu:fine:hover:shadow-[0_8px_18px_-14px_rgba(194,65,12,.4)] cu:has-checked:border-(--brand) cu:has-checked:bg-[#FFF4EC] cu:has-checked:shadow-[0_0_0_1.5px_var(--brand)] cu:fine:has-checked:hover:shadow-[0_0_0_1.5px_var(--brand)] cu:fine:has-checked:hover:bg-[#FFF4EC] cu:fine:has-checked:hover:border-(--brand) cu:has-focus-visible:outline-2 cu:has-focus-visible:outline-offset-2 cu:has-focus-visible:outline-(--brand)">
                  <input className="cu:sr-only" type="radio" name="coursePlan" value={o.id} defaultChecked={i === 0} />
                  <span className="cu:absolute cu:top-3 cu:right-3 cu:size-4 cu:rounded-full cu:border-[1.5px] cu:border-solid cu:border-[rgba(45,18,4,.25)] cu:bg-white cu:[transition:border-color_.3s_var(--ease),box-shadow_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover/plan:border-[rgba(194,65,12,.5)] cu:group-has-checked/plan:border-(--brand) cu:group-has-checked/plan:shadow-[inset_0_0_0_3px_#fff,inset_0_0_0_8px_var(--brand)]" aria-hidden="true"></span>
                  <span className="cu:[font:600_14.5px/1.3_var(--f)] cu:text-(--body) cu:[transition:color_.3s_var(--ease)] cu:group-has-checked/plan:text-(--ink)">{o.label}</span>
                  <span className="cu:flex cu:items-baseline cu:gap-x-1.5 cu:mt-1">
                    <b className="cu:whitespace-nowrap cu:[font:700_20px/1.15_var(--f)] cu:tracking-[-.01em] cu:tabular-nums cu:text-(--ink)">{o.fig}</b>
                    <span className="cu:whitespace-nowrap cu:[font:400_12.5px/1.3_var(--f)] cu:text-(--body)">{course.price.note}</span>
                  </span>
                </label>
              ))}
            </div>
          </>
        )}
        <div className="cu:mt-4 cu:first:mt-0">
          {course.price && !course.addon && (
            <p className="cu:flex cu:items-baseline cu:flex-wrap cu:gap-x-2 cu:m-0"><b className="cu:[font:700_34px/1.1_var(--f)] cu:tracking-[-.01em] cu:text-(--ink)">{course.price.fig}</b><span className="cu:[font:500_14px/1.3_var(--f)] cu:text-(--body)">{course.price.note}</span></p>
          )}
          {!course.price && <p className="cu:m-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body)">{course.notify ? P.card.notifyNote : P.card.feeNote}</p>}
          {course.start && !course.modes && <p className="cu:inline-flex cu:items-center cu:gap-2 cu:mt-3 cu:mb-0 cu:px-3 cu:py-1.5 cu:rounded-full cu:bg-[#FDEBDD] cu:text-[#7A2A0A] cu:[font:600_13.5px/1.2_var(--f)] cu:[&_svg]:size-4"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg><span>{course.start.label}: {course.start.val}</span></p>}
          {course.facts.length > 0 && (
            <dl className="cu:grid cu:grid-cols-[auto_minmax(0,1fr)] cu:gap-x-4 cu:gap-y-2.5 cu:mt-5 cu:mb-0 cu:[font:400_14.5px/1.45_var(--f)]">
              {course.facts.map((f) => (
                <div key={f.label} className="cu:contents">
                  <dt className="cu:text-(--body)">{f.label}</dt>
                  <dd className="cu:m-0 cu:font-semibold cu:text-(--ink) cu:text-right">{f.val}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="cu:mt-4 cu:first:mt-0">
            {/* Enrol now and, beside it, Talk to a counsellor (user 2026-12-08, "change the enquire now cta to Talk to a counsellor"; client fixes 2026-12-07, point 6, "Add a second button, Enquire now or Talk to
                a counsellor, next to Enrol now", as on the approved page); the next start moved from Enrol now's label to the line under
                them, which two buttons side by side leave no room for */}
            <div className="cu:grid cu:grid-cols-2 cu:gap-2.5">
              {/* the notify page (`course.notify`): Notify me, the Talk to us pop-up in its notify mode for this course, as the listings' badge */}
              {course.notify
                ? <Button href="/#contact" fullWidth shadow={false} data-talk="notify" data-prog={course.title} data-batch={notifyBatch(course)}>{P.card.notify}</Button>
                : <Button href="/#contact" fullWidth shadow={false} data-talk="">{P.card.primary}</Button>}
              <Button href="/#contact" variant="outline" fullWidth shadow={false} data-talk="expert">{P.card.secondary}</Button>
            </div>
            {/* not on the notify page (user 2026-12-22, "remove this": "980,876 already enrolled" under Notify me) */}
            {!course.notify && <p className="cu:mt-2.5 cu:mb-0 cu:text-center cu:[font:400_14px/1.4_var(--f)] cu:text-(--body) cu:[&_b]:font-semibold cu:[&_b]:text-(--ink)">{startsOn && <>{startsOn}{' · '}</>}<b>{P.card.enrolled.fig}</b> {P.card.enrolled.label}</p>}
          </div>
        </div>
      </div>
    </aside>
    </div>
  );
}

export function initCourseShare() {
  document.querySelectorAll('[data-course-share]').forEach((btn) => {
    const note = btn.parentElement.querySelector('[data-course-share-note]');
    let t;
    btn.addEventListener('click', async () => {
      const url = new URL(btn.dataset.courseShare, location.origin).href;
      try {
        if (navigator.share) return await navigator.share({ title: document.title, url });
        await navigator.clipboard.writeText(url);
        note.textContent = btn.dataset.copied;
        note.dataset.on = '';
        clearTimeout(t);
        t = setTimeout(() => delete note.dataset.on, 2200);
      } catch {}
    });
  });
}

let cardBound = false;
export function initCourseCard() {
  const wide = matchMedia('(min-width: 1101px)');
  const sync = () => {
    const card = document.querySelector('[data-course-card]');
    if (!card) return;
    const tabs = document.querySelector('[data-page-chaps]');
    const on = tabs ? tabs.getBoundingClientRect().top - parseFloat(getComputedStyle(tabs).top) <= 1 : scrollY > 8;
    if (tabs && on !== tabs.hasAttribute('data-stuck')) tabs.toggleAttribute('data-stuck', on);
    const folded = false;
    // the brochure tab shows once the hero's visible brochure button (the desktop one or the pair's, below 1101px) is above the header's foot
    const tab = document.querySelector('[data-brochure-tab]');
    if (tab) {
      const hero = [...document.querySelectorAll('#course [data-brochure-open]:not([data-brochure-tab])')].find((b) => b.offsetParent && !b.closest('[data-course-card]'));
      const foot = (document.querySelector('#nav')?.getBoundingClientRect().bottom) || 80;
      const show = !hero || hero.getBoundingClientRect().bottom < foot;
      if (show !== tab.hasAttribute('data-on')) { tab.toggleAttribute('data-on', show); tab.inert = !show; }
    }
    const sum = card.querySelector('[data-course-sum]');
    const photo = card.querySelector('[data-course-photo]');
    if (sum && sum.inert === folded) sum.inert = !folded;
    if (photo && photo.inert !== folded) photo.inert = folded;
    // The tabs leave with the card (user 2026-12-08, a shot of the LIVE-Online card with its top under the section tabs, "fix this
    // also"): the card sticks inside the body grid, which ends at the FAQ, while the tabs stick inside #course, which runs on below
    // it, so at the end the card was pushed up under tabs that stayed put. Once the card is pushed above its sticky top, the tabs
    // move up by the same amount; the two leave together and the card is never under the tabs. Desktop only (both sticky there).
    let stick = card;
    while (stick && stick !== document.body && getComputedStyle(stick).position !== 'sticky') stick = stick.parentElement;
    const push = wide.matches && stick && stick !== document.body ? Math.max(0, parseFloat(getComputedStyle(stick).top) - stick.getBoundingClientRect().top) : 0;
    if (tabs) tabs.style.translate = push > 0.5 ? `0 ${-push}px` : '';
  };
  sync();
  if (cardBound) return;
  cardBound = true;
  addEventListener('scroll', sync, { passive: true });
  wide.addEventListener('change', sync);
}

export function CourseDock({ v }) {
  const D = P.dock;
  const mode = v.modes?.find((m) => m.current);
  const plan = v.addon?.[0];
  const fee = plan?.fig ?? v.price?.fig;
  const pick = Boolean(v.modes || v.addon);
  // the notify page: "Batch opening soon" over the course's mode, in the price's place
  const sel = v.notify ? (v.strip?.find((f) => f.k === 'mode')?.val ?? '') : [mode?.label, plan?.label].filter(Boolean).join(' · ') || v.start?.val;
  const feeLine = fee ? `${fee} ${P.card.gst}` : P.card.noFee;
  return (
    <>
      {pick && <div className="cu:fixed cu:inset-0 cu:z-[59] cu:bg-[rgba(30,15,5,.38)] cu:opacity-0 cu:invisible cu:[transition:opacity_.25s_ease,visibility_0s_.25s] cu:data-[on]:opacity-100 cu:data-[on]:visible cu:data-[on]:[transition:opacity_.25s_ease,visibility_0s] cu:motion-reduce:transition-none cu:min-[761px]:hidden" aria-hidden="true" data-dock-scrim></div>}
      <div className="cu:fixed cu:inset-x-0 cu:bottom-0 cu:z-[61] cu:flex cu:flex-col cu:justify-end cu:px-3 cu:pt-3 cu:pb-[calc(12px+env(safe-area-inset-bottom))] cu:rounded-t-[20px] cu:bg-white cu:shadow-[0_0_0_1px_rgba(45,18,4,.07),0_-12px_32px_-12px_rgba(60,25,5,.26)] cu:opacity-0 cu:invisible cu:[transform:translateY(calc(100%+24px+env(safe-area-inset-bottom)))] cu:will-change-transform cu:[transition:transform_.28s_cubic-bezier(.4,0,1,1),opacity_.2s_ease_.08s,visibility_0s_.28s] cu:data-[on]:opacity-100 cu:data-[on]:visible cu:data-[on]:[transform:none] cu:data-[on]:[transition:transform_.5s_cubic-bezier(.22,.8,.24,1),opacity_.2s_ease,visibility_0s] cu:motion-reduce:transition-none! cu:min-[761px]:hidden" aria-hidden="true" data-course-dock>
        {pick && (
          <div className="cu:grid cu:grid-rows-[0fr] cu:[transition:grid-template-rows_.32s_cubic-bezier(.22,.8,.24,1)] cu:motion-reduce:transition-none cu:in-data-[open]:grid-rows-[1fr]" id="courseDockPanel" role="region" aria-label={P.card.choose} inert data-dock-panel>
            <div className="cu:min-h-0 cu:overflow-hidden cu:pb-0 cu:in-data-[open]:pb-5 cu:opacity-0 cu:[transition:opacity_.2s_ease] cu:in-data-[open]:opacity-100 cu:in-data-[open]:[transition:opacity_.25s_ease_.08s]">
              {v.photo?.src ? (
                <div className="cu:relative cu:aspect-[820/312] cu:overflow-hidden cu:rounded-xl cu:bg-[#6A2408] cu:[transform:translateZ(0)]">
                  <p className="cu:sr-only" lang={v.lang}>{v.title}</p>
                  {v.cover ? <Cover it={v.cover} /> : <img className="cu:block cu:size-full cu:object-cover" src={v.photo.src} alt={v.photo.alt} width={v.photo.width} height={v.photo.height} decoding="async" loading="lazy" />}
                  <Button variant="white" size="sm" className="cu:absolute! cu:top-2.5 cu:right-2.5 cu:z-2" iconOnly iconStart="close" label={D.close} shadow={false} data-dock-x="" />
                </div>
              ) : (
              <div className="cu:flex cu:items-start cu:justify-between cu:gap-3 cu:pt-2 cu:pb-4 cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)]">
                <div className="cu:min-w-0">
                  <p className="cu:m-0 cu:[font:700_21px/1.15_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.015em] cu:text-(--ink) cu:text-balance cu:line-clamp-2" lang={v.lang}>{v.title}</p>
                  {v.rating && (
                    <p className="cu:flex cu:items-center cu:gap-1.5 cu:whitespace-nowrap cu:mt-1.5 cu:mb-0 cu:[font:500_13px/1.3_var(--f)] cu:text-(--body)">
                      <span className="cu:sr-only">{v.rating.sr}</span>
                      <b className="cu:[font:700_13.5px/1_var(--f)] cu:text-[#B4690E]" aria-hidden="true">{v.rating.value}</b>
                      <span className="cu:relative cu:inline-flex cu:text-[rgba(45,18,4,.16)] cu:[&_svg]:size-[13px]" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg>)}
                        <span className="cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#B4690E] cu:[&_svg]:size-[13px] cu:[&_svg]:shrink-0" style={{ width: `${(parseFloat(v.rating.value) / 5) * 100}%` }}>{[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg>)}</span>
                      </span>
                      <span className="cu:underline cu:decoration-[rgba(45,18,4,.25)] cu:underline-offset-[3px]" aria-hidden="true">{v.rating.label}</span>
                    </p>
                  )}
                </div>
                <Button variant="outline" size="xs" className="cu:shrink-0" iconOnly iconStart="close" label={D.close} shadow={false} data-dock-x="" />
              </div>
              )}
              <p className="cu:mt-4 cu:mb-0 cu:[font:600_15px/1.3_var(--f)] cu:text-(--ink)" id="courseDockK">{P.card.choose}</p>
              {v.modes && (
                <nav className="cu:flex cu:gap-1 cu:mt-2 cu:p-1 cu:rounded-[14px] cu:bg-[#F9F0E4]" aria-label={D.mode}>
                  {v.modes.map((m) => <a key={m.href} className="cu:flex-1 cu:min-w-0 cu:inline-flex cu:items-center cu:justify-center cu:h-10 cu:px-3 cu:rounded-[10px] cu:no-underline cu:whitespace-nowrap cu:[font:600_15px/1_var(--f)] cu:text-(--ink) cu:[transition:background-color_.3s_var(--ease),color_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:hover:bg-[rgba(194,65,12,.08)] cu:fine:hover:text-(--brand) cu:aria-[current=page]:bg-(--brand) cu:aria-[current=page]:text-white cu:aria-[current=page]:cursor-default cu:fine:aria-[current=page]:hover:bg-(--brand) cu:fine:aria-[current=page]:hover:text-white cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-(--brand)" href={m.href} aria-current={m.current ? 'page' : undefined} data-course-mode="">{m.label}</a>)}
                </nav>
              )}
              {v.addon && (
                <div className="cu:grid cu:grid-cols-2 cu:gap-2 cu:mt-2 cu:[&:has(>:only-child)]:grid-cols-1" role="radiogroup" aria-label={D.plan}>
                  {v.addon.map((o, i) => (
                    <button key={o.id} type="button" role="radio" aria-checked={i === 0} tabIndex={i === 0 ? 0 : -1} className="cu:group/plan cu:relative cu:flex cu:flex-col cu:px-3.5 cu:pt-3 cu:pb-2.5 cu:rounded-xl cu:cursor-pointer cu:bg-white cu:border-[1.5px] cu:border-solid cu:border-[rgba(45,18,4,.14)] cu:[transition:border-color_.3s_var(--ease),background-color_.3s_var(--ease),box-shadow_.35s_var(--ease)] cu:motion-reduce:transition-none cu:fine:hover:border-[rgba(194,65,12,.5)] cu:fine:hover:bg-[#FFFAF6] cu:fine:hover:shadow-[0_8px_18px_-14px_rgba(194,65,12,.4)] cu:aria-checked:border-(--brand) cu:aria-checked:bg-[#FFF4EC] cu:fine:aria-checked:hover:shadow-none cu:fine:aria-checked:hover:bg-[#FFF4EC] cu:fine:aria-checked:hover:border-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:items-start cu:m-0 cu:text-left" data-dock-plan={o.id} data-label={o.label} data-fee={o.fig}>
                      <span className="cu:absolute cu:top-3 cu:right-3 cu:size-4 cu:rounded-full cu:border-[1.5px] cu:border-solid cu:border-[rgba(45,18,4,.25)] cu:bg-white cu:[transition:border-color_.3s_var(--ease),box-shadow_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover/plan:border-[rgba(194,65,12,.5)] cu:group-aria-checked/plan:border-(--brand) cu:group-aria-checked/plan:shadow-[inset_0_0_0_3px_#fff,inset_0_0_0_8px_var(--brand)]" aria-hidden="true"></span>
                      <span className="cu:[font:600_14.5px/1.3_var(--f)] cu:text-(--body) cu:[transition:color_.3s_var(--ease)] cu:group-aria-checked/plan:text-(--ink)">{o.label}</span>
                      <span className="cu:flex cu:items-baseline cu:gap-x-1.5 cu:mt-1">
                        <b className="cu:whitespace-nowrap cu:[font:700_20px/1.15_var(--f)] cu:tracking-[-.01em] cu:tabular-nums cu:text-(--ink)">{o.fig}</b>
                        <span className="cu:whitespace-nowrap cu:[font:400_12.5px/1.3_var(--f)] cu:text-(--body)">{P.card.gst}</span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        <div className="cu:grid cu:grid-cols-[minmax(0,max-content)_minmax(104px,1fr)_48px] cu:items-center cu:gap-2 cu:[transition:padding_.3s_ease] cu:in-data-[open]:pt-4 cu:in-data-[open]:border-0 cu:in-data-[open]:border-t cu:in-data-[open]:border-solid cu:in-data-[open]:border-[#F0E6DA]">
          {pick ? (
            <button type="button" className={`cu:group/sum cu:relative cu:min-w-0 cu:grid cu:content-center cu:gap-px cu:min-h-12 cu:m-0 cu:py-0.5 cu:pl-1 cu:pr-2 cu:border-0 cu:rounded-lg cu:bg-transparent cu:text-left cu:cursor-pointer cu:[-webkit-tap-highlight-color:transparent] cu:[transition:transform_.15s_cubic-bezier(.22,.8,.24,1)] cu:active:scale-[.98] cu:motion-reduce:transition-none cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)`} aria-expanded="false" aria-controls="courseDockPanel" aria-label={`${sel}, ${feeLine}. ${D.change}`} tabIndex={-1} data-dock-sum data-mode={mode?.label ?? ''} data-gst={P.card.gst} data-change={D.change}>
              <span className="cu:flex cu:items-baseline cu:gap-1.5 cu:whitespace-nowrap"><span className="cu:[font:700_21px/1.1_var(--f)] cu:tracking-[-.015em] cu:tabular-nums cu:text-(--ink)" data-dock-fee>{fee ?? P.card.noFee}</span>{fee && <span className="cu:[font:400_12.5px/1.3_var(--f)] cu:text-(--body) cu:max-[349px]:hidden">{P.card.gst}</span>}</span>
              <span className="cu:flex cu:items-center cu:gap-1 cu:min-w-0">
                <span className="cu:min-w-0 cu:truncate cu:[font:500_13px/1.35_var(--f)] cu:text-(--body)" data-dock-sel>{sel}</span>
                <span className="cu:shrink-0 cu:size-4 cu:text-(--brand) cu:[transition:transform_.3s_cubic-bezier(.22,.8,.24,1)] cu:motion-reduce:transition-none cu:group-aria-expanded/sum:[transform:rotate(180deg)]" aria-hidden="true"><svg className="cu:block cu:size-full" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M4 10l4-4 4 4" /></svg></span>
              </span>
            </button>
          ) : (
            <p className="cu:min-w-0 cu:grid cu:gap-px cu:m-0 cu:pl-1 cu:pr-2"><span className="cu:flex cu:items-baseline cu:gap-1.5 cu:whitespace-nowrap"><span className={v.notify ? 'cu:[font:700_16px/1.2_var(--f)] cu:text-(--ink)' : 'cu:[font:700_21px/1.1_var(--f)] cu:tracking-[-.015em] cu:tabular-nums cu:text-(--ink)'}>{v.notify ? P.card.notifySoon : fee ?? P.card.noFee}</span>{fee && <span className="cu:[font:400_12.5px/1.3_var(--f)] cu:text-(--body) cu:max-[349px]:hidden">{P.card.gst}</span>}</span><span className="cu:block cu:truncate cu:[font:500_13px/1.35_var(--f)] cu:text-(--body)">{sel}</span></p>
          )}
          {v.notify
            ? <Button href="/#contact" shadow={false} fullWidth tabIndex={-1} className="cu:[--btn-px:12px]!" data-talk="notify" data-prog={v.title} data-batch={notifyBatch(v)}>{P.card.notify}</Button>
            : <Button href="/#contact" shadow={false} fullWidth tabIndex={-1} className="cu:[--btn-px:12px]!" data-talk="">{P.card.primary}</Button>}
          {/* WhatsApp lives in the bar, not floating over the page (client feedback, user 2026-12-16): WhatsApp's own green with the white glyph, user "use the same green and white" */}
          <Button variant="outline" shadow={false} iconOnly iconStart={WA_ICON} label={D.whatsapp} href={whatsappAbout(v.title)} target="_blank" rel="noopener" tabIndex={-1} className="cu:[--btn-bg:#25D366]! cu:[--btn-fg:#fff]! cu:[--btn-edge:inset_0_0_0_0_transparent]! cu:[--btn-bg-hover:#1EBE5A]! cu:[--btn-edge-hover:inset_0_0_0_0_transparent]! cu:[--btn-ring:0_0_0_2px_#fff,0_0_0_4.5px_#128C4A]! cu:[--btn-ic:26px]!" data-dock-wa="" />
        </div>
      </div>
    </>
  );
}

const inView = (el) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.top < innerHeight && r.bottom > 0;
};

let dockBound = false;
const dockApi = { sync() {}, paint() {}, close() {} };

export function initCourseDock() {
  const course = document.getElementById('course');
  const dock = course?.querySelector('[data-course-dock]');
  const old = [...document.querySelectorAll('body > [data-course-dock]')];
  const wasOpen = old.some((d) => d.hasAttribute('data-open'));
  const wasOn = old.some((d) => d.hasAttribute('data-on'));
  old.forEach((d) => d.remove());
  document.querySelectorAll('body > [data-dock-scrim]').forEach((s) => s.remove());
  if (!dock) { document.documentElement.removeAttribute('data-dock-on'); return; }
  const scrim = course.querySelector('[data-dock-scrim]');
  if (scrim) document.body.append(scrim);
  document.body.append(dock);

  const phone = matchMedia('(max-width: 760px)');
  const sum = dock.querySelector('[data-dock-sum]');
  const panel = dock.querySelector('[data-dock-panel]');
  const plans = [...dock.querySelectorAll('[data-dock-plan]')];
  const focusables = () => dock.querySelectorAll('[data-dock-sum], [data-dock-wa], [data-talk]');

  const paint = () => {
    const r = document.querySelector('input[name="coursePlan"]:checked');
    const b = plans.find((x) => x.dataset.dockPlan === r?.value) ?? plans[0];
    plans.forEach((x) => { x.setAttribute('aria-checked', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
    if (!b || !sum) return;
    const sel = [sum.dataset.mode, b.dataset.label].filter(Boolean).join(' · ');
    dock.querySelector('[data-dock-sel]').textContent = sel;
    dock.querySelector('[data-dock-fee]').textContent = b.dataset.fee;
    sum.setAttribute('aria-label', `${sel}, ${b.dataset.fee} ${sum.dataset.gst}. ${sum.dataset.change}`);
    const hero = document.querySelector('[data-hero-fee]');
    if (hero) {
      const k = hero.querySelector('[data-hero-fee-k]');
      k.textContent = k.textContent.replace(/·.*$/, `· ${b.dataset.label}`);
      hero.querySelector('[data-hero-fee-v]').textContent = b.dataset.fee;
    }
  };

  const isOpen = () => dock.hasAttribute('data-open');
  const open = () => {
    if (!panel) return;
    paint();
    dock.toggleAttribute('data-open', true);
    scrim?.toggleAttribute('data-on', true);
    sum.setAttribute('aria-expanded', 'true');
    panel.inert = false;
  };
  const close = (focus) => {
    if (!isOpen()) return;
    dock.removeAttribute('data-open');
    scrim?.removeAttribute('data-on');
    sum.setAttribute('aria-expanded', 'false');
    panel.inert = true;
    if (focus) sum.focus({ preventScroll: true });
  };

  const show = (on) => {
    if (on === dock.hasAttribute('data-on')) return;
    dock.toggleAttribute('data-on', on);
    dock.setAttribute('aria-hidden', String(!on));
    focusables().forEach((el) => { el.tabIndex = on ? 0 : -1; });
    document.documentElement.toggleAttribute('data-dock-on', on);
    if (!on) close(false);
  };
  const aside = () => [document.querySelector('[data-fees]'), document.getElementById('contact'), document.getElementById('site-footer')];

  sum?.addEventListener('click', () => (isOpen() ? close(false) : open()));
  dock.querySelector('[data-dock-x]')?.addEventListener('click', () => close(true));
  scrim?.addEventListener('click', () => close(false));
  plans.forEach((b) => {
    b.addEventListener('click', () => {
      const r = document.querySelector(`input[name="coursePlan"][value="${b.dataset.dockPlan}"]`);
      if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
      paint();
    });
    b.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      const n = plans[(plans.indexOf(b) + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + plans.length) % plans.length];
      n.click();
      n.focus();
    });
  });
  dockApi.sync = () => show(phone.matches && dock.isConnected && !aside().some(inView));
  dockApi.paint = paint;
  dockApi.close = () => close(true);
  const still = wasOn ? [dock, panel, panel?.firstElementChild, dock.lastElementChild, scrim].filter(Boolean) : [];
  still.forEach((el) => { el.style.transition = 'none'; });
  dockApi.sync();
  paint();
  if (wasOpen && dock.hasAttribute('data-on')) open();
  if (still.length) {
    void dock.offsetHeight;
    requestAnimationFrame(() => still.forEach((el) => { el.style.transition = ''; }));
  }

  if (dockBound) return;
  dockBound = true;
  let raf = 0;
  const ask = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; dockApi.sync(); }); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  document.addEventListener('change', (e) => { if (e.target.name === 'coursePlan') dockApi.paint(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') dockApi.close(); });
}
