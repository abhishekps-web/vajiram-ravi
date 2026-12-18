import Button, { setButtonLoading } from '@/components/ui/button';
import { $, $$, esc, PHONE, SITE } from '@/lib/site';
import { CATS } from '@/lib/data/courses';
import { BATCHES } from '@/lib/data/batches';
import { TIMES, MSG, MSG_EMAIL_REQUIRED, SUPPORT_FORM, SUPPORT_MSG } from '@/lib/data/talk-to-us';
import '@/app/tailwind-sections.css';

const FORM_BOX = [
  'cu:relative cu:self-start cu:pt-[34px] cu:px-[40px] cu:pb-[30px] cu:max-[600px]:pt-[30px] cu:max-[600px]:px-[28px] cu:max-[600px]:pb-[26px] cu:text-(--ink)',
  'cu:min-[901px]:max-[1100px]:w-full cu:min-[901px]:max-[1100px]:max-w-[720px]',
].join(' ');
// the white card with its gold frame; exported for the contact page, whose card holds the tabs and both forms (`bare` forms)
export const FORM_CARD = [
  'cu:rounded-(--r-form) cu:bg-white cu:[box-shadow:0_30px_50px_-28px_rgba(60,15,0,.6)]',
  'cu:before:absolute cu:before:inset-[12px] cu:before:pointer-events-none cu:before:border-[16px] cu:before:border-solid cu:before:border-transparent',
  'cu:before:[border-image:url(/assets/img/patterns/frame.svg)_16_/_1_/_0_stretch]',
].join(' ');
const FORM = `${FORM_BOX} ${FORM_CARD}`;
// bare: the form inside a card drawn by its page (the contact page's tabs sit above it in the same card), so no surface and a short top
const FORM_BARE = `${FORM_BOX} cu:pt-[18px]! cu:max-[600px]:pt-[16px]!`;

const EYEBROW = 'cu:m-0 cu:[font:700_11.5px/1.2_var(--f)] cu:tracking-[.16em] cu:uppercase cu:text-(--brand)';

const SENT = [
  'cu:block cu:mt-[10px] cu:mb-[8px] cu:max-[600px]:mb-[6px] cu:tracking-[-.005em] cu:text-(--ink)',
  'cu:[font:500_clamp(19px,1.6vw,24px)/1.85_var(--f-d)] cu:max-[600px]:text-[19px] cu:max-[600px]:leading-[2]',
].join(' ');

const CLAUSE = [
  'cu:flex cu:flex-wrap cu:items-baseline cu:gap-x-[.35em] cu:gap-y-0 cu:whitespace-nowrap',
  'cu:max-[600px]:flex-col cu:max-[600px]:items-stretch cu:max-[600px]:gap-[6px] cu:max-[600px]:mb-[20px] cu:max-[600px]:whitespace-normal',
].join(' ');

const SAY = 'cu:max-[600px]:block cu:max-[600px]:leading-[1.25] cu:max-[600px]:whitespace-normal';

const BLANK = 'cu:relative cu:flex cu:flex-[1_1_9em] cu:min-w-0 cu:items-baseline cu:align-baseline cu:max-[600px]:flex-none cu:max-[600px]:w-full cu:[&_.cs]:w-full cu:[&_.cs]:max-w-none';

const FIELD = [
  'cu:min-w-0 cu:max-w-none cu:h-[1.5em] cu:px-[6px] cu:py-0 cu:border-0 cu:[border-bottom:2px_dashed_rgba(194,65,12,.6)] cu:rounded-[2px_2px_0_0] cu:[box-shadow:none]',
  'cu:[font:600_1.18em/1.5_Caveat,"Segoe_Script",cursive] cu:tracking-[0] cu:text-[#1B2A52] cu:text-ellipsis cu:outline-none',
  'cu:[transition:background-color_.2s_var(--ease),border-color_.2s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:bg-[rgba(254,170,28,.1)]',
  'cu:focus:[border-bottom:2px_solid_var(--brand)] cu:focus:bg-[rgba(254,170,28,.14)] cu:focus-visible:outline-none! cu:focus-visible:rounded-[2px_2px_0_0]!',
  'cu:aria-invalid:not-focus:[border-bottom:2px_solid_#C0362C] cu:aria-invalid:not-focus:bg-[rgba(192,54,44,.08)]',
].join(' ');
const INPUT = `${FIELD} cu:w-full cu:bg-transparent cu:placeholder:text-[rgba(27,42,82,.38)] cu:placeholder:font-medium`;
const SELECT = [
  FIELD,
  'cu:w-full cu:appearance-none cu:cursor-pointer cu:pr-[24px] cu:[background:url(/assets/img/icons/chev-down.svg)_right_4px_center/15px_15px_no-repeat_transparent]',
  'cu:invalid:text-[rgba(27,42,82,.38)] cu:invalid:font-medium cu:[&_option]:[font:500_16px_var(--f)] cu:[&_option]:text-(--ink)',
].join(' ');

