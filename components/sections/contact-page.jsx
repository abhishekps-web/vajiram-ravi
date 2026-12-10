import TalkToUs from '@/components/sections/home/talk-to-us';
import TalkForm, { bindTalkForm, SupportForm, bindSupportForm } from '@/components/ui/talk-form';
import Tabs, { initTabs } from '@/components/ui/tabs';
import { CONTACT_PAGE as P, CENTRE } from '@/lib/data/contact';

const FORM_ID = 'c-';
const SUPPORT_ID = 's-';
// the jaali drifts a little against the pointer (user 2026-12-11, "a slight bg pattern movement while hovering"): the closing CTA's
// mouse follow (page-motion.js), `--bgx` / `--bgy` set by `initPatternFollow`; Talk to us' one-off hover shift is off here, since the
// section fills the screen and the pointer is nearly always in it already
const SCREEN = 'cu:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))] cu:flex cu:flex-col cu:justify-center cu:*:w-full cu:before:[translate:var(--bgx,0px)_var(--bgy,0px)] cu:fine:hover:before:[transform:none]!';
const COLS = 'cu:min-[1101px]:grid-cols-[minmax(0,1fr)_minmax(0,600px)]! cu:min-[1101px]:gap-x-[clamp(48px,7vw,120px)]! cu:[&>div:first-child>.h2]:m-0';

const TXT = 'cu:m-0 cu:max-w-[540px] cu:[font:400_clamp(18px,1.5vw,21px)/1.6_var(--f)] cu:text-white cu:text-pretty';
const LINK = 'cu:text-white cu:font-semibold cu:underline cu:decoration-1 cu:underline-offset-4 cu:decoration-white/60 cu:[transition:text-decoration-color_.3s_var(--ease)] cu:fine:hover:decoration-white cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-white cu:rounded-[2px] cu:whitespace-nowrap';
const RULE = 'cu:block cu:h-px cu:max-w-[540px] cu:my-[clamp(28px,4svh,48px)] cu:bg-[linear-gradient(90deg,rgba(255,255,255,.7),rgba(255,255,255,.15))] cu:origin-left cu:[transition:transform_1s_var(--ease)_.5s] cu:[.fx-on_.rv:not(.in)_&]:scale-x-0';
const MAP = 'cu:group/map cu:relative cu:flex-none cu:size-[clamp(140px,11vw,168px)] cu:rounded-(--r-card) cu:overflow-hidden cu:bg-[#F3E8D6] cu:shadow-[0_18px_36px_-22px_rgba(43,18,6,.6)] cu:[transition:translate_.4s_var(--ease),box-shadow_.4s_var(--ease)] cu:fine:hover:-translate-y-1 cu:fine:hover:shadow-[0_24px_44px_-22px_rgba(43,18,6,.7)] cu:max-[480px]:size-[120px]';
// both forms share one cell and the box keeps the taller one's height, so switching tabs moves nothing (user 2026-12-11, "there
// is a jump while switching the tabs": the column is centred in a full-screen section, so a 64px shorter form moved the tabs 32px)
const PANELS = 'cu:grid cu:items-start';
const PANEL = 'cu:[grid-area:1/1] cu:min-w-0 cu:data-off:invisible';
const LBL ='cu:m-0 cu:[font:700_13px/1.2_var(--f)] cu:tracking-[.08em] cu:uppercase cu:text-white/80';
const ADDR = 'cu:mt-3 cu:mb-0 cu:not-italic cu:[font:400_clamp(18px,1.5vw,21px)/1.5_var(--f)] cu:text-white';

