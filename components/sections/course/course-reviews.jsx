import Button from '@/components/ui/button';
import ReviewForm, { initReviewForm } from '@/components/ui/review-form';
import ReviewsDialog, { initReviewsDialog } from '@/components/ui/reviews-dialog';
import { REVIEWS_DIALOG } from '@/lib/data/course-reviews';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import { BOX, BOX_H, ANCHOR, FIVE, d } from './shared';

const RV = 'cu:grid cu:gap-7 cu:mt-7 cu:min-[901px]:grid-cols-[200px_minmax(0,1fr)]';
const RV_SUM = 'cu:grid cu:content-start cu:gap-4';
const RV_SCORE = 'cu:grid cu:grid-cols-[auto_1fr] cu:items-center cu:gap-x-3 cu:gap-y-0.5 cu:m-0 cu:pb-4 cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.1)]';
const RV_N = 'cu:row-span-2 cu:[font:500_52px/.9_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.02em] cu:text-(--ink)';
const RV_STARS = 'cu:relative cu:inline-flex cu:w-max cu:text-[#EADBC4] cu:[&_svg]:size-[15px]';
const RV_STARS_ON = 'cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#E8A317] cu:[&_svg]:size-[15px] cu:[&_svg]:shrink-0';
const RV_COUNT = 'cu:[font:400_14px/1.3_var(--f)] cu:text-[#6B6158]';
const RV_BARS = 'cu:grid cu:gap-1.5 cu:m-0 cu:p-0 cu:list-none cu:max-[900px]:max-w-[360px]';
const RV_BAR = 'cu:grid cu:grid-cols-[30px_minmax(0,1fr)_34px] cu:items-center cu:gap-2 cu:[font:500_12.5px/1.5_var(--f)] cu:text-[#6B6158]';
const RV_TRACK = 'cu:relative cu:block cu:h-1.5 cu:rounded-full cu:bg-[#F1E4D2] cu:overflow-hidden';
const RV_FILL = 'cu:absolute cu:inset-y-0 cu:left-0 cu:rounded-full cu:bg-[#E8A317] cu:origin-left cu:[transition:transform_.9s_cubic-bezier(.22,1,.36,1)_.3s] cu:[transform:scaleX(0)] cu:[.in_&]:[transform:scaleX(1)] cu:motion-reduce:transition-none';
const RV_LINK = 'cu:p-0 cu:border-0 cu:bg-transparent cu:text-left cu:cursor-pointer cu:underline cu:decoration-[rgba(107,97,88,.4)] cu:underline-offset-2 cu:[transition:color_.2s_var(--ease)] cu:hover:text-(--brand) cu:hover:decoration-current';
const RV_BAR_BTN = 'cu:w-full cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:text-left cu:rounded-sm cu:[transition:color_.2s_var(--ease)] cu:fine:hover:text-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
const RV_MORE = 'cu:flex cu:justify-center cu:mt-6';
const RV_LIST = 'cu:grid cu:gap-5 cu:m-0 cu:p-0 cu:list-none cu:min-[640px]:grid-cols-2';
const RV_CARD = [
  'cu:group cu:flex cu:flex-col cu:gap-3 cu:pt-[22px] cu:px-[22px] cu:pb-[18px] cu:rounded-lg cu:bg-white cu:border cu:border-solid cu:border-[#EADBC4]',
  'cu:[transition:translate_.35s_cubic-bezier(.22,1,.36,1),border-color_.3s_var(--ease),box-shadow_.35s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:[translate:0_-4px] cu:fine:hover:border-[rgba(194,65,12,.4)] cu:fine:hover:shadow-[0_16px_30px_-22px_rgba(122,42,10,.45)]',
].join(' ');
const RV_T = 'cu:m-0 cu:flex-1 cu:[font:400_15px/1.55_var(--f-title,Newsreader,Georgia,serif)] cu:text-[#4A4038] cu:text-pretty';
const RV_Q = 'cu:inline-block cu:mr-1 cu:align-[-.42em] cu:[font:400_44px/0_var(--f-title,Newsreader,Georgia,serif)] cu:text-[rgba(194,65,12,.45)]';
const RV_BY = 'cu:flex cu:items-center cu:gap-3 cu:m-0 cu:pt-3 cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4]';
const RV_ADD = 'cu:grid cu:justify-items-start cu:gap-3 cu:pt-4 cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4]';
const RV_ADD_T = 'cu:m-0 cu:[font:400_15px/1.55_var(--f)] cu:text-(--body) cu:[&_b]:font-semibold cu:[&_b]:text-(--ink)';
const RV_NAME = 'cu:[font:600_15px/1.35_var(--f)] cu:text-(--ink)';
const RV_META = 'cu:[font:400_14px/1.45_var(--f)] cu:text-[#6B6158]';
const rvStars = (n, label) => (
  <span className={RV_STARS} role="img" aria-label={label}>
    {FIVE}
    <span className={RV_STARS_ON} style={{ width: `${(n / 5) * 100}%` }}>{FIVE}</span>
  </span>
);

