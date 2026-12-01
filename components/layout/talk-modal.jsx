import '@/app/tailwind-sections.css';
import Button from '@/components/ui/button';
import TalkForm, { bindTalkForm } from '@/components/ui/talk-form';
import { TALK_MODAL as M } from '@/lib/data/talk-to-us';

const P = 'm-';
const EASE = 'cubic-bezier(.2, .7, .2, 1)';

const DIALOG = [
  'cu:w-[min(600px,calc(100vw-32px))] cu:min-[861px]:w-[min(1000px,calc(100vw-48px))] cu:max-w-none cu:max-h-[calc(100dvh-32px)] cu:m-auto cu:p-0 cu:border-0 cu:bg-transparent cu:overflow-y-auto cu:overscroll-contain',
  'cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden',
  'cu:backdrop:bg-[rgba(26,10,2,.42)] cu:backdrop:backdrop-blur-[6px]',
].join(' ');

const SHELL = 'cu:grid cu:min-[861px]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] cu:rounded-[12px] cu:overflow-hidden cu:bg-white cu:[box-shadow:0_30px_50px_-28px_rgba(60,15,0,.6)]';
const PHOTO = 'cu:relative cu:hidden cu:m-0 cu:self-start cu:aspect-[3/4] cu:overflow-hidden cu:bg-[#EADBC4] cu:min-[861px]:block cu:after:absolute cu:after:inset-0 cu:after:bg-[linear-gradient(90deg,transparent_70%,rgba(43,18,6,.12))] cu:after:pointer-events-none';
const IMG = 'cu:absolute cu:inset-0 cu:size-full cu:object-cover cu:object-[30%_50%]';

const CLOSE = 'cu:absolute! cu:z-2 cu:top-[calc(51px-var(--btn-h)/2)] cu:right-[40px] cu:max-[600px]:right-[28px]';

export default function TalkModal() {
  return (
    <dialog className={DIALOG} id="talkDlg" aria-labelledby={`${P}formH`} data-lenis-prevent="">
      <div className={SHELL}>
        <figure className={PHOTO}>
          <img className={IMG} id="talkImg" src={M.photo.src} alt={M.photo.alt} width={M.photo.w} height={M.photo.h} loading="lazy" decoding="async" />
        </figure>
        <TalkForm p={P} source="talk-modal" className="cu:pt-[44px]! cu:shadow-none! cu:rounded-none! cu:min-[861px]:self-stretch! cu:min-[861px]:grid cu:min-[861px]:content-center cu:[&>h3:first-of-type]:pr-12" close={<Button variant="outline" size="xs" className={CLOSE} id="talkX" iconOnly iconStart="close" label={M.close} />} />
      </div>
    </dialog>
  );
}

export function initTalkModal() {
  const dlg = document.getElementById('talkDlg');
  if (!dlg) return;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closing = false, opener = null;

  const open = () => {
    if (dlg.open) return;
    bindTalkForm(P);
    opener = document.activeElement;
    window.__lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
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
    open();
  });
  document.getElementById('talkX')?.addEventListener('click', close);
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
}
