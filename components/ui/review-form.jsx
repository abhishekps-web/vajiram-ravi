import Button, { setButtonLoading } from '@/components/ui/button';
import { send } from '@/components/ui/talk-form';
import { bindModal, delegateOpen } from '@/components/ui/modal';
import { REVIEW_ENDPOINT } from '@/lib/config';
import { COURSE_PAGE } from '@/lib/data/course-details';
import '@/app/tailwind-sections.css';

const R = COURSE_PAGE.review;

const DIALOG = [
  'cu:w-[min(560px,calc(100vw-32px))] cu:max-w-none cu:max-h-[calc(100dvh-32px)] cu:m-auto cu:p-0 cu:border-0 cu:rounded-[12px] cu:bg-white cu:text-(--ink) cu:overflow-y-auto cu:overscroll-contain cu:outline-none',
  'cu:[box-shadow:0_30px_50px_-28px_rgba(60,15,0,.6)] cu:backdrop:bg-[rgba(26,10,2,.42)] cu:backdrop:backdrop-blur-[6px]',
].join(' ');
const HEAD = 'cu:relative cu:px-7 cu:pt-7 cu:pb-5 cu:border-0 cu:border-b cu:border-solid cu:border-[#EFE3D2] cu:max-[560px]:px-5';
const TITLE = 'cu:m-0 cu:pr-12 cu:[font:500_26px/1.2_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.01em] cu:text-(--ink)';
const INTRO = 'cu:mt-2 cu:mb-0 cu:[font:400_14.5px/1.55_var(--f)] cu:text-(--body) cu:text-pretty';
const X = 'cu:absolute! cu:top-5 cu:right-5';
const BODY = 'cu:grid cu:gap-4 cu:px-7 cu:pt-5 cu:pb-2 cu:max-[560px]:px-5';
const ROW = 'cu:grid cu:gap-4 cu:min-[520px]:grid-cols-2';
const LABEL = 'cu:block cu:mb-1.5 cu:p-0 cu:[font:600_13.5px/1.3_var(--f)] cu:text-(--ink)';
const REQ = 'cu:text-(--brand)';
const CONTROL = [
  'cu:block cu:w-full cu:box-border cu:px-3.5 cu:rounded-lg cu:border cu:border-solid cu:border-[#E3D3BD] cu:bg-white cu:[font:400_15px/1.4_var(--f)] cu:text-(--ink) cu:outline-none',
  'cu:placeholder:text-[#A89886] cu:[transition:border-color_.2s_var(--ease),box-shadow_.2s_var(--ease)] cu:hover:border-[#D2BEA3]',
  'cu:focus:border-(--brand) cu:focus:[box-shadow:0_0_0_3px_rgba(194,65,12,.14)] cu:aria-invalid:border-[#C0362C]',
].join(' ');
const INPUT = `${CONTROL} cu:h-11`;
const AREA = `${CONTROL} cu:py-3 cu:min-h-[120px] cu:resize-y`;
const TEL = 'cu:flex cu:items-center cu:gap-2';
const TEL_CC = 'cu:shrink-0 cu:[font:500_15px/1_var(--f)] cu:text-(--body)';
const STARS = 'cu:flex cu:gap-1';
const STAR = [
  'cu:relative cu:grid cu:place-items-center cu:size-10 cu:rounded-lg cu:cursor-pointer cu:text-[#E6D8C4]',
  'cu:[transition:color_.15s_var(--ease),transform_.2s_var(--ease)] cu:fine:hover:[transform:scale(1.12)] cu:motion-reduce:transition-none',
  'cu:data-[lit]:text-[#E8A317] cu:has-[:focus-visible]:outline-2 cu:has-[:focus-visible]:outline-solid cu:has-[:focus-visible]:outline-(--brand)',
  'cu:[&_svg]:size-7',
].join(' ');
const WORD = 'cu:mt-1.5 cu:mb-0 cu:min-h-[1.3em] cu:[font:400_13.5px/1.3_var(--f)] cu:text-(--body) cu:[&_b]:text-(--brand)';
const NOTE = 'cu:m-0 cu:px-4 cu:py-3 cu:rounded-lg cu:bg-[#FBF5EC] cu:[font:400_13px/1.55_var(--f)] cu:text-[#6B6158] cu:text-pretty';
const ERR = 'cu:empty:hidden cu:m-0 cu:[font:600_13.5px/1.45_var(--f)] cu:text-[#C0362C]';
const FOOT = 'cu:px-7 cu:pt-3 cu:pb-7 cu:max-[560px]:px-5';
const DONE = 'cu:grid cu:justify-items-center cu:gap-3 cu:px-7 cu:py-12 cu:text-center';
const DONE_IC = 'cu:grid cu:place-items-center cu:size-14 cu:rounded-full cu:bg-[#FCE9DC] cu:text-(--brand) cu:[&_svg]:size-7';
const DONE_T = 'cu:m-0 cu:[font:500_26px/1.2_var(--f-title,Newsreader,Georgia),serif] cu:text-(--ink)';
const DONE_P = 'cu:m-0 cu:max-w-[40ch] cu:[font:400_15px/1.6_var(--f)] cu:text-(--body) cu:text-pretty';

