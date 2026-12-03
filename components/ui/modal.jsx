const EASE = 'cubic-bezier(.2, .7, .2, 1)';
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function bindModal(dlg) {
  let closing = false, opener = null;

  const open = () => {
    if (dlg.open) return;
    opener = document.activeElement;
    window.__lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
    dlg.focus({ preventScroll: true });
    if (reduce()) return;
    dlg.animate({ opacity: [0, 1], transform: ['translateY(24px) scale(.97)', 'none'] }, { duration: 420, easing: EASE });
    dlg.animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out', pseudoElement: '::backdrop' });
  };

  const finish = (refocus) => {
    closing = false;
    dlg.close();
    if (document.querySelector('dialog[open]')) return;
    document.documentElement.style.overflow = '';
    window.__lenis?.start();
    if (refocus) opener?.focus?.({ preventScroll: true });
  };

  const close = (refocus = true) => {
    if (!dlg.open || closing) return;
    closing = true;
    if (reduce()) { finish(refocus); return; }
    const a = dlg.animate({ opacity: [1, 0], transform: ['none', 'translateY(16px) scale(.98)'] }, { duration: 220, easing: 'ease-in', fill: 'forwards' });
    const b = dlg.animate({ opacity: [1, 0] }, { duration: 220, easing: 'ease-in', fill: 'forwards', pseudoElement: '::backdrop' });
    a.onfinish = () => { finish(refocus); a.cancel(); b.cancel(); };
  };

  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  return { open, close, reduce, EASE };
}

const delegated = new Set();

export function delegateOpen(selector, dialogId, arg = () => undefined) {
  if (delegated.has(selector)) return;
  delegated.add(selector);
  document.addEventListener('click', (e) => {
    const t = e.target.closest(selector);
    if (!t) return;
    e.preventDefault();
    document.getElementById(dialogId)?._open?.(arg(t));
  });
}
