import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import TalkForm, { bindTalkForm } from '@/components/ui/talk-form';
import { $, esc } from '@/lib/site';
import '@/app/tailwind-sections.css';

const delay = s => ({ '--d': `${s}s` });

export const TALK_GROUND = [
  'cu:relative cu:isolate cu:overflow-hidden cu:text-white',
  'cu:[background:radial-gradient(48%_60%_at_85%_20%,rgba(255,190,130,.3),transparent_70%),radial-gradient(45%_55%_at_8%_100%,rgba(170,70,30,.25),transparent_70%),linear-gradient(135deg,#E8683A_0%,#D45A2A_55%,#C24E22_100%)]',
  'cu:before:absolute cu:before:inset-[-44px] cu:before:-z-1 cu:before:pointer-events-none cu:before:opacity-[.14]',
  'cu:before:[background:url(/assets/img/patterns/jaali.svg)_0_0/44px_44px_repeat] cu:max-[640px]:before:[background-size:32px_32px]',
  'cu:before:[mask:radial-gradient(78%_70%_at_50%_55%,transparent_40%,#000_100%)]',
  'cu:before:[transition:opacity_.9s_var(--ease),transform_1.2s_var(--ease)]',
  'cu:fine:hover:before:[transform:translate(22px,-22px)] cu:motion-reduce:before:transition-none cu:motion-reduce:before:[transform:none]',
].join(' ');

const SECTION = `${TALK_GROUND} cu:[.fx-on_&:not(:has(h2.in))]:before:opacity-0 cu:[.fx-on_&:not(:has(h2.in))]:before:[transform:translateY(18px)]`;

const INNER = [
  'cu:relative cu:grid cu:grid-cols-[minmax(0,1fr)_minmax(0,600px)] cu:gap-x-[56px] cu:gap-y-(--hd-gap) cu:*:min-w-0',
  'cu:min-[901px]:items-center',
  'cu:min-[1101px]:max-[1279px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] cu:min-[1101px]:max-[1279px]:gap-x-[48px]',
  'cu:max-[1100px]:grid-cols-[minmax(0,1fr)]',
].join(' ');

const INNER_V = 'cu:relative cu:grid cu:grid-cols-[minmax(0,1fr)] cu:justify-items-center cu:gap-y-(--hd-gap) cu:*:min-w-0';

const HEAD = 'cu:relative cu:flex cu:flex-col';

const FIT = 'cu:flex cu:flex-col cu:justify-center cu:min-[1101px]:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))] cu:min-[1101px]:[#contact&]:py-[clamp(24px,4.5svh,64px)]!';
const INNER_FIT = [
  'cu:w-full cu:gap-y-0',
  'cu:[&>form]:mt-(--hd-gap) cu:max-[1100px]:[&>form]:justify-self-center cu:max-[1100px]:[&>form]:w-full cu:max-[1100px]:[&>form]:max-w-[720px]',
  'cu:min-[1101px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,540px)]! cu:min-[1101px]:gap-x-[clamp(16px,1.6vw,24px)] cu:min-[1101px]:items-stretch! cu:min-[1101px]:[&>form]:self-stretch',
].join(' ');
const HEAD_FIT = [
  'cu:contents cu:[&>.h2]:mx-auto cu:[&>.h2]:text-center cu:[&>.intro]:mx-auto cu:[&>.intro]:text-center cu:[&>.intro]:text-balance',
  'cu:min-[1101px]:[&>*]:col-span-full cu:min-[1101px]:[&>.h2]:text-nowrap',
].join(' ');
const ASIDE = 'cu:mt-(--hd-gap) cu:max-[1100px]:order-2 cu:max-[1100px]:justify-self-center cu:max-[1100px]:w-full cu:max-[1100px]:max-w-[720px] cu:min-[1101px]:col-span-1! cu:min-[1101px]:flex cu:min-[1101px]:*:flex-1';
const OR = [
  'cu:flex cu:items-center cu:gap-[14px] cu:m-0 cu:mt-(--hd-gap) cu:text-white cu:max-[1100px]:order-1 cu:max-[1100px]:justify-self-center cu:max-[1100px]:w-full cu:max-[1100px]:max-w-[720px]',
  "cu:before:content-[''] cu:after:content-[''] cu:before:flex-1 cu:after:flex-1 cu:before:h-px cu:after:h-px",
  'cu:before:bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.55))] cu:after:bg-[linear-gradient(90deg,rgba(255,255,255,.55),rgba(255,255,255,0))]',
  'cu:min-[1101px]:flex-col cu:min-[1101px]:before:h-auto cu:min-[1101px]:after:h-auto cu:min-[1101px]:before:w-px cu:min-[1101px]:after:w-px',
  'cu:min-[1101px]:before:bg-[linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.55))] cu:min-[1101px]:after:bg-[linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,0))]',
].join(' ');
const OR_MARK = 'cu:flex-none cu:[font:700_13px/1_var(--f)] cu:tracking-[.06em] cu:uppercase cu:text-white';
const HEAD_V = 'cu:relative cu:flex cu:flex-col cu:items-center cu:text-center cu:[&_.h2]:mx-auto cu:[&_.intro]:mx-auto';

