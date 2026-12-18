import Button, { setButtonLoading } from '@/components/ui/button';
import { send } from '@/components/ui/talk-form';
import { bindModal, delegateOpen } from '@/components/ui/modal';
import { REVIEW_ENDPOINT } from '@/lib/config';
import { COURSE_PAGE } from '@/lib/data/course-details';
import { COUNTRIES, DEFAULT_COUNTRY } from '@/lib/data/countries';
import '@/app/tailwind-sections.css';

const R = COURSE_PAGE.review;

export const DIALOG = [
  'cu:w-[min(560px,calc(100vw-32px))] cu:max-w-none cu:max-h-[calc(100dvh-32px)] cu:m-auto cu:p-0 cu:border-0 cu:rounded-[12px] cu:bg-white cu:text-(--ink) cu:overflow-y-auto cu:overscroll-contain cu:outline-none',
  'cu:[box-shadow:0_30px_50px_-28px_rgba(60,15,0,.6)] cu:backdrop:bg-[rgba(26,10,2,.42)] cu:backdrop:backdrop-blur-[6px]',
  'cu:[scrollbar-width:thin] cu:[scrollbar-color:rgba(194,65,12,.55)_transparent] cu:supports-[selector(::-webkit-scrollbar)]:[scrollbar-width:auto] cu:supports-[selector(::-webkit-scrollbar)]:[scrollbar-color:auto]',
  'cu:[&::-webkit-scrollbar]:w-2.5 cu:[&::-webkit-scrollbar-track]:my-3 cu:[&::-webkit-scrollbar-track]:bg-transparent cu:[&::-webkit-scrollbar-thumb]:min-h-10 cu:[&::-webkit-scrollbar-thumb]:rounded-full cu:[&::-webkit-scrollbar-thumb]:border-[3px] cu:[&::-webkit-scrollbar-thumb]:border-solid cu:[&::-webkit-scrollbar-thumb]:border-transparent cu:[&::-webkit-scrollbar-thumb]:bg-clip-padding cu:[&::-webkit-scrollbar-thumb]:bg-[rgba(194,65,12,.55)] cu:[&::-webkit-scrollbar-thumb:hover]:bg-[rgba(194,65,12,.8)] cu:[&::-webkit-scrollbar-thumb:active]:bg-(--brand)',
].join(' ');
export const HEAD = 'cu:sticky cu:top-0 cu:z-10 cu:bg-white cu:px-7 cu:pt-6 cu:pb-5 cu:border-0 cu:border-b cu:border-solid cu:border-[#EFE3D2] cu:max-[560px]:px-5';
export const TITLE = 'cu:m-0 cu:min-w-0 cu:[font:500_26px/1.2_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.01em] cu:text-(--ink)';
export const INTRO = 'cu:mt-2 cu:mb-0 cu:[font:400_14.5px/1.55_var(--f)] cu:text-(--body) cu:text-pretty';
export const TROW = 'cu:flex cu:items-center cu:justify-between cu:gap-4';
const X = 'cu:shrink-0';
const BODY = 'cu:grid cu:gap-4 cu:px-7 cu:pt-5 cu:pb-2 cu:max-[560px]:px-5';
const ROW = 'cu:grid cu:gap-4 cu:min-[520px]:grid-cols-2';
const LABEL = 'cu:block cu:mb-1.5 cu:p-0 cu:[font:600_13.5px/1.3_var(--f)] cu:text-(--ink)';
const REQ = 'cu:text-(--brand)';
// Outlined fields with a notched label (user 2026-12-08: a screenshot of an outlined "name" field, "in Write a review we need this
// behaviour input box in our design style"; then "make the behaviour professional standard"; then "check and learn what other
// sites with this exact same behaviour do and learn each micro movement"). The motion copies the outlined text field as MUI ships
// it (measured on mui.com 2026-12-08) and Google's Material Web, in our colours:
// - The label moves by transform only (translate + scale, origin top left), never top/left/font-size, so the text does not reflow
//   or wobble: 200ms cubic-bezier(0,0,.2,1) (MUI's decelerate) for the move, its colour and its max-width. One weight in both
//   states (a weight change cannot animate and pops): 500 15px, raised at scale .8 = 12px.
// - At rest the label sits exactly where typed text sits (14px in, on the text line); raised, its middle is on the border line, and
//   it stays 14px in (fieldset padding 9 + border 1 + notch padding 4), so the label never slides sideways except on the phone
//   field, where it rests after the country code.
// - The notch is a real gap in the border (an aria-hidden <fieldset> and an invisible <legend> holding the same words at the raised
//   size). It shuts in 50ms when the label comes down and opens over 100ms after a 50ms wait when the label goes up, so the line
//   is never open with nothing in the gap, and never drawn through the label.
// - Border: 1px sand at rest, darker on hover, 2px brand on focus (no outer glow: the gap would cut it), the form's red when
//   invalid (2px while focused). The label is the same muted brown raised or resting, brand while focused, red when invalid.
// - The hint (placeholder) stays hidden while the label rests, and fades in (200ms) once the field is focused and the label is up.
// - Autofill: the browser's autofill (and its hover preview) counts as filled, so the label rises instead of overlapping it.
// - Caret in brand; reduced motion: no transitions. CSS only: each control is the `peer` and has a placeholder (a space, or its
//   hint), so `:placeholder-shown:not(:focus):not(:autofill)` is the resting state. The label stays the field's <label>.
export const FIELD = 'cu:relative';
const FLOAT = [
  'cu:absolute cu:left-0 cu:top-0 cu:z-2 cu:origin-top-left cu:pointer-events-none cu:truncate cu:[font:500_15px/21px_var(--f)] cu:text-[#6B6158]',
  'cu:[translate:14px_-8.4px] cu:[scale:.8] cu:max-w-[calc((100%-28px)/.8)]',
  'cu:[transition:translate_.2s_cubic-bezier(0,0,.2,1),scale_.2s_cubic-bezier(0,0,.2,1),color_.2s_cubic-bezier(0,0,.2,1),max-width_.2s_cubic-bezier(0,0,.2,1)] cu:motion-reduce:transition-none',
  'cu:peer-focus:text-(--brand) cu:peer-aria-invalid:text-[#C0362C]!',
  'cu:peer-[:placeholder-shown:not(:focus):not(:autofill)]:[scale:1] cu:peer-[:placeholder-shown:not(:focus):not(:autofill)]:max-w-[calc(100%-28px)]',
].join(' ');
// resting place: on the typed text's line (a 44px field: the 21px line starts 11.5px down; the textarea's at its 12px padding)
export const FLOAT_IN = `${FLOAT} cu:peer-[:placeholder-shown:not(:focus):not(:autofill)]:[translate:14px_11.5px]`;
const FLOAT_AREA = `${FLOAT} cu:peer-[:placeholder-shown:not(:focus):not(:autofill)]:[translate:14px_12px]`;
export const FLOAT_TEL = `${FLOAT} cu:peer-[:placeholder-shown:not(:focus):not(:autofill)]:[translate:var(--cc-w,88px)_11.5px] cu:peer-[:placeholder-shown:not(:focus):not(:autofill)]:max-w-[calc(100%-var(--cc-w,88px)-14px)]`;
// the outline: 6px above the control so its 12px legend centres on the control's top edge
const OUTLINE = [
  'cu:absolute cu:inset-x-0 cu:bottom-0 cu:top-[-6px] cu:z-1 cu:m-0 cu:px-[9px] cu:py-0 cu:min-w-0 cu:rounded-lg cu:border cu:border-solid cu:border-[#E3D3BD] cu:pointer-events-none cu:text-left',
  'cu:[transition:border-color_.15s_cubic-bezier(0,0,.2,1)] cu:motion-reduce:transition-none cu:peer-hover:border-[#A89886] cu:peer-focus:border-2 cu:peer-focus:px-[8px] cu:peer-focus:border-(--brand) cu:peer-aria-invalid:border-[#C0362C]!',
  'cu:peer-[:placeholder-shown:not(:focus):not(:autofill)]:[&>legend]:max-w-[.01px] cu:peer-[:placeholder-shown:not(:focus):not(:autofill)]:[&>legend]:[transition:max-width_50ms_cubic-bezier(0,0,.2,1)]',
].join(' ');
const NOTCH = 'cu:block cu:float-none cu:w-auto cu:max-w-full cu:h-3 cu:p-0 cu:overflow-hidden cu:invisible cu:whitespace-nowrap cu:[font:500_12px/12px_var(--f)] cu:[transition:max-width_.1s_cubic-bezier(0,0,.2,1)_50ms] cu:motion-reduce:transition-none cu:[&>span]:inline-block cu:[&>span]:px-1';
export const Outline = ({ label }) => <fieldset aria-hidden="true" className={OUTLINE}><legend className={NOTCH}><span>{label} *</span></legend></fieldset>;
const CONTROL = [
  'cu:peer cu:relative cu:block cu:w-full cu:box-border cu:px-3.5 cu:rounded-lg cu:border-0 cu:bg-transparent cu:[font:400_15px/21px_var(--f)] cu:text-(--ink) cu:caret-(--brand)',
  'cu:outline-none! cu:focus-visible:outline-none! cu:placeholder:text-[#A89886] cu:placeholder:opacity-0 cu:focus:placeholder:opacity-100 cu:placeholder:[transition:opacity_.2s_cubic-bezier(.4,0,.2,1)]',
].join(' ');
export const INPUT = `${CONTROL} cu:h-11`;
const AREA = `${CONTROL} cu:py-3 cu:min-h-[120px] cu:resize-y`;
const TEL = 'cu:relative cu:block';
const TEL_CC = [
  'cu:absolute cu:left-px cu:top-px cu:bottom-px cu:z-1 cu:flex cu:items-center cu:gap-1.5 cu:pl-3.5 cu:pr-2.5 cu:border-0 cu:border-r cu:border-solid cu:border-[#EFE3D2] cu:rounded-l-lg cu:bg-[#FBF5EC] cu:[font:500_15px/1_var(--f)] cu:text-(--ink) cu:cursor-pointer',
  'cu:[transition:background-color_.2s_var(--ease)] cu:hover:bg-[#F6EADB] cu:has-[:focus-visible]:outline-2 cu:has-[:focus-visible]:outline-solid cu:has-[:focus-visible]:outline-(--brand) cu:has-[:focus-visible]:outline-offset-[-2px]',
  'cu:[&_svg]:size-3.5 cu:[&_svg]:text-(--brand)',
].join(' ');
const TEL_SEL = 'cu:absolute cu:inset-0 cu:w-full cu:h-full cu:opacity-0 cu:cursor-pointer cu:appearance-none cu:border-0 cu:[font:400_15px/1.4_var(--f)]';
const CHEV_SVG = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>;
const GROUP = 'cu:grid cu:gap-4 cu:pt-5 cu:mt-1 cu:border-0 cu:border-t cu:border-solid cu:border-[#EFE3D2]';
const GROUP_T = 'cu:m-0 cu:[font:600_15px/1.3_var(--f)] cu:text-(--ink)';
const GROUP_P = 'cu:mt-1 cu:mb-0 cu:[font:400_13.5px/1.5_var(--f)] cu:text-(--body) cu:text-pretty';
const STARS = 'cu:flex cu:gap-1';
const STAR = [
  'cu:relative cu:grid cu:place-items-center cu:size-10 cu:rounded-lg cu:cursor-pointer cu:text-[#E6D8C4]',
  'cu:[transition:color_.15s_var(--ease),transform_.2s_var(--ease)] cu:fine:hover:[transform:scale(1.12)] cu:motion-reduce:transition-none',
  'cu:data-[lit]:text-[#E8A317] cu:has-[:focus-visible]:outline-2 cu:has-[:focus-visible]:outline-solid cu:has-[:focus-visible]:outline-(--brand)',
  'cu:[&_svg]:size-7',
].join(' ');
const WORD = 'cu:mt-1.5 cu:mb-0 cu:min-h-[1.3em] cu:[font:400_13.5px/1.3_var(--f)] cu:text-(--body) cu:[&_b]:text-(--brand)';
const NOTE = 'cu:m-0 cu:px-4 cu:py-3 cu:rounded-lg cu:bg-[#FBF5EC] cu:[font:400_13px/1.55_var(--f)] cu:text-[#6B6158] cu:text-pretty';
export const FERR = 'cu:empty:hidden cu:mt-1.5 cu:mb-0 cu:[font:500_13px/1.4_var(--f)] cu:text-[#C0362C]';
export const ERR = 'cu:empty:hidden cu:m-0 cu:[font:600_13.5px/1.45_var(--f)] cu:text-[#C0362C]';
export const FOOT = 'cu:px-7 cu:pt-3 cu:pb-7 cu:max-[560px]:px-5';
export const DONE = 'cu:[&:not([hidden])]:grid cu:justify-items-center cu:gap-3 cu:px-7 cu:py-12 cu:text-center';
export const DONE_IC = 'cu:grid cu:place-items-center cu:size-14 cu:rounded-full cu:bg-[#FCE9DC] cu:text-(--brand) cu:[&_svg]:size-7';
export const DONE_T = 'cu:m-0 cu:text-balance cu:[font:500_26px/1.2_var(--f-title,Newsreader,Georgia),serif] cu:text-(--ink)';
export const DONE_P = 'cu:m-0 cu:max-w-[40ch] cu:[font:400_15px/1.6_var(--f)] cu:text-(--body) cu:text-pretty';

