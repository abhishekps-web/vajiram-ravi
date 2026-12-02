import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import '@/app/tailwind-sections.css';

const GRID = [
  'cu:grid cu:max-w-[1240px] cu:mx-auto cu:grid-cols-[minmax(0,1fr)_minmax(0,360px)] cu:gap-x-12 cu:items-start',
  'cu:[grid-template-areas:"hero_card""strip_card""body_card"] cu:grid-rows-[auto_auto_1fr]',
  'cu:max-[1100px]:grid-cols-[minmax(0,1fr)] cu:max-[1100px]:[grid-template-areas:"hero""card""strip""body"] cu:max-[1100px]:grid-rows-none',
].join(' ');

const HERO = [
  'cu:[grid-area:hero] cu:relative cu:pb-[72px] cu:text-[#FFF8EE] cu:max-[1100px]:pb-8',
  "cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:bottom-[-56px]",
  'cu:before:top-[calc(var(--sec-y)*-.65_-_var(--hdr-h)_-_var(--hdr-gap))] cu:before:bg-[#2B1206]',
  'cu:max-[1100px]:before:bottom-0',
].join(' ');
const GLOW = 'cu:pointer-events-none cu:absolute cu:-z-1 cu:right-[-30vw] cu:top-[-120px] cu:size-[620px] cu:rounded-full cu:bg-[radial-gradient(closest-side,rgba(194,65,12,.34),transparent)] cu:max-[1100px]:hidden';

const CRUMBS = 'cu:flex cu:flex-wrap cu:items-center cu:gap-x-2.5 cu:gap-y-1 cu:m-0 cu:p-0 cu:list-none cu:[font:600_14px/1.4_var(--f)] cu:text-[rgba(255,248,238,.55)]';
const CRUMB_A = 'cu:text-[#FFD48A] cu:no-underline cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:hover:[background-size:100%_1px] cu:focus-visible:[background-size:100%_1px] cu:focus-visible:outline-none';
const TITLE = 'cu:mt-5 cu:mb-0 cu:max-w-[820px] cu:[font:500_clamp(32px,3.4vw,48px)/1.08_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.02em] cu:text-balance';
const LEDE = 'cu:mt-4 cu:mb-0 cu:max-w-[700px] cu:[font:400_19px/1.55_var(--f)] cu:text-[rgba(255,248,238,.82)] cu:text-pretty cu:max-[640px]:text-[17px]';
const BADGE = 'cu:inline-flex cu:items-center cu:h-7 cu:px-3 cu:rounded-md cu:bg-[#FFD48A] cu:text-[#2B1206] cu:[font:700_12px/1_var(--f)] cu:tracking-[.08em] cu:uppercase';
const META = 'cu:flex cu:flex-wrap cu:gap-x-6 cu:gap-y-2 cu:mt-4 cu:mb-0 cu:p-0 cu:list-none cu:[font:500_14px/1.4_var(--f)] cu:text-[rgba(255,248,238,.78)]';
const META_I = 'cu:inline-flex cu:items-center cu:gap-2 cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:text-[#FFD48A]';

