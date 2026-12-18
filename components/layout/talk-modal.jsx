import '@/app/tailwind-sections.css';
import Button from '@/components/ui/button';
import TalkForm, { bindTalkForm, pickProgramme } from '@/components/ui/talk-form';
import { TALK_MODAL as M } from '@/lib/data/talk-to-us';

const P = 'm-';
const EASE = 'cubic-bezier(.2, .7, .2, 1)';

const DIALOG = [
  'cu:w-[min(600px,calc(100vw-32px))] cu:min-[861px]:w-[min(1090px,calc(100vw-48px))] cu:max-w-none cu:max-h-[calc(100dvh-32px)] cu:m-auto cu:p-0 cu:border-0 cu:bg-transparent cu:overflow-y-auto cu:overscroll-contain',
  'cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden',
  'cu:backdrop:bg-[rgba(26,10,2,.42)] cu:backdrop:backdrop-blur-[6px]',
].join(' ');

// one column up to 860px, never wider than the pop-up: a long course name widened the form past its edge on phones
const SHELL = 'cu:relative cu:grid cu:grid-cols-[minmax(0,1fr)] cu:min-[861px]:min-h-[min(540px,calc(100dvh-32px))] cu:min-[861px]:grid-cols-[minmax(0,39fr)_minmax(0,70fr)] cu:rounded-[12px] cu:overflow-hidden cu:bg-white cu:[box-shadow:0_30px_50px_-28px_rgba(60,15,0,.6)]';
const PHOTO = 'cu:relative cu:hidden cu:m-0 cu:self-start cu:aspect-[3/4] cu:min-[861px]:self-stretch cu:min-[861px]:aspect-auto cu:overflow-hidden cu:bg-[#EADBC4] cu:min-[861px]:block cu:after:absolute cu:after:inset-0 cu:after:bg-[linear-gradient(90deg,transparent_70%,rgba(43,18,6,.12))] cu:after:pointer-events-none';
const IMG = 'cu:absolute cu:inset-0 cu:size-full cu:object-cover cu:object-[30%_50%]';


export default function TalkModal() {
  return (
    <dialog className={`${DIALOG} cu:outline-none cu:focus-visible:outline-none!`} tabIndex={-1} id="talkDlg" aria-labelledby={`${P}formH`} data-lenis-prevent="">
      <div className={SHELL}>
        <figure className={PHOTO}>
          <img className={IMG} id="talkImg" src={M.photo.src} alt={M.photo.alt} width={M.photo.w} height={M.photo.h} loading="lazy" decoding="async" />
        </figure>
        <TalkForm p={P} source="talk-modal" className="cu:[&_#m-formH]:pe-12 cu:[&_#m-formH]:normal-case! cu:[&_#m-formH]:tracking-normal! cu:[&_#m-formH]:[font:600_18px/1.3_var(--f)]! cu:shadow-none! cu:rounded-none! cu:before:[border-image-source:none]! cu:before:border-[1.2px]! cu:before:border-[#D9A441]! cu:min-[861px]:self-stretch! cu:min-[861px]:grid cu:min-[861px]:content-center" />
        <Button variant="outline" size="xs" shadow={false} className="cu:absolute! cu:top-[19px] cu:right-[19px] cu:z-2" id="talkX" iconOnly iconStart="close" label={M.close} />
      </div>
    </dialog>
  );
}

const HEAD_ROW = 'cu:flex cu:items-start cu:gap-2.5';
const HEAD_BELL = 'cu:grid cu:flex-none cu:place-items-center cu:size-7 cu:mt-[calc((1lh-28px)/2)] cu:rounded-full cu:bg-[#FDF1E4] cu:text-(--brand) cu:[&_svg]:size-4';
const BELL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M18 8.4C18 6.7 17.37 5.07 16.24 3.87C15.12 2.67 13.59 2 12 2C10.41 2 8.88 2.67 7.76 3.87C6.63 5.07 6 6.7 6 8.4C6 15.87 3 18 3 18H21C21 18 18 15.87 18 8.4Z"/><path d="M13.73 21C13.55 21.3 13.3 21.55 13 21.73C12.69 21.9 12.35 22 12 22C11.65 22 11.31 21.9 11 21.73C10.7 21.55 10.45 21.3 10.27 21"/></svg>';
const TOAST = 'cu:fixed cu:right-[max(16px,var(--px,16px))] cu:max-[640px]:right-4 cu:top-[calc(var(--hdr-h,76px)+16px)] cu:z-[1000] cu:flex cu:items-center cu:gap-3 cu:w-max cu:max-w-[min(480px,calc(100vw-32px))] cu:py-3 cu:ps-3 cu:pe-5 cu:rounded-(--r-card,8px) cu:bg-[#2A1A0C] cu:text-white cu:[font:500_15px/1.4_var(--f)] cu:text-pretty cu:[box-shadow:0_18px_40px_-16px_rgba(42,26,12,.55)] cu:pointer-events-none';
const TOAST_ICON = 'cu:flex-none cu:grid cu:place-items-center cu:size-7 cu:rounded-full cu:bg-(--brand) cu:[&_svg]:size-4';
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

export function showToast(text) {
  let el = document.getElementById('siteToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'siteToast';
    el.className = TOAST;
    el.setAttribute('role', 'status');
    el.innerHTML = `<span class="${TOAST_ICON}">${CHECK}</span><span></span>`;
    document.body.append(el);
  }
  clearTimeout(el._t);
  el.getAnimations().forEach(a => a.cancel());
  el.lastElementChild.textContent = text;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still) el.animate({ opacity: [0, 1], translate: ['24px 0', '0 0'] }, { duration: 360, easing: EASE });
  el._t = setTimeout(() => {
    if (still) { el.remove(); return; }
    el.animate({ opacity: [1, 0], translate: ['0 0', '16px 0'] }, { duration: 240, easing: 'ease-in', fill: 'forwards' }).onfinish = () => el.remove();
  }, 4500);
}

