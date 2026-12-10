import Button from '@/components/ui/button';
import CarouselDots, { bindCarouselDots } from '@/components/ui/carousel-dots';
import ReviewForm, { initReviewForm } from '@/components/ui/review-form';
import ReviewsDialog, { initReviewsDialog } from '@/components/ui/reviews-dialog';
import { REVIEWS_DIALOG } from '@/lib/data/course-reviews';
import { COURSE_PAGE as P } from '@/lib/data/course-details';

const rvStars = (n, label) => (
  <span className="cu:relative cu:inline-flex cu:w-max cu:text-[#EADBC4] cu:[&_svg]:size-[15px]" role="img" aria-label={label}>
    {[0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg></span>)}
    <span className="cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#E8A317] cu:[&_svg]:size-[15px] cu:[&_svg]:shrink-0" style={{ width: `${(n / 5) * 100}%` }}>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg></span>)}</span>
  </span>
);

export default function CourseReviews({ v }) {
  if (!v.reviews || !v.rating) return null;
  return (
    <div id="reviews" className="rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <div className="cu:grid cu:grid-cols-[minmax(0,1fr)] cu:gap-7 cu:min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] cu:min-[901px]:gap-10">
        <div className="rv cu:grid cu:content-start cu:gap-4 cu:min-[901px]:self-start cu:min-[901px]:sticky cu:min-[901px]:top-[calc(var(--hdr-h)+var(--hdr-gap)+24px+var(--cbar-h,0px))]" style={{ '--d': '0.1s' }}>
          <h2 className="cu:m-0 cu:[font:500_clamp(26px,2.8vw,40px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:mb-3 cu:text-balance">{v.reviews.title[0]}<em className="cu:not-italic cu:text-(--ink)">{v.reviews.title[1]}</em>{v.reviews.title[2]}</h2>
          <p className="cu:grid cu:grid-cols-[auto_1fr] cu:items-center cu:gap-x-3 cu:gap-y-0.5 cu:m-0 cu:pb-4 cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.1)]">
            <span className="cu:sr-only">{v.rating.sr}</span>
            <b className="cu:row-span-2 cu:[font:500_52px/.9_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.02em] cu:text-(--ink)" aria-hidden="true">{v.rating.value}</b>
            <span aria-hidden="true" className="cu:contents">{rvStars(parseFloat(v.rating.value))}</span>
            <button type="button" className="cu:[font:400_14px/1.3_var(--f)] cu:text-[#6B6158] cu:p-0 cu:border-0 cu:bg-transparent cu:text-left cu:cursor-pointer cu:underline cu:decoration-[rgba(107,97,88,.4)] cu:underline-offset-2 cu:[transition:color_.2s_var(--ease)] cu:hover:text-(--brand) cu:hover:decoration-current" aria-hidden="true" tabIndex={-1} data-reviews-open="">{P.reviewsCount(v.rating.count)}</button>
          </p>
          <ul className="cu:grid cu:gap-1.5 cu:m-0 cu:p-0 cu:list-none cu:max-[900px]:max-w-[360px]">
            {v.reviews.bars.map(([n, pc]) => (
              <li key={n}>
                <button type="button" className="cu:grid cu:grid-cols-[30px_minmax(0,1fr)_34px] cu:items-center cu:gap-2 cu:[font:500_12.5px/1.5_var(--f)] cu:text-[#6B6158] cu:w-full cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:text-left cu:rounded-sm cu:[transition:color_.2s_var(--ease)] cu:fine:hover:text-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)" data-reviews-open="" data-star={n}>
                <span className="cu:sr-only">{P.reviewsBar(n, pc)}</span>
                <span aria-hidden="true">{n} ★</span>
                <span className="cu:relative cu:block cu:h-1.5 cu:rounded-full cu:bg-[#F1E4D2] cu:overflow-hidden" aria-hidden="true"><span className="cu:absolute cu:inset-y-0 cu:left-0 cu:rounded-full cu:bg-[#E8A317] cu:origin-left cu:[transition:transform_.9s_cubic-bezier(.22,1,.36,1)_.3s] cu:[transform:scaleX(0)] cu:[.in_&]:[transform:scaleX(1)] cu:motion-reduce:transition-none" style={{ width: `${pc}%` }}></span></span>
                <span className="cu:text-right" aria-hidden="true">{pc}%</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="rv cu:grid cu:justify-items-start cu:gap-3 cu:pt-4 cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4]" style={{ '--d': '0.2s' }}>
            <p className="cu:m-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:[&_b]:font-semibold cu:[&_b]:text-(--ink)"><b>{P.review.lead}</b> {P.review.prompt}</p>
            <Button size="sm" iconEnd="arrow" shadow={false} data-review-open="">{P.review.open}</Button>
          </div>
        </div>
        <div className="cu:min-w-0">
          <ul className="cu:grid cu:gap-4 cu:m-0 cu:p-0 cu:list-none cu:max-[640px]:flex cu:max-[640px]:-mr-(--px) cu:max-[640px]:pr-(--px) cu:max-[640px]:overflow-x-auto cu:max-[640px]:overflow-y-hidden cu:max-[640px]:overscroll-x-contain cu:max-[640px]:snap-x cu:max-[640px]:snap-mandatory cu:max-[640px]:[scrollbar-width:none] cu:max-[640px]:[&::-webkit-scrollbar]:hidden" data-reviews-track data-lenis-prevent-horizontal="">
            {v.reviews.items.map(([n, t, name, mode, y], i) => (
              <li key={name} className="rv cu:max-[640px]:shrink-0 cu:max-[640px]:basis-full cu:max-[640px]:snap-start cu:flex cu:flex-col cu:gap-2 cu:pt-[18px] cu:px-[28px] cu:pb-[14px] cu:max-[640px]:px-5 cu:rounded-(--r-card) cu:paper-card cu:text-[#1B2A52] cu:[transition:transform_.5s_var(--ease)] cu:motion-reduce:transition-none cu:fine:hover:[transform:translateY(-6px)_rotate(-.8deg)_scale(1.02)]" style={{ '--d': `${0.14 + i * 0.06}s` }}>
                <span className="cu:flex cu:items-center cu:gap-2 cu:[font:700_14.5px/1_var(--f)] cu:tabular-nums cu:text-[#1B2A52]"><span aria-hidden="true">{n.toFixed(1)}</span>{rvStars(n, P.reviewsStars(n))}</span>
                <blockquote className='cu:m-0 cu:flex-1 cu:[font:500_22px/26px_Caveat,"Segoe_Script",cursive] cu:text-[#1B2A52] cu:text-pretty cu:max-[460px]:text-[19px] cu:max-[460px]:leading-[23px]'>{t}</blockquote>
                <footer className="cu:pt-[6px] cu:[border-top:1px_solid_rgba(27,42,82,.25)]">
                  <p className="cu:grid cu:m-0">
                    <b className='cu:[font:600_15.5px/1.35_var(--f)] cu:text-[#1B2A52]'>{name}</b>
                    <em className='cu:not-italic cu:[font:400_14px/1.45_var(--f)] cu:text-[rgba(27,42,82,.75)]'>{P.reviewsBatch(mode, y)}</em>
                  </p>
                </footer>
              </li>
            ))}
          </ul>
          <div className="cu:hidden cu:max-[640px]:flex cu:justify-center cu:mt-4" data-reviews-dots>
            <CarouselDots tone="light" label={P.reviewsDots} labels={Array.from({ length: Math.min(v.reviews.items.length, 7) }, (_, k) => P.reviewsDot(k + 1, Math.min(v.reviews.items.length, 7)))} active={0} />
          </div>
          {v.reviews.all.length > v.reviews.items.length && (
            <div className="rv cu:flex cu:justify-center cu:mt-6" style={{ '--d': '0.2s' }}>
              <Button variant="outline" size="sm" shadow={false} data-reviews-open="">{REVIEWS_DIALOG.open(v.reviews.all.length)}</Button>
            </div>
          )}
        </div>
      </div>
      <ReviewsDialog reviews={v.reviews.all} rating={{ value: v.rating.value, sr: v.rating.sr, label: P.reviewsCount(v.rating.count) }} />
      <ReviewForm course={v.title} />
    </div>
  );
}

export { initReviewForm, initReviewsDialog };

export function initCourseReviewsRail() {
  const track = document.querySelector('[data-reviews-track]');
  if (!track || track.dataset.bound) return;
  track.dataset.bound = '';
  const sync = bindCarouselDots(track, document.querySelector('[data-reviews-dots] > [role="group"]'), P.reviewsDot);
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  addEventListener('resize', sync, { passive: true });
  sync();
}
