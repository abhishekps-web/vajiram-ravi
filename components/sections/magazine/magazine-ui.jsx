// Shared pieces of the magazine pages (user 2026-12-05): the course body spine (title, lead, section gap) so every section of
// MagazinePage reads as one system with the course page, and the brand diamond for lists.

import { T_H2, T_LEAD } from '@/components/ui/type';

// the type scale's roles (components/ui/type.js, user 2026-12-05)
export const H2 = `cu:m-0 ${T_H2}`;
export const LEAD = `cu:mt-(--hd-in) cu:mb-0 ${T_LEAD}`;
// a section of the body: 32px of padding on the 32px column gap, 64px between sections (56px on phones), as on the course page
export const BOX = 'cu:pt-8 cu:first:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+24px)]';

export function Diamond({ className = '' }) {
  return <span className={`cu:absolute cu:left-0.5 cu:top-[9px] cu:size-[7px] cu:bg-(--brand) cu:rotate-45 ${className}`.trim()} aria-hidden="true" />;
}

// the YouTube mark, as on the course page's topper videos (course-proof.jsx)
const YT = <svg viewBox="0 0 40 28" aria-hidden="true" focusable="false"><rect width="40" height="28" rx="7" fill="#FF0000" /><path d="M16 8.5v11l9.5-5.5z" fill="#fff" /></svg>;

// An official embedded video (The Analyst's hero, Economic Survey's Videos): its thumbnail and the YouTube mark until played, then
// the youtube-nocookie player in place (initMagazineVideo, magazine-hero.jsx), so nothing from YouTube loads before a click but the
// thumbnail. The mark is centred by its own transform, the hover's scale in the same property (user 2026-12-09: Tailwind's
// -translate-x/y-1/2 set `translate`, which stacked with the hover's transform and moved the mark by half its size)
export function VideoFacade({ id, title, play, eager = false, className = '' }) {
  return (
    <div data-mag-video={id} data-mag-video-title={title} className={`cu:relative cu:aspect-video cu:overflow-hidden cu:rounded-[12px] cu:bg-[#1A0A02] cu:shadow-[0_14px_28px_-20px_rgba(45,18,4,.5)] ${className}`.trim()}>
      <button type="button" aria-label={`${play}: ${title}`} className="cu:group cu:absolute cu:inset-0 cu:block cu:size-full cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:focus-visible:outline-3 cu:focus-visible:outline-offset-[-3px] cu:focus-visible:outline-(--brand)">
        <img className="cu:block cu:size-full cu:object-cover cu:[transition:transform_.9s_cubic-bezier(.22,.8,.24,1)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.03)]" src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" width="1280" height="720" decoding="async" loading={eager ? undefined : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
        <span className="cu:absolute cu:left-1/2 cu:top-1/2 cu:w-[68px] cu:h-12 cu:[transform:translate(-50%,-50%)] cu:[transition:transform_.3s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translate(-50%,-50%)_scale(1.1)] cu:[&>svg]:block cu:[&>svg]:size-full">{YT}</span>
      </button>
    </div>
  );
}

export function Head({ id, title, lead, d = 0.05 }) {
  return (
    <>
      <h2 id={id} className={`rv ${H2}`} style={{ '--d': `${d}s` }}>{title}</h2>
      {/* a lead of more than one paragraph (Economic Survey's Importance) is a list of them */}
      {lead && [].concat(lead).map((p, i) => <p key={i} className={`rv ${i ? `cu:mt-4 cu:mb-0 ${T_LEAD}` : LEAD}`} style={{ '--d': `${d + 0.05}s` }}>{p}</p>)}
    </>
  );
}
