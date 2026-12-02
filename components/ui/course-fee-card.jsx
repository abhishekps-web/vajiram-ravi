import Button from '@/components/ui/button';
import Tabs, { initTabs } from '@/components/ui/tabs';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import '@/app/tailwind-sections.css';

const CARD = [
  'cu:relative cu:z-1 cu:overflow-hidden cu:rounded-(--r-box,16px) cu:bg-white',
  'cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:shadow-[0_30px_60px_-30px_rgba(60,25,5,.45)]',
].join(' ');
const PHOTO_WRAP = 'cu:grid cu:grid-rows-[1fr] cu:min-[1101px]:[transition:grid-template-rows_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:min-[1101px]:in-data-[scrolled]:grid-rows-[0fr]';
const PHOTO = 'cu:group cu:relative cu:block cu:min-h-0 cu:overflow-hidden cu:m-0';
const PHOTO_BOX = 'cu:relative cu:block cu:aspect-[16/10] cu:overflow-hidden cu:bg-[#6A2408] cu:origin-top cu:min-[1101px]:[transition:opacity_.45s_var(--ease),transform_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:min-[1101px]:in-data-[scrolled]:opacity-0 cu:min-[1101px]:in-data-[scrolled]:[transform:scale(.96)]';
const PHOTO_IMG = 'cu:block cu:size-full cu:object-cover cu:[transition:transform_.7s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.05)]';
const SUM_WRAP = 'cu:hidden cu:min-[1101px]:grid cu:grid-rows-[0fr] cu:[transition:grid-template-rows_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:in-data-[scrolled]:grid-rows-[1fr]';
const SUM = 'cu:min-h-0 cu:overflow-hidden';
const SUM_IN = 'cu:flex cu:items-center cu:gap-3.5 cu:px-6 cu:pt-5 cu:pb-4 cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:opacity-0 cu:[transform:translateY(-6px)] cu:[transition:opacity_.4s_var(--ease),transform_.5s_var(--ease)] cu:motion-reduce:transition-none cu:in-data-[scrolled]:opacity-100 cu:in-data-[scrolled]:[transform:none]';
const SUM_PIC = 'cu:block cu:shrink-0 cu:w-[88px] cu:aspect-[16/10] cu:rounded-lg cu:object-cover cu:bg-[#6A2408]';
const SUM_SHARE = 'cu:relative cu:shrink-0 cu:self-start';
const SUM_NOTE = 'cu:absolute cu:right-full cu:top-1/2 cu:mr-2 cu:-translate-y-1/2 cu:whitespace-nowrap cu:px-2.5 cu:py-1 cu:rounded-full cu:bg-white cu:shadow-[0_6px_16px_-8px_rgba(60,25,5,.35)] cu:[font:600_12.5px/1_var(--f)] cu:text-(--brand) cu:pointer-events-none cu:opacity-0 cu:[transition:opacity_.25s_var(--ease)] cu:data-[on]:opacity-100';
const SUM_TXT = 'cu:min-w-0 cu:flex-1';
const SUM_T = 'cu:m-0 cu:[font:700_15px/1.3_var(--f)] cu:text-(--ink) cu:line-clamp-2';
const SUM_R = 'cu:flex cu:flex-wrap cu:items-center cu:gap-x-1.5 cu:gap-y-0.5 cu:mt-1.5 cu:mb-0 cu:[font:500_13px/1.3_var(--f)] cu:text-(--body)';
const SUM_N = 'cu:[font:700_13.5px/1_var(--f)] cu:text-[#B4690E]';
const SUM_STARS = 'cu:relative cu:inline-flex cu:text-[rgba(45,18,4,.16)] cu:[&_svg]:size-[13px]';
const SUM_STARS_ON = 'cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#B4690E] cu:[&_svg]:size-[13px] cu:[&_svg]:shrink-0';
const CARD_IN = 'cu:px-6 cu:pt-6 cu:pb-6 cu:max-[640px]:px-5';
const FEE_H = 'cu:m-0 cu:[font:700_13px/1.3_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-(--brand)';
const FEE_P = 'cu:mt-2 cu:mb-0 cu:[font:400_15px/1.55_var(--f)] cu:text-(--body)';
const PRICE = 'cu:flex cu:items-baseline cu:flex-wrap cu:gap-x-2 cu:mt-4 cu:mb-0';
const PRICE_FIG = 'cu:[font:700_34px/1.1_var(--f)] cu:tracking-[-.01em] cu:text-(--ink)';
const PRICE_NOTE = 'cu:[font:500_14px/1.3_var(--f)] cu:text-(--body)';
const START = 'cu:inline-flex cu:items-center cu:gap-2 cu:mt-3 cu:mb-0 cu:px-3 cu:py-1.5 cu:rounded-full cu:bg-[#FDEBDD] cu:text-[#7A2A0A] cu:[font:600_13.5px/1.2_var(--f)] cu:[&_svg]:size-4';
const FACTS = 'cu:grid cu:grid-cols-[auto_minmax(0,1fr)] cu:gap-x-4 cu:gap-y-2.5 cu:mt-5 cu:mb-0 cu:[font:400_14.5px/1.45_var(--f)]';
const FACT_K = 'cu:text-(--body)';
const FACT_V = 'cu:m-0 cu:font-semibold cu:text-(--ink) cu:text-right';
const CHOOSE_K = 'cu:mt-4 cu:first:mt-0 cu:mb-0 cu:[font:600_13px/1.3_var(--f)] cu:text-(--body)';
const CHOOSE = 'cu:grid cu:grid-cols-2 cu:gap-2 cu:mt-2.5';
const OPT = [
  'cu:group/opt cu:relative cu:flex cu:flex-col cu:gap-1 cu:py-3 cu:pl-3.5 cu:pr-9 cu:rounded-xl cu:no-underline cu:bg-white cu:border-[1.5px] cu:border-solid cu:border-[rgba(45,18,4,.14)]',
  'cu:[transition:border-color_.3s_var(--ease),background-color_.3s_var(--ease),translate_.35s_var(--ease),box-shadow_.35s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:border-(--brand) cu:fine:hover:bg-[#FFF9F4] cu:fine:hover:-translate-y-0.5 cu:fine:hover:shadow-[0_12px_22px_-14px_rgba(194,65,12,.45)]',
  'cu:aria-[current=page]:border-(--brand) cu:aria-[current=page]:bg-[#FFF4EC] cu:aria-[current=page]:cursor-default cu:fine:aria-[current=page]:hover:translate-y-0 cu:fine:aria-[current=page]:hover:shadow-none cu:fine:aria-[current=page]:hover:bg-[#FFF4EC]',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const OPT_DOT = "cu:absolute cu:right-3 cu:top-[14px] cu:size-4 cu:rounded-full cu:border-[1.5px] cu:border-solid cu:border-[rgba(45,18,4,.3)] cu:bg-white cu:[transition:border-color_.3s_var(--ease),box-shadow_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover/opt:border-(--brand) cu:fine:group-hover/opt:shadow-[inset_0_0_0_3px_#fff,inset_0_0_0_8px_rgba(194,65,12,.25)] cu:group-aria-[current=page]/opt:border-(--brand) cu:group-aria-[current=page]/opt:shadow-[inset_0_0_0_3px_#fff,inset_0_0_0_8px_var(--brand)]";
const OPT_T = 'cu:[font:700_14.5px/1.3_var(--f)] cu:text-(--ink)';
const OPT_S = 'cu:flex cu:flex-col cu:[font:400_12.5px/1.45_var(--f)] cu:text-(--body)';
const BTNS = 'cu:flex cu:flex-col cu:gap-3 cu:mt-6';
const CARD_HEAD = 'cu:flex cu:items-center cu:justify-between cu:gap-3 cu:-mt-2 cu:-mr-2';
const ON_PHOTO = 'cu:absolute cu:inset-x-0 cu:bottom-0 cu:flex cu:items-center cu:justify-between cu:gap-3 cu:px-4 cu:pt-12 cu:pb-3 cu:bg-[linear-gradient(rgba(43,18,6,0),rgba(43,18,6,.78))]';
const FEE_H_ON = 'cu:m-0 cu:[font:700_13px/1.3_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-white cu:[text-shadow:0_1px_8px_rgba(0,0,0,.35)]';
const SHARE_NOTE_ON = 'cu:px-2.5 cu:py-1 cu:rounded-full cu:bg-white cu:[font:600_12.5px/1_var(--f)] cu:text-(--brand) cu:opacity-0 cu:[transition:opacity_.25s_var(--ease)] cu:data-[on]:opacity-100';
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
  return (
    <aside className={`rv ${CARD} ${className}`} style={style} aria-label={P.card.fee} data-course-card>
      {course.photo?.src && (
        <div className={PHOTO_WRAP} data-course-photo>
          <figure className={PHOTO}>
            <div className={PHOTO_BOX}>
              <img className={PHOTO_IMG} src={course.photo.src} alt={course.photo.alt} width={course.photo.width} height={course.photo.height} decoding="async" fetchPriority="high" />
              <div className={ON_PHOTO}>
                <h2 className={FEE_H_ON}>{P.card.fee}</h2>
                <span className={SHARE_WRAP}>
                  <span className={SHARE_NOTE_ON} role="status" data-course-share-note>{''}</span>
                  <Button variant="white" size="sm" iconOnly iconStart={SHARE} shadow={false} ariaLabel={P.card.share} data-course-share={`/courses/${course.slug}`} data-copied={P.card.copied} />
                </span>
              </div>
            </div>
          </figure>
        </div>
      )}
      {course.title && (
        <div className={SUM_WRAP} data-course-sum inert>
          <div className={SUM}>
            <div className={SUM_IN}>
              {course.photo?.src && <img className={SUM_PIC} src={course.photo.src} alt="" width="88" height="55" loading="lazy" decoding="async" />}
              <div className={SUM_TXT} aria-hidden="true">
                <p className={SUM_T} lang={course.lang}>{course.title}</p>
                {course.rating && (
                  <p className={SUM_R}>
                    <b className={SUM_N}>{course.rating.value}</b>
                    <span className={SUM_STARS}>{FIVE}<span className={SUM_STARS_ON} style={{ width: `${(parseFloat(course.rating.value) / 5) * 100}%` }}>{FIVE}</span></span>
                    <span className="cu:whitespace-nowrap">{course.rating.label}</span>
                  </p>
                )}
              </div>
              <span className={SUM_SHARE}>
                <span className={SUM_NOTE} role="status" data-course-share-note>{''}</span>
                <Button variant="ghost" size="sm" iconOnly iconStart={SHARE} shadow={false} ariaLabel={P.card.share} data-course-share={`/courses/${course.slug}`} data-copied={P.card.copied} />
              </span>
            </div>
          </div>
        </div>
      )}
      <div className={CARD_IN}>
        {!course.photo?.src && (
          <div className={CARD_HEAD}>
            <h2 className={FEE_H}>{P.card.fee}</h2>
            <div className={SHARE_WRAP}>
              <span className={SHARE_NOTE} role="status" data-course-share-note>{''}</span>
              <Button variant="ghost" size="sm" iconOnly iconStart={SHARE} ariaLabel={P.card.share} data-course-share={`/courses/${course.slug}`} data-copied={P.card.copied} />
            </div>
          </div>
        )}
        {course.modes && (
          <>
            <p className={CHOOSE_K} id="courseChooseK">{P.card.choose}</p>
            <nav className={CHOOSE} aria-labelledby="courseChooseK">
              {course.modes.map((m) => (
                <a key={m.href} className={OPT} href={m.href} aria-current={m.current ? 'page' : undefined} data-course-mode="">
                  <span className={OPT_DOT} aria-hidden="true"></span>
                  <span className={OPT_T}>{m.label}</span>
                  <span className={OPT_S}>{[m.place, m.start, m.time].filter(Boolean).map((x) => <span key={x}>{x}</span>)}</span>
                </a>
              ))}
            </nav>
          </>
        )}
        {course.addon && course.price && (
          <Tabs
            variant="fill"
            className="cu:mt-3"
            label={P.card.addon.label}
            controls="courseFig"
            items={course.addon.map((o) => ({ id: o.id, label: o.label }))}
            data-course-addon=""
            data-figs={JSON.stringify(Object.fromEntries(course.addon.map((o) => [o.id, o.fig])))}
          />
        )}
        {course.price ? (
          <p className={PRICE}><b className={PRICE_FIG} id="courseFig" data-course-fig aria-live="polite">{course.price.fig}</b><span className={PRICE_NOTE}>{course.price.note}</span></p>
        ) : (
          <p className={FEE_P}>{P.card.feeNote}</p>
        )}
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
          <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="">{P.card.primary}</Button>
          <Button href="/#contact" variant="outline" fullWidth data-talk="">{P.card.secondary}</Button>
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

export function initCourseAddon() {
  const bar = document.querySelector('[data-course-addon]');
  const fig = document.querySelector('[data-course-fig]');
  if (!bar || !fig) return;
  const figs = JSON.parse(bar.dataset.figs || '{}');
  initTabs(bar, { onSelect: (id) => { if (figs[id]) fig.textContent = figs[id]; } });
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
