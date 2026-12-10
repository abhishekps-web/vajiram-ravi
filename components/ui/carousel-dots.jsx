import '@/app/tailwind-sections.css';

const ROW = 'cu:flex cu:items-center cu:m-0 cu:py-[10px] cu:px-[7px] cu:rounded-full cu:bg-(--dot-pill)';
const TONE = {
  dark: 'cu:[--dot-edge:rgba(0,0,0,.8)] cu:[--dot-track:rgba(255,255,255,.4)] cu:[--dot-fill:#fff] cu:[--dot-ring:#FFD48A] cu:[--dot-pill:rgba(0,0,0,.05)]',
  hero: 'cu:[--dot-edge:rgba(255,255,255,.9)] cu:[--dot-track:rgba(255,255,255,.4)] cu:[--dot-fill:#fff] cu:[--dot-ring:#FFD48A] cu:[--dot-pill:rgba(0,0,0,.05)]',
  light: 'cu:[--dot-edge:rgba(0,0,0,.8)] cu:[--dot-track:rgba(194,65,12,.3)] cu:[--dot-fill:var(--brand)] cu:[--dot-ring:var(--brand)] cu:[--dot-pill:rgba(0,0,0,.05)]',
};
const DOT = [
  'cu:relative cu:flex-none cu:box-content cu:w-[8px] cu:h-[8px] cu:-my-[8px] cu:-mx-[3px] cu:p-0 cu:overflow-hidden cu:cursor-pointer',
  'cu:border-8 cu:border-solid cu:border-transparent cu:rounded-full cu:bg-clip-padding cu:bg-(--dot-edge)',
  'cu:[transition:width_.35s_cubic-bezier(.65,0,.35,1),scale_.2s_ease,background-color_.2s_ease] cu:motion-reduce:transition-none',
  'cu:[&:not([aria-current=true]):hover]:[scale:1.6] cu:[&:not([aria-current=true]):focus-visible]:[scale:1.6]',
  'cu:aria-[current=true]:w-[32px] cu:aria-[current=true]:bg-(--dot-track)',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-(--dot-ring) cu:focus-visible:outline-offset-[-5px]',
].join(' ');
const FILL = 'cu:absolute cu:inset-0 cu:block cu:bg-(--dot-fill) cu:origin-left cu:[transform:scaleX(var(--p,1))] cu:[:not([aria-current=true])>&]:[transform:scaleX(0)]';
const TIMED = [
  'cu:[[aria-current=true]>&]:[transform:scaleX(0)] cu:[[aria-current=true]>&]:animate-[cd-fill_var(--dot-t,6s)_linear_forwards]',
  'cu:[.is-paused_&]:[animation-play-state:paused]',
  'cu:motion-reduce:[[aria-current=true]>&]:animate-none cu:motion-reduce:[[aria-current=true]>&]:[transform:none]',
].join(' ');

const WINDOWED = 'cu:data-[dw-on]:[overflow-x:clip] cu:[&>[data-dw=out]]:hidden cu:[&>[data-dw=edge]]:[scale:.6]';

export default function CarouselDots({
  labels, label, active, onSelect, tone = 'dark', timed = false, duration = undefined, fillRef, fillProps, activeClass = undefined,
  controls = undefined, as: Tag = 'div', id = undefined, className,
}) {
  const cls = [ROW, WINDOWED, TONE[tone] || TONE.dark, className].filter(Boolean).join(' ');
  const fillCls = timed ? `${FILL} ${TIMED}` : FILL;
  return (
    <Tag id={id} className={cls} role="group" aria-label={label} data-dots="" style={duration ? { '--dot-t': duration } : undefined}>
      {labels.map((name, i) => {
        const on = i === active;
        const { key: fillKey, ...fill } = (fillProps && fillProps(i, on)) || {};
        return (
          <button key={i} type="button" aria-label={name} aria-controls={controls} aria-current={on ? 'true' : undefined}
            className={on && activeClass ? `${DOT} ${activeClass}` : DOT} onClick={onSelect ? () => onSelect(i) : undefined}>
            <i key={fillKey} aria-hidden="true" ref={on ? fillRef : undefined} className={fillCls} {...fill} />
          </button>
        );
      })}
    </Tag>
  );
}