const STAR_SVG = <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg>;
export const CHECK_SVG = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>;

const FErr = ({ id }) => <p className={FERR} id={id} data-field-err="" />;

const Req = () => <> <span className={REQ} aria-hidden="true">*</span><span className="cu:sr-only">({R.required})</span></>;

export default function ReviewForm({ course }) {
  return (
    <dialog className={DIALOG} id="reviewDlg" tabIndex={-1} aria-labelledby="rvfH" data-lenis-prevent="">
      <form id="rvf" noValidate data-endpoint={REVIEW_ENDPOINT} data-course={course} data-review-form>
        <div data-review-step="form">
          <div className={HEAD}>
            <div className={TROW}>
              <h2 className={TITLE} id="rvfH">{R.title}</h2>
              <Button variant="outline" size="xs" className={X} iconOnly iconStart="close" label={R.close} shadow={false} data-review-close="" />
            </div>
            <p className={INTRO}>{R.intro}</p>
          </div>
          <div className={BODY}>
            <fieldset className="cu:m-0 cu:p-0 cu:border-0 cu:min-w-0">
              <legend className={LABEL}>{R.rating}<Req /></legend>
              <div className={STARS} data-review-stars>
                {[1, 2, 3, 4, 5].map((n) => (
                  <label key={n} className={STAR} data-review-star={n}>
                    <input className="cu:sr-only" type="radio" name="rating" value={n} aria-label={R.star(n)} aria-describedby="rvfRateErr" />
                    {STAR_SVG}
                  </label>
                ))}
              </div>
              <p className={WORD} data-review-word aria-live="polite">{R.words[0]}</p>
              <FErr id="rvfRateErr" />
            </fieldset>
            <div>
              <div className={FIELD}>
                <textarea className={AREA} id="rvfExp" name="experience" rows={5} required minLength={R.minChars} aria-describedby="rvfExpErr" placeholder={R.experienceHint} />
                <Outline label={R.experience} />
                <label className={FLOAT_AREA} htmlFor="rvfExp">{R.experience}<Req /></label>
              </div>
              <FErr id="rvfExpErr" />
            </div>
            <div className={GROUP} role="group" aria-labelledby="rvfDet" aria-describedby="rvfDetHint">
              <div>
                <p className={GROUP_T} id="rvfDet">{R.details}</p>
                <p className={GROUP_P} id="rvfDetHint">{R.detailsHint}</p>
              </div>
            <div className={ROW}>
              <div>
                <div className={FIELD}>
                  <input className={INPUT} id="rvfName" name="name" autoComplete="name" required aria-describedby="rvfNameErr" placeholder=" " />
                  <Outline label={R.name} />
                  <label className={FLOAT_IN} htmlFor="rvfName">{R.name}<Req /></label>
                </div>
                <FErr id="rvfNameErr" />
              </div>
              <div>
                <span className={TEL} data-tel="">
                  <span className={TEL_CC} data-cc-box="">
                    <span data-cc-code="" aria-hidden="true">+{COUNTRIES.find((c) => c[0] === DEFAULT_COUNTRY)[2]}</span>
                    {CHEV_SVG}
                    <select className={TEL_SEL} name="country" defaultValue={DEFAULT_COUNTRY} aria-label={R.country} autoComplete="tel-country-code">
                      {COUNTRIES.map(([iso, label, dial]) => <option key={iso} value={iso} data-dial={dial}>{label} (+{dial})</option>)}
                    </select>
                  </span>
                  <input className={`${INPUT} cu:pl-[var(--cc-w,88px)]!`} id="rvfPhone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required aria-describedby="rvfPhoneErr" placeholder=" " />
                  <Outline label={R.phone} />
                  <label className={FLOAT_TEL} htmlFor="rvfPhone">{R.phone}<Req /></label>
                </span>
                <FErr id="rvfPhoneErr" />
              </div>
            </div>
            <div className={ROW}>
              <div>
                <div className={FIELD}>
                  <input className={INPUT} id="rvfEmail" name="email" type="email" autoComplete="email" required aria-describedby="rvfEmailErr" placeholder=" " />
                  <Outline label={R.email} />
                  <label className={FLOAT_IN} htmlFor="rvfEmail">{R.email}<Req /></label>
                </div>
                <FErr id="rvfEmailErr" />
              </div>
              <div>
                <div className={FIELD}>
                  <input className={INPUT} id="rvfYear" name="batch_year" inputMode="numeric" maxLength={4} autoComplete="off" required aria-describedby="rvfYearErr" placeholder={R.yearHint} />
                  <Outline label={R.year} />
                  <label className={FLOAT_IN} htmlFor="rvfYear">{R.year}<Req /></label>
                </div>
                <FErr id="rvfYearErr" />
              </div>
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
          <Button size="sm" shadow={false} className="cu:mt-3 cu:min-w-[160px]" data-review-close="">{R.doneBtn}</Button>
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
  const { open: openDlg, close, reduce, EASE } = bindModal(dlg);

  const rating = () => +(form.querySelector('input[name="rating"]:checked')?.value || 0);
  const paint = (n) => {
    stars.forEach((s, i) => s.toggleAttribute('data-lit', i < n));
    word.innerHTML = n ? `<b>${n}/5</b> · ${R.words[n]}` : R.words[0];
  };
  stars.forEach((s, i) => s.addEventListener('mouseenter', () => paint(i + 1)));
  form.querySelector('[data-review-stars]').addEventListener('mouseleave', () => paint(rating()));
  const f = form.elements;
  const radios = [...form.querySelectorAll('input[name="rating"]')];
  const FROM = 1976;
  const digits = (v) => v.replace(/\D/g, '');
  const ccBox = form.querySelector('[data-cc-box]');
  const ccCode = form.querySelector('[data-cc-code]');
  const dial = () => f.country.selectedOptions[0]?.dataset.dial || '91';
  const india = () => f.country.value === 'IN';
  const syncCountry = () => {
    ccCode.textContent = '+' + dial();
    if (ccBox.offsetWidth) ccBox.closest('[data-tel]').style.setProperty('--cc-w', ccBox.offsetWidth + 14 + 'px');
  };
  const tidyPhone = (v) => {
    let d = digits(v);
    if (!india()) return d.slice(0, 14);
    if (d.length > 10 && d.startsWith('91')) d = d.slice(2);
    if (d.length > 10 && d.startsWith('0')) d = d.slice(1);
    return d.slice(0, 10);
  };
  const E = R.errors;
  const rules = {
    rating: () => (rating() ? '' : E.rating),
    experience: () => { const v = f.experience.value.trim(); return !v ? E.experience : v.length < R.minChars ? E.experienceShort(R.minChars) : ''; },
    name: () => { const v = f.name.value.trim(); return !v ? E.name : /^[\p{L}\p{M}][\p{L}\p{M} .'-]*[\p{L}\p{M}.]$/u.test(v) ? '' : E.nameBad; },
    phone: () => { const v = f.phone.value; return !v ? E.phone : india() ? (/^[6-9]\d{9}$/.test(v) ? '' : E.phoneBad) : (/^\d{4,14}$/.test(v) ? '' : E.phoneBadIntl); },
    email: () => { const v = f.email.value.trim(); return !v ? E.email : /^[^@\s]+@[^@\s.]+(\.[^@\s.]+)+$/.test(v) ? '' : E.emailBad; },
    batch_year: () => { const v = f.batch_year.value; const to = new Date().getFullYear(); return !v ? E.year : v.length === 4 && +v >= FROM && +v <= to ? '' : E.yearBad(FROM, to); },
  };
  const fieldsOf = (k) => (k === 'rating' ? radios : [f[k]]);
  const show = (k, msg) => {
    const els = fieldsOf(k);
    document.getElementById(els[0].getAttribute('aria-describedby')).textContent = msg;
    els.forEach((el) => (msg ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid')));
    return !msg;
  };
  const check = (k) => show(k, rules[k]());
  const invalid = (k) => fieldsOf(k)[0].hasAttribute('aria-invalid');

  const KEEP = {
    name: [/[^\p{L}\p{M} .'-]/gu, (v) => v, E.nameChars],
    phone: [/\D/g, tidyPhone, E.phoneChars],
    batch_year: [/\D/g, (v) => v.slice(0, 4), E.yearChars],
    email: [/\s/g, (v) => v, E.emailChars],
  };
  Object.entries(KEEP).forEach(([k, [bad, fit, msg]]) => {
    const el = f[k];
    el.addEventListener('input', (e) => {
      const raw = el.value;
      const v = fit(raw.replace(bad, ''));
      if (v === raw) return;
      const at = el.selectionStart ?? raw.length;
      const keep = Math.min(fit(raw.slice(0, at).replace(bad, '')).length, v.length);
      el.value = v;
      try { el.setSelectionRange(keep, keep); } catch {}
      if (e.inputType === 'insertText' && raw.replace(bad, '') !== raw) { e.stopImmediatePropagation(); show(k, msg); }
    });
  });
  form.addEventListener('input', (e) => { const k = e.target.name; if (rules[k] && invalid(k)) check(k); });
  form.addEventListener('focusout', (e) => { const k = e.target.name; if (k && k !== 'rating' && rules[k] && e.target.value.trim()) check(k); });
  form.addEventListener('change', (e) => {
    if (e.target.name === 'rating') { paint(rating()); check('rating'); }
    if (e.target.name === 'country') { syncCountry(); f.phone.value = tidyPhone(f.phone.value); if (f.phone.value) check('phone'); }
  });
  syncCountry();

  const reset = () => {
    form.reset();
    paint(0);
    err.textContent = '';
    Object.keys(rules).forEach((k) => show(k, ''));
    syncCountry();
    steps.form.hidden = false;
    steps.done.hidden = true;
  };

  dlg._open = () => { if (!steps.done.hidden) reset(); openDlg(); requestAnimationFrame(syncCountry); };
  dlg.querySelectorAll('[data-review-close]').forEach((b) => b.addEventListener('click', () => close()));
  delegateOpen('[data-review-open]', 'reviewDlg');

  const fail = (msg) => { err.textContent = msg; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (btn.disabled) return;
    err.textContent = '';
    ['experience', 'name', 'email'].forEach((k) => { f[k].value = f[k].value.trim(); });
    const bad = Object.keys(rules).filter((k) => !check(k));
    if (bad.length) {
      const el = bad[0] === 'rating' ? radios[0] : f[bad[0]];
      el.focus({ preventScroll: true });
      (bad[0] === 'rating' ? el.closest('fieldset') : el).scrollIntoView({ block: 'center', behavior: reduce() ? 'auto' : 'smooth' });
      return;
    }

    setButtonLoading(btn, true, R.sending);
    const data = {
      rating: rating(), experience: f.experience.value, name: f.name.value, phone: '+' + dial() + f.phone.value, country: f.country.value,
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