const NOTIFIED = 'vr-notified';
const notified = () => { try { return JSON.parse(localStorage.getItem(NOTIFIED)) || []; } catch { return []; } };
function markNotified(just) {
  const list = notified();
  document.querySelectorAll('.cf-card__notify[data-prog]:not([data-notified])').forEach(b => {
    if (!list.includes(b.dataset.prog)) return;
    b.dataset.notified = '';
    b.setAttribute('aria-disabled', 'true');
    b.setAttribute('aria-label', `On the list: ${b.dataset.prog}`);
    b.removeAttribute('aria-haspopup');
    if (b.dataset.prog === just && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      b.animate({ scale: [.86, 1.06, 1] }, { duration: 480, easing: EASE });
    }
  });
}

export function initTalkModal() {
  const dlg = document.getElementById('talkDlg');
  if (!dlg) return;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closing = false, opener = null, base, asked = '';

  const head = document.getElementById(`${P}formH`);
  const title = head?.textContent;

  // "Notify me" (an upcoming course's card; client feedback, user 2026-12-17): the same form, reworded, with the call time left out; every
  // other opener puts it back
  const form = document.getElementById(`${P}form`);
  const part = k => form.querySelector(`[data-part="${k}"]`);
  const say = k => part(k).firstElementChild;
  const label = () => form.querySelectorAll('[type="submit"] .btn__t');
  const usual = form && { prog: say('prog').textContent, phone: say('phone').textContent, submit: label()[0].textContent, source: form.dataset.source };
  const setNotify = batch => {
    const was = !!form.dataset.batch;
    if (!batch && !was) return;
    const x = batch ? M.notify : usual;
    say('prog').textContent = x.prog;
    say('phone').textContent = x.phone;
    label().forEach(t => { t.textContent = x.submit; });
    form.dataset.source = x.source;
    part('time').hidden = !!batch;
    part('time').style.display = batch ? 'none' : '';
    part('time').querySelector('select').disabled = !!batch;
    if (batch) form.dataset.batch = batch; else delete form.dataset.batch;
    form.classList.remove('done');   // a second course can be asked about after the first
    form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
    document.getElementById(`${P}formErr`).textContent = '';
  };

  const open = (kind, prog, batch) => {
    if (dlg.open) return;
    bindTalkForm(P);
    setNotify(kind === 'notify' ? batch : '');
    asked = kind === 'notify' ? prog || '' : '';
    const sel = document.getElementById(`${P}fProg`);
    if (base === undefined) base = sel?.value;
    if (prog) pickProgramme(sel, prog);
    else if (sel && sel.value !== base) { sel.value = base; sel.dispatchEvent(new Event('change', { bubbles: true })); }
    if (head) {
      head.textContent = kind === 'notify' ? M.notify.title : M.titles[kind] || title;
      if (kind === 'notify') {
        const text = document.createElement('span');
        text.textContent = M.notify.title;
        const row = document.createElement('span');
        row.className = HEAD_ROW;
        row.innerHTML = `<span class="${HEAD_BELL}" aria-hidden="true">${BELL}</span>`;
        row.append(text);
        head.replaceChildren(row);
      }
    }
    opener = document.activeElement;
    window.__lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
    dlg.focus({ preventScroll: true });
    if (reduce()) return;
    dlg.animate({ opacity: [0, 1], transform: ['translateY(24px) scale(.97)', 'none'] }, { duration: 420, easing: EASE });
    dlg.animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out', pseudoElement: '::backdrop' });
    document.getElementById('talkImg')?.animate({ transform: ['scale(1.08)', 'none'], opacity: [.4, 1] }, { duration: 900, easing: EASE });
  };

  const done = after => {
    closing = false;
    dlg.close();
    document.documentElement.style.overflow = '';
    window.__lenis?.start();
    opener?.focus?.({ preventScroll: true });
    after?.();
  };

  const close = after => {
    if (!dlg.open || closing) return;
    closing = true;
    if (typeof after !== 'function') after = null;
    if (reduce()) { done(after); return; }
    const a = dlg.animate({ opacity: [1, 0], transform: ['none', 'translateY(16px) scale(.98)'] }, { duration: 220, easing: 'ease-in', fill: 'forwards' });
    const b = dlg.animate({ opacity: [1, 0] }, { duration: 220, easing: 'ease-in', fill: 'forwards', pseudoElement: '::backdrop' });
    a.onfinish = () => { done(after); a.cancel(); b.cancel(); };
  };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-talk]');
    if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-notified')) return;
    const burger = document.getElementById('burger');
    if (burger?.getAttribute('aria-expanded') === 'true') burger.click();
    open(t.dataset.talk, t.dataset.prog, t.dataset.batch);
  });
  document.getElementById('talkX')?.addEventListener('click', close);
  form?.addEventListener('talk:notified', e => {
    const prog = asked || e.detail.prog;
    try { localStorage.setItem(NOTIFIED, JSON.stringify([...new Set([...notified(), prog])])); } catch {}
    close(() => {
      markNotified(prog);
      showToast(M.notify.toast.replace('{prog}', prog));
    });
  });
  if (document.querySelector('.cf-card__notify')) {
    markNotified();
    let raf = 0;
    new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => markNotified()); }).observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
  }
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
}
