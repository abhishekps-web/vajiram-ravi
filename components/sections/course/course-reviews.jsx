import Button from '@/components/ui/button';
import CarouselDots, { bindCarouselDots } from '@/components/ui/carousel-dots';
import ReviewForm, { initReviewForm } from '@/components/ui/review-form';
import ReviewsDialog, { initReviewsDialog, avatarBg } from '@/components/ui/reviews-dialog';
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
    <div id="reviews" className="rv cu:relative cu:mt-8 cu:py-12 cu:max-[640px]:mt-7 cu:max-[640px]:py-9 cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:inset-y-0 cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:bg-[#FDF1E4] cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <div className="cu:grid cu:grid-cols-[minmax(0,1fr)] cu:gap-7 cu:min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] cu:min-[901px]:gap-10">
        <div className="rv cu:grid cu:content-start cu:gap-4 cu:min-[901px]:self-start cu:min-[901px]:sticky cu:min-[901px]:top-[calc(var(--hdr-h)+var(--hdr-gap)+24px+var(--cbar-h,0px))]" style={{ '--d': '0.1s' }}>
          <h2 className="cu:m-0 cu:[font:500_clamp(26px,2.8vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:mb-3 cu:text-balance">{v.reviews.title[0]}<em className="cu:not-italic cu:text-(--ink)">{v.reviews.title[1]}</em>{v.reviews.title[2]}</h2>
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
                <span className="cu:relative cu:block cu:h-1.5 cu:rounded-full cu:bg-white cu:overflow-hidden" aria-hidden="true"><span className="cu:absolute cu:inset-y-0 cu:left-0 cu:rounded-full cu:bg-[#E8A317] cu:origin-left cu:[transition:transform_.9s_cubic-bezier(.22,1,.36,1)_.3s] cu:[transform:scaleX(0)] cu:[.in_&]:[transform:scaleX(1)] cu:motion-reduce:transition-none" style={{ width: `${pc}%` }}></span></span>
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
              <li key={name} className="rv cu:max-[640px]:shrink-0 cu:max-[640px]:basis-full cu:max-[640px]:snap-start cu:flex cu:flex-col cu:gap-3 cu:p-5 cu:rounded-xl cu:bg-white cu:border cu:border-solid cu:border-[#E9E1D6] cu:shadow-[0_1px_2px_rgba(45,18,4,.06)]" style={{ '--d': `${0.14 + i * 0.06}s` }}>
                <header className="cu:flex cu:items-center cu:gap-3">
                  <span className="cu:grid cu:place-items-center cu:shrink-0 cu:size-10 cu:rounded-full cu:[font:600_17px/1_var(--f)] cu:text-white" style={{ background: avatarBg(name) }} aria-hidden="true">{name.charAt(0)}</span>
                  <p className="cu:grid cu:m-0 cu:min-w-0">
                    <b className="cu:[font:600_17px/1.3_var(--f)] cu:text-(--ink)">{name}</b>
                    <em className="cu:not-italic cu:[font:400_14px/1.3_var(--f)] cu:text-[#6B6158]">{P.reviewsBatch(mode, y)}</em>
                  </p>
                </header>
                <span className="cu:flex cu:items-center cu:gap-2 cu:[font:500_12.5px/1.5_var(--f)] cu:tabular-nums cu:text-[#6B6158]">{rvStars(n, P.reviewsStars(n))}<span aria-hidden="true">{n.toFixed(1)}</span></span>
                <blockquote className="cu:m-0 cu:flex-1 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{t}</blockquote>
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
