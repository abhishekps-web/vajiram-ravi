import { Fragment } from 'react';
import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import '@/app/tailwind-sections.css';

const ROOT = "cu:relative cu:isolate cu:overflow-hidden cu:box-border cu:flex cu:items-center cu:min-h-[calc(var(--sec-y)*1.3_+_14px_+_18px_+_30px_+_var(--hd-lbl)_+_clamp(40px,4.6vw,64px)*1.02_+_16px_+_28px)] cu:max-[768px]:min-h-[calc(var(--sec-y)*1.3_+_32px_+_clamp(40px,4.6vw,64px)*2.04_+_16px_+_84px)] cu:max-[640px]:min-h-0 cu:max-[640px]:pt-7! cu:max-[640px]:pb-8! cu:bg-[var(--hero-beige,#F3E8D6)] cu:before:content-[''] cu:before:absolute cu:before:inset-0 cu:before:-z-1 cu:before:pointer-events-none cu:before:bg-[url(/assets/img/patterns/grain.png)] cu:before:[background-size:220px] cu:before:mix-blend-soft-light cu:before:opacity-40";
// the grain is an absolute layer clipped by overflow-hidden, not a fixed one cut by clip-path:inset(0) (user 2026-12-08, Disclaimer
// page, "there is a line at the bottom of the hero": the clip drew a dark dashed hairline where the hero's bottom fell on a fraction of a pixel)
const BG = 'cu:absolute cu:inset-y-0 cu:w-[34%] cu:-z-1 cu:pointer-events-none cu:bg-[url(/assets/img/photos/collage.webp)] cu:bg-no-repeat cu:[background-size:1040px_auto] cu:[filter:grayscale(1)_contrast(1.15)_brightness(1.04)] cu:mix-blend-multiply cu:opacity-[.11] cu:[mask-image:linear-gradient(270deg,#000_62%,transparent),linear-gradient(180deg,transparent,#000_40px)] cu:[mask-composite:intersect] cu:max-[1100px]:hidden';
const BG_L = 'cu:left-0 cu:[background-position:right_0_top_-60px] cu:[transform:scaleX(-1)]';
const BG_R = 'cu:right-0 cu:[background-position:right_0_top_-150px]';
const CRUMB = 'cu:flex cu:items-center cu:justify-center cu:gap-2.5 cu:mt-0 cu:mb-[18px] cu:[font:500_14px/1_var(--f)] cu:text-[rgba(42,26,12,.55)]';
const CRUMB_A = 'cu:text-[#2A1A0C] cu:underline cu:decoration-[rgba(42,26,12,.25)] cu:underline-offset-4 cu:[transition:color_.25s_var(--ease,ease),text-decoration-color_.25s_var(--ease,ease)] cu:hover:text-(--brand) cu:hover:decoration-(--brand) cu:focus-visible:text-(--brand) cu:focus-visible:decoration-(--brand)';
const TITLE = 'cu:m-0 cu:[font:400_clamp(40px,4.6vw,64px)/1.02_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.025em] cu:text-[#2A1A0C] cu:text-balance cu:max-[640px]:text-[36px]';
const LEDE = 'cu:mt-4 cu:mx-auto cu:mb-0 cu:max-w-[620px] cu:[font:500_18px/1.55_var(--f)] cu:text-[#3A2410] cu:text-pretty cu:max-[640px]:mt-3 cu:max-[640px]:text-[16px]';

export const HERO_GRAIN = "cu:before:content-[''] cu:before:fixed cu:before:inset-0 cu:before:-z-1 cu:before:pointer-events-none cu:before:bg-[url(/assets/img/patterns/grain.png)] cu:before:[background-size:220px] cu:before:mix-blend-soft-light cu:before:opacity-40";

export function HeroArt({ className = '' }) {
  return (
    <>
      <span className={`${BG} ${BG_L} ${className}`} aria-hidden="true"></span>
      <span className={`${BG} ${BG_R} ${className}`} aria-hidden="true"></span>
    </>
  );
}

// `inner`: classes for the content box (the magazine pages add bottom room for the card hung over the hero's edge)
// `align="left"`: breadcrumb, title and lede from the content column's left edge (the fee structure page, user 2026-12-09, "align
// everything to the left"); centred by default
// `media`: a picture beside the text, right of it from 1024px and under it, full width, below (the fee structure page, the About
// page's building photograph; user 2026-12-09, "on the right side we need to add a image", "use the image in the about section of
// vajiram building"; on phones too since user 2026-12-09, "the image is missing": it was hidden below 1024px)
export default function PageHero({ id = 'pageHero', crumbs, eyebrow, title, align = 'center', media, inner = '', children }) {
  const left = align === 'left';
  const text = (
      <div className={`cu:w-full ${left ? 'cu:text-left' : 'cu:text-center'} ${inner}`}>
        {crumbs?.length > 0 && (
          <nav className={`rv ${CRUMB} ${left ? 'cu:justify-start!' : ''}`} aria-label="Breadcrumb" style={{ '--d': '.02s' }}>
            {crumbs.map(([href, t], i) => (
              <Fragment key={t}>
                {i > 0 && <span aria-hidden="true">/</span>}
                {/* every crumb before the last is a link to its page (user 2026-12-09, "the bread crumb should be clickable and should
                    navigate to its respective page"); the last is the page itself, plain text marked aria-current, never a link (user
                    2026-12-09, "the recitals is the current page so it wont be clickable"), as is any crumb without an href */}
                {href && i < crumbs.length - 1 ? <a className={CRUMB_A} href={href}>{t}</a> : <span className="cu:text-[rgba(42,26,12,.6)]" aria-current={i === crumbs.length - 1 ? 'page' : undefined}>{t}</span>}
              </Fragment>
            ))}
          </nav>
        )}
        {eyebrow && <SectionLabel align={left ? 'start' : 'center'} className="cu:mb-(--hd-lbl)">{eyebrow}</SectionLabel>}
        <h1 id={`${id}H`} className={`rv ${TITLE}`} style={{ '--d': '.1s' }}>{title}</h1>
        {children && <p className={`rv ${LEDE} ${left ? 'cu:mx-0!' : ''}`} style={{ '--d': '.18s' }}>{children}</p>}
      </div>
  );
  return (
    <SectionWrapper id={id} labelledBy={`${id}H`} compact className={ROOT}>
      <HeroArt />
      {media
        ? (
          <div className="cu:w-full cu:grid cu:items-center cu:gap-16 cu:min-[1024px]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] cu:max-[1180px]:gap-10 cu:max-[1023px]:gap-6">
            {text}
            {/* tablets (641-1023px), full width: a wider 2:1 crop so the hero does not run a screen tall */}
            <div className="rv cu:min-[641px]:max-[1023px]:[&_img]:aspect-[2/1]! cu:overflow-hidden cu:rounded-(--r-card,16px) cu:shadow-[0_14px_32px_-22px_rgba(60,30,5,.35)] cu:[&_img]:block cu:[&_img]:w-full cu:[&_img]:h-full cu:[&_img]:object-cover" style={{ '--d': '.24s' }}>{media}</div>
          </div>
        )
        : text}
    </SectionWrapper>
  );
}