const STRIP = [
  'cu:[grid-area:strip] cu:relative cu:z-1 cu:flex cu:items-stretch cu:overflow-hidden cu:rounded-(--r-box,16px) cu:bg-white',
  'cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:shadow-[0_24px_48px_-28px_rgba(122,42,10,.35)]',
  'cu:max-[1100px]:mt-6 cu:max-[760px]:flex-col',
].join(' ');
const STRIP_SEAL = [
  'cu:flex cu:flex-col cu:items-center cu:justify-center cu:gap-2 cu:shrink-0 cu:w-[132px] cu:px-4 cu:py-5 cu:bg-(--brand) cu:text-white cu:text-center',
  'cu:[font:700_15px/1.2_var(--f)] cu:[&_svg]:size-7 cu:[&_svg]:[transition:transform_.6s_var(--spring,ease)] cu:fine:hover:[&_svg]:[transform:rotate(-12deg)_scale(1.08)]',
  'cu:max-[760px]:w-auto cu:max-[760px]:flex-row cu:max-[760px]:py-3',
].join(' ');
const STRIP_TXT = 'cu:flex-1 cu:self-center cu:m-0 cu:px-6 cu:py-5 cu:[font:400_15px/1.55_var(--f)] cu:text-(--body) cu:min-w-0';
const STRIP_A = 'cu:text-(--brand) cu:underline cu:decoration-[rgba(194,65,12,.35)] cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:hover:decoration-(--brand) cu:focus-visible:decoration-(--brand)';
const STAT = [
  'cu:group cu:flex cu:flex-col cu:items-center cu:justify-center cu:w-[168px] cu:shrink-0 cu:px-4 cu:py-4 cu:text-center cu:no-underline cu:text-(--ink)',
  'cu:border-0 cu:border-l cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:max-[760px]:w-auto cu:max-[760px]:flex-1 cu:max-[760px]:first:border-l-0',
].join(' ');
const STATS = 'cu:flex cu:shrink-0 cu:max-[760px]:border-0 cu:max-[760px]:border-t cu:max-[760px]:border-solid cu:max-[760px]:border-[rgba(45,18,4,.08)]';
const STAT_FIG = 'cu:block cu:[font:700_30px/1_var(--f-n,var(--f-title,serif))] cu:text-(--brand) cu:[transition:transform_.35s_var(--ease)] cu:fine:group-hover:[transform:translateY(-3px)]';
const STAT_LBL = 'cu:block cu:mt-1.5 cu:[font:500_13px/1.35_var(--f)] cu:text-(--body)';