const DW_SIZE = 5;
const DW_OVER = 8;
const DW_SLOT = 18;

export function initDotWindows() {
  if (window.__dotWindows) return;
  window.__dotWindows = true;
  const mq = matchMedia('(max-width: 640px)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const last = new WeakMap();
  const sync = g => {
    const all = [...g.querySelectorAll(':scope > button')];
    const btns = all.filter(b => !b.hidden);
    if (!mq.matches || btns.length <= DW_OVER) {
      if (g.hasAttribute('data-dw-on')) { g.removeAttribute('data-dw-on'); all.forEach(b => { b.removeAttribute('data-dw'); b.removeAttribute('tabindex'); }); }
      last.delete(g);
      return;
    }
    g.setAttribute('data-dw-on', '');
    const n = btns.length;
    const a = Math.max(0, btns.findIndex(b => b.getAttribute('aria-current') === 'true'));
    const from = Math.max(0, Math.min(a - Math.floor(DW_SIZE / 2), n - DW_SIZE));
    const to = from + DW_SIZE - 1;
    btns.forEach((b, i) => {
      const v = i < from || i > to ? 'out' : (i === from && from > 0) || (i === to && to < n - 1) ? 'edge' : 'in';
      if (b.dataset.dw !== v) b.dataset.dw = v;
      if (v === 'out') b.setAttribute('tabindex', '-1'); else b.removeAttribute('tabindex');
    });
    const prev = last.get(g);
    last.set(g, from);
    if (prev === undefined || prev === from || reduce.matches) return;
    const dx = Math.max(-DW_SIZE, Math.min(DW_SIZE, from - prev)) * DW_SLOT;
    btns.slice(from, to + 1).forEach(b => b.animate([{ translate: `${dx}px 0` }, { translate: '0 0' }], { duration: 350, easing: 'cubic-bezier(.65,0,.35,1)' }));
  };
  const queued = new Set();
  let raf = 0;
  const queue = g => {
    if (!g) return;
    queued.add(g);
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; queued.forEach(sync); queued.clear(); });
  };
  const all = () => document.querySelectorAll('[data-dots]').forEach(queue);
  new MutationObserver(list => {
    for (const m of list) {
      const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (!t) continue;
      const g = t.closest('[data-dots]');
      if (g) queue(g);
      else if (m.type === 'childList') m.addedNodes.forEach(nd => { if (nd.nodeType === 1) (nd.matches('[data-dots]') ? [nd] : nd.querySelectorAll('[data-dots]')).forEach(queue); });
    }
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-current', 'hidden'] });
  mq.addEventListener('change', all);
  all();
}

export function bindCarouselDots(track, group, dotLabel, max = 7) {
  const dots = group ? [...group.querySelectorAll(':scope > button')] : [];
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const step = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
  const stops = () => {
    const c = track.children;
    if (c.length < 2) return 1;
    const s = step(), gap = s - c[0].getBoundingClientRect().width;
    return Math.max(1, c.length - Math.max(1, Math.floor((track.clientWidth - 16 + gap + 1) / s)) + 1);
  };
  dots.forEach((b, k) => b.addEventListener('click', () => {
    const n = stops(), d = Math.min(n, max);
    track.scrollTo({ left: (d > 1 ? Math.round(k / (d - 1) * (n - 1)) : 0) * step(), behavior: smooth() });
  }));
  return () => {
    const edge = track.scrollWidth - track.clientWidth;
    const n = stops(), d = Math.min(n, max);
    const at = track.scrollLeft >= edge - 2 ? n - 1 : Math.min(n - 1, Math.round(track.scrollLeft / (step() || 1)));
    const on = n > 1 ? Math.round(at / (n - 1) * (d - 1)) : 0;
    dots.forEach((b, k) => {
      b.hidden = k >= d;
      b.setAttribute('aria-label', dotLabel(k + 1, d));
      if (k === on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  };
}
