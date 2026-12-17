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

export function initTalkModal() {
  const dlg = document.getElementById('talkDlg');
  if (!dlg) return;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closing = false, opener = null, base;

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
    const sel = document.getElementById(`${P}fProg`);
    if (base === undefined) base = sel?.value;
    if (prog) pickProgramme(sel, prog);
    else if (sel && sel.value !== base) { sel.value = base; sel.dispatchEvent(new Event('change', { bubbles: true })); }
    if (head) head.textContent = kind === 'notify' ? M.notify.title : M.titles[kind] || title;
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

  const done = () => {
    closing = false;
    dlg.close();
    document.documentElement.style.overflow = '';
    window.__lenis?.start();
    opener?.focus?.({ preventScroll: true });
  };

  const close = () => {
    if (!dlg.open || closing) return;
    closing = true;
    if (reduce()) { done(); return; }
    const a = dlg.animate({ opacity: [1, 0], transform: ['none', 'translateY(16px) scale(.98)'] }, { duration: 220, easing: 'ease-in', fill: 'forwards' });
    const b = dlg.animate({ opacity: [1, 0] }, { duration: 220, easing: 'ease-in', fill: 'forwards', pseudoElement: '::backdrop' });
    a.onfinish = () => { done(); a.cancel(); b.cancel(); };
  };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-talk]');
    if (!t) return;
    e.preventDefault();
    const burger = document.getElementById('burger');
    if (burger?.getAttribute('aria-expanded') === 'true') burger.click();
    open(t.dataset.talk, t.dataset.prog, t.dataset.batch);
  });
  document.getElementById('talkX')?.addEventListener('click', close);
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
}
