import Button from '@/components/ui/button';
import { COURSE_PAGE as P } from '@/lib/data/course-details';

const DOCK = [
  'cu:fixed cu:left-2.5 cu:right-2.5 cu:bottom-[calc(10px+env(safe-area-inset-bottom))] cu:z-[61] cu:flex cu:flex-col cu:justify-end cu:p-2 cu:rounded-[30px] cu:bg-white',
  'cu:shadow-[0_0_0_1px_rgba(45,18,4,.1),0_16px_36px_-14px_rgba(40,15,0,.45)] cu:opacity-0 cu:invisible cu:[transform:translateY(calc(100%+24px+env(safe-area-inset-bottom)))] cu:will-change-transform',
  'cu:[transition:transform_.28s_cubic-bezier(.4,0,1,1),opacity_.2s_ease_.08s,visibility_0s_.28s,border-radius_.3s_cubic-bezier(.22,.8,.24,1)]',
  'cu:data-[on]:opacity-100 cu:data-[on]:visible cu:data-[on]:[transform:none] cu:data-[on]:[transition:transform_.5s_cubic-bezier(.22,.8,.24,1),opacity_.2s_ease,visibility_0s,border-radius_.3s_cubic-bezier(.22,.8,.24,1)]',
  'cu:data-[open]:rounded-[24px] cu:motion-reduce:transition-none! cu:min-[761px]:hidden',
].join(' ');
const SCRIM = 'cu:fixed cu:inset-0 cu:z-[59] cu:bg-[rgba(30,15,5,.38)] cu:opacity-0 cu:invisible cu:[transition:opacity_.25s_ease,visibility_0s_.25s] cu:data-[on]:opacity-100 cu:data-[on]:visible cu:data-[on]:[transition:opacity_.25s_ease,visibility_0s] cu:motion-reduce:transition-none cu:min-[761px]:hidden';
const PANEL = 'cu:grid cu:grid-rows-[0fr] cu:[transition:grid-template-rows_.32s_cubic-bezier(.22,.8,.24,1)] cu:motion-reduce:transition-none cu:in-data-[open]:grid-rows-[1fr]';
const PANEL_IN = 'cu:min-h-0 cu:overflow-hidden cu:px-2 cu:opacity-0 cu:[transition:opacity_.2s_ease] cu:in-data-[open]:opacity-100 cu:in-data-[open]:[transition:opacity_.25s_ease_.08s]';
const HEAD = 'cu:flex cu:items-center cu:justify-between cu:gap-3 cu:pt-2 cu:pb-1.5 cu:pl-0.5';
const HEAD_T = 'cu:m-0 cu:[font:600_15px/1.3_var(--f)] cu:text-(--ink)';
const X = 'cu:shrink-0';
const SEG = 'cu:flex cu:gap-1 cu:mt-2 cu:p-1 cu:rounded-[14px] cu:bg-[#F9F0E4]';
const OPT = [
  'cu:flex-1 cu:min-w-0 cu:inline-flex cu:items-center cu:justify-center cu:h-10 cu:px-3 cu:rounded-[10px] cu:no-underline cu:whitespace-nowrap',
  'cu:[font:600_14px/1_var(--f)] cu:text-(--ink) cu:[transition:background-color_.3s_var(--ease),color_.3s_var(--ease),scale_.15s_ease] cu:active:scale-[.97] cu:motion-reduce:transition-none',
  'cu:aria-[current=page]:bg-(--brand) cu:aria-[current=page]:text-white cu:aria-[current=page]:cursor-default',
  'cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const PLANS = 'cu:grid cu:grid-cols-2 cu:gap-2 cu:mt-2 cu:[&:has(>:only-child)]:grid-cols-1';
const PLAN = [
  'cu:group cu:relative cu:flex cu:flex-col cu:items-start cu:m-0 cu:pt-3 cu:px-3.5 cu:pb-2.5 cu:rounded-xl cu:border-[1.5px] cu:border-solid cu:border-[rgba(45,18,4,.14)] cu:bg-white cu:text-left cu:cursor-pointer',
  'cu:[transition:border-color_.2s_ease,background-color_.2s_ease,box-shadow_.2s_ease,scale_.15s_ease] cu:active:scale-[.98] cu:motion-reduce:transition-none',
  'cu:aria-checked:border-(--brand) cu:aria-checked:bg-[#FFF4EC]',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const PLAN_T = 'cu:[font:600_14.5px/1.3_var(--f)] cu:text-(--body) cu:[transition:color_.3s_var(--ease)] cu:group-aria-checked:text-(--ink)';
const PLAN_FIG = 'cu:mt-1 cu:whitespace-nowrap cu:[font:700_20px/1.15_var(--f)] cu:tracking-[-.01em] cu:tabular-nums cu:text-(--ink)';
const PLAN_NOTE = 'cu:mt-0.5 cu:[font:400_12.5px/1.3_var(--f)] cu:text-(--body)';
const PLAN_DOT = 'cu:absolute cu:top-3 cu:right-3 cu:size-4 cu:rounded-full cu:border-[1.5px] cu:border-solid cu:border-[rgba(45,18,4,.25)] cu:bg-white cu:[transition:border-color_.3s_var(--ease),box-shadow_.3s_var(--ease)] cu:motion-reduce:transition-none cu:group-aria-checked:border-(--brand) cu:group-aria-checked:shadow-[inset_0_0_0_3px_#fff,inset_0_0_0_8px_var(--brand)]';
const NOTE = 'cu:mt-3 cu:mb-2.5 cu:mx-0.5 cu:[font:400_13px/1.4_var(--f)] cu:text-[#6E5E52]';
const BAR = 'cu:grid cu:grid-cols-2 cu:items-center cu:gap-2 cu:[transition:padding_.3s_ease] cu:in-data-[open]:pt-2 cu:in-data-[open]:border-0 cu:in-data-[open]:border-t cu:in-data-[open]:border-solid cu:in-data-[open]:border-[#F0E6DA]';
const SUM = [
  'cu:relative cu:min-w-0 cu:grid cu:content-center cu:gap-px cu:min-h-11 cu:m-0 cu:py-[3px] cu:pl-3.5 cu:pr-8 cu:border-0 cu:rounded-full cu:bg-[#FBF5EE] cu:shadow-[inset_0_0_0_1px_#E6D6C4] cu:text-left cu:cursor-pointer cu:[-webkit-tap-highlight-color:transparent]',
  'cu:[transition:background-color_.2s_ease,box-shadow_.2s_ease,transform_.15s_cubic-bezier(.22,.8,.24,1)] cu:active:bg-[#F3E8D6] cu:active:scale-[.98] cu:motion-reduce:transition-none',
  'cu:aria-expanded:bg-[#F3E8D6] cu:aria-expanded:shadow-[inset_0_0_0_1px_#C9B297] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const STATIC = 'cu:min-w-0 cu:grid cu:gap-px cu:pl-3';
const SEL = 'cu:block cu:truncate cu:[font:600_13.5px/1.2_var(--f)] cu:text-(--ink)';
const FEE = 'cu:block cu:whitespace-nowrap cu:[font:400_12.5px/1.3_var(--f)] cu:text-(--body)';
const CHEV = 'cu:absolute cu:right-3 cu:top-1/2 cu:-mt-[9px] cu:size-[18px] cu:text-(--brand) cu:[transition:transform_.3s_cubic-bezier(.22,.8,.24,1)] cu:motion-reduce:transition-none cu:group-aria-expanded/sum:[transform:rotate(180deg)]';

const svg = (d) => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{d}</svg>;

export default function CourseDock({ v }) {
  const D = P.dock;
  const mode = v.modes?.find((m) => m.current);
  const plan = v.addon?.[0];
  const fee = plan?.fig ?? v.price?.fig;
  const pick = Boolean(v.modes || v.addon);
  const sel = [mode?.label, plan?.label].filter(Boolean).join(' · ') || v.start?.val;
  const feeLine = fee ? `${fee} ${P.card.gst}` : P.card.noFee;
  const dur = v.strip?.find((f) => f.k === 'dur')?.val;
  return (
    <>
      {pick && <div className={SCRIM} aria-hidden="true" data-dock-scrim></div>}
      <div className={DOCK} aria-hidden="true" data-course-dock>
        {pick && (
          <div className={PANEL} id="courseDockPanel" role="region" aria-label={P.card.choose} inert data-dock-panel>
            <div className={PANEL_IN}>
              <div className={HEAD}>
                <p className={HEAD_T} id="courseDockK">{P.card.choose}</p>
                <Button variant="outline" size="xs" className={X} iconOnly iconStart="close" label={D.close} shadow={false} data-dock-x="" />
              </div>
              {v.modes && (
                <nav className={SEG} aria-label={D.mode}>
                  {v.modes.map((m) => <a key={m.href} className={OPT} href={m.href} aria-current={m.current ? 'page' : undefined} data-course-mode="">{m.label}</a>)}
                </nav>
              )}
              {v.addon && (
                <div className={PLANS} role="radiogroup" aria-label={D.plan}>
                  {v.addon.map((o, i) => (
                    <button key={o.id} type="button" role="radio" aria-checked={i === 0} tabIndex={i === 0 ? 0 : -1} className={PLAN} data-dock-plan={o.id} data-label={o.label} data-fee={o.fig}>
                      <span className={PLAN_DOT} aria-hidden="true"></span>
                      <span className={PLAN_T}>{o.label}</span>
                      <b className={PLAN_FIG}>{o.fig}</b>
                      <span className={PLAN_NOTE}>{P.card.gst}</span>
                    </button>
                  ))}
                </div>
              )}
              {v.start && <p className={NOTE}>{D.note(v.start.val, dur)}</p>}
            </div>
          </div>
        )}
        <div className={BAR}>
          {pick ? (
            <button type="button" className={`cu:group/sum ${SUM}`} aria-expanded="false" aria-controls="courseDockPanel" aria-label={`${sel}, ${feeLine}. ${D.change}`} tabIndex={-1} data-dock-sum data-mode={mode?.label ?? ''} data-gst={P.card.gst} data-change={D.change}>
              <span className={SEL} data-dock-sel>{sel}</span>
              <span className={FEE} data-dock-fee>{feeLine}</span>
              <span className={CHEV}>{svg(<path d="M4 6l4 4 4-4" />)}</span>
            </button>
          ) : (
            <p className={`${STATIC} cu:m-0`}><span className={SEL}>{sel}</span><span className={FEE}>{feeLine}</span></p>
          )}
          <Button href="/#contact" size="sm" shadow={false} className="cu:min-w-0 cu:w-full!" tabIndex={-1} data-talk="">{P.card.primary}</Button>
        </div>
      </div>
    </>
  );
}

const inView = (el) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.top < innerHeight && r.bottom > 0;
};

let dockBound = false;
const dockApi = { sync() {}, paint() {}, close() {} };

export function initCourseDock() {
  const course = document.getElementById('course');
  const dock = course?.querySelector('[data-course-dock]');
  const old = [...document.querySelectorAll('body > [data-course-dock]')];
  const wasOpen = old.some((d) => d.hasAttribute('data-open'));
  const wasOn = old.some((d) => d.hasAttribute('data-on'));
  old.forEach((d) => d.remove());
  document.querySelectorAll('body > [data-dock-scrim]').forEach((s) => s.remove());
  if (!dock) { document.documentElement.removeAttribute('data-dock-on'); return; }
  const scrim = course.querySelector('[data-dock-scrim]');
  if (scrim) document.body.append(scrim);
  document.body.append(dock);

  const phone = matchMedia('(max-width: 760px)');
  const sum = dock.querySelector('[data-dock-sum]');
  const panel = dock.querySelector('[data-dock-panel]');
  const plans = [...dock.querySelectorAll('[data-dock-plan]')];
  const focusables = () => dock.querySelectorAll('[data-dock-sum], [data-talk]');

  const paint = () => {
    const r = document.querySelector('input[name="coursePlan"]:checked');
    const b = plans.find((x) => x.dataset.dockPlan === r?.value) ?? plans[0];
    plans.forEach((x) => { x.setAttribute('aria-checked', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
    if (!b || !sum) return;
    const sel = [sum.dataset.mode, b.dataset.label].filter(Boolean).join(' · ');
    const fee = `${b.dataset.fee} ${sum.dataset.gst}`;
    dock.querySelector('[data-dock-sel]').textContent = sel;
    dock.querySelector('[data-dock-fee]').textContent = fee;
    sum.setAttribute('aria-label', `${sel}, ${fee}. ${sum.dataset.change}`);
    const hero = document.querySelector('[data-hero-fee]');
    if (hero) {
      const k = hero.querySelector('[data-hero-fee-k]');
      k.textContent = k.textContent.replace(/·.*$/, `· ${b.dataset.label}`);
      hero.querySelector('[data-hero-fee-v]').textContent = b.dataset.fee;
    }
  };

  const isOpen = () => dock.hasAttribute('data-open');
  const open = () => {
    if (!panel) return;
    paint();
    dock.toggleAttribute('data-open', true);
    scrim?.toggleAttribute('data-on', true);
    sum.setAttribute('aria-expanded', 'true');
    panel.inert = false;
  };
  const close = (focus) => {
    if (!isOpen()) return;
    dock.removeAttribute('data-open');
    scrim?.removeAttribute('data-on');
    sum.setAttribute('aria-expanded', 'false');
    panel.inert = true;
    if (focus) sum.focus({ preventScroll: true });
  };

  const show = (on) => {
    if (on === dock.hasAttribute('data-on')) return;
    dock.toggleAttribute('data-on', on);
    dock.setAttribute('aria-hidden', String(!on));
    focusables().forEach((el) => { el.tabIndex = on ? 0 : -1; });
    document.documentElement.toggleAttribute('data-dock-on', on);
    if (!on) close(false);
  };
  const aside = () => [document.querySelector('[data-fees]'), document.getElementById('contact'), document.getElementById('site-footer')];

  sum?.addEventListener('click', () => (isOpen() ? close(false) : open()));
  dock.querySelector('[data-dock-x]')?.addEventListener('click', () => close(true));
  scrim?.addEventListener('click', () => close(false));
  plans.forEach((b) => {
    b.addEventListener('click', () => {
      const r = document.querySelector(`input[name="coursePlan"][value="${b.dataset.dockPlan}"]`);
      if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
      paint();
    });
    b.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      const n = plans[(plans.indexOf(b) + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + plans.length) % plans.length];
      n.click();
      n.focus();
    });
  });
  dockApi.sync = () => show(phone.matches && dock.isConnected && !aside().some(inView));
  dockApi.paint = paint;
  dockApi.close = () => close(true);
  const still = wasOn ? [dock, panel, panel?.firstElementChild, dock.lastElementChild, scrim].filter(Boolean) : [];
  still.forEach((el) => { el.style.transition = 'none'; });
  dockApi.sync();
  paint();
  if (wasOpen && dock.hasAttribute('data-on')) open();
  if (still.length) {
    void dock.offsetHeight;
    requestAnimationFrame(() => still.forEach((el) => { el.style.transition = ''; }));
  }

  if (dockBound) return;
  dockBound = true;
  let raf = 0;
  const ask = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; dockApi.sync(); }); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  document.addEventListener('change', (e) => { if (e.target.name === 'coursePlan') dockApi.paint(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') dockApi.close(); });
}
