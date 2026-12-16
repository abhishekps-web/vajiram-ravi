import { COURSE_PAGE as P } from '@/lib/data/course-details';

export const TAB_LINK = 'cu:relative cu:z-1 cu:shrink-0 cu:inline-flex cu:items-center cu:h-12 cu:px-4 cu:first:-ml-4 cu:no-underline cu:whitespace-nowrap cu:[font:600_15px/1_var(--f)] cu:text-(--ink) cu:[transition:color_.2s_ease] cu:hover:text-(--brand) cu:aria-[current=true]:text-(--brand) cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-4 cu:focus-visible:outline-(--brand) cu:focus-visible:rounded-md';
export const TAB_IND = 'cu:absolute cu:z-2 cu:left-0 cu:bottom-0 cu:h-[3px] cu:w-0 cu:rounded-t-[3px] cu:bg-(--brand) cu:pointer-events-none cu:opacity-0 cu:[transition:opacity_.2s_ease] cu:data-[on]:opacity-100 cu:data-[on]:[transition:transform_.35s_cubic-bezier(.22,.8,.24,1),width_.35s_cubic-bezier(.22,.8,.24,1),opacity_.2s_ease] cu:motion-reduce:transition-none!';

// Phones (client feedback, user 2026-12-16, "In mobile: Make the tabs more visible/highlighted"): the row is a brand-orange band from edge
// to edge, white labels, the current one a cream tab that joins the page under it and slides to the next. The row runs to the screen's
// edge and fades there, so the next label shows that there is more to swipe to. On this page only: the side index shares TAB_LINK / TAB_IND.
const PHONE_LINK = 'cu:max-[640px]:h-13 cu:max-[640px]:px-3.5 cu:max-[640px]:pt-1.5 cu:max-[640px]:first:ml-0 cu:max-[640px]:[font:600_16px/1_var(--f)] cu:max-[640px]:text-white! cu:max-[640px]:aria-[current=true]:text-(--brand)! cu:max-[640px]:focus-visible:outline-white cu:max-[640px]:aria-[current=true]:focus-visible:outline-(--brand)';
const PHONE_IND = "cu:max-[640px]:z-0 cu:max-[640px]:h-11 cu:max-[640px]:rounded-t-[10px] cu:max-[640px]:bg-[#FFFAF3] cu:max-[640px]:before:content-[''] cu:max-[640px]:before:absolute cu:max-[640px]:before:bottom-0 cu:max-[640px]:before:right-full cu:max-[640px]:before:size-2 cu:max-[640px]:before:bg-[radial-gradient(circle_at_0_0,transparent_7.5px,#FFFAF3_8px)] cu:max-[640px]:after:content-[''] cu:max-[640px]:after:absolute cu:max-[640px]:after:bottom-0 cu:max-[640px]:after:left-full cu:max-[640px]:after:size-2 cu:max-[640px]:after:bg-[radial-gradient(circle_at_100%_0,transparent_7.5px,#FFFAF3_8px)]";
const PHONE_BAND = 'cu:max-[640px]:bg-(--brand)! cu:max-[640px]:before:bg-(--brand)! cu:max-[640px]:before:bottom-0 cu:max-[640px]:before:shadow-none cu:max-[640px]:data-[stuck]:before:shadow-[0_12px_22px_-14px_rgba(60,25,5,.5)]';
const PHONE_ROW = 'cu:max-[640px]:mx-[calc(50%-50vw)] cu:max-[640px]:pl-2 cu:max-[640px]:pr-9 cu:max-[640px]:[mask-image:linear-gradient(90deg,#000_calc(100%-36px),transparent)]';

export default function CourseTabs({ chapters, variant = 'page' }) {
  if (chapters.length <= 1) return null;
  const page = variant !== 'bar';
  const links = chapters.map(([, id, label]) => <a key={id} className={page ? `${TAB_LINK} ${PHONE_LINK}` : TAB_LINK} href={`#${id}`} data-local="" data-chap={id}>{label}</a>);
  const ind = <span className={page ? `${TAB_IND} ${PHONE_IND}` : TAB_IND} aria-hidden="true" data-chap-ind></span>;
  // the page row: a full-width hairline under it while it sits in the page, dropped once it sticks (`data-stuck`), when the listing
  // bar's soft shadow (0 10px 24px -18px at .35) takes over and the header band drops its own line (v49.css), so header and tabs are
  // one band (Raiboy, relayed by the user 2026-12-08: "remove line from bottom only when it behaviour change to sticky, but you remove
  // now from everywhere"; brings back the 2026-12-04 hairline for the resting row, which the earlier 2026-12-08 change had dropped)
  if (!page) return <div className="cu:relative cu:flex cu:overflow-x-auto cu:overflow-y-hidden cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:px-(--px,24px) cu:max-[640px]:[mask-image:linear-gradient(90deg,#000_85%,transparent)]" data-chaps>{links}{ind}</div>;
  return (
    <nav className={`rv cu:relative cu:min-w-0 cu:-mb-2 cu:bg-[#F3E8D6] cu:data-[stuck]:bg-[#FFFAF3] cu:min-[1101px]:sticky cu:min-[1101px]:z-20 cu:min-[1101px]:top-(--cbar-top,76px) cu:max-[640px]:sticky cu:max-[640px]:z-20 cu:max-[640px]:top-[calc(var(--hdr-h)+var(--hdr-gap))] cu:max-[640px]:opacity-100! cu:max-[640px]:[transform:none]! cu:max-[640px]:[transition:none]! cu:max-[640px]:after:content-[''] cu:max-[640px]:after:absolute cu:max-[640px]:after:-z-1 cu:max-[640px]:after:bottom-full cu:max-[640px]:after:left-[-100vw] cu:max-[640px]:after:right-[-100vw] cu:max-[640px]:after:h-[calc(var(--hdr-gap)+12px)] cu:max-[640px]:after:bg-[#FFFAF3] cu:max-[640px]:after:opacity-0 cu:max-[640px]:data-[stuck]:after:opacity-100 cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:top-0 cu:before:-bottom-px cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:bg-[#F3E8D6] cu:data-[stuck]:before:bg-[#FFFAF3] cu:before:shadow-[0_1px_0_rgba(45,18,4,.12),0_10px_24px_-18px_rgba(60,25,5,0)] cu:before:[transition:box-shadow_.3s_var(--ease,ease)] cu:motion-reduce:before:transition-none cu:data-[stuck]:before:shadow-[0_1px_0_rgba(45,18,4,0),0_10px_24px_-18px_rgba(60,25,5,.35)] ${PHONE_BAND}`} style={{ '--d': '0.4s' }} aria-label={P.chapters.label} data-page-chaps>
      <div className={`cu:relative cu:flex cu:overflow-x-auto cu:overflow-y-hidden cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden ${PHONE_ROW}`}>
        {links}
        {ind}
      </div>
    </nav>
  );
}