const ERR = 'cu:empty:hidden cu:min-h-[22px] cu:mt-[10px] cu:mb-0 cu:text-[13.5px] cu:leading-[20px] cu:text-(--brand)';

const CONSENT = 'cu:mt-[14px] cu:mb-0 cu:[font:400_12.5px/1.6_var(--f)] cu:text-[#7A6A58] cu:text-left cu:text-pretty';
const CONSENT_LINK = [
  'cu:text-(--brand) cu:underline cu:decoration-1 cu:underline-offset-2 cu:[transition:color_.25s_var(--ease)] cu:hover:text-[#9A3412]',
  'cu:focus-visible:[outline:2px_solid_var(--brand)] cu:focus-visible:outline-offset-2 cu:focus-visible:rounded-[2px] cu:motion-reduce:transition-none',
].join(' ');

const DONE = 'cu:hidden cu:[.done_&]:flex cu:absolute cu:inset-0 cu:flex-col cu:justify-center cu:p-[28px] cu:rounded-[20px] cu:bg-white';

// the query clause (both tabs): one line that grows as it fills (user 2026-12-11, "it can expand as we type like earlier so we will save
// some space"; a three-line box was tried the same day and did not fit the screen)
const S_AREA = `${INPUT} cu:h-auto! cu:min-h-[1.5em] cu:resize-none cu:overflow-hidden cu:[field-sizing:content] cu:whitespace-normal`;

function QueryLine({ id, say, label, placeholder }) {
  return (
    <Clause say={say} label={label} htmlFor={id}>
      <textarea id={id} className={S_AREA} name="query" rows="1" required minLength="5" placeholder={placeholder} aria-label={label} />
    </Clause>
  );
}

const S_BOX = [
  'cu:block cu:w-full cu:min-h-[calc(3*1.5em+16px)] cu:mt-[10px] cu:px-[14px] cu:py-[8px] cu:resize-none cu:rounded-[8px] cu:border-0 cu:[box-shadow:none] cu:bg-transparent',
  'cu:[outline:2px_dashed_rgba(194,65,12,.6)] cu:outline-offset-[-2px]',
  'cu:[font:600_1.18em/1.5_Caveat,"Segoe_Script",cursive] cu:tracking-[0] cu:text-[#1B2A52] cu:placeholder:text-[rgba(27,42,82,.38)] cu:placeholder:font-medium',
  'cu:[transition:background-color_.2s_var(--ease),outline-color_.2s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:bg-[rgba(254,170,28,.1)]',
  'cu:focus:[outline:2px_solid_var(--brand)]! cu:focus:outline-offset-[-2px]! cu:focus:bg-[rgba(254,170,28,.14)]',
  'cu:aria-invalid:not-focus:[outline:2px_solid_#C0362C] cu:aria-invalid:not-focus:bg-[rgba(192,54,44,.08)]',
].join(' ');

function QueryBox({ id, say, label, placeholder }) {
  return (
    <span className="cu:block cu:whitespace-normal cu:pt-[.3em] cu:max-[600px]:pt-0 cu:max-[600px]:mb-[20px]">
      <label className="cu:block cu:leading-[1.25]" htmlFor={id}>{say}</label>
      <textarea id={id} className={S_BOX} name="query" rows="3" required minLength="5" placeholder={placeholder} aria-label={label} />
    </span>
  );
}

