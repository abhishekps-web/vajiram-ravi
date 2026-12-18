import Button, { setButtonLoading } from '@/components/ui/button';
import { bindModal, delegateOpen } from '@/components/ui/modal';
import { DIALOG, HEAD, TITLE, INTRO, TROW, FIELD, FLOAT_IN, FLOAT_TEL, INPUT, FERR, ERR, FOOT, DONE, DONE_IC, DONE_T, DONE_P, CHECK_SVG, Outline } from '@/components/ui/review-form';
import { BROCHURE_OTP_SEND, BROCHURE_OTP_VERIFY } from '@/lib/config';
import { COURSE_PAGE } from '@/lib/data/course-details';
import { SITE } from '@/lib/site';
import '@/app/tailwind-sections.css';

// The Download brochure pop-up (client feedback 2026-12-16): details, then a 6-digit code sent to the mobile number, then the PDF.
// The fields and the dialog are the review form's. The code is checked by the server only, which answers with the brochure's link, so
// the PDF's address is never in the page. While lib/config.js has no endpoints nothing is sent: off the live domain the steps can
// still be walked through, marked as a preview; on it the form says it is not connected.
const B = COURSE_PAGE.brochure;
const LEN = B.codeLength;

const BODY = 'cu:grid cu:gap-4 cu:px-7 cu:pt-6 cu:pb-2 cu:max-[560px]:px-5';
const CC = 'cu:absolute cu:left-px cu:top-px cu:bottom-px cu:z-1 cu:flex cu:items-center cu:px-3.5 cu:border-0 cu:border-r cu:border-solid cu:border-[#EFE3D2] cu:rounded-l-lg cu:bg-[#FBF5EC] cu:[font:500_15px/1_var(--f)] cu:text-(--ink)';
const FINE = 'cu:mt-3 cu:mb-0 cu:[font:400_12.5px/1.55_var(--f)] cu:text-[#6B6158] cu:text-pretty';
const LINK = 'cu:text-(--brand) cu:underline cu:decoration-1 cu:underline-offset-2 cu:[transition:color_.25s_var(--ease)] cu:hover:text-[#9A3412] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:motion-reduce:transition-none';
const TEXT_BTN = `${LINK} cu:m-0 cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:600_14.5px/1.5_var(--f)] cu:disabled:text-[#6B6158] cu:disabled:no-underline cu:disabled:cursor-default`;
const PREVIEW = 'cu:m-0 cu:px-4 cu:py-3 cu:rounded-lg cu:bg-[#FBF5EC] cu:[font:400_13px/1.55_var(--f)] cu:text-[#6B6158] cu:text-pretty';
const CODE_IN = 'cu:peer cu:absolute cu:inset-0 cu:z-2 cu:block cu:size-full cu:m-0 cu:p-0 cu:border-0 cu:opacity-0 cu:cursor-text cu:[font:400_16px/1_var(--f)]';
const CELLS = 'cu:grid cu:grid-cols-6 cu:gap-2 cu:peer-focus:[&>[data-now]]:border-(--brand) cu:peer-focus:[&>[data-now]]:shadow-[inset_0_0_0_1px_var(--brand)] cu:peer-aria-invalid:[&>span]:border-[#C0362C]';
const CELL = 'cu:grid cu:place-items-center cu:h-13 cu:rounded-lg cu:border cu:border-solid cu:border-[#E3D3BD] cu:bg-white cu:[font:600_22px/1_var(--f)] cu:tabular-nums cu:text-(--ink) cu:data-[full]:border-[#A89886] cu:[transition:border-color_.15s_var(--ease),box-shadow_.15s_var(--ease)] cu:motion-reduce:transition-none';

const Head = ({ id, title, children }) => (
  <div className={HEAD}>
    <div className={TROW}>
      <h2 className={TITLE} id={id}>{title}</h2>
      <Button variant="outline" size="xs" className="cu:shrink-0" iconOnly iconStart="close" label={B.close} shadow={false} data-bro-close="" />
    </div>
    <p className={INTRO}>{children}</p>
  </div>
);

