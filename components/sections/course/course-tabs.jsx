import { COURSE_PAGE as P } from '@/lib/data/course-details';
import { d } from './shared';

const CHAP = [
  'cu:relative cu:z-1 cu:shrink-0 cu:px-2.5 cu:py-2.5 cu:no-underline cu:whitespace-nowrap cu:[font:600_14px/1.2_var(--f)] cu:text-(--body) cu:border-0 cu:border-b-2 cu:border-solid cu:border-transparent cu:first:-ml-2.5',
  'cu:[transition:color_.25s_var(--ease),background-color_.25s_var(--ease),border-color_.25s_var(--ease)] cu:fine:hover:text-(--ink) cu:fine:hover:bg-[rgba(122,42,10,.06)]',
  'cu:aria-[current=true]:text-(--brand) cu:aria-[current=true]:border-(--brand) cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-(--brand)',
].join(' ');
const CHAPS = 'cu:flex cu:overflow-x-auto cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:px-(--px,24px) cu:max-[640px]:[mask-image:linear-gradient(90deg,#000_85%,transparent)]';
const PAGE_CHAPS = [
  'cu:relative cu:min-w-0 cu:-mb-2 cu:pt-1 cu:bg-[#FFFAF3]',
  "cu:after:content-[''] cu:after:absolute cu:after:bottom-0 cu:after:left-[-100vw] cu:after:right-0 cu:after:h-px cu:after:bg-[rgba(45,18,4,.1)] cu:data-[stuck]:after:opacity-0",
  'cu:min-[1101px]:sticky cu:min-[1101px]:z-20 cu:min-[1101px]:top-(--cbar-top,76px)',
  "cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:top-0 cu:before:-bottom-px cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:bg-[#FFFAF3] cu:before:opacity-0",
  'cu:before:[transition:opacity_.3s_var(--ease),box-shadow_.3s_var(--ease)] cu:motion-reduce:before:transition-none',
  'cu:data-[stuck]:before:opacity-100 cu:data-[stuck]:before:shadow-[0_1px_0_rgba(45,18,4,.12),0_10px_24px_-18px_rgba(60,25,5,.35)]',
].join(' ');
const PAGE_CHAPS_IN = 'cu:flex cu:overflow-x-auto cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:[mask-image:linear-gradient(90deg,#000_90%,transparent)] cu:in-data-[stuck]:w-[calc(100%+360px+3rem)] cu:in-data-[stuck]:[mask-image:none]';

export default function CourseTabs({ chapters, variant = 'page' }) {
  if (chapters.length <= 1) return null;
  const links = chapters.map(([, id, label]) => <a key={id} className={CHAP} href={`#${id}`} data-local="" data-chap={id}>{label}</a>);
  if (variant === 'bar') return <div className={CHAPS} data-chaps>{links}</div>;
  return (
    <nav className={`rv ${PAGE_CHAPS}`} style={d(0.4)} aria-label={P.chapters.label} data-page-chaps>
      <div className={PAGE_CHAPS_IN}>
        {links}
      </div>
    </nav>
  );
}
