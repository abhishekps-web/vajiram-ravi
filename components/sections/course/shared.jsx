export const STAR = <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" /></svg>;
export const FIVE = [0, 1, 2, 3, 4].map((i) => <span key={i} className="cu:contents">{STAR}</span>);
export const ANCHOR = 'cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]';
export const INC_LEAD = 'cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty';
export const INC_TABS = 'cu:mt-6 cu:max-w-full';
export const BOX = 'cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7';
export const BOX_H = 'cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)';
const dIc = (d) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{d}</svg>;
export const VENUE_ARROW = dIc(<path d="M5 12h14M13 6l6 6-6 6" />);
export const svg = (d, extra = {}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...extra}>{d}</svg>
);
export const CHECK = svg(<path d="M4.5 12.5l5 5L19.5 7" />);
export const GLOBE = svg(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></>);
export const d = (s) => ({ '--d': `${s}s` });
export const TB_WRAP = 'cu:overflow-x-auto cu:overflow-y-hidden cu:rounded-(--r-box,16px) cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white cu:shadow-[0_14px_32px_-26px_rgba(60,25,5,.3)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
export const TB = 'cu:w-full cu:border-collapse cu:[font:400_15px/1.55_var(--f)] cu:text-(--ink) cu:[&_b]:font-semibold';
export const TB_HEAD = 'cu:text-left cu:align-bottom cu:px-[18px] cu:pt-5 cu:pb-3.5 cu:font-normal cu:border-0 cu:border-b cu:border-solid cu:border-b-[rgba(45,18,4,.12)]';
export const TB_GROUP = 'cu:text-left cu:align-bottom cu:px-[18px] cu:pt-5 cu:pb-1 cu:[font:700_12px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-(--ink)';
export const TB_KIND = 'cu:block cu:[font:700_11.5px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#7A6A58]';
export const TB_TITLE = 'cu:block cu:mt-1 cu:[font:600_16.5px/1.35_var(--f)] cu:text-(--ink) cu:text-balance';
export const TB_TR = 'cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:first:border-t-0';
export const TB_TH_ROW = 'cu:sticky cu:left-0 cu:z-1 cu:w-[170px] cu:bg-white cu:text-left cu:align-top cu:px-[18px] cu:py-3.5 cu:[font:500_14px/1.45_var(--f)] cu:text-(--body)';
export const TB_TD = 'cu:align-top cu:px-[18px] cu:py-3.5 cu:text-pretty';
export const TB_CUR = 'cu:bg-[#FFF8F0]';
export const TB_CUR_HEAD = 'cu:bg-[#FFF8F0] cu:shadow-[inset_0_2px_0_var(--brand)]';
export const TB_SEP = 'cu:border-0 cu:border-l cu:border-solid cu:border-l-[rgba(45,18,4,.08)]';
export const TB_FEE = 'cu:inline-flex cu:items-baseline cu:gap-1.5 cu:whitespace-nowrap cu:[font:400_13px/1.3_var(--f)] cu:text-(--body) cu:[&_b]:[font:600_26px/1.15_var(--f)] cu:[&_b]:tracking-[-.01em] cu:[&_b]:tabular-nums cu:[&_b]:text-(--ink)';
export const TB_TAG = 'cu:inline-flex cu:items-center cu:h-7 cu:mt-2.5 cu:px-3 cu:rounded-full cu:bg-[#FCE9DC] cu:text-[#9A2E07] cu:[font:700_12px/1_var(--f)] cu:tracking-[.04em]';