export default function CourseReviews({ v }) {
  if (!v.reviews || !v.rating) return null;
  return (
    <div id="reviews" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
      <h2 className={BOX_H}>{v.reviews.title[0]}<em className="cu:not-italic cu:text-(--brand)">{v.reviews.title[1]}</em>{v.reviews.title[2]}</h2>
      <div className={RV}>
        <div className={`rv ${RV_SUM}`} style={d(0.1)}>
          <p className={RV_SCORE}>
            <span className="cu:sr-only">{v.rating.sr}</span>
            <b className={RV_N} aria-hidden="true">{v.rating.value}</b>
            <span aria-hidden="true" className="cu:contents">{rvStars(parseFloat(v.rating.value))}</span>
            <button type="button" className={`${RV_COUNT} ${RV_LINK}`} aria-hidden="true" tabIndex={-1} data-reviews-open="">{P.reviewsCount(v.rating.count)}</button>
          </p>
          <ul className={RV_BARS}>
            {v.reviews.bars.map(([n, pc]) => (
              <li key={n}>
                <button type="button" className={`${RV_BAR} ${RV_BAR_BTN}`} data-reviews-open="" data-star={n}>
                <span className="cu:sr-only">{P.reviewsBar(n, pc)}</span>
                <span aria-hidden="true">{n} ★</span>
                <span className={RV_TRACK} aria-hidden="true"><span className={RV_FILL} style={{ width: `${pc}%` }}></span></span>
                <span className="cu:text-right" aria-hidden="true">{pc}%</span>
                </button>
              </li>
            ))}
          </ul>
          <div className={`rv ${RV_ADD}`} style={d(0.2)}>
            <p className={RV_ADD_T}><b>{P.review.lead}</b> {P.review.prompt}</p>
            <Button size="sm" iconEnd="arrow" shadow={false} data-review-open="">{P.review.open}</Button>
          </div>
        </div>
        <ul className={RV_LIST}>
          {v.reviews.items.map(([n, t, name, mode, y], i) => (
            <li key={name} className={`rv ${RV_CARD}`} style={d(0.14 + i * 0.06)}>
              {rvStars(n, P.reviewsStars(n))}
              <p className={RV_T}><span className={RV_Q} aria-hidden="true">“</span>{t}</p>
              <div className={RV_BY}>
                <p className="cu:grid cu:gap-0.5 cu:m-0"><b className={RV_NAME}>{name}</b><span className={RV_META}>{P.reviewsBatch(mode, y)}</span></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {v.reviews.all.length > v.reviews.items.length && (
        <div className={`rv ${RV_MORE}`} style={d(0.2)}>
          <Button variant="outline" size="sm" shadow={false} data-reviews-open="">{REVIEWS_DIALOG.open(v.reviews.all.length)}</Button>
        </div>
      )}
      <ReviewsDialog reviews={v.reviews.all} rating={{ value: v.rating.value, sr: v.rating.sr, label: P.reviewsCount(v.rating.count) }} />
      <ReviewForm course={v.title} />
    </div>
  );
}

export { initReviewForm, initReviewsDialog };