const BODY = 'cu:[grid-area:body] cu:flex cu:flex-col cu:gap-8 cu:mt-10';
const BOX = 'cu:rounded-(--r-box,16px) cu:bg-white cu:border cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:px-7 cu:py-7 cu:max-[640px]:px-5 cu:max-[640px]:py-6';
const BOX_H = 'cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)';
const LEARN = 'cu:grid cu:grid-cols-2 cu:gap-x-8 cu:gap-y-4 cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:max-[760px]:grid-cols-1';
const LEARN_I = 'cu:flex cu:gap-3 cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:[&_svg]:mt-1 cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:text-(--brand)';
const INCS = 'cu:grid cu:grid-cols-2 cu:gap-x-10 cu:gap-y-3.5 cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:max-[760px]:grid-cols-1';
const INCS_I = 'cu:flex cu:items-start cu:gap-3.5 cu:[font:400_15.5px/1.45_var(--f)] cu:text-(--body) cu:[&_svg]:mt-[1px] cu:[&_svg]:size-[18px] cu:[&_svg]:shrink-0 cu:[&_svg]:text-(--ink) cu:[&_svg]:[stroke-width:1.6]';
const CC_HEAD = 'cu:flex cu:flex-wrap cu:items-baseline cu:justify-between cu:gap-x-6 cu:gap-y-1 cu:mt-4';
const CC_SUM = 'cu:m-0 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body)';
const CC_ALL = 'cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:700_14.5px/1.5_var(--f)] cu:text-(--brand) cu:underline cu:decoration-transparent cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:hover:decoration-current cu:focus-visible:decoration-current cu:focus-visible:outline-none';
const CC_LIST = 'cu:mt-3 cu:overflow-hidden cu:rounded-[10px] cu:border cu:border-solid cu:border-[rgba(45,18,4,.12)] cu:[&>details+details]:[border-top:1px_solid_rgba(45,18,4,.12)] cu:[&>[hidden]]:hidden!';
const CC_SEC = 'cu:group/sec';
const CC_SUMMARY = [
  'cu:flex cu:items-center cu:gap-3 cu:px-5 cu:py-4 cu:bg-[#FBF6EF] cu:cursor-pointer cu:list-none cu:[&::-webkit-details-marker]:hidden',
  'cu:[transition:background-color_.25s_var(--ease)] cu:hover:bg-[#F6EDE1] cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const CC_CHEV = 'cu:size-4 cu:shrink-0 cu:text-(--ink) cu:[transition:transform_.3s_var(--ease)] cu:group-open/sec:[transform:rotate(180deg)] cu:motion-reduce:transition-none';
const CC_T = 'cu:flex-1 cu:min-w-0 cu:[font:700_15.5px/1.4_var(--f)] cu:text-(--ink)';
const CC_N = 'cu:shrink-0 cu:[font:400_14px/1.4_var(--f)] cu:text-(--body)';
const CC_ITEMS = 'cu:m-0 cu:px-5 cu:py-3 cu:list-none cu:bg-white cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.12)]';
const CC_ITEM = 'cu:flex cu:items-center cu:gap-3.5 cu:py-2 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body) cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:text-(--ink) cu:[&_svg]:[stroke-width:1.6]';
const CC_MORE = 'cu:mt-4';
const REQS = 'cu:mt-4 cu:mb-0 cu:pl-5 cu:list-disc cu:marker:text-(--ink) cu:[&>li]:pl-2 cu:[&>li+li]:mt-2.5 cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body)';
const DESC = [
  'cu:relative cu:mt-4 cu:overflow-hidden cu:max-h-[10em] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:[&>p]:m-0 cu:[&>p+p]:mt-4',
  'cu:[transition:max-height_.5s_var(--ease)] cu:motion-reduce:transition-none',
  "cu:after:content-[''] cu:after:absolute cu:after:inset-x-0 cu:after:bottom-0 cu:after:h-24 cu:after:pointer-events-none cu:after:bg-[linear-gradient(to_bottom,rgba(255,255,255,0),#fff)] cu:after:[transition:opacity_.3s_var(--ease)]",
  'cu:data-[open]:after:opacity-0 cu:data-[fits]:after:hidden cu:data-[fits]:max-h-none',
].join(' ');
const DESC_BTN = 'cu:inline-flex cu:items-center cu:gap-1.5 cu:mt-3 cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:700_15px/1.5_var(--f)] cu:text-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:[&_svg]:size-4 cu:[&_svg]:[transition:transform_.3s_var(--ease)] cu:aria-expanded:[&_svg]:[transform:rotate(180deg)] cu:[&[hidden]]:hidden';
const INST = 'cu:mt-5 cu:[&+&]:mt-9 cu:[&+&]:pt-9 cu:[&+&]:[border-top:1px_solid_rgba(45,18,4,.12)]';
const INST_NAME = 'cu:m-0 cu:[font:700_19px/1.3_var(--f)]';
const INST_A = 'cu:text-(--brand) cu:underline cu:underline-offset-[5px] cu:decoration-[1.5px] cu:decoration-[color-mix(in_srgb,var(--brand)_45%,transparent)] cu:[transition:text-decoration-color_.25s_var(--ease)] cu:hover:decoration-current cu:focus-visible:decoration-current cu:focus-visible:outline-none';
const INST_SUB = 'cu:mt-1.5 cu:mb-0 cu:[font:400_16px/1.45_var(--f)] cu:text-[#6A6F73]';
const INST_ROW = 'cu:flex cu:items-center cu:gap-8 cu:mt-5 cu:max-[480px]:gap-4';
const INST_PIC = 'cu:block cu:size-36 cu:shrink-0 cu:rounded-full cu:object-cover cu:object-top cu:bg-[#EADBC4] cu:max-[480px]:size-24';
const INST_FACTS = 'cu:m-0 cu:p-0 cu:list-none cu:grid cu:gap-3';
const INST_FACT = 'cu:flex cu:items-start cu:gap-3 cu:[font:400_15px/1.45_var(--f)] cu:text-(--ink) cu:items-center cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:[stroke-width:1.7]';
const INST_BIO = DESC.replace('cu:max-h-[10em]', 'cu:max-h-[5em]');
const LIST = 'cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.08)]';
const ROW = [
  'cu:group cu:flex cu:items-center cu:gap-4 cu:py-4 cu:no-underline cu:text-(--ink) cu:[font:500_16px/1.4_var(--f)]',
  'cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:[transition:color_.25s_var(--ease)] cu:hover:text-(--brand) cu:focus-visible:text-(--brand) cu:focus-visible:outline-none',
].join(' ');
const ROW_N = 'cu:shrink-0 cu:grid cu:place-items-center cu:size-8 cu:rounded-full cu:bg-[#F3E8D6] cu:text-[#7A2A0A] cu:[font:700_13px/1_var(--f)] cu:[transition:background-color_.25s_var(--ease),color_.25s_var(--ease)] cu:group-hover:bg-(--brand) cu:group-hover:text-white cu:group-focus-visible:bg-(--brand) cu:group-focus-visible:text-white';
const ROW_GO = 'cu:ml-auto cu:shrink-0 cu:size-4 cu:text-(--brand) cu:opacity-0 cu:[transform:translateX(-6px)] cu:[transition:opacity_.25s_var(--ease),transform_.3s_var(--ease)] cu:group-hover:opacity-100 cu:group-hover:[transform:none] cu:group-focus-visible:opacity-100 cu:group-focus-visible:[transform:none]';

const CARD = [
  'cu:[grid-area:card] cu:relative cu:z-1 cu:self-start cu:overflow-hidden cu:rounded-(--r-box,16px) cu:bg-white',
  'cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:shadow-[0_30px_60px_-30px_rgba(60,25,5,.45)]',
  'cu:min-[1101px]:sticky cu:min-[1101px]:top-[calc(var(--hdr-h)+var(--hdr-gap)+24px)] cu:min-[1101px]:row-span-3',
  'cu:max-[1100px]:max-w-[560px] cu:max-[1100px]:w-full',
].join(' ');
const PHOTO_WRAP = 'cu:grid cu:grid-rows-[1fr] cu:min-[1101px]:[transition:grid-template-rows_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:min-[1101px]:in-data-[scrolled]:grid-rows-[0fr]';
const PHOTO = 'cu:group cu:relative cu:block cu:min-h-0 cu:overflow-hidden cu:m-0';
const PHOTO_BOX = 'cu:block cu:aspect-[16/10] cu:bg-[#2B1206] cu:origin-top cu:min-[1101px]:[transition:opacity_.45s_var(--ease),transform_.6s_cubic-bezier(.4,0,.2,1)] cu:motion-reduce:transition-none cu:min-[1101px]:in-data-[scrolled]:opacity-0 cu:min-[1101px]:in-data-[scrolled]:[transform:scale(.96)]';
const PHOTO_IMG = 'cu:block cu:size-full cu:object-cover cu:[transition:transform_.7s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.05)]';
const PHOTO_CAP = "cu:absolute cu:inset-x-0 cu:bottom-0 cu:flex cu:items-end cu:justify-between cu:gap-3 cu:px-5 cu:pt-14 cu:pb-4 cu:bg-[linear-gradient(transparent,rgba(43,18,6,.85))] cu:text-white cu:[font:600_14px/1.3_var(--f)]";
const CARD_IN = 'cu:px-6 cu:pt-6 cu:pb-5 cu:max-[640px]:px-5';
const FEE_H = 'cu:m-0 cu:[font:700_13px/1.3_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-(--brand)';
const FEE_P = 'cu:mt-2 cu:mb-0 cu:[font:400_15px/1.55_var(--f)] cu:text-(--body)';
const PRICE = 'cu:flex cu:items-baseline cu:flex-wrap cu:gap-x-2 cu:mt-2 cu:mb-0';
const PRICE_FIG = 'cu:[font:700_34px/1.1_var(--f)] cu:tracking-[-.01em] cu:text-(--ink)';
const PRICE_NOTE = 'cu:[font:500_14px/1.3_var(--f)] cu:text-(--body)';
const START = 'cu:inline-flex cu:items-center cu:gap-2 cu:mt-3 cu:mb-0 cu:px-3 cu:py-1.5 cu:rounded-full cu:bg-[#FDEBDD] cu:text-[#7A2A0A] cu:[font:600_13.5px/1.2_var(--f)] cu:[&_svg]:size-4';
const FACTS = 'cu:grid cu:grid-cols-[auto_minmax(0,1fr)] cu:gap-x-4 cu:gap-y-2.5 cu:mt-5 cu:mb-0 cu:[font:400_14.5px/1.45_var(--f)]';
const FACT_K = 'cu:text-(--body)';
const FACT_V = 'cu:m-0 cu:font-semibold cu:text-(--ink) cu:text-right';
const BTNS = 'cu:flex cu:flex-col cu:gap-3 cu:mt-6';
const CARD_FOOT = 'cu:flex cu:items-center cu:justify-between cu:gap-3 cu:px-6 cu:py-3 cu:bg-[#FBF5EC] cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:max-[640px]:px-5';
const SHARE_NOTE = 'cu:[font:600_13px/1_var(--f)] cu:text-(--brand) cu:opacity-0 cu:[transition:opacity_.25s_var(--ease)] cu:data-[on]:opacity-100';

const svg = (d, extra = {}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...extra}>{d}</svg>
);
const CHECK = svg(<path d="M4.5 12.5l5 5L19.5 7" />);
const MODES = svg(<><rect x="3" y="4.5" width="18" height="12" rx="2" /><path d="M8 20h8M12 16.5V20" /></>);
const GLOBE = svg(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></>);
const CLOCK = svg(<><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></>);
const CAL = svg(<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>);
const SEAL = svg(<><path d="M12 2.8l2.3 1.7 2.8-.2 1 2.7 2.4 1.5-.6 2.8 1.2 2.6-2.1 1.9-.3 2.8-2.8.6-1.8 2.2-2.6-1.1-2.6 1.1-1.8-2.2-2.8-.6-.3-2.8-2.1-1.9 1.2-2.6-.6-2.8 2.4-1.5 1-2.7 2.8.2z" /><path d="M8.6 12.2l2.3 2.3 4.6-4.8" /></>);
const SHARE = svg(<><circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4" /></>);
const ICON = { modes: MODES, globe: GLOBE, clock: CLOCK };
const CHEV = svg(<path d="M6 9l6 6 6-6" />);
const TOPIC = svg(<><circle cx="12" cy="12" r="9" /><path d="M12 8v4l2.5 1.5" /></>);
const SHOWN_SECTIONS = 10;
const INST_ICON = {
  star: <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z" /></svg>,
  award: svg(<><circle cx="12" cy="9" r="5.5" /><circle cx="12" cy="9" r="2" /><path d="M8.6 13.4L7.5 21l4.5-2.4 4.5 2.4-1.1-7.6" /></>),
  people: svg(<><circle cx="9" cy="8.5" r="3.2" /><path d="M3 19.5c.7-3 3-4.7 6-4.7s5.3 1.7 6 4.7" /><path d="M15.5 5.5a3 3 0 0 1 0 6M17.5 14.9c1.9.6 3.1 2.2 3.5 4.6" /></>),
  play: <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9.5" fill="currentColor" /><path fill="#fff" d="M10 8.2v7.6l6-3.8z" /></svg>,
};
const INC_ICON = {
  lecture: svg(<><rect x="3" y="4.5" width="18" height="13" rx="2" /><path d="M10 8.5v5l4-2.5z" /><path d="M8 21h8" /></>),
  book: svg(<><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></>),
  magazine: svg(<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7.5h8M8 11.5h8M8 15.5h5" /></>),
  test: svg(<><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 11l2 2 4-4M9 17h6" /></>),
  pen: svg(<><path d="M15.5 4.5l4 4L9 19H5v-4z" /><path d="M13.5 6.5l4 4" /></>),
  device: svg(<><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5h2" /></>),
  calendar: CAL,
  check: svg(<><circle cx="12" cy="12" r="9" /><path d="M8.5 12.2l2.4 2.4 4.6-4.8" /></>),
  mentor: svg(<><circle cx="12" cy="8" r="3.5" /><path d="M5 20.5c.9-3.6 3.6-5.5 7-5.5s6.1 1.9 7 5.5" /></>),
  mic: svg(<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></>),
  globe: GLOBE,
  mail: svg(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" /></>),
};
const GO = svg(<path d="M5 12h14M13 6l6 6-6 6" />, { className: ROW_GO });

const d = (s) => ({ '--d': `${s}s` });

export default function CourseDetail({ view: v }) {
  const StatTag = v.stat.href ? 'a' : 'div';
  return (
    <SectionWrapper id="course" labelledBy="courseH" compact className="cu:isolate cu:[overflow-x:clip]">
      <div className={GRID}>
        <header className={HERO}>
          <span className={GLOW} aria-hidden="true"></span>
          <nav aria-label="Breadcrumb" className="rv" style={d(0.02)}>
            <ol className={CRUMBS}>
              <li><a className={CRUMB_A} href="/">{P.home}</a></li>
              <li aria-hidden="true">›</li>
              <li><a className={CRUMB_A} href="/courses">{P.courses}</a></li>
              <li aria-hidden="true">›</li>
              <li><a className={CRUMB_A} href={v.crumb.href}>{v.crumb.label}</a></li>
            </ol>
          </nav>
          <h1 id="courseH" lang={v.lang} className={`rv ${TITLE}`} style={d(0.1)}>{v.title}</h1>
          {v.line && <p className={`rv ${LEDE}`} style={d(0.18)}>{v.line}</p>}
          {v.badge && (
            <div className="rv cu:flex cu:flex-wrap cu:items-center cu:gap-x-4 cu:gap-y-3 cu:mt-5" style={d(0.24)}>
              <span className={BADGE}>{v.badge}</span>
            </div>
          )}
          <ul className={`rv ${META}`} style={d(0.3)}>
            {v.meta.map((m) => (
              <li key={m.icon} className={META_I}>{ICON[m.icon]}<span>{m.sr && <span className="cu:sr-only">{m.sr}: </span>}{m.text}</span></li>
            ))}
          </ul>
        </header>

        <div className={`rv ${STRIP}`} style={d(0.36)}>
          <div className={STRIP_SEAL}>{SEAL}<span>{P.strip.badge}</span></div>
          <p className={STRIP_TXT}>{P.strip.text} <a className={STRIP_A} href={P.strip.link.href}>{P.strip.link.label}</a></p>
          <div className={STATS}>
            <StatTag className={STAT} href={v.stat.href}>
              <b className={STAT_FIG}>{v.stat.fig}</b>
              <span className={STAT_LBL}>{v.stat.label}</span>
            </StatTag>
            <a className={STAT} href={P.strip.rank.href}>
              <b className={STAT_FIG}>{P.strip.rank.fig}</b>
              <span className={STAT_LBL}>{P.strip.rank.label}</span>
            </a>
          </div>
        </div>

        <div className={BODY}>
          {v.learn.length > 0 && (
            <div className={`rv ${BOX}`} style={d(0.05)}>
              <h2 className={BOX_H}>{P.learnTitle}</h2>
              <ul className={LEARN}>
                {v.learn.map((t, i) => (
                  <li key={t} className={`rv ${LEARN_I}`} style={d(0.1 + i * 0.06)}>{CHECK}<span>{t}</span></li>
                ))}
              </ul>
            </div>
          )}
          {v.includes.length > 0 && (
            <div className={`rv ${BOX}`} style={d(0.05)}>
              <h2 className={BOX_H}>{P.includesTitle}</h2>
              <ul className={INCS}>
                {v.includes.map(([icon, t], i) => (
                  <li key={t} className={`rv ${INCS_I}`} style={d(0.1 + i * 0.05)}>{INC_ICON[icon] ?? CHECK}<span>{t}</span></li>
                ))}
              </ul>
            </div>
          )}
          {v.content.length > 0 && (
            <div className={`rv ${BOX}`} style={d(0.05)} data-cc>
              <h2 className={BOX_H}>{P.contentTitle}</h2>
              <div className={CC_HEAD}>
                <p className={CC_SUM}>{P.contentSummary(v.content.length, v.content.reduce((n, [, t]) => n + t.length, 0))}</p>
                <button type="button" className={CC_ALL} data-cc-all data-expand={P.expandAll} data-collapse={P.collapseAll}>{P.expandAll}</button>
              </div>
              <div className={CC_LIST}>
                {v.content.map(([title, topics], i) => (
                  <details key={title} className={CC_SEC} open={i === 0} hidden={i >= SHOWN_SECTIONS} data-cc-sec>
                    <summary className={CC_SUMMARY}>
                      <span className={CC_CHEV}>{CHEV}</span>
                      <span className={CC_T}>{title}</span>
                      <span className={CC_N}>{P.topics(topics.length)}</span>
                    </summary>
                    <ul className={CC_ITEMS}>
                      {topics.map((t) => <li key={t} className={CC_ITEM}>{TOPIC}<span>{t}</span></li>)}
                    </ul>
                  </details>
                ))}
              </div>
              {v.content.length > SHOWN_SECTIONS && (
                <div className={CC_MORE}>
                  <Button variant="outline" size="sm" fullWidth shadow={false} data-cc-more>{P.moreSections(v.content.length - SHOWN_SECTIONS)}</Button>
                </div>
              )}
            </div>
          )}
          {v.requirements.length > 0 && (
            <div className={`rv ${BOX}`} style={d(0.05)}>
              <h2 className={BOX_H}>{P.requirementsTitle}</h2>
              <ul className={REQS}>
                {v.requirements.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          )}
          {v.description.length > 0 && (
            <div className={`rv ${BOX}`} style={d(0.05)}>
              <h2 className={BOX_H}>{P.descriptionTitle}</h2>
              <div className={DESC} id={`desc-${v.slug}`} data-desc>
                {v.description.map((t) => <p key={t}>{t}</p>)}
              </div>
              <button type="button" className={DESC_BTN} aria-expanded="false" aria-controls={`desc-${v.slug}`} data-desc-btn data-more={P.showMore} data-less={P.showLess}><span>{P.showMore}</span>{CHEV}</button>
            </div>
          )}
          {v.instructors.length > 0 && (
            <div className={`rv ${BOX}`} style={d(0.05)}>
              <h2 className={BOX_H}>{P.instructorsTitle(v.instructors.length)}</h2>
              {v.instructors.map((t, i) => (
                <div key={t.name} className={INST}>
                  <h3 className={INST_NAME}><a className={INST_A} href={P.faculty.href}>{t.name}</a></h3>
                  <p className={INST_SUB}>{t.focus}</p>
                  <div className={INST_ROW}>
                    <img className={INST_PIC} src={t.photo} alt="" width="144" height="144" loading="lazy" decoding="async" />
                    <ul className={INST_FACTS}>
                      {t.facts.map(([icon, text]) => <li key={icon} className={INST_FACT}>{INST_ICON[icon]}<span>{text}</span></li>)}
                    </ul>
                  </div>
                  {t.bio.length > 0 && (
                    <>
                      <div className={INST_BIO} id={`bio-${v.slug}-${i}`} data-desc>
                        {t.bio.map((b) => <p key={b}>{b}</p>)}
                      </div>
                      <button type="button" className={DESC_BTN} aria-expanded="false" aria-controls={`bio-${v.slug}-${i}`} data-desc-btn data-more={P.showMore} data-less={P.showLess}><span>{P.showMore}</span>{CHEV}</button>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
          {v.list.length > 0 && (
            <div className={`rv ${BOX}`} style={d(0.05)}>
              <h2 className={BOX_H}>{v.listTitle}</h2>
              <ol className={LIST}>
                {v.list.map((x, i) => (
                  <li key={x.href + i} className="rv" style={d(0.1 + i * 0.05)}>
                    <a className={ROW} href={x.href}>
                      <span className={ROW_N}>{String(i + 1).padStart(2, '0')}</span>
                      <span lang={x.lang}>{x.label}</span>
                      {GO}
                    </a>
                  </li>
                ))}
              </ol>
              {v.listMore && (
                <div className="rv cu:mt-5" style={d(0.1)}>
                  <Button variant="secondary" size="sm" href={v.listMore.href} iconEnd="arrow">{v.listMore.label}</Button>
                </div>
              )}
            </div>
          )}
        </div>

        <aside className={`rv ${CARD}`} style={d(0.2)} aria-label={P.card.fee} data-course-card>
          <div className={PHOTO_WRAP}>
            <figure className={PHOTO}>
              <span className={PHOTO_BOX}>
                <img className={PHOTO_IMG} src={v.photo.src} alt={v.photo.alt} width={v.photo.width} height={v.photo.height} decoding="async" fetchPriority="high" />
              </span>
              {v.caption && <figcaption className={PHOTO_CAP}><span>{v.caption[0]}</span><span className="cu:opacity-80">{v.caption[1]}</span></figcaption>}
            </figure>
          </div>
          <div className={CARD_IN}>
            <h2 className={FEE_H}>{P.card.fee}</h2>
            {v.price ? (
              <p className={PRICE}><b className={PRICE_FIG}>{v.price.fig}</b><span className={PRICE_NOTE}>{v.price.note}</span></p>
            ) : (
              <p className={FEE_P}>{P.card.feeNote}</p>
            )}
            {v.start && <p className={START}>{CAL}<span>{v.start.label}: {v.start.val}</span></p>}
            {v.facts.length > 0 && (
              <dl className={FACTS}>
                {v.facts.map((f) => (
                  <div key={f.label} className="cu:contents">
                    <dt className={FACT_K}>{f.label}</dt>
                    <dd className={FACT_V}>{f.val}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className={BTNS}>
              <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="">{P.card.primary}</Button>
              <Button variant="outline" href={P.card.secondary.href} fullWidth shadow={false}>{P.card.secondary.label}</Button>
            </div>
          </div>
          <div className={CARD_FOOT}>
            <span className={SHARE_NOTE} role="status" data-course-share-note>{''}</span>
            <Button variant="ghost" size="sm" iconOnly iconStart={SHARE} ariaLabel={P.card.share} data-course-share={`/courses/${v.slug}`} data-copied={P.card.copied} />
          </div>
        </aside>
      </div>
    </SectionWrapper>
  );
}

export function initCourseShare() {
  const btn = document.querySelector('[data-course-share]');
  if (!btn) return;
  const note = document.querySelector('[data-course-share-note]');
  let t;
  btn.addEventListener('click', async () => {
    const url = new URL(btn.dataset.courseShare, location.origin).href;
    try {
      if (navigator.share) return await navigator.share({ title: document.title, url });
      await navigator.clipboard.writeText(url);
      note.textContent = btn.dataset.copied;
      note.dataset.on = '';
      clearTimeout(t);
      t = setTimeout(() => delete note.dataset.on, 2200);
    } catch {}
  });
}

export function initCourseCard() {
  const card = document.querySelector('[data-course-card]');
  if (!card) return;
  const sync = () => card.toggleAttribute('data-scrolled', scrollY > 8);
  sync();
  addEventListener('scroll', sync, { passive: true });
}

export function initCourseContent() {
  const cc = document.querySelector('[data-cc]');
  if (cc) {
    const secs = [...cc.querySelectorAll('[data-cc-sec]')];
    const all = cc.querySelector('[data-cc-all]');
    const sync = () => { all.textContent = secs.filter(x => !x.hidden).every(x => x.open) ? all.dataset.collapse : all.dataset.expand; };
    all.addEventListener('click', () => {
      const open = all.textContent === all.dataset.expand;
      secs.forEach(x => { if (open) x.hidden = false; x.open = open; });
      cc.querySelector('[data-cc-more]')?.closest('div')?.setAttribute('hidden', '');
      sync();
    });
    secs.forEach(x => x.addEventListener('toggle', sync));
    cc.querySelector('[data-cc-more]')?.addEventListener('click', e => {
      secs.forEach(x => { x.hidden = false; });
      e.currentTarget.closest('div').setAttribute('hidden', '');
      sync();
    });
  }
  document.querySelectorAll('[data-desc-btn]').forEach((btn) => {
    const desc = document.getElementById(btn.getAttribute('aria-controls'));
    if (!desc) return;
    if (desc.scrollHeight <= desc.clientHeight + 4) { desc.dataset.fits = ''; btn.hidden = true; return; }
    const shut = desc.clientHeight;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open);
      btn.querySelector('span').textContent = open ? btn.dataset.less : btn.dataset.more;
      desc.toggleAttribute('data-open', open);
      desc.style.maxHeight = (open ? desc.scrollHeight : shut) + 'px';
    });
  });
}