export default function BrochureForm({ course }) {
  return (
    <dialog className={`${DIALOG} cu:w-[min(460px,calc(100vw-32px))]! cu:focus-visible:outline-none!`} id="brochureDlg" tabIndex={-1} aria-labelledby="broH" data-course={course} data-lenis-prevent="">
      <form noValidate data-bro-step="details">
        <Head id="broH" title={B.title}>{B.intro}</Head>
        <div className={BODY}>
          <div>
            <div className={FIELD}>
              <input className={INPUT} id="broName" name="name" autoComplete="name" required aria-describedby="broNameErr" placeholder=" " />
              <Outline label={B.name} />
              <label className={FLOAT_IN} htmlFor="broName">{B.name}<span aria-hidden="true"> *</span></label>
            </div>
            <p className={FERR} id="broNameErr" />
          </div>
          <div>
            <div className={FIELD} style={{ '--cc-w': '66px' }}>
              <span className={CC} aria-hidden="true">+91</span>
              <input className={`${INPUT} cu:pl-[66px]!`} id="broPhone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required aria-describedby="broPhoneErr" placeholder=" " />
              <Outline label={B.phone} />
              <label className={FLOAT_TEL} htmlFor="broPhone">{B.phone}<span aria-hidden="true"> *</span></label>
            </div>
            <p className={FERR} id="broPhoneErr" />
          </div>
          <p className={ERR} role="alert" data-bro-err="" />
        </div>
        <div className={FOOT}>
          <Button type="submit" fullWidth shadow={false}>{B.send}</Button>
          <p className={FINE}>{B.consent}{' '}<a className={LINK} href={`${SITE}privacy-policy/`} target="_blank" rel="noopener">{B.privacy}</a>.</p>
        </div>
      </form>

      <form noValidate data-bro-step="code" hidden>
        <Head id="broCodeH" title={B.codeTitle}>
          {B.codeSent}{' '}<b className="cu:font-semibold cu:text-(--ink) cu:whitespace-nowrap" data-bro-phone="" />{' '}
          <button type="button" className={TEXT_BTN} data-bro-edit="">{B.edit}</button>
        </Head>
        <div className={BODY}>
          <p className={PREVIEW} data-bro-preview="" hidden>{B.preview}</p>
          <div>
            <div className="cu:relative">
              <input className={CODE_IN} id="broCode" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={LEN} required aria-label={B.codeLabel(LEN)} aria-describedby="broCodeErr" />
              <div className={CELLS} aria-hidden="true">{Array.from({ length: LEN }, (_, i) => <span key={i} className={CELL} data-bro-cell="" />)}</div>
            </div>
            <p className={FERR} id="broCodeErr" role="alert" />
          </div>
          <p className="cu:m-0 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body)">{B.noCode}{' '}<button type="button" className={TEXT_BTN} data-bro-resend="">{B.resend}</button></p>
        </div>
        <div className={FOOT}>
          <Button type="submit" fullWidth shadow={false}>{B.verify}</Button>
        </div>
      </form>

      <div className={`${DONE} cu:focus-visible:outline-none!`} data-bro-step="done" role="status" tabIndex={-1} hidden>
        <span className={DONE_IC}>{CHECK_SVG}</span>
        <h2 className={DONE_T} id="broDoneH" data-bro-done-t="">{B.doneTitle}</h2>
        <p className={DONE_P}><span data-bro-done="">{B.done}</span>{' '}<a className={LINK} href="#course" data-bro-link="" hidden>{B.again}</a></p>
        <Button size="sm" shadow={false} className="cu:mt-3 cu:min-w-[160px]" data-bro-close="">{B.doneBtn}</Button>
      </div>
    </dialog>
  );
}

async function post(url, body) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
    if (!r.ok) throw Object.assign(new Error('http'), { status: r.status });
    return await r.json().catch(() => ({}));
  } finally { clearTimeout(t); }
}

