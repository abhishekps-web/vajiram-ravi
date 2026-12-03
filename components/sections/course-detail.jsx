import Button from '@/components/ui/button';
import CourseCard from '@/components/ui/course-card';
import { FaqItem, FaqCta } from '@/components/sections/home/faq';
import { FAQS, FAQ_SECTION } from '@/lib/data/faq';
import SectionWrapper from '@/components/ui/section-wrapper';
import CourseFeeCard, { initCourseShare, initCourseAddon, initCourseCard } from '@/components/ui/course-fee-card';
import Tabs, { initTabs } from '@/components/ui/tabs';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import '@/app/tailwind-sections.css';

const GRID = [
  'cu:grid cu:max-w-[1240px] cu:mx-auto cu:grid-cols-[minmax(0,1fr)_minmax(0,360px)] cu:gap-x-12 cu:items-start',
  'cu:[grid-template-areas:"hero_card""strip_card""body_card"] cu:grid-rows-[auto_auto_1fr]',
  'cu:max-[1100px]:grid-cols-[minmax(0,1fr)] cu:max-[1100px]:[grid-template-areas:"hero""card""strip""body"] cu:max-[1100px]:grid-rows-none',
].join(' ');

const HERO = [
  'cu:[grid-area:hero] cu:relative cu:pb-9 cu:text-[#FFF8EE] cu:max-[1100px]:pb-7',
  "cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:bottom-[-56px]",
  'cu:before:top-[calc(var(--sec-y)*-.65_-_var(--hdr-h)_-_var(--hdr-gap))] cu:before:bg-[linear-gradient(115deg,#8A300B_0%,#6A2408_55%,#511B06_100%)]',
  'cu:max-[1100px]:before:bottom-0',
].join(' ');
const RATE = 'cu:group cu:inline-flex cu:flex-wrap cu:items-center cu:gap-x-2.5 cu:gap-y-1 cu:no-underline cu:[font:500_15px/1.3_var(--f)] cu:text-[rgba(255,248,238,.78)] cu:rounded-md cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-[#FFD48A]';
const RATE_L = 'cu:underline cu:decoration-[rgba(255,248,238,.35)] cu:underline-offset-4 cu:[transition:color_.25s_var(--ease),text-decoration-color_.25s_var(--ease)] cu:group-hover:text-[#FFD48A] cu:group-hover:decoration-[#FFD48A] cu:group-focus-visible:text-[#FFD48A]';
const RATE_N = 'cu:[font:700_17px/1_var(--f)] cu:text-[#FFC25C]';
const STARS = 'cu:relative cu:inline-flex cu:text-[rgba(255,248,238,.22)] cu:[&_svg]:size-[17px]';
const STARS_ON = 'cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#FFC25C] cu:[&_svg]:size-[17px] cu:[&_svg]:shrink-0 cu:[animation:courseStars_1.1s_.5s_var(--ease,ease)_both] cu:motion-reduce:animation-none';
const STAR = <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg>;
const FIVE = [0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents">{STAR}</span>);
const GLOW = 'cu:pointer-events-none cu:absolute cu:-z-1 cu:right-[-30vw] cu:top-[-120px] cu:size-[620px] cu:rounded-full cu:bg-[radial-gradient(closest-side,rgba(194,65,12,.12),transparent)] cu:max-[1100px]:hidden';

const CRUMBS = 'cu:flex cu:flex-wrap cu:items-center cu:gap-x-2.5 cu:gap-y-1 cu:m-0 cu:p-0 cu:list-none cu:[font:600_14px/1.4_var(--f)] cu:text-[rgba(255,248,238,.55)]';
const CRUMB_A = 'cu:text-[#FFD48A] cu:no-underline cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:hover:[background-size:100%_1px] cu:focus-visible:[background-size:100%_1px] cu:focus-visible:outline-none';
const TITLE = 'cu:mt-4 cu:mb-0 cu:max-w-[820px] cu:[font:500_clamp(32px,3.4vw,48px)/1.08_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.02em] cu:text-balance';
const LEDE = 'cu:mt-3 cu:mb-0 cu:max-w-[700px] cu:[font:400_19px/1.55_var(--f)] cu:text-[rgba(255,248,238,.82)] cu:text-pretty cu:max-[640px]:text-[17px]';
const BADGE = 'cu:inline-flex cu:items-center cu:h-7 cu:px-3 cu:rounded-md cu:bg-[#FFD48A] cu:text-[#2B1206] cu:[font:700_12px/1_var(--f)] cu:tracking-[.08em] cu:uppercase';
const META = 'cu:flex cu:flex-wrap cu:gap-x-6 cu:gap-y-2 cu:mt-4 cu:mb-0 cu:p-0 cu:list-none cu:[font:500_14px/1.4_var(--f)] cu:text-[rgba(255,248,238,.78)]';
const META_I = 'cu:inline-flex cu:items-center cu:gap-2 cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:text-[#FFD48A]';

const STRIP = [
  'cu:[grid-area:strip] cu:relative cu:z-1 cu:flex cu:items-stretch cu:overflow-hidden cu:rounded-(--r-box,16px) cu:bg-white',
  'cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:shadow-[0_12px_28px_-20px_rgba(122,42,10,.2)]',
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

const FIGS = 'cu:m-0 cu:p-0 cu:list-none cu:grid! cu:grid-cols-5 cu:max-[900px]:grid-cols-3 cu:max-[560px]:grid-cols-2';
const FIG = [
  'cu:group cu:relative cu:flex cu:flex-col cu:items-start cu:gap-3 cu:px-6 cu:py-5 cu:min-w-0',
  'cu:min-[901px]:not-first:before:content-[""] cu:min-[901px]:not-first:before:absolute cu:min-[901px]:not-first:before:left-[-4px] cu:min-[901px]:not-first:before:top-1/2 cu:min-[901px]:not-first:before:-mt-1 cu:min-[901px]:not-first:before:size-2 cu:min-[901px]:not-first:before:bg-(--brand) cu:min-[901px]:not-first:before:rotate-45 cu:min-[901px]:not-first:before:[box-shadow:0_0_0_3px_rgba(194,65,12,.14)]',
  'cu:max-[560px]:px-4',
].join(' ');
const FIG_N = [
  'cu:relative cu:inline-block cu:whitespace-nowrap cu:[font:500_clamp(32px,2.6vw,40px)/1_var(--f-title,Georgia),serif] cu:tracking-[-.02em] cu:text-(--ink) cu:[font-variant-numeric:lining-nums_tabular-nums]',
  'cu:[transition:translate_.35s_cubic-bezier(.22,1,.36,1)] cu:fine:group-hover:[translate:0_-3px] cu:motion-reduce:transition-none',
  'cu:after:content-[""] cu:after:absolute cu:after:inset-x-0 cu:after:-bottom-[7px] cu:after:h-[2px] cu:after:bg-(--brand) cu:after:origin-left cu:after:[transform:scaleX(0)] cu:after:[transition:transform_.45s_cubic-bezier(.7,0,.2,1)] cu:fine:group-hover:after:[transform:scaleX(1)] cu:motion-reduce:after:transition-none',
].join(' ');
const FIG_SUF = 'cu:ml-1 cu:[font:500_.5em/1_var(--f-title,Georgia),serif] cu:tracking-normal';
const FIG_L = 'cu:block cu:[font:400_14.5px/1.35_var(--f)] cu:text-[#4A4038] cu:text-balance cu:line-clamp-2';
const BODY = 'cu:[grid-area:body] cu:flex cu:flex-col cu:gap-12 cu:mt-12 cu:max-[640px]:gap-10';
const ANCHOR = 'cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]';
const OV_K = 'cu:m-0 cu:[font:700_12.5px/1.3_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-(--brand)';
const OV_LEAD = 'cu:mt-4 cu:mb-0 cu:max-w-[68ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty';
const OV_PILLARS = 'cu:grid cu:grid-cols-3 cu:gap-6 cu:mt-6 cu:mb-0 cu:p-0 cu:list-none cu:max-[900px]:grid-cols-1 cu:max-[900px]:gap-4';
const OV_PILLAR = 'cu:flex cu:gap-3.5';
const OV_IC = 'cu:grid cu:place-items-center cu:shrink-0 cu:size-8 cu:rounded-lg cu:bg-[#FDEBDD] cu:text-(--brand) cu:[&_svg]:size-[18px]';
const OV_B = 'cu:block cu:[font:700_15px/1.35_var(--f)] cu:text-(--ink)';
const OV_P = 'cu:block cu:mt-1 cu:[font:400_14.5px/1.55_var(--f)] cu:text-(--body)';
const INC_LEAD = 'cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty';
const INC_TABS = 'cu:mt-6 cu:max-w-full';
const SCH_GRID = 'cu:grid cu:gap-7 cu:mt-7';
const SCH_TL = 'cu:m-0 cu:pl-[34px] cu:list-none';
const SCH_I = [
  'cu:group cu:relative cu:pb-6 cu:last:pb-0 cu:min-[760px]:grid cu:min-[760px]:grid-cols-[170px_minmax(0,1fr)] cu:min-[760px]:gap-x-6',
  'cu:after:absolute cu:after:left-[-25px] cu:after:top-[24px] cu:after:-bottom-[3px] cu:after:w-0.5 cu:after:rounded-full cu:after:bg-[linear-gradient(180deg,var(--brand),rgba(194,65,12,.3))] cu:after:content-[""] cu:last:after:hidden',
  'cu:before:absolute cu:before:left-[-33px] cu:before:top-[3px] cu:before:size-[18px] cu:before:box-border cu:before:rounded-full cu:before:bg-white cu:before:border-[3px] cu:before:border-solid cu:before:border-(--brand) cu:before:content-[""]',
  'cu:before:[transition:transform_.35s_var(--spring,ease),background-color_.3s_var(--ease)] cu:motion-reduce:before:transition-none cu:fine:hover:before:[transform:scale(1.2)] cu:fine:hover:before:bg-[#FFE7C2]',
  'cu:first:before:bg-[#FCE9DC] cu:first:before:shadow-[0_0_0_4px_rgba(194,65,12,.08)]',
].join(' ');
const SCH_WHEN = 'cu:m-0 cu:[font:700_12px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-(--brand) cu:min-[760px]:pt-[4px]';
const SCH_H = 'cu:mt-1 cu:mb-0 cu:[font:650_16.5px/1.35_var(--f)] cu:text-(--ink) cu:[transition:color_.3s_var(--ease)] cu:fine:group-hover:text-[#9A2E07] cu:min-[760px]:mt-0';
const SCH_P = 'cu:mt-1 cu:mb-0 cu:max-w-[64ch] cu:[font:400_14.5px/1.55_var(--f)] cu:text-(--body) cu:text-pretty';
const DAY = 'cu:rounded-xl cu:bg-[#FBF6EE] cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:p-5 cu:min-[640px]:px-6';
const DAY_HEAD = 'cu:flex cu:flex-wrap cu:items-center cu:gap-x-4 cu:gap-y-3 cu:pb-4 cu:mb-2 cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)]';
const DAY_HIC = 'cu:grid cu:place-items-center cu:shrink-0 cu:size-10 cu:rounded-full cu:bg-(--brand) cu:text-white cu:[&_svg]:size-5';
const DAY_H = 'cu:m-0 cu:[font:650_16px/1.3_var(--f)] cu:text-(--ink)';
const DAY_SUB = 'cu:mt-0.5 cu:mb-0 cu:[font:400_13px/1.4_var(--f)] cu:text-[#8A7A6C]';
const DAY_LIST = 'cu:grid cu:grid-cols-3 cu:m-0 cu:p-0 cu:list-none cu:max-[900px]:grid-cols-1 cu:max-[900px]:gap-4';
const DAY_ROW = 'cu:flex cu:items-center cu:gap-3 cu:py-2 cu:min-w-0';
const DAY_IC = 'cu:grid cu:place-items-center cu:shrink-0 cu:size-9 cu:rounded-[10px] cu:bg-white cu:text-(--brand) cu:border cu:border-solid cu:border-[rgba(194,65,12,.18)] cu:[&_svg]:size-[18px]';
const DAY_T = 'cu:block cu:[font:500_14.5px/1.4_var(--f)] cu:text-(--ink)';
const DAY_G = 'cu:min-w-0 cu:pt-2 cu:min-[901px]:px-5 cu:min-[901px]:first:pl-0 cu:min-[901px]:last:pr-0 cu:min-[901px]:not-first:border-0 cu:min-[901px]:not-first:border-l cu:min-[901px]:not-first:border-solid cu:min-[901px]:not-first:border-[rgba(45,18,4,.08)]';
const DAY_GL = 'cu:m-0 cu:p-0 cu:list-none';
const DAY_K = 'cu:m-0 cu:mb-1.5 cu:[font:700_11px/1.3_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-(--brand)';
const VENUE_A = [
  'cu:group cu:flex cu:items-center cu:gap-4 cu:ml-auto cu:px-4 cu:py-2.5 cu:max-[640px]:ml-0 cu:max-[640px]:w-full cu:rounded-[10px] cu:bg-white cu:no-underline cu:border cu:border-solid cu:border-[rgba(194,65,12,.22)]',
  'cu:[transition:border-color_.3s_var(--ease),box-shadow_.3s_var(--ease)] cu:fine:hover:border-(--brand) cu:fine:hover:shadow-[0_10px_22px_-16px_rgba(122,42,10,.5)]',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const VENUE_K = 'cu:block cu:[font:700_10.5px/1.3_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-[#8A7A6C]';
const VENUE_L = 'cu:block cu:mt-0.5 cu:[font:600_14.5px/1.35_var(--f)] cu:text-(--brand)';
const VENUE_GO = 'cu:ml-auto cu:shrink-0 cu:text-(--brand) cu:[&_svg]:size-[18px] cu:[transition:transform_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translateX(3px)]';
const dIc = (d) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{d}</svg>;
const DAY_ICONS = {
  day: dIc(<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>),
  class: dIc(<><rect x="3.5" y="4.5" width="17" height="11" rx="1.5" /><path d="M8 19.5h8M12 15.5v4" /></>),
  read: dIc(<><path d="M12 6.5c-2-1.4-4.6-2-7.5-2v13c2.9 0 5.5.6 7.5 2 2-1.4 4.6-2 7.5-2v-13c-2.9 0-5.5.6-7.5 2z" /><path d="M12 6.5v13" /></>),
  news: dIc(<><rect x="4" y="4.5" width="13" height="15" rx="1.5" /><path d="M17 8.5h2.5v9a2 2 0 0 1-2 2M7.5 8.5h6M7.5 12h6M7.5 15.5h4" /></>),
  test: dIc(<><rect x="5" y="4.5" width="14" height="16" rx="2" /><path d="M9 4.5V3.5h6v1M8.5 11l2 2 4-4M8.5 17h7" /></>),
  mentor: dIc(<><path d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H11l-4 3.5v-3.5h-.5a2 2 0 0 1-2-2z" /><path d="M8.5 9.5h7M8.5 12.5h4.5" /></>),
  play: dIc(<><circle cx="12" cy="12" r="8.5" /><path d="M10.5 8.8v6.4l5-3.2z" /></>),
  replay: dIc(<><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" /><path d="M4.5 4.5V9H9" /><path d="M10.5 9.5v5l4-2.5z" /></>),
};
const VENUE_ARROW = dIc(<path d="M5 12h14M13 6l6 6-6 6" />);
const INC_LIST = 'cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.08)]';
const INC_ROW = [
  'cu:grid cu:grid-cols-[150px_minmax(0,1fr)] cu:gap-x-6 cu:gap-y-2 cu:py-5 cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:last:border-b-0',
  'cu:max-[560px]:grid-cols-1',
].join(' ');
const INC_FIG = 'cu:m-0 cu:flex cu:flex-col cu:gap-1';
const INC_N = 'cu:[font:400_clamp(30px,3vw,38px)/1_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--ink) cu:[transition:color_.3s_var(--ease)] cu:group-hover:text-(--brand)';
const INC_U = 'cu:[font:700_11.5px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-(--body)';
const INC_T = 'cu:m-0 cu:[font:700_16px/1.35_var(--f)] cu:text-(--ink)';
const INC_P = 'cu:mt-1.5 cu:mb-0 cu:[font:400_14.5px/1.6_var(--f)] cu:text-(--body)';
const INC_PTS = 'cu:grid cu:gap-1.5 cu:mt-2.5 cu:mb-0 cu:p-0 cu:list-none';
const INC_PT = 'cu:relative cu:pl-5 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body) cu:before:absolute cu:before:left-0 cu:before:top-[.55em] cu:before:size-1.5 cu:before:rounded-full cu:before:bg-(--brand) cu:before:content-[""]';
const BOX = 'cu:pt-12 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:max-[640px]:pt-10';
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
const INST_HEAD = 'cu:flex cu:items-start cu:justify-between cu:gap-4 cu:flex-wrap';
const INST_COUNT = 'cu:inline-flex cu:items-center cu:gap-2 cu:mt-2 cu:mb-0 cu:[font:500_15px/1.3_var(--f)] cu:text-(--body) cu:[&_svg]:size-5 cu:[&_svg]:text-[#A98B73] cu:[&_svg]:[stroke-width:1.6]';
const INST_INTRO = 'cu:mt-3 cu:mb-0 cu:max-w-[68ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty';
const INST_TRACK = [
  'cu:flex cu:[justify-content:safe_center] cu:gap-5 cu:mt-4 cu:mb-0 cu:-mx-2 cu:px-2 cu:pt-4 cu:pb-3 cu:list-none cu:overflow-x-auto cu:snap-x cu:snap-mandatory cu:scroll-px-2 cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const FAQ_BOX = 'cu:[background:none]! cu:text-left';
const FAQ_LIST = 'qas cu:mt-6! cu:mx-0! cu:max-w-none! cu:w-full';
const CMP_WRAP = 'cu:mt-7 cu:overflow-x-auto cu:rounded-(--r-box,16px) cu:border cu:border-solid cu:border-[rgba(122,42,10,.14)] cu:bg-white cu:shadow-[0_14px_32px_-26px_rgba(60,25,5,.3)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
const CMP = 'cu:w-full cu:min-w-[760px] cu:border-collapse cu:[font:400_15px/1.55_var(--f)] cu:text-(--ink)';
const CMP_TH = 'cu:sticky cu:left-0 cu:z-1 cu:w-[140px] cu:bg-white cu:text-left cu:align-top cu:px-[18px] cu:py-4 cu:[font:700_11.5px/1.35_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#7A6A5C] cu:shadow-[1px_0_0_rgba(122,42,10,.12)]';
const CMP_HEAD = 'cu:text-left cu:align-bottom cu:px-[18px] cu:pt-[22px] cu:pb-4 cu:[font:500_18px/1.25_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--ink) cu:text-balance';
const CMP_TD = 'cu:align-top cu:px-[18px] cu:py-4 cu:text-pretty';
const CMP_CUR = 'cu:bg-[#FFF6EC]';
const CMP_TR = 'cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(122,42,10,.1)] cu:[transition:background-color_.25s_var(--ease)] cu:fine:hover:bg-[#FFFBF6] cu:fine:hover:[&>th]:bg-[#FFFBF6]';
const CMP_TAG = 'cu:inline-flex cu:items-center cu:h-7 cu:px-3 cu:rounded-full cu:bg-[#FCE9DC] cu:text-[#9A2E07] cu:[font:700_12px/1_var(--f)] cu:tracking-[.04em]';
const CMP_A = 'cu:group cu:inline-flex cu:items-center cu:gap-1.5 cu:[font:600_15px/1.4_var(--f)] cu:text-(--brand) cu:no-underline cu:[&_svg]:size-4 cu:[&_svg]:[transition:transform_.3s_var(--ease)] cu:fine:hover:[&_svg]:[transform:translateX(3px)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:rounded-sm';
const CARDS = 'cu:mt-6! cu:grid-cols-[repeat(auto-fill,minmax(240px,1fr))]! cu:max-[560px]:grid-cols-1!';
const BUILT = new Date();
const PAIR_MODE = 'cu:flex cu:items-center cu:gap-2 cu:m-0 cu:[font:700_13px/1.3_var(--f)] cu:tracking-[.08em] cu:uppercase cu:text-(--ink)';
const PAIR_N = 'cu:inline-grid cu:place-items-center cu:min-w-5 cu:h-5 cu:px-1.5 cu:rounded-full cu:bg-[#FCE9DC] cu:text-[#9A2E07] cu:[font:700_11px/1_var(--f)] cu:tracking-normal';
const PAIR_WRAP = 'cu:mt-3 cu:overflow-x-auto cu:rounded-(--r-box,16px) cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white cu:shadow-[0_14px_32px_-26px_rgba(60,25,5,.3)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
const PAIR = 'cu:w-full cu:min-w-[640px] cu:border-collapse cu:[font:400_15px/1.55_var(--f)] cu:text-(--ink)';
const PAIR_HEAD = 'cu:w-[37%] cu:text-left cu:align-top cu:px-6 cu:pt-6 cu:pb-5 cu:font-normal cu:border-0 cu:border-b cu:border-solid cu:border-[#F3E2CF]';
const PAIR_HERE = 'cu:bg-[#FFF8F0] cu:shadow-[inset_0_3px_0_var(--brand)]';
const PAIR_K = 'cu:block cu:[font:700_11px/1.3_var(--f)] cu:tracking-[.12em] cu:uppercase cu:text-[#7A6A5C]';
const PAIR_T = 'cu:block cu:mt-1.5 cu:[font:500_21px/1.25_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--ink) cu:text-balance';
const PAIR_FACTS = 'cu:flex cu:flex-wrap cu:gap-x-2 cu:mt-2.5 cu:[font:400_13.5px/1.6_var(--f)] cu:text-[#6B6158] cu:[&>span:not(:last-child)]:after:content-["·"] cu:[&>span:not(:last-child)]:after:ml-2';
const PAIR_FEE = 'cu:block cu:mt-3 cu:[font:400_13.5px/1.3_var(--f)] cu:text-[#6B6158] cu:[&_b]:[font:600_18px/1.2_var(--f)] cu:[&_b]:text-(--ink) cu:[&_b]:mr-1';
const PAIR_TH = 'cu:w-[26%] cu:text-left cu:align-top cu:pl-6 cu:pr-5 cu:py-4 cu:[font:500_16.5px/1.35_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--ink) cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4]';
const PAIR_TD = 'cu:align-top cu:px-6 cu:py-4 cu:text-pretty cu:border-0 cu:border-b cu:border-solid cu:border-[#F3E2CF]';
const PAIR_TR = 'cu:[transition:background-color_.25s_var(--ease)] cu:fine:hover:bg-[#FFFBF6]';
const RV = 'cu:grid cu:gap-7 cu:mt-7 cu:min-[901px]:grid-cols-[200px_minmax(0,1fr)]';
const RV_SUM = 'cu:grid cu:content-start cu:gap-4';
const RV_SCORE = 'cu:grid cu:grid-cols-[auto_1fr] cu:items-center cu:gap-x-3 cu:gap-y-0.5 cu:m-0 cu:pb-4 cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.1)]';
const RV_N = 'cu:row-span-2 cu:[font:500_52px/.9_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.02em] cu:text-(--ink)';
const RV_STARS = 'cu:relative cu:inline-flex cu:w-max cu:text-[#EADBC4] cu:[&_svg]:size-[15px]';
const RV_STARS_ON = 'cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#E8A317] cu:[&_svg]:size-[15px] cu:[&_svg]:shrink-0';
const RV_COUNT = 'cu:[font:400_14px/1.3_var(--f)] cu:text-[#6B6158]';
const RV_BARS = 'cu:grid cu:gap-1.5 cu:m-0 cu:p-0 cu:list-none cu:max-[900px]:max-w-[360px]';
const RV_BAR = 'cu:grid cu:grid-cols-[30px_minmax(0,1fr)_34px] cu:items-center cu:gap-2 cu:[font:500_12.5px/1.5_var(--f)] cu:text-[#6B6158]';
const RV_TRACK = 'cu:relative cu:block cu:h-1.5 cu:rounded-full cu:bg-[#F1E4D2] cu:overflow-hidden';
const RV_FILL = 'cu:absolute cu:inset-y-0 cu:left-0 cu:rounded-full cu:bg-[#E8A317] cu:origin-left cu:[transition:transform_.9s_cubic-bezier(.22,1,.36,1)_.3s] cu:[transform:scaleX(0)] cu:[.in_&]:[transform:scaleX(1)] cu:motion-reduce:transition-none';
const RV_LIST = 'cu:grid cu:gap-5 cu:m-0 cu:p-0 cu:list-none cu:min-[640px]:grid-cols-2';
const RV_CARD = [
  'cu:group cu:flex cu:flex-col cu:gap-3 cu:pt-[22px] cu:px-[22px] cu:pb-[18px] cu:rounded-lg cu:bg-white cu:border cu:border-solid cu:border-[#EADBC4]',
  'cu:[transition:translate_.35s_cubic-bezier(.22,1,.36,1),border-color_.3s_var(--ease),box-shadow_.35s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:[translate:0_-4px] cu:fine:hover:border-[rgba(194,65,12,.4)] cu:fine:hover:shadow-[0_16px_30px_-22px_rgba(122,42,10,.45)]',
].join(' ');
const RV_T = 'cu:m-0 cu:flex-1 cu:[font:400_15px/1.55_var(--f-title,Newsreader,Georgia,serif)] cu:text-[#4A4038] cu:text-pretty';
const RV_Q = 'cu:inline-block cu:mr-1 cu:align-[-.42em] cu:[font:400_44px/0_var(--f-title,Newsreader,Georgia,serif)] cu:text-[rgba(194,65,12,.45)]';
const RV_BY = 'cu:flex cu:items-center cu:gap-3 cu:m-0 cu:pt-3 cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4]';
const RV_PIC = 'cu:block cu:shrink-0 cu:size-11 cu:rounded-full cu:object-cover cu:object-top cu:bg-[#F3E8D6] cu:ring-2 cu:ring-white cu:shadow-[0_0_0_1px_#EADBC4] cu:[transition:transform_.35s_cubic-bezier(.22,1,.36,1)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.06)]';
const RV_NAME = 'cu:[font:600_15px/1.35_var(--f)] cu:text-(--ink)';
const RV_META = 'cu:[font:400_14px/1.45_var(--f)] cu:text-[#6B6158]';
const rvStars = (n, label) => (
  <span className={RV_STARS} role="img" aria-label={label}>
    {FIVE}
    <span className={RV_STARS_ON} style={{ width: `${(n / 5) * 100}%` }}>{FIVE}</span>
  </span>
);
const INST_CARD = [
  'cu:group cu:relative cu:shrink-0 cu:snap-start cu:basis-[calc((100%-40px)/3)] cu:mt-14 cu:px-5 cu:pt-[72px] cu:pb-7 cu:text-center cu:no-underline cu:text-(--ink)',
  'cu:rounded-(--r-box,16px) cu:bg-[#FBF6EE] cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)]',
  'cu:[transition:transform_.4s_var(--ease),border-color_.3s_var(--ease),box-shadow_.4s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:hover:[transform:translateY(-4px)] cu:fine:hover:border-[rgba(194,65,12,.35)] cu:fine:hover:shadow-[0_16px_30px_-22px_rgba(122,42,10,.45)]',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)',
  'cu:max-[760px]:basis-[calc((100%-20px)/2)] cu:max-[480px]:basis-[78%]',
].join(' ');
const INST_PIC = [
  'cu:absolute cu:left-1/2 cu:top-0 cu:-ml-14 cu:-mt-14 cu:block cu:size-28 cu:rounded-full cu:object-cover cu:object-top cu:bg-[#EADBC4]',
  'cu:border-[6px] cu:border-solid cu:border-white cu:shadow-[0_10px_24px_-14px_rgba(60,25,5,.5)]',
  'cu:[transition:transform_.5s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.05)]',
].join(' ');
const INST_NAME = 'cu:m-0 cu:[font:500_22px/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--ink) cu:[transition:color_.3s_var(--ease)] cu:fine:group-hover:text-(--brand)';
const INST_SUB = 'cu:mt-2 cu:mb-0 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body) cu:text-balance';
const INST_RAIL = 'cu:relative';
const INST_NAV = [
  'cu:flex cu:justify-center cu:gap-3 cu:mt-5 cu:[&[hidden]]:hidden',
  'cu:min-[1024px]:absolute cu:min-[1024px]:inset-x-[-22px] cu:min-[1024px]:top-[72px] cu:min-[1024px]:bottom-3 cu:min-[1024px]:z-2 cu:min-[1024px]:m-0 cu:min-[1024px]:items-center cu:min-[1024px]:justify-between cu:min-[1024px]:pointer-events-none cu:min-[1024px]:[&>*]:pointer-events-auto',
  'cu:min-[1024px]:[&_.btn]:[--btn-bg:#fff] cu:min-[1024px]:[&_.btn]:[--btn-shadow:0_8px_18px_-10px_rgba(60,25,5,.45)] cu:min-[1024px]:[&_.btn:disabled]:opacity-0 cu:[&_.btn]:[transition:opacity_.3s_var(--ease)]',
].join(' ');
const LIST = 'cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.08)]';
const ROW = [
  'cu:group cu:flex cu:items-center cu:gap-4 cu:py-4 cu:no-underline cu:text-(--ink) cu:[font:500_16px/1.4_var(--f)]',
  'cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:[transition:color_.25s_var(--ease)] cu:hover:text-(--brand) cu:focus-visible:text-(--brand) cu:focus-visible:outline-none',
].join(' ');
const ROW_N = 'cu:shrink-0 cu:grid cu:place-items-center cu:size-8 cu:rounded-full cu:bg-[#F3E8D6] cu:text-[#7A2A0A] cu:[font:700_13px/1_var(--f)] cu:[transition:background-color_.25s_var(--ease),color_.25s_var(--ease)] cu:group-hover:bg-(--brand) cu:group-hover:text-white cu:group-focus-visible:bg-(--brand) cu:group-focus-visible:text-white';
const ROW_GO = 'cu:ml-auto cu:shrink-0 cu:size-4 cu:text-(--brand) cu:opacity-0 cu:[transform:translateX(-6px)] cu:[transition:opacity_.25s_var(--ease),transform_.3s_var(--ease)] cu:group-hover:opacity-100 cu:group-hover:[transform:none] cu:group-focus-visible:opacity-100 cu:group-focus-visible:[transform:none]';

const BAR = [
  'cu:fixed cu:inset-x-0 cu:z-30 cu:top-(--cbar-top,76px) cu:bg-[#FFFAF3] cu:text-(--ink) cu:border-0 cu:border-b cu:border-solid cu:border-[rgba(122,42,10,.1)] cu:shadow-[0_10px_24px_-18px_rgba(60,25,5,.35)]',
  'cu:[transform:translateY(-12px)] cu:opacity-0 cu:invisible cu:pointer-events-none',
  'cu:[transition:transform_.35s_var(--ease,ease),opacity_.25s_var(--ease,ease),visibility_0s_.35s] cu:motion-reduce:transition-none',
  'cu:data-[on]:[transform:none] cu:data-[on]:opacity-100 cu:data-[on]:visible cu:data-[on]:pointer-events-auto cu:data-[on]:[transition:transform_.35s_var(--ease,ease),opacity_.25s_var(--ease,ease),visibility_0s]',
].join(' ');
const BAR_IN = 'cu:flex cu:min-[1101px]:hidden cu:items-center cu:gap-6 cu:max-w-[calc(1240px+2*var(--px,24px))] cu:mx-auto cu:px-(--px,24px) cu:py-3';
const BAR_TXT = 'cu:flex-1 cu:min-w-0';
const BAR_T = 'cu:m-0 cu:truncate cu:[font:700_17px/1.3_var(--f)] cu:max-[640px]:text-[15px]';
const BAR_SUB = 'cu:flex cu:flex-wrap cu:items-center cu:gap-x-2.5 cu:gap-y-0.5 cu:mt-1 cu:mb-0 cu:[font:500_13px/1.3_var(--f)] cu:text-(--body)';
const BAR_N = 'cu:[font:700_13.5px/1_var(--f)] cu:text-[#B4690E]';
const BAR_STARS = 'cu:relative cu:inline-flex cu:text-[rgba(45,18,4,.16)] cu:[&_svg]:size-[13px]';
const BAR_STARS_ON = 'cu:absolute cu:inset-y-0 cu:left-0 cu:inline-flex cu:overflow-hidden cu:text-[#B4690E] cu:[&_svg]:size-[13px] cu:[&_svg]:shrink-0';
const CHAPS = 'cu:flex cu:overflow-x-auto cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:max-w-[calc(1240px+2*var(--px,24px))] cu:mx-auto cu:px-(--px,24px) cu:max-[640px]:[mask-image:linear-gradient(90deg,#000_85%,transparent)]';
const CHAP = [
  'cu:shrink-0 cu:px-3.5 cu:py-2.5 cu:no-underline cu:whitespace-nowrap cu:[font:600_14px/1.2_var(--f)] cu:text-(--body) cu:border-0 cu:border-b-2 cu:border-solid cu:border-transparent cu:first:-ml-3.5',
  'cu:[transition:color_.25s_var(--ease),background-color_.25s_var(--ease),border-color_.25s_var(--ease)] cu:fine:hover:text-(--ink) cu:fine:hover:bg-[rgba(122,42,10,.06)]',
  'cu:aria-[current=true]:text-(--brand) cu:aria-[current=true]:border-(--brand) cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const BAR_END = 'cu:flex cu:items-center cu:gap-4 cu:shrink-0 cu:min-[1101px]:hidden cu:max-[640px]:hidden';
const BAR_FEE = 'cu:[font:700_18px/1_var(--f)] cu:max-[480px]:hidden';

const CARD_PLACE = [
  'cu:[grid-area:card] cu:self-start',
  'cu:min-[1101px]:sticky cu:min-[1101px]:top-[calc(var(--hdr-h)+var(--hdr-gap)+24px+var(--cbar-h,0px))] cu:min-[1101px]:row-span-3 cu:min-[1101px]:[transition:top_.35s_var(--ease,ease)]',
  'cu:max-[1100px]:max-w-[560px] cu:max-[1100px]:w-full',
].join(' ');

const svg = (d, extra = {}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...extra}>{d}</svg>
);
const CHECK = svg(<path d="M4.5 12.5l5 5L19.5 7" />);
const MODES = svg(<><rect x="3" y="4.5" width="18" height="12" rx="2" /><path d="M8 20h8M12 16.5V20" /></>);
const GLOBE = svg(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></>);
const CLOCK = svg(<><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></>);
const CAL = svg(<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>);
const SEAL = svg(<><path d="M12 2.8l2.3 1.7 2.8-.2 1 2.7 2.4 1.5-.6 2.8 1.2 2.6-2.1 1.9-.3 2.8-2.8.6-1.8 2.2-2.6-1.1-2.6 1.1-1.8-2.2-2.8-.6-.3-2.8-2.1-1.9 1.2-2.6-.6-2.8 2.4-1.5 1-2.7 2.8.2z" /><path d="M8.6 12.2l2.3 2.3 4.6-4.8" /></>);
const ICON = { modes: MODES, globe: GLOBE, clock: CLOCK };
const PILLAR = svg(<><path d="M9 11l3 3 8-8" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></>);
const CHEV = svg(<path d="M6 9l6 6 6-6" />);
const TOPIC = svg(<><circle cx="12" cy="12" r="9" /><path d="M12 8v4l2.5 1.5" /></>);
const SHOWN_SECTIONS = 10;
const PEOPLE = svg(<><circle cx="9" cy="8.5" r="3.2" /><path d="M3 19.5c.7-3 3-4.7 6-4.7s5.3 1.7 6 4.7" /><path d="M15.5 5.5a3 3 0 0 1 0 6M17.5 14.9c1.9.6 3.1 2.2 3.5 4.6" /></>);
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
  const C = P.chapters;
  const chapters = [
    v.overview ? [1, 'overview', C.overview] : [v.learn.length, 'learn', C.learn], [v.included ? 1 : 0, 'included', C.included], [v.content.length, 'content', C.content], [v.schedule ? 1 : 0, 'schedule', C.schedule], [v.included ? 0 : v.includes.length, 'includes', C.includes],
    [v.instructors.length, 'instructors', C.instructors], [v.pair ? 1 : 0, 'programmes', C.pair], [v.compare ? 1 : 0, 'compare', C.compare], [v.vs ? 1 : 0, 'vs', C.vs], [v.reviews && v.rating ? 1 : 0, 'reviews', C.reviews], [v.list.length, 'more', C.more], [FAQS.length, 'faq', C.faq],
  ].filter(([n]) => n > 0);
  return (
    <SectionWrapper id="course" labelledBy="courseH" compact className="cu:isolate cu:[overflow-x:clip]">
      <div className={BAR} data-course-bar>
        <div className={BAR_IN}>
          <div className={BAR_TXT}>
            <p className={BAR_T} lang={v.lang}>{v.title}</p>
            {v.rating && (
              <p className={BAR_SUB}>
                <a className="cu:inline-flex cu:items-center cu:gap-1.5 cu:text-inherit cu:no-underline cu:hover:text-(--brand)" href="#reviews" data-local="">
                  <span className="cu:sr-only">{v.rating.sr}</span>
                  <b className={BAR_N} aria-hidden="true">{v.rating.value}</b>
                  <span className={BAR_STARS} aria-hidden="true">
                    {FIVE}
                    <span className={BAR_STARS_ON} style={{ width: `${(parseFloat(v.rating.value) / 5) * 100}%` }}>{FIVE}</span>
                  </span>
                  <span aria-hidden="true">{v.rating.label}</span>
                </a>
              </p>
            )}
          </div>
          <div className={BAR_END} data-bar-end>
            {v.price && <b className={BAR_FEE}>{v.price.fig}</b>}
            <Button href="/#contact" size="sm" iconEnd="arrow" data-talk="">{P.card.primary}</Button>
          </div>
        </div>
        {chapters.length > 1 && (
          <nav className="cu:border-0 cu:border-t cu:min-[1101px]:border-t-0 cu:border-solid cu:border-[rgba(122,42,10,.08)]" aria-label={C.label}>
            <div className={CHAPS} data-chaps>
              {chapters.map(([, id, label]) => <a key={id} className={CHAP} href={`#${id}`} data-local="" data-chap={id}>{label}</a>)}
            </div>
          </nav>
        )}
      </div>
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
          {v.meta.length > 0 && <ul className={`rv ${META}`} style={d(0.3)}>
            {v.meta.map((m) => (
              <li key={m.icon} className={META_I}>{ICON[m.icon]}<span>{m.sr && <span className="cu:sr-only">{m.sr}: </span>}{m.text}</span></li>
            ))}
          </ul>}
          {v.rating && (
            <p className="rv cu:mt-4 cu:mb-0" style={d(0.26)}>
              <a className={RATE} href="#reviews" data-local="">
                <span className="cu:sr-only">{v.rating.sr}</span>
                <b className={RATE_N} aria-hidden="true">{v.rating.value}</b>
                <span className={STARS} aria-hidden="true">
                  {FIVE}
                  <span className={STARS_ON} style={{ width: `${(parseFloat(v.rating.value) / 5) * 100}%` }}>{FIVE}</span>
                </span>
                <span className={RATE_L} aria-hidden="true">{v.rating.label}</span>
              </a>
            </p>
          )}
        </header>

        {v.stats ? (
          <ul className={`rv ${STRIP} ${FIGS}`} style={d(0.36)}>
            {v.stats.map(([fig, suf, label], i) => (
              <li key={label} className={`rv ${FIG}`} style={d(0.42 + i * 0.07)}>
                <b className={FIG_N}><span data-course-fig-n={fig}>{fig}</span>{suf?.startsWith('+') && '+'}{suf?.replace(/^\+\s*/, '') && <span className={FIG_SUF}>{suf.replace(/^\+\s*/, '')}</span>}</b>
                <span className={FIG_L}>{label}</span>
              </li>
            ))}
          </ul>
        ) : (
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
        )}

        <div className={BODY}>
          {v.overview && (
            <div id="overview" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
              <p className={OV_K}>{v.overview.eyebrow}</p>
              <h2 className={`${BOX_H} cu:mt-2 cu:max-w-[30ch] cu:text-balance`}>{v.overview.title}</h2>
              <div className="rv" style={d(0.12)}>
                <p className={OV_LEAD}>{v.overview.lead}</p>
                <ul className={OV_PILLARS}>
                  {v.overview.pillars.map(([b, t], i) => (
                    <li key={b} className={`rv ${OV_PILLAR}`} style={d(0.26 + i * 0.07)}>
                      <span className={OV_IC}>{PILLAR}</span>
                      <span><b className={OV_B}>{b}</b><span className={OV_P}>{t}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {v.included && (
            <div id="included" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)} data-course-inc>
              <h2 className={BOX_H} id="includedH">{v.included.title}</h2>
              <p className={INC_LEAD}>{v.included.lead}</p>
              <Tabs
                className={INC_TABS}
                label={v.included.label}
                items={v.included.tabs.map((t) => ({ id: t.id, label: t.label, domId: `incT-${t.id}` }))}
              />
              {v.included.tabs.map((t, ti) => (
                <ul key={t.id} id={`inc-${t.id}`} role="tabpanel" aria-labelledby={`incT-${t.id}`} className={INC_LIST} data-inc-panel={t.id} hidden={ti > 0 || undefined}>
                  {t.items.map(([n, u, h, x, pts]) => (
                    <li key={h} className={`cu:group ${INC_ROW}`} data-inc-row>
                      <p className={INC_FIG}><b className={INC_N}>{n}</b><span className={INC_U}>{u}</span></p>
                      <div>
                        <h3 className={INC_T}>{h}</h3>
                        <p className={INC_P}>{x}</p>
                        {pts && <ul className={INC_PTS}>{pts.map((q) => <li key={q} className={INC_PT}>{q}</li>)}</ul>}
                      </div>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          )}
          {v.content.length > 0 && (
            <div id="content" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)} data-cc>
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
          {v.schedule && (() => {
            const s = v.schedule;
            const now = v.modes?.find((m) => m.current);
            const alt = v.modes?.find((m) => !m.current);
            const ven = now && alt && s.venue[now.key];
            return (
              <div id="schedule" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
                <p className={OV_K}>{s.eyebrow}</p>
                <h2 className={`${BOX_H} cu:mt-2`}>{s.title}</h2>
                <p className={INC_LEAD}>{s.lead}</p>
                <div className={SCH_GRID}>
                  <ol className={SCH_TL}>
                    {s.phases.map(([w, h, x], i) => (
                      <li key={h} className={`rv ${SCH_I}`} style={d(0.1 + i * 0.06)}>
                        <p className={SCH_WHEN}>{w}</p>
                        <div>
                          <h3 className={SCH_H}>{h}</h3>
                          <p className={SCH_P}>{x}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <aside className={`rv ${DAY}`} style={d(0.1)} aria-label={s.dayTitle}>
                    <div className={DAY_HEAD}>
                      <span className={DAY_HIC}>{DAY_ICONS.day}</span>
                      <div>
                        <h3 className={DAY_H}>{s.dayTitle}</h3>
                        <p className={DAY_SUB}>{s.daySub}</p>
                      </div>
                      {ven && (
                        <a className={VENUE_A} href={alt.href} data-course-mode="">
                          <span><span className={VENUE_K}>{ven.k}</span><span className={VENUE_L}>{ven.link}</span></span>
                          <span className={VENUE_GO}>{VENUE_ARROW}</span>
                        </a>
                      )}
                    </div>
                    <div className={DAY_LIST}>
                      {s.day.map((g, gi) => (
                        <div key={g.k} className={DAY_G}>
                          <h4 className={DAY_K}>{g.k}</h4>
                          <ul className={DAY_GL}>
                            {g.items.map(([ic, t], i) => (
                              <li key={t} className={`rv ${DAY_ROW}`} style={d(0.16 + gi * 0.1 + i * 0.05)}>
                                <span className={DAY_IC}>{DAY_ICONS[ic]}</span>
                                <span className={DAY_T}>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </aside>
                </div>
              </div>
            );
          })()}
          {!v.overview && v.learn.length > 0 && (
            <div id="learn" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
              <h2 className={BOX_H}>{P.learnTitle}</h2>
              <ul className={LEARN}>
                {v.learn.map((t, i) => (
                  <li key={t} className={`rv ${LEARN_I}`} style={d(0.1 + i * 0.06)}>{CHECK}<span>{t}</span></li>
                ))}
              </ul>
            </div>
          )}
          {!v.included && v.includes.length > 0 && (
            <div id="includes" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
              <h2 className={BOX_H}>{P.includesTitle}</h2>
              <ul className={INCS}>
                {v.includes.map(([icon, t], i) => (
                  <li key={t} className={`rv ${INCS_I}`} style={d(0.1 + i * 0.05)}>{INC_ICON[icon] ?? CHECK}<span>{t}</span></li>
                ))}
              </ul>
            </div>
          )}
          {v.instructors.length > 0 && (
            <div id="instructors" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)} data-inst>
              <div className={INST_HEAD}>
                <h2 className={BOX_H}>{P.instructorsTitle(v.instructors.length)}</h2>
                <p className={INST_COUNT}>{PEOPLE}<span>{P.instructorsCount(v.instructors.length)}</span></p>
              </div>
              <p className={INST_INTRO}>{P.instructorsIntro}</p>
              <div className={INST_RAIL}>
              <ul className={INST_TRACK} tabIndex={0} aria-label={P.instructorsTitle(v.instructors.length)} data-inst-track>
                {v.instructors.map((t, i) => (
                  <li key={t.name} className={`rv ${INST_CARD}`} style={d(0.1 + i * 0.07)}>
                    <img className={INST_PIC} src={t.photo} alt="" width="112" height="112" loading="lazy" decoding="async" />
                    <h3 className={INST_NAME}><a className="cu:text-inherit cu:no-underline cu:after:absolute cu:after:inset-0 cu:after:content-[''] cu:after:rounded-(--r-box,16px)" href={P.faculty.href}>{t.name}</a></h3>
                    <p className={INST_SUB}>{t.focus}</p>
                  </li>
                ))}
              </ul>
              <div className={INST_NAV} data-inst-nav hidden>
                <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label={P.instructorsPrev} data-inst-prev="" />
                <Button variant="outline" size="sm" iconOnly iconStart="arrow" label={P.instructorsNext} data-inst-next="" />
              </div>
              </div>
            </div>
          )}
          {v.pair && (
            <div id="programmes" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)} data-course-pair>
              <h2 className={`${BOX_H} cu:text-balance`}>{v.pair.title}</h2>
              <p className={INC_LEAD}>{v.pair.lead}</p>
              {v.pair.panels.map((pn) => (
                <section key={pn.id} className="rv cu:mt-6 cu:first-of-type:mt-6" style={d(0.1)} aria-labelledby={`pairH-${pn.id}`}>
                <h3 id={`pairH-${pn.id}`} className={PAIR_MODE}>{pn.label}<span className={PAIR_N}>{pn.cols.length}</span></h3>
                <div className={PAIR_WRAP} tabIndex={0} role="region" aria-label={pn.caption}>
                  <table className={PAIR}>
                    <caption className="cu:sr-only">{pn.caption}</caption>
                    <thead>
                      <tr>
                        <td className={PAIR_HEAD.replace('cu:w-[37%] ', 'cu:w-[26%] ')}></td>
                        {pn.cols.map((x) => (
                          <th key={x.href} scope="col" className={`${PAIR_HEAD}${x.current ? ` ${PAIR_HERE}` : ''}`}>
                            <span className={`${PAIR_K}${x.current ? ' cu:text-(--brand)!' : ''}`}>{x.kind}</span>
                            <span className={PAIR_T}>{x.title}</span>
                            <span className={PAIR_FACTS}>{x.facts.map((f) => <span key={f}>{f}</span>)}</span>
                            {x.fee && <span className={PAIR_FEE}><b>{x.fee}</b>{v.pair.gst}</span>}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(v.pair.rows).map(([k, label]) => (
                        <tr key={k} className={PAIR_TR}>
                          <th scope="row" className={PAIR_TH}>{label}</th>
                          {pn.cols.map((x) => <td key={x.href} className={`${PAIR_TD}${x.current ? ' cu:bg-[#FFF8F0]' : ''}`}>{x[k]}</td>)}
                        </tr>
                      ))}
                      <tr>
                        <td className="cu:px-6 cu:py-5"></td>
                        {pn.cols.map((x) => (
                          <td key={x.href} className={`cu:px-6 cu:py-5${x.current ? ' cu:bg-[#FFF8F0]' : ''}`}>
                            {x.current
                              ? <Button href="/#contact" size="sm" iconEnd="arrow" data-talk="">{v.pair.enrol}</Button>
                              : <Button href={x.href} variant="outline" size="sm" iconEnd="arrow">{v.pair.view}</Button>}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
                </section>
              ))}
            </div>
          )}
          {v.compare && (() => {
            const c = v.compare;
            const cell = (k) => c.cols.map((x) => <td key={x.href} className={`${CMP_TD}${x.current ? ` ${CMP_CUR}` : ''}`}>{x[k]}</td>);
            const rows = [
              ['mode', cell('mode')], ['start', cell('start')], ['dur', cell('dur')], ['time', cell('time')],
              ['who', cell('who')], ['assumes', cell('assumes')], ['load', cell('load')],
              ['teaching', c.cols.map((x) => (
                <td key={x.href} className={`${CMP_TD}${x.current ? ` ${CMP_CUR}` : ''}`}>
                  {x.teaching.map(([b, t]) => <span key={b} className="cu:block"><b className="cu:font-semibold">{b}</b>{t}</span>)}
                </td>
              ))],
              ['how', cell('how')],
              ['fee', c.cols.map((x) => <td key={x.href} className={`${CMP_TD}${x.current ? ` ${CMP_CUR}` : ''}`}><b className="cu:font-semibold">{x.fee}</b></td>)],
              ['page', c.cols.map((x) => (
                <td key={x.href} className={`${CMP_TD}${x.current ? ` ${CMP_CUR}` : ''}`}>
                  {x.current ? <span className={CMP_TAG}>{c.currentLabel}</span> : <a className={CMP_A} href={x.href}>{c.view}{VENUE_ARROW}</a>}
                </td>
              ))],
            ];
            return (
              <div id="compare" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
                <h2 className={BOX_H}>{c.title}</h2>
                <p className={INC_LEAD}>{c.lead}</p>
                <div className={`rv ${CMP_WRAP}`} style={d(0.12)} tabIndex={0} role="region" aria-label={c.region}>
                  <table className={CMP}>
                    <thead>
                      <tr>
                        <th scope="col" className={`${CMP_TH} cu:align-bottom`}>{c.head}</th>
                        {c.cols.map((x) => <th key={x.href} scope="col" className={`${CMP_HEAD}${x.current ? ` ${CMP_CUR}` : ''}`}>{x.title}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map(([k, cells]) => (
                        <tr key={k} className={CMP_TR}>
                          <th scope="row" className={CMP_TH}>{c.rows[k]}</th>
                          {cells}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })()}
          {v.vs && (
            <div id="vs" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
              <h2 className={`${BOX_H} cu:text-balance`}>{v.vs.title}</h2>
              <p className={INC_LEAD}>{v.vs.lead}</p>
              <div className={`rv ${CMP_WRAP}`} style={d(0.12)} tabIndex={0} role="region" aria-label={v.vs.region}>
                <table className={`${CMP} cu:min-w-[620px]`}>
                  <thead>
                    <tr>
                      <th scope="col" className={`${CMP_TH} cu:align-middle!`}>{v.vs.head[0]}</th>
                      <th scope="col" className={`${CMP_HEAD} ${CMP_CUR} cu:align-middle!`}>
                        <span className="cu:inline-flex cu:items-center cu:gap-2.5"><img src="/assets/img/brand/logo-emblem.webp" alt="" width="30" height="30" className="cu:size-[30px] cu:object-contain" loading="lazy" decoding="async" />{v.vs.head[1]}</span>
                      </th>
                      <th scope="col" className={`${CMP_HEAD} cu:align-middle!`}>{v.vs.head[2]}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.vs.rows.map(([k, us, them]) => (
                      <tr key={k} className={CMP_TR}>
                        <th scope="row" className={CMP_TH}>{k}</th>
                        <td className={`${CMP_TD} ${CMP_CUR}`}>{us}</td>
                        <td className={`${CMP_TD} cu:text-(--body)`}>{them}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {v.reviews && v.rating && (
            <div id="reviews" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
              <h2 className={BOX_H}>{v.reviews.title[0]}<em className="cu:not-italic cu:text-(--brand)">{v.reviews.title[1]}</em>{v.reviews.title[2]}</h2>
              <div className={RV}>
                <div className={`rv ${RV_SUM}`} style={d(0.1)}>
                  <p className={RV_SCORE}>
                    <span className="cu:sr-only">{v.rating.sr}</span>
                    <b className={RV_N} aria-hidden="true">{v.rating.value}</b>
                    <span aria-hidden="true" className="cu:contents">{rvStars(parseFloat(v.rating.value))}</span>
                    <span className={RV_COUNT} aria-hidden="true">{P.reviewsCount(v.rating.count)}</span>
                  </p>
                  <ul className={RV_BARS}>
                    {v.reviews.bars.map(([n, pc]) => (
                      <li key={n} className={RV_BAR}>
                        <span className="cu:sr-only">{P.reviewsBar(n, pc)}</span>
                        <span aria-hidden="true">{n} ★</span>
                        <span className={RV_TRACK} aria-hidden="true"><span className={RV_FILL} style={{ width: `${pc}%` }}></span></span>
                        <span className="cu:text-right" aria-hidden="true">{pc}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <ul className={RV_LIST}>
                  {v.reviews.items.map(([n, t, name, mode, y, pic], i) => (
                    <li key={name} className={`rv ${RV_CARD}`} style={d(0.14 + i * 0.06)}>
                      {rvStars(n, P.reviewsStars(n))}
                      <p className={RV_T}><span className={RV_Q} aria-hidden="true">“</span>{t}</p>
                      <div className={RV_BY}>
                        {pic && <img className={RV_PIC} src={pic} alt="" width="44" height="44" loading="lazy" decoding="async" />}
                        <p className="cu:grid cu:gap-0.5 cu:m-0"><b className={RV_NAME}>{name}</b><span className={RV_META}>{P.reviewsBatch(mode, y)}</span></p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {v.list.length > 0 && (
            <div id="more" className={`rv ${BOX} ${ANCHOR}`} style={d(0.05)}>
              <h2 className={BOX_H}>{v.listTitle}</h2>
              {v.cards ? (
                <div className={`cf-grid ${CARDS}`}>
                  {v.cards.map((it) => <CourseCard key={it.id} it={it} now={BUILT} />)}
                </div>
              ) : (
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
              )}
              {v.listMore && (
                <div className="rv cu:mt-5" style={d(0.1)}>
                  <Button variant="secondary" size="sm" href={v.listMore.href} iconEnd="arrow">{v.listMore.label}</Button>
                </div>
              )}
            </div>
          )}
          <div id="faq" className={`rv ${BOX} ${ANCHOR} ${FAQ_BOX}`} style={d(0.05)} aria-labelledby="faqH">
            <h2 id="faqH" className={BOX_H}>{FAQ_SECTION.title}</h2>
            <p className={INC_LEAD}>{FAQ_SECTION.intro}</p>
            <FaqCta more className="cu:flex cu:justify-start! cu:mt-5!" d=".12s" />
            <div className={FAQ_LIST} id="faqList">
              {FAQS.map((it) => <FaqItem key={it.q} item={it} />)}
            </div>
          </div>
        </div>

        <div className={CARD_PLACE}>
          <CourseFeeCard course={v} style={d(0.2)} />
        </div>
      </div>
    </SectionWrapper>
  );
}

export function initCourseIncluded() {
  const box = document.querySelector('[data-course-inc]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '';
  const panels = [...box.querySelectorAll('[data-inc-panel]')];
  initTabs(box.querySelector('.tabs'), {
    onSelect: (id) => {
      panels.forEach((p) => { p.hidden = p.dataset.incPanel !== id; });
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      box.querySelectorAll(`[data-inc-panel="${id}"] > [data-inc-row]`).forEach((r, i) => {
        r.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 60, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
      });
    },
  });
}

export function initCourseInstructors() {
  const box = document.querySelector('[data-inst]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '';
  const track = box.querySelector('[data-inst-track]');
  const nav = box.querySelector('[data-inst-nav]');
  const prev = box.querySelector('[data-inst-prev]');
  const next = box.querySelector('[data-inst-next]');
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const step = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
  const sync = () => {
    const max = track.scrollWidth - track.clientWidth;
    nav.hidden = max <= 2;
    track.tabIndex = max <= 2 ? -1 : 0;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth() }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth() }));
  track.addEventListener('keydown', (e) => { if (e.target !== track) return; if (e.key === 'ArrowRight') next.click(); if (e.key === 'ArrowLeft') prev.click(); });
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  track.addEventListener('transitionend', sync);
  addEventListener('resize', sync, { passive: true });
  sync();
}

export function initCourseFigs() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-course-fig-n]:not([data-rolled])').forEach((el, i) => {
    el.dataset.rolled = '';
    const to = parseFloat(el.dataset.courseFigN);
    if (!Number.isFinite(to) || String(to) !== el.dataset.courseFigN) return;
    el.textContent = '0';
    setTimeout(() => {
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 700);
        el.textContent = String(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 420 + i * 70);
  });
}

export function initCourseContent() {
  initCourseFigs();
  initCourseIncluded();
  initCourseInstructors();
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
}

export function initCourseModes() {
  if (!document.getElementById('course')) return;
  const cache = new Map();
  const load = (url) => {
    if (!cache.has(url)) {
      cache.set(url, fetch(url).then((r) => (r.ok ? r.text() : Promise.reject(r.status))).then((t) => new DOMParser().parseFromString(t, 'text/html')));
      cache.get(url).catch(() => cache.delete(url));
    }
    return cache.get(url);
  };
  const swap = async (url, push) => {
    let doc;
    try { doc = await load(url); } catch { location.href = url; return; }
    const next = doc.getElementById('course');
    const cur = document.getElementById('course');
    if (!next || !cur) { location.href = url; return; }
    next.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
    await Promise.race([
      Promise.all([...next.querySelectorAll('img')].map((img) => { const i = new Image(); i.src = img.src; return i.decode().catch(() => {}); })),
      new Promise((r) => setTimeout(r, 600)),
    ]);
    const keep = (sel, fn) => { const a = cur.querySelector(sel); const b = next.querySelector(sel); if (a && b) fn(a, b); };
    keep('[data-course-card]', (a, b) => b.toggleAttribute('data-scrolled', a.hasAttribute('data-scrolled')));
    keep('[data-course-bar]', (a, b) => { b.toggleAttribute('data-on', a.hasAttribute('data-on')); b.inert = a.inert; b.style.cssText = a.style.cssText; });
    keep('[data-inst-nav]', (a, b) => { b.hidden = a.hidden; });
    const y = scrollY;
    const put = () => {
      cur.replaceWith(next);
      if (Math.abs(scrollY - y) > 1) scrollTo(0, y);
      document.title = doc.title;
      if (push) history.pushState({ course: true }, '', url);
      initCourseShare();
      initCourseAddon();
      initCourseCard();
      initCourseContent();
      dispatchEvent(new Event('course:swap'));
    };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(put);
    else put();
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[data-course-mode]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (a.getAttribute('aria-current')) return;
    swap(a.href, true);
  });
  const warm = (e) => {
    const a = e.target.closest?.('a[data-course-mode]');
    if (a && !a.getAttribute('aria-current')) load(a.href);
  };
  document.addEventListener('pointerover', warm);
  document.addEventListener('focusin', warm);
  addEventListener('popstate', () => swap(location.href, false));
}

let barBound = false;
export function initCourseBar() {
  if (barBound || !document.getElementById('course')) return;
  barBound = true;
  let tick = false;
  const update = () => {
    tick = false;
    const bar = document.querySelector('[data-course-bar]');
    const h1 = document.getElementById('courseH');
    if (!bar || !h1) return;
    const nav = document.getElementById('nav');
    const gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr-gap')) || 0;
    const top = nav ? Math.max(0, nav.getBoundingClientRect().bottom + gap) : 0;
    bar.style.setProperty('--cbar-top', `${top}px`);
    const on = h1.getBoundingClientRect().bottom < top;
    const line = top + bar.offsetHeight + 56;
    let cur = null;
    bar.querySelectorAll('[data-chap]').forEach((a) => {
      const el = document.getElementById(a.dataset.chap);
      if (el && el.getBoundingClientRect().top <= line) cur = a;
    });
    bar.querySelectorAll('[data-chap]').forEach((a) => {
      const was = a.getAttribute('aria-current') === 'true';
      if ((a === cur) !== was) {
        a.setAttribute('aria-current', String(a === cur));
        if (a === cur) { const row = a.parentElement; row.scrollTo({ left: a.offsetLeft - (row.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' }); }
      }
    });
    if (on !== bar.hasAttribute('data-on')) {
      bar.toggleAttribute('data-on', on);
      bar.inert = !on;
      document.documentElement.style.setProperty('--cbar-h', on ? `${bar.offsetHeight}px` : '0px');
    }
  };
  const queue = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('course:swap', update);
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[data-chap]');
    const el = a && document.getElementById(a.dataset.chap);
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    const bar = document.querySelector('[data-course-bar]');
    const off = parseFloat(bar?.style.getPropertyValue('--cbar-top')) + (bar?.offsetHeight || 0) + 32;
    const y = el.getBoundingClientRect().top + scrollY - off;
    if (window.__lenis) window.__lenis.scrollTo(y);
    else scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, true);
  update();
}

