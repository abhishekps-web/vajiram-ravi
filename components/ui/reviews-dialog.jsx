import Button from '@/components/ui/button';
import { REVIEWS_DIALOG as R } from '@/lib/data/course-reviews';
import { bindModal, delegateOpen } from '@/components/ui/modal';
import '@/app/tailwind-sections.css';

const DIALOG = [
  'cu:w-[min(760px,calc(100vw-32px))] cu:max-w-none cu:h-[min(820px,calc(100dvh-32px))] cu:m-auto cu:p-0 cu:border-0 cu:rounded-[12px] cu:bg-[#FFFAF3] cu:text-(--ink) cu:overflow-hidden cu:outline-none',
  'cu:open:flex cu:open:flex-col cu:[box-shadow:0_30px_50px_-28px_rgba(60,15,0,.6)] cu:backdrop:bg-[rgba(26,10,2,.42)] cu:backdrop:backdrop-blur-[6px]',
].join(' ');
const HEAD = 'cu:shrink-0 cu:px-7 cu:pt-6 cu:pb-4 cu:bg-white cu:border-0 cu:border-b cu:border-solid cu:border-[#EFE3D2] cu:max-[560px]:px-5';
const TOP = 'cu:flex cu:items-start cu:justify-between cu:gap-4';
const TITLE = 'cu:m-0 cu:[font:500_26px/1.2_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.01em] cu:text-(--ink)';
const SCORE = 'cu:flex cu:items-center cu:gap-2 cu:mt-1.5 cu:mb-0 cu:[font:400_14px/1.3_var(--f)] cu:text-[#6B6158] cu:[&_b]:[font:600_15px/1_var(--f)] cu:[&_b]:text-(--ink)';
const BARS = 'cu:flex cu:flex-wrap cu:items-center cu:gap-x-5 cu:gap-y-2.5 cu:mt-4 cu:max-[560px]:flex-col cu:max-[560px]:items-stretch cu:max-[560px]:gap-y-2';
const GROUP = 'cu:flex cu:flex-wrap cu:items-center cu:gap-1.5 cu:max-[560px]:flex-nowrap cu:max-[560px]:overflow-x-auto cu:max-[560px]:overflow-y-hidden cu:max-[560px]:-mx-5 cu:max-[560px]:px-5 cu:max-[560px]:[scrollbar-width:none] cu:max-[560px]:[&::-webkit-scrollbar]:hidden cu:max-[560px]:[&>*]:shrink-0 cu:max-[560px]:whitespace-nowrap';
const GROUP_K = 'cu:mr-1 cu:[font:700_11.5px/1.2_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#7A6A58]';
const CHIP = [
  'cu:inline-flex cu:items-center cu:gap-1 cu:h-8 cu:px-3 cu:rounded-full cu:border cu:border-solid cu:border-[#E3D3BD] cu:bg-white cu:cursor-pointer',
  'cu:[font:500_13.5px/1_var(--f)] cu:text-(--body) cu:[transition:background-color_.2s_var(--ease),border-color_.2s_var(--ease),color_.2s_var(--ease)]',
  'cu:fine:hover:border-[rgba(194,65,12,.45)] cu:fine:hover:text-(--ink) cu:aria-pressed:bg-(--brand) cu:aria-pressed:border-(--brand) cu:aria-pressed:text-white',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:disabled:opacity-40 cu:disabled:cursor-default',
].join(' ');
const CHIP_N = 'cu:opacity-70 cu:[font:400_12.5px/1_var(--f)]';
const LIST = 'cu:grid cu:gap-3 cu:m-0 cu:px-7 cu:py-5 cu:list-none cu:overflow-y-auto cu:overscroll-contain cu:flex-1 cu:min-h-0 cu:max-[560px]:px-5';
const CARD = 'cu:flex cu:flex-col cu:gap-3 cu:p-5 cu:rounded-xl cu:bg-white cu:border cu:border-solid cu:border-[#E9E1D6] cu:shadow-[0_1px_2px_rgba(45,18,4,.06)] cu:[&[hidden]]:hidden';
const CARD_HEAD = 'cu:flex cu:items-center cu:gap-3';
const AVATAR_DISC = 'cu:grid cu:place-items-center cu:shrink-0 cu:size-10 cu:rounded-full cu:[font:600_17px/1_var(--f)] cu:text-white';
export const AVATAR = ['#C2410C', '#0F766E', '#6D28D9', '#1D4ED8', '#B45309', '#BE185D', '#15803D'];
export const avatarBg = (name) => AVATAR[[...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % AVATAR.length];
const STARS = 'cu:flex cu:gap-0.5 cu:text-[#E8A317] cu:[&_svg]:size-[14px] cu:[&_.off]:text-[#EADBC4]';
const TEXT = 'cu:m-0 cu:flex-1 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty';
const NAME = 'cu:[font:600_17px/1.3_var(--f)] cu:text-(--ink)';
const BATCH = 'cu:not-italic cu:[font:400_14px/1.3_var(--f)] cu:text-[#6B6158]';
const RATE = 'cu:flex cu:items-center cu:gap-2 cu:[font:500_12.5px/1.5_var(--f)] cu:tabular-nums cu:text-[#6B6158]';
const EMPTY = 'cu:m-0 cu:px-7 cu:py-10 cu:text-center cu:[font:400_15px/1.5_var(--f)] cu:text-(--body)';
const FOOT = 'cu:shrink-0 cu:flex cu:items-center cu:justify-between cu:gap-4 cu:px-7 cu:py-4 cu:bg-white cu:border-0 cu:border-t cu:border-solid cu:border-[#EFE3D2] cu:max-[560px]:px-5';
const SHOWN = 'cu:m-0 cu:whitespace-nowrap cu:[font:400_14px/1.3_var(--f)] cu:text-(--body)';

const STAR = <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg>;
const stars = (n) => [1, 2, 3, 4, 5].map((i) => <span key={i} className={i <= n ? undefined : 'off'}>{STAR}</span>);

export default function ReviewsDialog({ reviews, rating }) {
  const counts = [5, 4, 3, 2, 1].map((n) => [n, reviews.filter((r) => r[0] === n).length]);
  return (
    <dialog className={DIALOG} id="reviewsDlg" tabIndex={-1} aria-labelledby="rvdH" data-lenis-prevent="">
      <div className={HEAD}>
        <div className={TOP}>
          <div>
            <h2 className={TITLE} id="rvdH">{R.title}</h2>
            {rating && <p className={SCORE}><b>{rating.value}</b><span className={STARS} aria-hidden="true">{stars(Math.round(parseFloat(rating.value)))}</span><span className="cu:sr-only">{rating.sr}</span><span aria-hidden="true">{rating.label}</span></p>}
          </div>
          <Button variant="outline" size="xs" iconOnly iconStart="close" label={R.close} shadow={false} data-reviews-close="" />
        </div>
        <div className={BARS}>
          <div className={GROUP} role="group" aria-label={R.sortLabel}>
            <span className={GROUP_K} aria-hidden="true">{R.sortLabel}</span>
            {R.sorts.map(([k, label], i) => <button key={k} type="button" className={CHIP} aria-pressed={i === 0} data-rv-sort={k}>{label}</button>)}
          </div>
          <div className={GROUP} role="group" aria-label={R.filterLabel}>
            <span className={GROUP_K} aria-hidden="true">{R.filterLabel}</span>
            <button type="button" className={CHIP} aria-pressed="true" data-rv-star="0">{R.all}</button>
            {counts.map(([n, c]) => (
              <button key={n} type="button" className={CHIP} aria-pressed="false" data-rv-star={n} disabled={!c} aria-label={`${R.star(n)}, ${R.shown(c)}`}>
                {n} ★ <span className={CHIP_N} aria-hidden="true">{c}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <ul className={LIST} data-rv-list>
        {reviews.map(([n, t, name, mode, y, posted], i) => (
          <li key={name + i} className={CARD} data-rv-item data-star={n} data-posted={posted} data-i={i}>
            <header className={CARD_HEAD}>
              <span className={AVATAR_DISC} style={{ background: avatarBg(name) }} aria-hidden="true">{name.charAt(0)}</span>
              <p className="cu:grid cu:m-0 cu:min-w-0"><b className={NAME}>{name}</b><em className={BATCH}>{R.batch(mode, y)}</em></p>
            </header>
            <span className={RATE}><span className={STARS} role="img" aria-label={R.star(n)}>{stars(n)}</span><span aria-hidden="true">{Number(n).toFixed(1)}</span></span>
            <blockquote className={TEXT}>{t}</blockquote>
          </li>
        ))}
      </ul>
      <p className={EMPTY} data-rv-empty hidden>{R.empty}</p>
      <div className={FOOT}>
        <p className={SHOWN} aria-live="polite" data-rv-shown>{R.shown(reviews.length)}</p>
        <Button size="sm" iconEnd="arrow" shadow={false} data-review-open="" data-reviews-write="">{R.write}</Button>
      </div>
    </dialog>
  );
}

export function initReviewsDialog() {
  const dlg = document.getElementById('reviewsDlg');
  if (!dlg || dlg.dataset.bound) return;
  dlg.dataset.bound = '';
  const list = dlg.querySelector('[data-rv-list]');
  const items = [...list.querySelectorAll('[data-rv-item]')];
  const empty = dlg.querySelector('[data-rv-empty]');
  const shown = dlg.querySelector('[data-rv-shown]');
  const { open: show, close, reduce, EASE } = bindModal(dlg);
  let sort = 'relevant', star = 0;

  const ORDER = {
    relevant: (a, b) => a.dataset.i - b.dataset.i,
    newest: (a, b) => b.dataset.posted - a.dataset.posted || a.dataset.i - b.dataset.i,
    highest: (a, b) => b.dataset.star - a.dataset.star || a.dataset.i - b.dataset.i,
    lowest: (a, b) => a.dataset.star - b.dataset.star || a.dataset.i - b.dataset.i,
  };
  const render = () => {
    dlg.querySelectorAll('[data-rv-sort]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.rvSort === sort)));
    dlg.querySelectorAll('[data-rv-star]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.rvStar === star)));
    const vis = [...items].sort(ORDER[sort]);
    vis.forEach((li) => { li.hidden = star > 0 && +li.dataset.star !== star; list.append(li); });
    const n = vis.filter((li) => !li.hidden).length;
    empty.hidden = n > 0;
    list.hidden = n === 0;
    shown.textContent = R.shown(n);
    list.scrollTop = 0;
    if (!reduce()) vis.filter((li) => !li.hidden).slice(0, 6).forEach((li, i) => li.animate({ opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { duration: 320, delay: i * 35, easing: EASE, fill: 'backwards' }));
  };
  dlg.addEventListener('click', (e) => {
    const s = e.target.closest('[data-rv-sort]');
    if (s) { sort = s.dataset.rvSort; render(); return; }
    const f = e.target.closest('[data-rv-star]');
    if (f && !f.disabled) { star = +f.dataset.rvStar; render(); }
  });

  dlg._open = (filter = 0) => { star = filter; sort = 'relevant'; render(); show(); };
  dlg.querySelector('[data-reviews-close]').addEventListener('click', () => close());
  dlg.querySelector('[data-reviews-write]').addEventListener('click', () => close(false));
  delegateOpen('[data-reviews-open]', 'reviewsDlg', (t) => +(t.dataset.star || 0));
}