export function initBrochureForm() {
  const dlg = document.getElementById('brochureDlg');
  if (!dlg || dlg.dataset.bound) return;
  dlg.dataset.bound = '';
  const $ = (s) => dlg.querySelector(s);
  const steps = Object.fromEntries([...dlg.querySelectorAll('[data-bro-step]')].map((el) => [el.dataset.broStep, el]));
  const heads = { details: 'broH', code: 'broCodeH', done: 'broDoneH' };
  const { open, close, reduce, EASE } = bindModal(dlg);
  const { name, phone } = steps.details.elements;
  const code = $('#broCode');
  const cells = [...dlg.querySelectorAll('[data-bro-cell]')];
  const resend = $('[data-bro-resend]');
  const err = $('[data-bro-err]');
  const btn = { details: steps.details.querySelector('[type="submit"]'), code: steps.code.querySelector('[type="submit"]') };
  const connected = Boolean(BROCHURE_OTP_SEND && BROCHURE_OTP_VERIFY);
  const preview = !connected && !/(^|\.)vajiramandravi\.com$/.test(location.hostname);
  const E = B.errors;
  let tick = 0;

  const go = (k) => {
    Object.entries(steps).forEach(([n, el]) => { el.hidden = n !== k; });
    dlg.setAttribute('aria-labelledby', heads[k]);
    if (!reduce()) steps[k].animate({ opacity: [0, 1], transform: ['translateY(-8px)', 'none'] }, { duration: 420, easing: EASE });
  };

  const show = (el, msg) => {
    document.getElementById(el.getAttribute('aria-describedby')).textContent = msg;
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    return !msg;
  };
  const rules = new Map([
    [name, () => { const v = name.value.trim(); return !v ? E.name : /^[\p{L}\p{M}][\p{L}\p{M} .'-]*[\p{L}\p{M}.]$/u.test(v) ? '' : E.nameBad; }],
    [phone, () => (!phone.value ? E.phone : /^[6-9]\d{9}$/.test(phone.value) ? '' : E.phoneBad)],
  ]);
  const check = (el) => show(el, rules.get(el)());

  phone.addEventListener('input', () => { phone.value = phone.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10})/, '').slice(0, 10); });
  steps.details.addEventListener('input', (e) => { if (e.target.hasAttribute('aria-invalid')) check(e.target); });
  steps.details.addEventListener('focusout', (e) => { if (rules.has(e.target) && e.target.value.trim()) check(e.target); });

  const paint = () => {
    const v = code.value;
    cells.forEach((c, i) => {
      c.textContent = v[i] ?? '';
      c.toggleAttribute('data-full', i < v.length);
      c.toggleAttribute('data-now', i === Math.min(v.length, LEN - 1));
    });
  };
  const toEnd = () => code.setSelectionRange(code.value.length, code.value.length);
  ['focus', 'click', 'keyup'].forEach((t) => code.addEventListener(t, toEnd));
  const clearCode = () => { code.value = ''; show(code, ''); paint(); };

  const wait = () => {
    clearInterval(tick);
    let s = B.resendAfter;
    const draw = () => { resend.disabled = s > 0; resend.textContent = s > 0 ? B.resendIn(s) : B.resend; };
    draw();
    tick = setInterval(() => { s -= 1; draw(); if (s <= 0) clearInterval(tick); }, 1000);
  };

  const lead = () => ({ name: name.value.trim(), phone: `+91${phone.value}`, course: dlg.dataset.course, page: location.pathname, source: 'brochure' });
  const sendCode = () => {
    if (connected) return post(BROCHURE_OTP_SEND, lead());
    return preview ? Promise.resolve() : Promise.reject(new Error('not-configured'));
  };
  const why = (ex) => (ex.message === 'not-configured' ? E.notConnected : ex.status === 429 ? E.tooMany : E.send);

  steps.details.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (btn.details.disabled) return;
    err.textContent = '';
    const bad = [...rules.keys()].filter((el) => !check(el));
    if (bad.length) { bad[0].focus(); return; }
    setButtonLoading(btn.details, true, B.sending);
    try {
      await sendCode();
      $('[data-bro-phone]').textContent = `+91 ${phone.value.slice(0, 5)} ${phone.value.slice(5)}`;
      $('[data-bro-preview]').hidden = !preview;
      clearCode();
      go('code');
      code.focus({ preventScroll: true });
      wait();
    } catch (ex) { err.textContent = why(ex); } finally { setButtonLoading(btn.details, false); }
  });

  resend.addEventListener('click', async () => {
    resend.disabled = true;
    clearCode();
    code.focus({ preventScroll: true });
    try { await sendCode(); wait(); } catch (ex) { show(code, why(ex)); resend.disabled = false; }
  });
  $('[data-bro-edit]').addEventListener('click', () => { clearInterval(tick); go('details'); phone.focus({ preventScroll: true }); });

  steps.code.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (btn.code.disabled) return;
    if (code.value.length < LEN) { show(code, E.codeShort(LEN)); code.focus(); return; }
    show(code, '');
    setButtonLoading(btn.code, true, B.checking);
    try {
      const { url } = connected ? await post(BROCHURE_OTP_VERIFY, { ...lead(), code: code.value }) : {};
      if (connected && !url) throw new Error('no-file');
      clearInterval(tick);
      const link = $('[data-bro-link]');
      link.hidden = !url;
      if (url) { link.href = url; link.download = ''; link.target = '_blank'; link.rel = 'noopener'; }
      $('[data-bro-done-t]').textContent = url ? B.doneTitle : B.previewTitle;
      $('[data-bro-done]').textContent = url ? B.done : B.previewDone;
      go('done');
      steps.done.focus({ preventScroll: true });
      if (url) link.click();
    } catch (ex) {
      if ([400, 401, 403, 422].includes(ex.status)) { clearCode(); show(code, E.codeBad); }
      else show(code, ex.status === 410 ? E.codeOld : ex.status === 429 ? E.tooMany : E.verify);
      code.focus({ preventScroll: true });
    } finally { setButtonLoading(btn.code, false); }
  });
  code.addEventListener('input', () => {
    code.value = code.value.replace(/\D/g, '').slice(0, LEN);
    show(code, '');
    paint();
    if (code.value.length === LEN) steps.code.requestSubmit();
  });

  dlg._open = () => {
    if (!steps.done.hidden) { steps.details.reset(); rules.forEach((_, el) => show(el, '')); err.textContent = ''; clearCode(); go('details'); }
    open();
  };
  dlg.querySelectorAll('[data-bro-close]').forEach((b) => b.addEventListener('click', () => close()));
  delegateOpen('[data-brochure-open]', 'brochureDlg');
  paint();
}