const STAR_SVG = <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg>;
const CHECK_SVG = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>;

const Req = () => <> <span className={REQ} aria-hidden="true">*</span><span className="cu:sr-only">({R.required})</span></>;

export default function ReviewForm({ course }) {
  return (
    <dialog className={DIALOG} id="reviewDlg" tabIndex={-1} aria-labelledby="rvfH" data-lenis-prevent="">
      <form id="rvf" noValidate data-endpoint={REVIEW_ENDPOINT} data-course={course} data-review-form>
        <div data-review-step="form">
          <div className={HEAD}>
            <h2 className={TITLE} id="rvfH">{R.title}</h2>
            <p className={INTRO}>{R.intro}</p>
            <Button variant="outline" size="sm" className={X} iconOnly iconStart="close" label={R.close} shadow={false} data-review-close="" />
          </div>
          <div className={BODY}>
            <fieldset className="cu:m-0 cu:p-0 cu:border-0 cu:min-w-0">
              <legend className={LABEL}>{R.rating}<Req /></legend>
              <div className={STARS} data-review-stars>
                {[1, 2, 3, 4, 5].map((n) => (
                  <label key={n} className={STAR} data-review-star={n}>
                    <input className="cu:sr-only" type="radio" name="rating" value={n} aria-label={R.star(n)} />
                    {STAR_SVG}
                  </label>
                ))}
              </div>
              <p className={WORD} data-review-word aria-live="polite">{R.words[0]}</p>
            </fieldset>
            <div>
              <label className={LABEL} htmlFor="rvfExp">{R.experience}<Req /></label>
              <textarea className={AREA} id="rvfExp" name="experience" rows={5} required placeholder={R.experienceHint} />
            </div>
            <div className={ROW}>
              <div>
                <label className={LABEL} htmlFor="rvfName">{R.name}<Req /></label>
                <input className={INPUT} id="rvfName" name="name" autoComplete="name" required />
              </div>
              <div>
                <label className={LABEL} htmlFor="rvfPhone">{R.phone}<Req /></label>
                <span className={TEL}>
                  <span className={TEL_CC} aria-hidden="true">+91</span>
                  <input className={INPUT} id="rvfPhone" name="phone" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} autoComplete="tel-national" required />
                </span>
              </div>
            </div>
            <div className={ROW}>
              <div>
                <label className={LABEL} htmlFor="rvfEmail">{R.email}<Req /></label>
                <input className={INPUT} id="rvfEmail" name="email" type="email" autoComplete="email" required />
              </div>
              <div>
                <label className={LABEL} htmlFor="rvfYear">{R.year}<Req /></label>
                <input className={INPUT} id="rvfYear" name="batch_year" inputMode="numeric" pattern="(19|20)[0-9]{2}" maxLength={4} required placeholder={R.yearHint} />
              </div>
            </div>
            <p className={NOTE}>{R.note}</p>
            <p className={ERR} role="alert" data-review-err />
          </div>
          <div className={FOOT}>
            <Button type="submit" fullWidth shadow={false} data-review-submit="">{R.submit}</Button>
          </div>
        </div>
        <div className={DONE} data-review-step="done" role="status" tabIndex={-1} hidden>
          <span className={DONE_IC}>{CHECK_SVG}</span>
          <h2 className={DONE_T}>{R.doneTitle}</h2>
          <p className={DONE_P}>{R.done}</p>
          <Button variant="outline" size="sm" shadow={false} className="cu:mt-2" data-review-close="">{R.doneBtn}</Button>
        </div>
      </form>
    </dialog>
  );
}

