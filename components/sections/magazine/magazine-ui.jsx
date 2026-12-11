// Shared pieces of the magazine pages (user 2026-12-05): the course body spine (title, lead, section gap) so every section of
// MagazinePage reads as one system with the course page, and the brand diamond for lists.

import { T_H2 } from '@/components/ui/type';
import SectionHead from '@/components/ui/section-head';

// the type scale's roles (components/ui/type.js, user 2026-12-05)
// Kevin's section title line height, 1.08, as on /study-materials (user 2026-12-11, "follow kevin's recent commit" for type and spacing)
export const H2 = `cu:m-0 ${T_H2} cu:leading-[1.08]!`;
// Kevin's section lead on /study-materials (current-affairs.css, "the course page's intro"): 17px/1.6 Mukta in #4A3F35, 12px under
// the title (`--hd-in-sm`); our leads keep the column's full width (user 2026-12-10) where his stop at 620px
export const LEAD_K = 'cu:text-[17px]! cu:leading-[1.6]! cu:text-[#4A3F35]!';
// every section of the page's column is its own SectionWrapper (user 2026-12-09, "use section wrapper for all sections in this page"),
// `column` sized by its place (magazine-page.jsx); SEC keeps an in-page link (#issues, a shared issue) landing under the header
export const SEC = 'cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+24px)]';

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

// the section heading is the shared SectionHead (components/ui/section-head.jsx; user 2026-12-09, "apply ... an overall heading": the
// 36px title (Kevin's T_H2) and its lead 16px apart, `--hd-in`, on the course page too; user 2026-12-09, "Kevin's 16px"); a lead of more than one paragraph is a list of them
// a section lead runs the column's full width on every magazine page (user 2026-12-10, "make this body copy full width", Yojana, then
// "this updates should be reflected in the following pages also"; was the system's 62ch); `width` (`leadWidth` in a section's data):
// 'wide' 72ch and balanced, Kurukshetra's Why lead in two lines at 1440 (user 2026-12-10, "make this 2 line")
const LEAD_W = { wide: 'cu:max-w-[72ch] cu:text-pretty', full: 'cu:max-w-none' };
export function Head({ id, title, lead, width = 'full', d = 0.05, center = false }) {
  // the lead 12px under the title at every width (`--hd-in-sm`; Kevin's /study-materials, user 2026-12-11; was 10px, 8px on phones)
  const head = <SectionHead id={id} title={title} lead={lead} reveal d={d} leadWidth={LEAD_W[width] || LEAD_W.full} leadGap="cu:mt-(--hd-in-sm)" titleClassName="cu:leading-[1.08]!" leadClass={LEAD_K} />;
  // `center`: a head centred over its content at every width (Yojana's Why should you read, user 2026-12-11, "this one can be centre
  // aligned, a special requirement"), as the FAQ head is
  return center ? <div className="cu:text-center">{head}</div> : head;
}

// a paragraph with the official page's own links in it (GS Mains Probable, user 2026-12-11, "follow this exact … content"): a string, or
// { text, links: [{ text, href }] } (or one `link`), each link's words found in order in the text; the article pages' inline link (the
// notes' NOTE_LINK); another site's page opens in a new tab
export const TEXT_LINK = 'cu:text-(--brand) cu:font-semibold cu:underline cu:decoration-[rgba(194,65,12,.3)] cu:decoration-1 cu:underline-offset-[3px] cu:[transition:text-decoration-color_.25s_var(--ease),color_.25s_var(--ease)] cu:fine:hover:decoration-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:focus-visible:rounded-[2px]';
export function Linked({ p }) {
  if (typeof p === 'string') return p;
  const links = p.links || (p.link ? [p.link] : []);
  const out = [];
  let rest = p.text;
  links.forEach((l, i) => {
    const at = rest.indexOf(l.text);
    if (at < 0) return;
    const ext = /^https?:/.test(l.href);
    out.push(rest.slice(0, at), <a key={i} className={TEXT_LINK} href={l.href} {...(ext ? { target: '_blank', rel: 'noopener' } : {})}>{l.text}{ext && <span className="cu:sr-only"> (opens in a new tab)</span>}</a>);
    rest = rest.slice(at + l.text.length);
  });
  out.push(rest);
  return <>{out}</>;
}
