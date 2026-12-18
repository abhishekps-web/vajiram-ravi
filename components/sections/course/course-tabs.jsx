import { COURSE_PAGE as P } from '@/lib/data/course-details';

export const TAB_LINK = 'cu:relative cu:z-1 cu:shrink-0 cu:inline-flex cu:items-center cu:h-12 cu:px-4 cu:first:-ml-4 cu:no-underline cu:whitespace-nowrap cu:[font:600_15px/1_var(--f)] cu:text-(--ink) cu:[transition:color_.2s_ease] cu:hover:text-(--brand) cu:aria-[current=true]:text-(--brand) cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-4 cu:focus-visible:outline-(--brand) cu:focus-visible:rounded-md';
export const TAB_IND = 'cu:absolute cu:z-2 cu:left-0 cu:bottom-0 cu:h-[3px] cu:w-0 cu:rounded-t-[3px] cu:bg-(--brand) cu:pointer-events-none cu:opacity-0 cu:[transition:opacity_.2s_ease] cu:data-[on]:opacity-100 cu:data-[on]:[transition:transform_.35s_cubic-bezier(.22,.8,.24,1),width_.35s_cubic-bezier(.22,.8,.24,1),opacity_.2s_ease] cu:motion-reduce:transition-none!';

// The course pages' tabs, one look at every width (phones first: client feedback, user 2026-12-16, "In mobile: Make the tabs more
// visible/highlighted"; tablet and desktop too, user 2026-12-17): a band from edge to edge, the current one a cream tab that joins the page
// under it and slides to the next. The band is the peach of the "How will … help you?" section (user 2026-12-18, "for the tab use the same
// bg colour as the How will the … help you?"; it was brand orange with white labels): #FBE3CD, that band's left end, at every width (the
// band's paler phone colour, #FDF1E4, left the cream current tab nearly invisible) (`TABS_BG`, also the sticky course bar's); ink labels,
// brand on hover and for the current one. The row fades at its right end, so a label cut there shows that there is more to scroll to. The
// side index on the other pages keeps the underline (TAB_LINK / TAB_IND).
const LINK = 'cu:relative cu:z-1 cu:shrink-0 cu:inline-flex cu:items-center cu:h-13 cu:px-4 cu:max-[640px]:px-3.5 cu:min-[1101px]:max-[1364px]:px-3 cu:min-[1440px]:px-5 cu:pt-1.5 cu:no-underline cu:whitespace-nowrap cu:[font:600_16px/1_var(--f)] cu:min-[1101px]:max-[1364px]:[font-size:15px] cu:text-(--ink) cu:[transition:color_.2s_ease] cu:hover:text-(--brand) cu:aria-[current=true]:text-(--brand)! cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-4 cu:focus-visible:outline-(--brand) cu:focus-visible:rounded-md';
export const TABS_BG = '#FBE3CD';
// the selected tab (and its two curved feet) in the page ground, on the peach band (it was peach on the orange band for a turn, 2026-12-18)
const IND = "cu:absolute cu:z-0 cu:left-0 cu:bottom-0 cu:h-11 cu:w-0 cu:rounded-t-[10px] cu:[--ind:#FFFAF3] cu:bg-(--ind) cu:pointer-events-none cu:opacity-0 cu:[transition:opacity_.2s_ease] cu:data-[on]:opacity-100 cu:data-[on]:[transition:transform_.35s_cubic-bezier(.22,.8,.24,1),width_.35s_cubic-bezier(.22,.8,.24,1),opacity_.2s_ease] cu:motion-reduce:transition-none! cu:before:content-[''] cu:before:absolute cu:before:bottom-0 cu:before:right-full cu:before:size-2 cu:before:bg-[radial-gradient(circle_at_0_0,transparent_7.5px,var(--ind)_8px)] cu:after:content-[''] cu:after:absolute cu:after:bottom-0 cu:after:left-full cu:after:size-2 cu:after:bg-[radial-gradient(circle_at_100%_0,transparent_7.5px,var(--ind)_8px)]";
const ROW = 'cu:relative cu:flex cu:overflow-x-auto cu:overflow-y-hidden cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:pr-9 cu:[mask-image:linear-gradient(90deg,#000_calc(100%-36px),transparent)]';
// the first label starts on the page's text edge, its tab outside it (tighter from 1101 to 1364px, so all seven fit at 1280); phones run from edge to edge
const PAGE_ROW = 'cu:-ml-8 cu:pl-4 cu:min-[1101px]:max-[1364px]:pl-5 cu:min-[1440px]:pl-3 cu:max-[640px]:mx-[calc(50%-50vw)] cu:max-[640px]:pl-2';
const BAR_ROW = 'cu:pl-[calc(var(--px,24px)-16px)]';

export default function CourseTabs({ chapters, variant = 'page' }) {
  if (chapters.length <= 1) return null;
  const page = variant !== 'bar';
  const links = chapters.map(([, id, label]) => <a key={id} className={LINK} href={`#${id}`} data-local="" data-chap={id}>{label}</a>);
  const ind = <span className={IND} aria-hidden="true" data-chap-ind></span>;
  // the page row's band is drawn by `before`, across the screen; once it sticks (`data-stuck`) it takes a soft shadow and the header band
  // drops its own line (v49.css)
  if (!page) return <div className={`${ROW} ${BAR_ROW}`} data-chaps>{links}{ind}</div>;
  return (
    <nav className={`rv cu:relative cu:min-w-0 cu:-mb-2 cu:min-[1101px]:sticky cu:min-[1101px]:z-20 cu:min-[1101px]:top-(--cbar-top,76px) cu:max-[640px]:sticky cu:max-[640px]:z-20 cu:max-[640px]:top-[calc(var(--hdr-h)+var(--hdr-gap))] cu:max-[640px]:opacity-100! cu:max-[640px]:[transform:none]! cu:max-[640px]:[transition:none]! cu:max-[640px]:after:content-[''] cu:max-[640px]:after:absolute cu:max-[640px]:after:-z-1 cu:max-[640px]:after:bottom-full cu:max-[640px]:after:left-[-100vw] cu:max-[640px]:after:right-[-100vw] cu:max-[640px]:after:h-[calc(var(--hdr-gap)+12px)] cu:max-[640px]:after:bg-[#FFFAF3] cu:max-[640px]:after:opacity-0 cu:max-[640px]:data-[stuck]:after:opacity-100 cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:inset-y-0 cu:before:bg-(--tabs-bg) cu:data-[stuck]:before:shadow-[0_12px_22px_-14px_rgba(60,25,5,.5)] cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:[transition:box-shadow_.3s_var(--ease,ease)] cu:motion-reduce:before:transition-none`} style={{ '--d': '0.4s', '--tabs-bg': TABS_BG }} aria-label={P.chapters.label} data-page-chaps>
      <div className={`${ROW} ${PAGE_ROW}`}>
        {links}
        {ind}
      </div>
    </nav>
  );
}