export function initReviewForm() {
  const dlg = document.getElementById('reviewDlg');
  if (!dlg || dlg.dataset.bound) return;
  dlg.dataset.bound = '';
  const form = dlg.querySelector('[data-review-form]');
  const steps = Object.fromEntries([...dlg.querySelectorAll('[data-review-step]')].map((el) => [el.dataset.reviewStep, el]));
  const stars = [...form.querySelectorAll('[data-review-star]')];
  const word = form.querySelector('[data-review-word]');
  const err = form.querySelector('[data-review-err]');
  const btn = form.querySelector('[data-review-submit]');
  const { open: show, close, reduce, EASE } = bindModal(dlg);

  const rating = () => +(form.querySelector('input[name="rating"]:checked')?.value || 0);
  const paint = (n) => {
    stars.forEach((s, i) => s.toggleAttribute('data-lit', i < n));
    word.innerHTML = n ? `<b>${n}/5</b> · ${R.words[n]}` : R.words[0];
  };
  stars.forEach((s, i) => s.addEventListener('mouseenter', () => paint(i + 1)));
  form.querySelector('[data-review-stars]').addEventListener('mouseleave', () => paint(rating()));
  form.addEventListener('change', (e) => { if (e.target.name === 'rating') { paint(rating()); err.textContent = ''; } });

  const reset = () => {
    form.reset();
    paint(0);
    err.textContent = '';
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    steps.form.hidden = false;
    steps.done.hidden = true;
  };

  dlg._open = () => { if (!steps.done.hidden) reset(); show(); };
  dlg.querySelectorAll('[data-review-close]').forEach((b) => b.addEventListener('click', () => close()));
  delegateOpen('[data-review-open]', 'reviewDlg');

  const fail = (msg, el) => {
    err.textContent = msg;
    if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (btn.disabled) return;
    err.textContent = '';
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    const f = form.elements;
    ['experience', 'name', 'email', 'batch_year'].forEach((k) => { f[k].value = f[k].value.trim(); });
    if (!rating()) return fail(R.errors.rating, stars[0].querySelector('input'));
    if (!f.experience.value) return fail(R.errors.experience, f.experience);
    if (!f.name.value) return fail(R.errors.name, f.name);
    if (!f.phone.checkValidity()) return fail(R.errors.phone, f.phone);
    if (!f.email.checkValidity() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)) return fail(R.errors.email, f.email);
    if (!f.batch_year.checkValidity()) return fail(R.errors.year, f.batch_year);

    setButtonLoading(btn, true, R.sending);
    const data = {
      rating: rating(), experience: f.experience.value, name: f.name.value, phone: '+91' + f.phone.value,
      email: f.email.value, batch_year: f.batch_year.value, course: form.dataset.course, page: location.pathname,
    };
    try {
      await send(form.dataset.endpoint, data);
      steps.form.hidden = true;
      steps.done.hidden = false;
      steps.done.focus();
      if (!reduce()) steps.done.animate({ opacity: [0, 1], transform: ['translateY(10px)', 'none'] }, { duration: 420, easing: EASE });
    } catch (ex) {
      fail(ex.message === 'not-configured' ? R.notConnected : R.fail);
    } finally { setButtonLoading(btn, false); }
  });
}
