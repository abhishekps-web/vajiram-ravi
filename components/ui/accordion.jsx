let bound = false;
const SEL = 'details.qa, details.rs-yv-more, details[data-acc]';
const EASE = 'cubic-bezier(.2, .7, .2, 1)';
const running = new WeakMap(), target = new WeakMap();

export const isOpen = (d) => (target.has(d) ? target.get(d) : d.open);

export function setOpen(d, open) {
  if (isOpen(d) === open && !running.has(d)) { target.set(d, open); return; }
  target.set(d, open);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !d.animate || d.hidden) { running.get(d)?.cancel(); d.open = open; d.dispatchEvent(new Event('acc:change', { bubbles: true })); return; }
  const from = d.getBoundingClientRect().height;
  const prev = running.get(d); if (prev) prev.cancel();
  d.open = open;
  const to = d.getBoundingClientRect().height;
  d.open = true;
  d.classList.toggle('is-closing', !open);
  d.style.overflow = 'hidden';
  const a = d.animate({ height: [from + 'px', to + 'px'] }, { duration: open ? 460 : 380, easing: EASE });
  running.set(d, a);
  if (open) {
    const body = d.querySelector(':scope > :not(summary)');
    if (body) body.animate({ opacity: [0, 1], transform: ['translateY(-8px)', 'none'] }, { duration: 420, delay: 90, easing: EASE, fill: 'backwards' });
  }
  a.onfinish = () => { running.delete(d); d.open = open; d.classList.remove('is-closing'); d.style.overflow = ''; };
  a.oncancel = () => { running.delete(d); d.classList.remove('is-closing'); d.style.overflow = ''; };
  d.dispatchEvent(new Event('acc:change', { bubbles: true }));
}

export default function init() {
  if (bound) return;
  bound = true;
  document.addEventListener('click', e => {
    const s = e.target.closest('summary'); if (!s) return;
    const d = s.parentElement; if (!d || !d.matches(SEL)) return;
    e.preventDefault();
    const open = !isOpen(d);
    if (open && d.matches('.qa')) {
      d.parentElement.querySelectorAll(':scope > details.qa').forEach(o => { if (o !== d && isOpen(o)) setOpen(o, false); });
    }
    setOpen(d, open);
  });
}