// `part` names a clause the pop-up rewords for "Notify me" (talk-modal.jsx)
function Clause({ say, label, htmlFor, tel, part, children }) {
  return (
    <span className={CLAUSE} data-part={part}>
      <span className={SAY}>{say}</span>
      <label className="cu:hidden" htmlFor={htmlFor}>{label}</label>
      <span className={tel ? `${BLANK} cu:gap-[6px]` : BLANK}>{children}</span>
    </span>
  );
}

// query, emailRequired, times: the contact page's form, after the official one (user 2026-12-11): its required query line (the Help &
// support form's own "My query is about" clause), a required email and the official call times. Off by default, so the homepage, the
// "Let's talk" pop-up and the course page keep their form.
// preset: the programme the form starts on (a course page passes its own course; user 2026-12-04, "and I'm preparing for, should be in
// a filled state depending the course"). The "Let's talk" form on that page starts on it too (bindTalkForm reads it from the page's form).
export default function TalkForm({ p = '', className = '', style, source = 'homepage', close = null, preset = '', query = false, emailRequired = false, times = TIMES, bare = false, h: H = 'h3' }) {
  const Q = SUPPORT_FORM.fields.sQuery;
  return (
    <form className={`${bare ? FORM_BARE : FORM} ${className}`} style={style} id={`${p}form`} noValidate data-endpoint="" data-source={source} data-preset={preset || undefined}>
      {close}
      <H className={EYEBROW} id={`${p}formH`}>Book your free session today!</H>
      <p className={SENT}>
        <Clause say="Hi, I'm " label="Full name" htmlFor={`${p}fName`}>
          <input id={`${p}fName`} className={INPUT} name="name" autoComplete="name" required placeholder="your full name" aria-label="Your full name" />
        </Clause>
        <Clause say="and I'm preparing for " label="Programme" htmlFor={`${p}fProg`} part="prog">
          <select id={`${p}fProg`} className={SELECT} name="programme" required aria-label="Programme you want to join">
            <option value="">pick a programme</option>
            <option>Not sure yet</option>
          </select>
        </Clause>
        <Clause say="Please call me on " label="Mobile number" htmlFor={`${p}fPhone`} tel part="phone">
          <span className="cu:[font:600_1.05em_Caveat,cursive] cu:text-[rgba(27,42,82,.6)]" aria-hidden="true">+91</span>
          <input id={`${p}fPhone`} className={`${INPUT} cu:flex-[1_1_0%] cu:w-auto!`} name="phone" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength="10" autoComplete="tel-national" required placeholder="10-digit mobile" aria-label="Your 10-digit mobile number" />
        </Clause>
        <Clause say="in the " label="Preferred time for the call" htmlFor={`${p}fTime`} part="time">
          <select id={`${p}fTime`} className={SELECT} name="time" required aria-label="Preferred time for the call">
            <option value="">preferred time</option>
            {times.map(t => <option key={t}>{t}</option>)}
          </select>
        </Clause>
        <Clause say="or email me on " label={emailRequired ? 'Email' : 'Email (optional)'} htmlFor={`${p}fEmail`}>
          <input id={`${p}fEmail`} className={INPUT} name="email" type="email" autoComplete="email" required={emailRequired} placeholder="you@email.com" aria-label={emailRequired ? 'Your email' : 'Your email, optional'} />
        </Clause>
        {query && <QueryLine id={`${p}fQuery`} say={Q.say} label={Q.label} placeholder={Q.placeholder} />}
      </p>
      <p className={ERR} id={`${p}formErr`} role="alert" />
      <Button type="submit" id={`${p}formBtn`} fullWidth iconEnd="arrow" className="cu:mt-[18px]">Book a free session</Button>
      <p className={CONSENT}>
        By submitting, you agree that Vajiram &amp; Ravi may contact you by phone, WhatsApp, SMS or email about our programmes, batches
        and events. You can opt out at any time. See our{" "}
        <a className={CONSENT_LINK} href={`${SITE}privacy-policy/`} target="_blank" rel="noopener">Privacy Policy</a> for details.
      </p>
      <div className={DONE} id={`${p}formOk`} role="status" tabIndex="-1">
        <H className={EYEBROW}>Request received</H>
        <p id={`${p}okMsg`} />
      </div>
    </form>
  );
}