export default function TalkToUs({ p = '', source = 'homepage', vertical = false, small = false, preset = '', heading: H = 'h2', title = 'Need assistance? Talk to our expert counsellor.', intro = 'Schedule a free call with a Vajiram & Ravi counsellor to answer your questions, with no pressure to enroll.', aside = null, or = '', fit = false, className = '', innerClassName = '', eyebrow = true, form = null, top = null }) {
  return (
    <SectionWrapper id="contact" labelledBy={`${p}counH`} compact className={`${fit ? `${SECTION} ${FIT}` : SECTION} ${className}`.trim()}>
      {/* top: a row above the section's grid (the contact page's breadcrumb, user 2026-12-11); none by default */}
      {top}
      <div className={`${vertical ? INNER_V : fit ? `${INNER} ${INNER_FIT}` : INNER} ${innerClassName}`.trim()}>
        <div className={vertical ? HEAD_V : fit ? HEAD_FIT : HEAD}>
          {eyebrow && <SectionLabel tone="dark" align={vertical || fit ? 'center' : 'start'}>Talk to us</SectionLabel>}
          <H id={`${p}counH`} className={`h2 h2--sec rv cu:text-white!${small ? " cu:[font:500_clamp(26px,2.8vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)]! cu:tracking-[-.01em]!" : ""}`} style={delay(.12)}>{title}</H>
          {intro && <p className={`intro rv ${fit ? 'cu:max-w-[520px]! cu:min-[1101px]:max-w-[800px]!' : 'cu:max-w-[520px]!'} cu:text-[rgba(255,255,255,.92)]!`} style={delay(.2)}>{intro}</p>}
          {aside && <div className={`${ASIDE} rv`} style={delay(.36)}>{aside}</div>}
        </div>
        {aside && or && <p className={`${OR} rv`} style={delay(.32)}><span className={OR_MARK}>{or}</span></p>}
        {form || <TalkForm p={p} source={source} preset={preset} className={`rv${vertical ? ' cu:w-full cu:max-w-[600px]' : ''}`} style={delay(.28)} />}
      </div>
    </SectionWrapper>
  );
}

export function initTalkToUs() {
  const form = bindTalkForm();
  if (!form) return;
  const fProg = $('#fProg');
  document.addEventListener('click', e => {
    const prog = e.target.closest('[data-prog]')?.dataset.prog;
    if (!prog) return;
    if (![...fProg.options].some(o => o.value === prog)) fProg.insertAdjacentHTML('beforeend', `<option>${esc(prog)}</option>`);
    fProg.value = prog;
    fProg.dispatchEvent(new Event('change', { bubbles: true }));
  });
}
