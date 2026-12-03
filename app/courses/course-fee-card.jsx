import { PHONE } from '@/lib/site';
import { CENTRE } from '@/lib/data/contact';
import Button from '@/components/ui/button';
import Cover from '@/components/sections/CourseFinder/Cover';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import '@/app/tailwind-sections.css';

const CARD = [
  'cu:relative cu:z-1 cu:overflow-hidden cu:rounded-(--r-box,16px) cu:bg-white',
  'cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:shadow-[0_14px_32px_-22px_rgba(60,25,5,.22)]',
].join(' ');
const PHOTO_WRAP = 'cu:grid cu:grid-rows-[1fr] cu:min-[1101px]:[transition:grid-template-rows_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:min-[1101px]:in-data-[scrolled]:grid-rows-[0fr]';
const PHOTO = 'cu:group cu:relative cu:block cu:min-h-0 cu:overflow-hidden cu:m-0 cu:px-2 cu:pt-2 cu:min-[1101px]:[transition:padding-top_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:min-[1101px]:in-data-[scrolled]:pt-0';
const PHOTO_BOX = 'cu:relative cu:block cu:aspect-[820/312] cu:overflow-hidden cu:rounded-xl cu:bg-[#6A2408] cu:[transform:translateZ(0)]';
const PHOTO_IMG = 'cu:block cu:size-full cu:object-cover cu:[transition:transform_.7s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.05)]';
const SUM_WRAP = 'cu:hidden cu:min-[1101px]:grid cu:grid-rows-[0fr] cu:[transition:grid-template-rows_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:in-data-[scrolled]:grid-rows-[1fr]';
const SUM = 'cu:min-h-0 cu:overflow-hidden';
const SUM_IN = 'cu:flex cu:items-center cu:gap-3 cu:px-5 cu:pt-4 cu:pb-3.5 cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:opacity-0 cu:[transform:translateY(-6px)] cu:[transition:opacity_.4s_var(--ease),transform_.5s_var(--ease)] cu:motion-reduce:transition-none cu:in-data-[scrolled]:opacity-100 cu:in-data-[scrolled]:[transform:none]';
const SUM_SHARE = 'cu:relative cu:shrink-0 cu:self-center';
const SUM_NOTE = 'cu:absolute cu:right-full cu:top-1/2 cu:mr-2 cu:-translate-y-1/2 cu:whitespace-nowrap cu:px-2.5 cu:py-1 cu:rounded-full cu:bg-white cu:shadow-[0_6px_16px_-8px_rgba(60,25,5,.35)] cu:[font:600_12.5px/1_var(--f)] cu:text-(--brand) cu:pointer-events-none cu:opacity-0 cu:[transition:opacity_.25s_var(--ease)] cu:data-[on]:opacity-100';
const SUM_TXT = 'cu:min-w-0 cu:flex-1';
const SUM_T = 'cu:m-0 cu:[font:700_21px/1.15_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.015em] cu:text-(--ink) cu:text-balance cu:line-clamp-2';
const SUM_A = 'cu:group/rate cu:inline-flex cu:items-center cu:gap-1.5 cu:text-inherit cu:no-underline cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
const SUM_COUNT = 'cu:underline cu:decoration-[rgba(45,18,4,.25)] cu:underline-offset-[3px] cu:[transition:color_.25s_var(--ease),text-decoration-color_.25s_var(--ease)] cu:fine:group-hover/rate:text-(--brand) cu:fine:group-hover/rate:decoration-(--brand)';
const SUM_R = 'cu:flex cu:items-center cu:gap-1.5 cu:whitespace-nowrap cu:mt-1.5 cu:mb-0 cu:[font:500_13px/1.3_var(--f)] cu:text-(--body)';
const SUM_N = 'cu:[font:700_13.5px/1_var(--f)] cu:text-[#B4690E]';
const SUM_STARS = 'cu:relative cu:inline-flex cu:text-[rgba(45,18,4,.16)] cu:[&_svg]:size-[13px]';
const SUM_STARS_ON = 'cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#B4690E] cu:[&_svg]:size-[13px] cu:[&_svg]:shrink-0';
const CARD_IN = 'cu:px-5 cu:pt-5 cu:pb-5';
const FEE_P = 'cu:m-0 cu:[font:400_15px/1.55_var(--f)] cu:text-(--body)';
const PRICE = 'cu:flex cu:items-baseline cu:flex-wrap cu:gap-x-2 cu:m-0';
const PRICE_FIG = 'cu:[font:700_34px/1.1_var(--f)] cu:tracking-[-.01em] cu:text-(--ink)';
const PRICE_NOTE = 'cu:[font:500_14px/1.3_var(--f)] cu:text-(--body)';
const PLANS = 'cu:grid cu:grid-cols-2 cu:gap-2 cu:mt-2';
const PLAN = [
  'cu:group/plan cu:relative cu:flex cu:flex-col cu:px-3.5 cu:pt-3 cu:pb-2.5 cu:rounded-xl cu:cursor-pointer cu:bg-white cu:border-[1.5px] cu:border-solid cu:border-[rgba(45,18,4,.14)]',
  'cu:[transition:border-color_.3s_var(--ease),background-color_.3s_var(--ease),box-shadow_.35s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:border-[rgba(194,65,12,.5)] cu:fine:hover:bg-[#FFFAF6] cu:fine:hover:shadow-[0_8px_18px_-14px_rgba(194,65,12,.4)]',
  'cu:has-checked:border-(--brand) cu:has-checked:bg-[#FFF4EC] cu:fine:has-checked:hover:shadow-none cu:fine:has-checked:hover:bg-[#FFF4EC] cu:fine:has-checked:hover:border-(--brand)',
  'cu:has-focus-visible:outline-2 cu:has-focus-visible:outline-offset-2 cu:has-focus-visible:outline-(--brand)',
].join(' ');
const PLAN_T = 'cu:[font:600_14.5px/1.3_var(--f)] cu:text-(--body) cu:[transition:color_.3s_var(--ease)] cu:group-has-checked/plan:text-(--ink)';
const PLAN_FIG = 'cu:mt-1 cu:[font:700_22px/1.15_var(--f)] cu:tracking-[-.01em] cu:tabular-nums cu:text-(--ink)';
const PLAN_NOTE = 'cu:mt-0.5 cu:[font:400_12.5px/1.3_var(--f)] cu:text-(--body)';
const SUMMARY = 'cu:mt-4 cu:pt-4 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:first:mt-0 cu:first:pt-0 cu:first:border-t-0';
const START = 'cu:inline-flex cu:items-center cu:gap-2 cu:mt-3 cu:mb-0 cu:px-3 cu:py-1.5 cu:rounded-full cu:bg-[#FDEBDD] cu:text-[#7A2A0A] cu:[font:600_13.5px/1.2_var(--f)] cu:[&_svg]:size-4';
const FACTS = 'cu:grid cu:grid-cols-[auto_minmax(0,1fr)] cu:gap-x-4 cu:gap-y-2.5 cu:mt-5 cu:mb-0 cu:[font:400_14.5px/1.45_var(--f)]';
const FACT_K = 'cu:text-(--body)';
const FACT_V = 'cu:m-0 cu:font-semibold cu:text-(--ink) cu:text-right';
const CHOOSE_K = 'cu:mt-4 cu:first:mt-0 cu:mb-0 cu:[font:600_13px/1.3_var(--f)] cu:text-(--body)';
const CHOOSE = 'cu:flex cu:gap-1 cu:mt-2 cu:p-1 cu:rounded-[14px] cu:bg-[#F9F0E4]';
const OPT = [
  'cu:flex-1 cu:min-w-0 cu:inline-flex cu:items-center cu:justify-center cu:h-10 cu:px-3 cu:rounded-[10px] cu:no-underline cu:whitespace-nowrap',
  'cu:[font:600_15px/1_var(--f)] cu:text-(--ink) cu:[transition:background-color_.3s_var(--ease),color_.3s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:bg-[rgba(194,65,12,.08)] cu:fine:hover:text-(--brand)',
  'cu:aria-[current=page]:bg-(--brand) cu:aria-[current=page]:text-white cu:aria-[current=page]:cursor-default cu:fine:aria-[current=page]:hover:bg-(--brand) cu:fine:aria-[current=page]:hover:text-white',
  'cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const OPT_INFO = 'cu:mt-2 cu:mb-0 cu:[font:400_14px/1.45_var(--f)] cu:text-(--body) cu:[&_b]:font-semibold cu:[&_b]:text-(--ink)';
const BTNS = 'cu:flex cu:flex-col cu:gap-2 cu:mt-4 cu:first:mt-0';
const CTA_ROW = 'cu:flex cu:flex-col cu:gap-2';
const CALL = 'cu:mt-1 cu:mb-0 cu:text-center cu:[font:400_15px/1.6_var(--f)] cu:text-(--body)';
const CALL_TEL = 'cu:font-semibold cu:text-(--ink) cu:no-underline cu:[transition:color_.2s_var(--ease)] cu:hover:text-(--brand) cu:hover:underline cu:underline-offset-2';
const CARD_HEAD = 'cu:flex cu:items-center cu:justify-end cu:gap-3 cu:-mt-2 cu:-mr-2';
const ON_PHOTO = 'cu:absolute cu:top-2.5 cu:right-2.5 cu:z-2 cu:flex cu:items-center cu:gap-2';
const SHARE_NOTE_ON = 'cu:px-2.5 cu:py-1 cu:rounded-full cu:bg-white cu:[font:600_12.5px/1_var(--f)] cu:text-(--brand) cu:opacity-0 cu:[transition:opacity_.25s_var(--ease)] cu:data-[on]:opacity-100';
const SHARE_ON = 'cu:[--btn-h:36px]! cu:[--btn-ic:17px]! cu:[--btn-bg:rgba(43,18,6,.28)]! cu:[--btn-fg:#fff]! cu:[--btn-edge:inset_0_0_0_1px_rgba(255,248,238,.45)]! cu:[--btn-bg-hover:#fff]! cu:[--btn-fg-hover:var(--brand)]! cu:[--btn-edge-hover:inset_0_0_0_1px_#fff]!';
const SHARE_QUIET = 'cu:[--btn-h:34px]! cu:[--btn-ic:16px]! cu:[--btn-fg:var(--body)]! cu:[--btn-edge:inset_0_0_0_1px_rgba(45,18,4,.14)]!';
const SHARE_WRAP = 'cu:flex cu:items-center cu:gap-2';
const SHARE_NOTE = 'cu:[font:600_13px/1_var(--f)] cu:text-(--brand) cu:opacity-0 cu:[transition:opacity_.25s_var(--ease)] cu:data-[on]:opacity-100';

const svg = (d) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{d}</svg>
);
const CAL = svg(<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>);
const STAR = <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg>;
const FIVE = [0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents">{STAR}</span>);
const SHARE = svg(<><circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4" /></>);

export default function CourseFeeCard({ course, className = '', style }) {
  const now = course.modes?.find((m) => m.current);
  return (
    <aside className={`rv ${CARD} ${className}`} style={style} aria-label={P.card.fee} data-course-card>
      {course.photo?.src && (
        <div className={PHOTO_WRAP} data-course-photo>
          <figure className={PHOTO}>
            <div className={PHOTO_BOX}>
              {course.cover ? <Cover it={course.cover} /> : <img className={PHOTO_IMG} src={course.photo.src} alt={course.photo.alt} width={course.photo.width} height={course.photo.height} decoding="async" fetchPriority="high" />}
              <div className={ON_PHOTO}>
                <span className={SHARE_NOTE_ON} role="status" data-course-share-note>{''}</span>
                <Button variant="ghost" onDark size="sm" iconOnly iconStart={SHARE} shadow={false} className={SHARE_ON} ariaLabel={P.card.share} data-course-share={`/courses/${course.slug}`} data-copied={P.card.copied} />
              </div>
            </div>
          </figure>
        </div>
      )}
      {course.title && (
        <div className={SUM_WRAP} data-course-sum inert>
          <div className={SUM}>
            <div className={SUM_IN}>
              <div className={SUM_TXT}>
                <p className={SUM_T} lang={course.lang} aria-hidden="true">{course.title}</p>
                {course.rating && (
                  <p className={SUM_R}>
                    <a className={SUM_A} href="#reviews" data-local="">
                      <span className="cu:sr-only">{course.rating.sr}</span>
                      <b className={SUM_N} aria-hidden="true">{course.rating.value}</b>
                      <span className={SUM_STARS} aria-hidden="true">{FIVE}<span className={SUM_STARS_ON} style={{ width: `${(parseFloat(course.rating.value) / 5) * 100}%` }}>{FIVE}</span></span>
                      <span className={SUM_COUNT} aria-hidden="true">{course.rating.label}</span>
                    </a>
                  </p>
                )}
              </div>
              <span className={SUM_SHARE}>
                <span className={SUM_NOTE} role="status" data-course-share-note>{''}</span>
                <Button variant="ghost" size="sm" iconOnly iconStart={SHARE} shadow={false} className={SHARE_QUIET} ariaLabel={P.card.share} data-course-share={`/courses/${course.slug}`} data-copied={P.card.copied} />
              </span>
            </div>
          </div>
        </div>
      )}
      <div className={CARD_IN}>
        {!course.photo?.src && (
          <div className={CARD_HEAD}>
            <div className={SHARE_WRAP}>
              <span className={SHARE_NOTE} role="status" data-course-share-note>{''}</span>
              <Button variant="ghost" size="sm" iconOnly iconStart={SHARE} shadow={false} className={SHARE_QUIET} ariaLabel={P.card.share} data-course-share={`/courses/${course.slug}`} data-copied={P.card.copied} />
            </div>
          </div>
        )}
        {course.modes && (
          <>
            <p className={CHOOSE_K} id="courseChooseK">{P.card.choose}</p>
            <nav className={CHOOSE} aria-labelledby="courseChooseK">
              {course.modes.map((m) => (
                <a key={m.href} className={OPT} href={m.href} aria-current={m.current ? 'page' : undefined} data-course-mode="">{m.label}</a>
              ))}
            </nav>
            {now && <p className={OPT_INFO}>{[now.place, now.start && <b key="s">{now.start}</b>, now.time].filter(Boolean).map((x, i) => <span key={i}>{i > 0 && ' · '}{x}</span>)}</p>}
          </>
        )}
        {course.addon && course.price && (
          <>
            <p className={CHOOSE_K} id="coursePlanK">{P.card.addon.label}</p>
            <div className={PLANS} role="radiogroup" aria-labelledby="coursePlanK">
              {course.addon.map((o, i) => (
                <label key={o.id} className={PLAN}>
                  <input className="cu:sr-only" type="radio" name="coursePlan" value={o.id} defaultChecked={i === 0} />
                  <span className={PLAN_T}>{o.label}</span>
                  <b className={PLAN_FIG}>{o.fig}</b>
                  <span className={PLAN_NOTE}>{course.price.note}</span>
                </label>
              ))}
            </div>
          </>
        )}
        <div className={SUMMARY}>
          {course.price && !course.addon && (
            <p className={PRICE}><b className={PRICE_FIG}>{course.price.fig}</b><span className={PRICE_NOTE}>{course.price.note}</span></p>
          )}
          {!course.price && <p className={FEE_P}>{P.card.feeNote}</p>}
          {course.start && !course.modes && <p className={START}>{CAL}<span>{course.start.label}: {course.start.val}</span></p>}
          {course.facts.length > 0 && (
            <dl className={FACTS}>
              {course.facts.map((f) => (
                <div key={f.label} className="cu:contents">
                  <dt className={FACT_K}>{f.label}</dt>
                  <dd className={FACT_V}>{f.val}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className={BTNS}>
            <div className={CTA_ROW}>
              <Button href="/#contact" iconEnd="arrow" fullWidth shadow={false} data-talk="">{P.card.primary}</Button>
              <Button href="/#contact" variant="outline" fullWidth shadow={false} data-talk="">{P.card.secondary}</Button>
            </div>
            <p className={CALL}>{P.card.call} <a className={CALL_TEL} href={`tel:${PHONE.replace(/\D/g, '')}`}>{PHONE}</a><br />{P.card.mail} <a className={CALL_TEL} href={`mailto:${CENTRE.email}`}>{CENTRE.email}</a></p>
          </div>
        </div>
      </div>
    </aside>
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
    const on = scrollY > 8;
    if (on !== card.hasAttribute('data-scrolled')) card.toggleAttribute('data-scrolled', on);
    const folded = on && wide.matches;
    const sum = card.querySelector('[data-course-sum]');
    const photo = card.querySelector('[data-course-photo]');
    if (sum && sum.inert === folded) sum.inert = !folded;
    if (photo && photo.inert !== folded) photo.inert = folded;
  };
  sync();
  if (cardBound) return;
  cardBound = true;
  addEventListener('scroll', sync, { passive: true });
  wide.addEventListener('change', sync);
}