function Reach() {
  const R = P.reach;
  const I = P.institute;
  return (
    <div>
      <p className={TXT}>
        {R.before}{' '}
        {R.phones.map((ph, i) => (
          <span key={ph.href}><a href={ph.href} className={LINK}>{ph.label}</a>{i < R.phones.length - 1 ? ', ' : ' '}</span>
        ))}
        {R.or}{' '}<a href={`mailto:${R.email}`} className={LINK}>{R.email}</a>
      </p>
      <span aria-hidden="true" className={RULE} />
      <div className="cu:flex cu:items-center cu:gap-[clamp(20px,2.4vw,36px)]">
        <div className={MAP}>
          <iframe src={CENTRE.embed} title={I.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="cu:absolute cu:inset-0 cu:size-full cu:border-0" />
        </div>
        <div className="cu:min-w-0">
          <h2 className={LBL}>{I.label}</h2>
          <address className={ADDR}>
            {I.lines.map((l) => <span key={l} className="cu:block">{l}</span>)}
          </address>
          <a href={CENTRE.maps} target="_blank" rel="noopener noreferrer" className={`${LINK} cu:inline-block cu:mt-3 cu:[font:600_15px/1.4_var(--f)]`} aria-label={`${I.directions} to ${CENTRE.address} (opens in a new tab)`}>{I.directions}</a>
        </div>
      </div>
    </div>
  );
}

function Forms() {
  const F = P.forms;
  return (
    <div className="rv cu:w-full cu:min-w-0 cu:max-[1100px]:max-w-[720px] cu:max-[1100px]:justify-self-center" style={{ '--d': '.28s' }} data-contact-forms="">
      <Tabs items={F.tabs.map((t) => ({ id: t.id, label: t.label, domId: `cf-tab-${t.id}` }))} value="counsel" label={F.label} variant="fill" className="cu:mb-4 cu:[&_.tabs__list]:isolate" />
      <div className={PANELS}>
        <div role="tabpanel" id="cf-panel-counsel" aria-labelledby="cf-tab-counsel" data-panel="counsel" className={PANEL}>
          <TalkForm p={FORM_ID} source="contact-page" className="cu:w-full cu:max-w-none!" />
        </div>
        <div role="tabpanel" id="cf-panel-support" aria-labelledby="cf-tab-support" data-panel="support" data-off="" inert className={PANEL}>
          <SupportForm p={SUPPORT_ID} className="cu:w-full cu:max-w-none!" />
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return <TalkToUs p={FORM_ID} source="contact-page" heading="h1" title={P.talkTitle} intro="" eyebrow={false} aside={<Reach />} className={SCREEN} innerClassName={COLS} form={<Forms />} />;
}

function initPatternFollow(sec) {
  if (!sec || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let w = 1, h = 1, tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const loop = () => {
    x += (tx - x) * 0.06; y += (ty - y) * 0.06;
    sec.style.setProperty('--bgx', `${(-x * 14).toFixed(2)}px`);
    sec.style.setProperty('--bgy', `${(-y * 10).toFixed(2)}px`);
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(loop) : 0;
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(loop); };
  // still while the pointer is on the white form card (user 2026-12-11, "no need of hover effect transition when i am inside the
  // contact card white"): it holds where it is and follows again back on the orange
  const at = (e) => { if (e.target.closest?.('[data-panel]')) return; const r = sec.getBoundingClientRect(); w = r.width; h = r.height; tx = (e.clientX - r.left) / w * 2 - 1; ty = (e.clientY - r.top) / h * 2 - 1; go(); };
  sec.addEventListener('pointermove', at);
  sec.addEventListener('pointerleave', () => { tx = 0; ty = 0; go(); });
}

export function initContactForm() {
  if (document.getElementById(`${FORM_ID}form`)) bindTalkForm(FORM_ID);
  const box = document.querySelector('[data-contact-forms]');
  if (!box || box._bound) return;
  box._bound = true;
  bindSupportForm(SUPPORT_ID);
  initPatternFollow(box.closest('section'));
  // the swap (user 2026-12-11, "add a smooth seamless transition while switching the height and tab"): the old form fades out while
  // the new one fades in, and the card's foot glides from one form's height to the other's (clip-path, with room left for the shadow);
  // the cell keeps the taller form's height, so the tabs never move. At once under reduced motion.
  const panels = [...box.querySelectorAll('[data-panel]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const ROOM = 48;
  const clip = (cut) => `inset(-${ROOM}px -${ROOM}px ${cut - ROOM}px -${ROOM}px)`;
  let cur = panels.find((p) => !p.hasAttribute('data-off'))?.dataset.panel;
  let anims = [];
  initTabs(box.querySelector('.tabs'), {
    onSelect: (id) => {
      if (id === cur) return;
      const from = panels.find((p) => p.dataset.panel === cur), to = panels.find((p) => p.dataset.panel === id);
      cur = id;
      anims.forEach((a) => a.cancel()); anims = [];
      panels.forEach((p) => { p.inert = p !== to; if (p !== to && p !== from) p.setAttribute('data-off', ''); });
      to.removeAttribute('data-off');
      if (!from || reduce.matches || !to.animate) { from?.setAttribute('data-off', ''); return; }
      const hF = from.offsetHeight, hT = to.offsetHeight;
      const T = { duration: 420, easing: 'cubic-bezier(.2, .7, .2, 1)' };
      const out = from.animate([{ opacity: 1, clipPath: clip(0) }, { opacity: 0, clipPath: clip(Math.max(0, hF - hT)) }], T);
      const inn = to.animate([{ opacity: 0, clipPath: clip(Math.max(0, hT - hF)) }, { opacity: 1, clipPath: clip(0) }], T);
      anims = [out, inn];
      out.onfinish = () => { from.setAttribute('data-off', ''); anims = []; };
    },
  });
}
