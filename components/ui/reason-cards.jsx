import CarouselDots from '@/components/ui/carousel-dots';
import { bindDots } from '@/components/ui/rail';
import { $$ } from '@/lib/site';
import '@/app/tailwind-sections.css';

const LIST = 'why__cards cu:grid cu:grid-cols-3 cu:max-[1000px]:grid-cols-2 cu:max-[640px]:flex cu:max-[640px]:overflow-x-auto cu:max-[640px]:overflow-y-hidden cu:max-[640px]:snap-x cu:max-[640px]:snap-mandatory cu:max-[640px]:overscroll-x-contain cu:max-[640px]:[scrollbar-width:none] cu:max-[640px]:[&::-webkit-scrollbar]:hidden cu:max-[640px]:-mx-(--px) cu:max-[640px]:px-(--px) cu:max-[640px]:scroll-px-(--px) cu:max-[640px]:pt-[14px] cu:max-[640px]:pb-[44px] cu:max-[640px]:-mt-[14px] cu:max-[640px]:-mb-[44px] cu:gap-(--card-gap) cu:w-full cu:max-[640px]:w-[calc(100%+2*var(--px))] cu:list-none cu:p-0 cu:text-left';

const CARD = [
  'cu:group cu:relative cu:grid cu:grid-cols-[auto_minmax(0,1fr)] cu:content-start cu:items-center cu:gap-x-[14px] cu:h-full cu:p-[26px] cu:max-[640px]:p-[20px] cu:rounded-(--r-card) cu:text-[#5a4632]',
  'cu:paper-card',
].join(' ');

export default function ReasonCards({ id, items, icons, dotsLabel = 'Choose a reason', className = '' }) {
  return (
    <>
      <ul id={id} className={className ? `${LIST} ${className}` : LIST}>
        {items.map((r) => (
          <li key={r.t} className="cu:min-w-0 cu:max-[640px]:flex-[0_0_82%] cu:max-[640px]:snap-start">
            <article className={CARD}>
              <span aria-hidden="true" className="cu:grid cu:place-items-center cu:flex-none cu:size-[56px] cu:max-[640px]:size-[44px] cu:rounded-full cu:bg-white cu:text-(--brand)">
                <svg aria-hidden="true" viewBox="0 0 48 48" className="cu:size-[30px] cu:fill-none cu:stroke-(--brand) cu:[stroke-width:3] cu:[stroke-linecap:round] cu:[stroke-linejoin:round]">{icons[r.icon]}</svg>
              </span>
              <div className="cu:contents">
                <h3 className="cu:m-0 cu:[font:600_22px/1.2_var(--f-title)] cu:max-[640px]:text-[20px] cu:max-[640px]:flex cu:max-[640px]:items-center cu:max-[640px]:min-h-[2.4em] cu:text-balance cu:tracking-[-.015em] cu:text-[#2A2016]">{r.t}</h3>
                <p className="cu:mt-[12px] cu:col-span-2 cu:mb-0 cu:text-[14.5px] cu:leading-[1.5] cu:text-[#5a4632]">{r.d}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <div className="cu:flex cu:justify-center cu:mt-[16px] cu:min-[641px]:hidden"><CarouselDots className="why__dots" tone="light" label={dotsLabel} labels={items.map(r => `Show ${r.t}`)} controls={id} /></div>
    </>
  );
}

export function initReasonDots(id) {
  bindDots(document.getElementById(id), $$(`.why__dots > button[aria-controls="${id}"]`));
}
