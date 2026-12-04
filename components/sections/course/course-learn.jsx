import { COURSE_PAGE as P } from '@/lib/data/course-details';

export default function CourseLearn({ v }) {
  if (v.overview || !v.learn.length) return null;
  return (
    <div id="learn" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{P.learnTitle}</h2>
      <ul className="cu:grid cu:grid-cols-2 cu:gap-x-8 cu:gap-y-4 cu:mt-5 cu:mb-0 cu:p-0 cu:list-none cu:max-[760px]:grid-cols-1">
        {v.learn.map((t, i) => (
          <li key={t} className="rv cu:flex cu:gap-3 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:[&_svg]:mt-1 cu:[&_svg]:size-4 cu:[&_svg]:shrink-0 cu:[&_svg]:text-(--brand)" style={{ '--d': `${0.1 + i * 0.06}s` }}>{<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5L19.5 7" /></svg>}<span>{t}</span></li>
        ))}
      </ul>
    </div>
  );
}