export function SupportForm({ p = 's-', className = '', style, source = 'contact-support', bare = false, h: H = 'h3' }) {
  const F = SUPPORT_FORM.fields;
  return (
    <form className={`${bare ? FORM_BARE : FORM} ${className}`} style={style} id={`${p}form`} noValidate data-endpoint="" data-source={source}>
      <H className={EYEBROW} id={`${p}formH`}>{SUPPORT_FORM.title}</H>
      <p className={SENT}>
        <Clause say={F.sName.say} label={F.sName.label} htmlFor={`${p}sName`}>
          <input id={`${p}sName`} className={INPUT} name="name" autoComplete="name" required placeholder={F.sName.placeholder} aria-label={F.sName.label} />
        </Clause>
        <Clause say={F.sPhone.say} label={F.sPhone.label} htmlFor={`${p}sPhone`} tel>
          <span className="cu:[font:600_1.05em_Caveat,cursive] cu:text-[rgba(27,42,82,.6)]" aria-hidden="true">+91</span>
          <input id={`${p}sPhone`} className={`${INPUT} cu:flex-[1_1_0%] cu:w-auto!`} name="phone" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength="10" autoComplete="tel-national" required placeholder={F.sPhone.placeholder} aria-label={F.sPhone.label} />
        </Clause>
        <Clause say={F.sEmail.say} label={F.sEmail.label} htmlFor={`${p}sEmail`}>
          <input id={`${p}sEmail`} className={INPUT} name="email" type="email" autoComplete="email" required placeholder={F.sEmail.placeholder} aria-label={F.sEmail.label} />
        </Clause>
        <QueryBox id={`${p}sQuery`} say={F.sQuery.say} label={F.sQuery.label} placeholder={F.sQuery.placeholder} />
      </p>
      <p className={ERR} id={`${p}formErr`} role="alert" />
      <Button type="submit" id={`${p}formBtn`} fullWidth iconEnd="arrow" className="cu:mt-[18px]">{SUPPORT_FORM.submit}</Button>
      <p className={CONSENT}>
        By submitting, you agree that Vajiram &amp; Ravi may contact you by phone, WhatsApp, SMS or email about your query. See our{" "}
        <a className={CONSENT_LINK} href={`${SITE}privacy-policy/`} target="_blank" rel="noopener">Privacy Policy</a> for details.
      </p>
      <div className={DONE} id={`${p}formOk`} role="status" tabIndex="-1">
        <H className={EYEBROW}>Query received</H>
        <p id={`${p}okMsg`} />
      </div>
    </form>
  );
}

export function bindSupportForm(p = 's-') {
  const form = $(`#${p}form`);
  if (!form || form._bound) return form;
  form._bound = true;
  const field = Object.fromEntries(Object.keys(SUPPORT_MSG).map(id => [id, $(`#${p}${id}`)]));
  const { sName, sPhone, sQuery } = field;
  const err = $(`#${p}formErr`), btn = $(`#${p}formBtn`);
  sPhone.addEventListener('input', () => { sPhone.value = sPhone.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10})/, '').slice(0, 10); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (btn.disabled) return;
    $$('[aria-invalid]', form).forEach(el => el.removeAttribute('aria-invalid'));
    sName.value = sName.value.trim();
    sQuery.value = sQuery.value.trim();
    const bad = Object.keys(field).find(k => !field[k].checkValidity());
    if (bad) { field[bad].setAttribute('aria-invalid', 'true'); err.textContent = SUPPORT_MSG[bad]; field[bad].focus(); return; }
    err.textContent = '';
    setButtonLoading(btn, true, 'Sending…');
    const data = { ...Object.fromEntries(new FormData(form)), phone: '+91' + sPhone.value, source: form.dataset.source, page: location.pathname };
    try {
      await send(form.dataset.endpoint, data);
      $(`#${p}okMsg`).textContent = `Our support team will get back to you on +91 ${sPhone.value}.`;
      form.classList.add('done');
      $(`#${p}formOk`).focus();
    } catch (ex) {
      err.textContent = ex.message === 'not-configured'
        ? `Online queries aren't connected yet, so nothing was sent. Please call ${PHONE}, Monday to Saturday, 9 am to 7 pm.`
        : `We couldn't send your query. Try again, or call ${PHONE}.`;
    } finally { setButtonLoading(btn, false); }
  });
  return form;
}

