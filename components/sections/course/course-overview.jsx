import Button from '@/components/ui/button';
import { bindModal, delegateOpen } from '@/components/ui/modal';
import { DIALOG } from '@/components/ui/review-form';
import { COURSE_PAGE } from '@/lib/data/course-details';

const C = COURSE_PAGE.overview;
const EXPAND = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></svg>;

// The image left of the points (user 2026-12-16): as tall as they are, filling its frame; above them on narrow columns. `zoom`, for an
// infographic: the whole image, uncropped, with a button that opens it large. A pointer's click on it opens it too. `below`: under the
// points at the column's full width (a landscape infographic, user 2026-12-18, the GS course page's "Major Evaluation Parameters").
// Exported with its dialog for the category pages' text-style About (course-category.jsx, user 2026-12-18)
export const Figure = ({ image }) => (
  <figure className={`rv cu:relative cu:m-0 cu:min-w-0 ${image.below ? 'cu:mt-(--hd-gap)' : 'cu:@min-[500px]:w-[clamp(180px,27cqw,232px)] cu:@min-[500px]:shrink-0'} ${image.zoom ? '' : 'cu:overflow-hidden cu:rounded-xl cu:bg-[#EADBC4] cu:aspect-[16/10] cu:@min-[500px]:aspect-auto'}`} style={{ '--d': '.06s' }}>
    {image.zoom && image.below ? (
      // under the points: the image itself opens the large view; no View larger line under it (user 2026-12-18, "remove this")
      <button type="button" className="cu:block cu:w-full cu:m-0 cu:p-0 cu:border-0 cu:bg-transparent cu:rounded-xl cu:cursor-zoom-in cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)" aria-haspopup="dialog" data-overview-zoom="">
        <span className="cu:sr-only">{C.enlarge}: </span>
        <img className="cu:block cu:w-full cu:h-auto cu:rounded-xl cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white" src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" loading="lazy" />
      </button>
    ) : image.zoom ? (
      <>
        <img className="cu:block cu:w-full cu:h-auto cu:rounded-xl cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white cu:cursor-zoom-in" src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" loading="lazy" data-overview-zoom="" />
        <Button variant="ghost" size="xs" shadow={false} className="cu:mt-1 cu:-ml-3" iconStart={EXPAND} aria-haspopup="dialog" data-overview-zoom="">{C.enlarge}</Button>
      </>
    ) : (
      <img className="cu:absolute cu:inset-0 cu:size-full cu:object-cover cu:object-[50%_12%] cu:@min-[500px]:object-center cu:[transition:scale_.7s_var(--ease)] cu:fine:hover:[scale:1.03] cu:motion-reduce:transition-none" src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" loading="lazy" />
    )}
    {image.caption && image.zoom && <figcaption className="cu:mt-3 cu:[font:400_14.5px/1.5_var(--f)] cu:text-[#6B5A4E] cu:text-pretty">{image.caption}</figcaption>}
  </figure>
);

export default function CourseOverview({ v }) {
  if (!v.overview) return null;
  const [t1, t2] = v.overview.title;
  const { image } = v.overview;
  return (
    <div id="overview" className="cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 className="rv cu:m-0 cu:[font:500_clamp(26px,2.8vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance">{t1} {t2}</h2>
      <div className="cu:@container cu:max-w-[920px]">
        {/* the lead may be several paragraphs (the category pages' intro joins their About, user 2026-12-18) */}
        {[].concat(v.overview.lead).map((p, i) => <p key={i} className={`rv cu:mb-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty ${i ? 'cu:mt-4' : 'cu:mt-(--hd-in)'}`}>{p}</p>)}
        <div className="cu:flex cu:flex-col cu:gap-6 cu:mt-(--hd-gap) cu:@min-[500px]:flex-row cu:@min-[500px]:gap-7">
        {image && !image.below && <Figure image={image} />}
        <ul className="cu:grid cu:content-center cu:gap-5 cu:min-w-0 cu:m-0 cu:p-0 cu:list-none">
          {v.overview.pillars.map(([b, t], i) => (
            <li key={b} className="rv cu:relative cu:pl-5" style={{ '--d': `${0.06 + i * 0.06}s` }}>
              <span className="cu:absolute cu:left-0.5 cu:top-[8px] cu:size-[7px] cu:bg-(--brand) cu:rotate-45" aria-hidden="true"></span>
              <b className="cu:block cu:[font:600_18px/1.4_var(--f)] cu:text-(--ink)">{b}</b>
              <span className="cu:block cu:mt-1.5 cu:[font:400_14.5px/1.55_var(--f)] cu:text-(--body) cu:text-pretty">{t}</span>
            </li>
          ))}
        </ul>
        </div>
        {image?.below && <Figure image={image} />}
        {v.overview.figs && (
          <div className="cu:relative cu:mt-6">
          <ul aria-label={v.overview.figsLabel} className="cu:relative cu:flex cu:flex-wrap cu:items-center cu:gap-x-(--sg) cu:gap-y-4 cu:m-0 cu:px-0 cu:py-6 cu:list-none cu:max-[640px]:grid cu:max-[640px]:grid-cols-2 cu:max-[640px]:gap-x-0 cu:max-[640px]:gap-y-[18px] cu:max-[640px]:py-[18px] cu:[--sg:36px] cu:min-[641px]:after:content-[''] cu:min-[641px]:after:flex-1 cu:min-[641px]:after:min-w-6 cu:min-[641px]:after:h-px cu:min-[641px]:after:ml-[calc(24px-var(--sg))] cu:min-[641px]:after:bg-[linear-gradient(90deg,rgba(194,65,12,.45),rgba(194,65,12,0))]">
            {v.overview.figs.map(([fig, label], i) => (
              <li key={label} className="rv cu:group/stat cu:max-[640px]:grid cu:max-[640px]:gap-0.5 cu:max-[640px]:min-w-0 cu:max-[640px]:pl-5 cu:max-[640px]:border-0 cu:max-[640px]:border-l cu:max-[640px]:border-solid cu:max-[640px]:border-[#EFE3D4] cu:min-[641px]:relative cu:flex cu:items-center cu:gap-2.5 cu:min-[641px]:not-first:before:content-[''] cu:min-[641px]:not-first:before:absolute cu:min-[641px]:not-first:before:size-[6px] cu:min-[641px]:not-first:before:bg-(--brand) cu:min-[641px]:not-first:before:rotate-45 cu:min-[641px]:not-first:before:[box-shadow:0_0_0_3px_rgba(194,65,12,.14)] cu:min-[641px]:not-first:before:left-[calc(var(--sg)/-2-3px)] cu:min-[641px]:not-first:before:top-1/2 cu:min-[641px]:not-first:before:-mt-[3px] cu:min-[641px]:not-first:before:pointer-events-none" style={{ '--d': `${0.08 + i * 0.06}s` }}>
                <b className="cu:relative cu:inline-block cu:flex-none cu:whitespace-nowrap cu:[font:500_30px/1_var(--f-title,Georgia),serif] cu:max-[640px]:[font:500_24px/1.1_var(--f-title,Georgia),serif] cu:tracking-[-.02em] cu:text-(--ink) cu:[font-variant-numeric:lining-nums_tabular-nums] cu:[transition:translate_.35s_cubic-bezier(.22,1,.36,1)] cu:fine:group-hover/stat:[translate:0_-2px] cu:motion-reduce:transition-none cu:after:content-[''] cu:after:absolute cu:after:inset-x-0 cu:after:-bottom-[6px] cu:after:h-[2px] cu:after:bg-(--brand) cu:after:origin-left cu:after:[transform:scaleX(0)] cu:after:[transition:transform_.45s_cubic-bezier(.7,0,.2,1)] cu:fine:group-hover/stat:after:[transform:scaleX(1)] cu:motion-reduce:after:transition-none cu:max-[640px]:after:hidden"><span data-course-fig-n={fig.replace(/\D+$/, '')}>{fig.replace(/\D+$/, '')}</span>{fig.match(/\D+$/)?.[0]}</b>
                <span className="cu:[font:400_14.5px/1.35_var(--f)] cu:text-[#4A4038] cu:max-[640px]:[font:400_13.5px/1.35_var(--f)] cu:max-[640px]:text-[#6B5A4E]">{label}</span>
              </li>
            ))}
          </ul>
          </div>
        )}
      </div>
      {image?.zoom && <ZoomDialog image={image} />}
    </div>
  );
}

// the large view of a `zoom` image (#overviewDlg, bound by initCourseOverview); one per page
export const ZoomDialog = ({ image }) => (
  <dialog className={`${DIALOG} cu:w-[min(1280px,calc(100vw-32px))]! cu:overflow-hidden! cu:focus-visible:outline-none!`} id="overviewDlg" tabIndex={-1} aria-label={C.enlarge} data-lenis-prevent="">
    <div className="cu:flex cu:justify-end cu:px-3 cu:py-3 cu:border-0 cu:border-b cu:border-solid cu:border-[#EFE3D2]">
      <Button variant="outline" size="xs" className="cu:shrink-0" iconOnly iconStart="close" label={C.close} shadow={false} data-overview-close="" />
    </div>
    <div className="cu:overflow-auto cu:overscroll-contain cu:max-h-[calc(100dvh-97px)] cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-(--brand)" tabIndex={0} role="region" aria-label={image.alt}>
      <img className={`cu:block cu:h-auto cu:mx-auto cu:max-[640px]:w-[170%] cu:max-[640px]:max-w-none ${image.height > image.width ? 'cu:w-full cu:max-w-[820px]' : 'cu:w-full cu:max-w-none'}`} src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" loading="lazy" />
    </div>
  </dialog>
);

export function initCourseOverview() {
  const dlg = document.getElementById('overviewDlg');
  if (!dlg || dlg.dataset.bound) return;
  dlg.dataset.bound = '';
  const { open, close } = bindModal(dlg);
  dlg._open = open;
  dlg.querySelector('[data-overview-close]').addEventListener('click', () => close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  delegateOpen('[data-overview-zoom]', 'overviewDlg');
}