const optgroup = (label, items) => `<optgroup label="${esc(label)}">${items.map(t => `<option>${esc(t)}</option>`).join('')}</optgroup>`;

export async function send(url, body) {
  if (!url) throw new Error('not-configured');
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 12000);
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
    if (!r.ok) throw new Error('http-' + r.status);
  } finally { clearTimeout(t); }
}

export function pickProgramme(sel, prog) {
  if (!sel || !prog) return;
  const same = [...sel.options].find(o => o.value.toLowerCase() === prog.toLowerCase());
  if (!same) sel.options[0].insertAdjacentHTML('afterend', `<option>${esc(prog)}</option>`);
  sel.value = same ? same.value : prog;
  sel.dispatchEvent(new Event('change', { bubbles: true }));
}

export function bindTalkForm(p = '') {
  const form = $(`#${p}form`);
  if (!form || form._bound) return form;
  form._bound = true;
  const field = Object.fromEntries(Object.keys(MSG).map(id => [id, $(`#${p}${id}`)]).filter(([, el]) => el));
  const { fName, fPhone, fProg, fTime, fQuery } = field;
  const msg = k => (k === 'fEmail' && field.fEmail.required ? MSG_EMAIL_REQUIRED : MSG[k]);
  const err = $(`#${p}formErr`), btn = $(`#${p}formBtn`);

  fProg.insertAdjacentHTML('beforeend', CATS.map(c => optgroup(c.t, c.courses)).join('') + optgroup('Upcoming batches', BATCHES.map(b => b.full)));
  // start on the page's course (a course page's forms): the list's own entry when it has one, whatever the case ("CSAT course" is
  // "CSAT Course"), otherwise the course is added first after the placeholder
  const preset = form.dataset.preset || document.querySelector('form[data-preset]')?.dataset.preset;
  pickProgramme(fProg, preset);
  if (window.enhanceSelect) { window.enhanceSelect(fProg); window.enhanceSelect(fTime); }

  fPhone.addEventListener('input', () => { fPhone.value = fPhone.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10})/, '').slice(0, 10); });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (btn.disabled) return;
    $$('[aria-invalid]', form).forEach(el => el.removeAttribute('aria-invalid'));
    fName.value = fName.value.trim();
    if (fQuery) fQuery.value = fQuery.value.trim();
    const bad = Object.keys(field).find(k => !field[k].checkValidity());
    if (bad) { field[bad].setAttribute('aria-invalid', 'true'); err.textContent = msg(bad); field[bad].focus(); return; }

    err.textContent = '';
    setButtonLoading(btn, true, 'Sending…');
    const data = { ...Object.fromEntries(new FormData(form)), phone: '+91' + fPhone.value, source: form.dataset.source, page: location.pathname };
    const notify = form.dataset.batch;   // "Notify me": the batch asked about, no call time
    if (notify) data.batch = notify;
    try {
      await send(form.dataset.endpoint, data);
      $(`#${p}okMsg`).textContent = notify
        ? `We'll message +91 ${fPhone.value} with updates on ${fProg.value}.`
        : `A counsellor will call +91 ${fPhone.value} in the ${fTime.value.split(',')[0].toLowerCase()}.`;
      form.classList.add('done');
      $(`#${p}formOk`).focus();
    } catch (ex) {
      if (notify && ex.message === 'not-configured') {
        form.dispatchEvent(new CustomEvent('talk:notified', { bubbles: true, detail: { prog: fProg.value } }));
        return;
      }
      err.textContent = ex.message === 'not-configured'
        ? `${notify ? 'Course alerts aren\'t' : 'Online booking isn\'t'} connected yet, so nothing was sent. Please call ${PHONE}, Monday to Saturday, 9 am to 7 pm.`
        : `We couldn't send your request. Try again, or call ${PHONE}.`;
    } finally { setButtonLoading(btn, false); }
  });
}
