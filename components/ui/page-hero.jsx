import { Fragment } from 'react';
import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import BackLink from '@/components/ui/back-link';
import Button from '@/components/ui/button';
import '@/app/tailwind-sections.css';

const ROOT = "cu:relative cu:isolate cu:overflow-hidden cu:box-border cu:flex cu:items-center cu:min-h-[calc(var(--sec-y)*1.3_+_14px_+_18px_+_30px_+_var(--hd-lbl)_+_clamp(40px,4.2vw,60px)*1.02_+_16px_+_28px)] cu:max-[768px]:min-h-[calc(var(--sec-y)*1.3_+_32px_+_clamp(40px,4.2vw,60px)*2.04_+_16px_+_84px)] cu:max-[640px]:min-h-0 cu:max-[640px]:pt-7! cu:max-[640px]:pb-8! cu:bg-[var(--hero-beige,#F3E8D6)] cu:before:content-[''] cu:before:absolute cu:before:inset-0 cu:before:-z-1 cu:before:pointer-events-none cu:before:bg-[url(/assets/img/patterns/grain.png)] cu:before:[background-size:220px] cu:before:mix-blend-soft-light cu:before:opacity-40";
// the grain is an absolute layer clipped by overflow-hidden, not a fixed one cut by clip-path:inset(0) (user 2026-12-08, Disclaimer
// page, "there is a line at the bottom of the hero": the clip drew a dark dashed hairline where the hero's bottom fell on a fraction of a pixel)
const BG = 'cu:absolute cu:inset-y-0 cu:w-[34%] cu:-z-1 cu:pointer-events-none cu:bg-[url(/assets/img/photos/collage.webp)] cu:bg-no-repeat cu:[background-size:1040px_auto] cu:[filter:grayscale(1)_contrast(1.15)_brightness(1.04)] cu:mix-blend-multiply cu:opacity-[.11] cu:[mask-image:linear-gradient(270deg,#000_62%,transparent),linear-gradient(180deg,transparent,#000_40px)] cu:[mask-composite:intersect] cu:max-[1100px]:hidden';
const BG_L = 'cu:left-0 cu:[background-position:right_0_top_-60px] cu:[transform:scaleX(-1)]';
const BG_R = 'cu:right-0 cu:[background-position:right_0_top_-150px]';
// The breadcrumb, the course detail page's (components/sections/course/hero.jsx; user 2026-12-09, "use the same style as the bread
// crumb in the course detail page … in all the page"): 600 14px/20px Mukta, a home icon for Home (it lifts 2px on hover), chevrons
// between the crumbs, each crumb an underlined link that turns brand on hover, the last one at most 48ch, cut with an ellipsis.
// Was "Home / Page" in 500 14px with slashes. Change both together.
const HOME = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 10.5 12 3.5l8.5 7" /><path d="M5.5 9v10.5h13V9" /><path d="M10 19.5v-5.5h4v5.5" /></svg>;
const SEP = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m9 6 6 6-6 6" /></svg>;
const CRUMB_OL = 'cu:flex cu:flex-wrap cu:items-center cu:gap-x-1 cu:gap-y-1 cu:m-0 cu:p-0 cu:list-none cu:[font:600_14px/20px_var(--f)] cu:[&>li]:flex cu:[&>li]:items-center cu:[&>li]:min-h-5 cu:text-[rgba(42,26,12,.55)]';
const CRUMB_HOME = 'cu:flex cu:items-center cu:text-[#2A1A0C] cu:rounded-sm cu:[transition:color_.25s_var(--ease)] cu:hover:text-(--brand) cu:focus-visible:text-(--brand) cu:[&_svg]:size-4 cu:[&_svg]:-mt-px cu:[&_svg]:[transition:transform_.3s_var(--ease)] cu:hover:[&_svg]:[transform:translateY(-2px)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
const CRUMB_SEP = 'cu:[&_svg]:size-3.5 cu:text-[rgba(42,26,12,.4)]';
const CRUMB_A = 'cu:block cu:truncate cu:text-[#2A1A0C] cu:underline cu:decoration-[rgba(42,26,12,.25)] cu:underline-offset-4 cu:[transition:color_.25s_var(--ease,ease),text-decoration-color_.25s_var(--ease,ease)] cu:hover:text-(--brand) cu:hover:decoration-(--brand) cu:focus-visible:text-(--brand) cu:focus-visible:decoration-(--brand)';
const TITLE = 'cu:m-0 cu:[font:400_clamp(40px,4.2vw,60px)/1.02_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.025em] cu:text-[#2A1A0C] cu:text-balance cu:max-[640px]:text-[36px]';
const LEDE = 'cu:mt-4 cu:mx-auto cu:mb-0 cu:max-w-[620px] cu:[font:500_18px/1.55_var(--f)] cu:text-[#3A2410] cu:text-pretty cu:max-[640px]:mt-3 cu:max-[640px]:text-[16px]';
// `size="course"`: the course detail page's title and lede (hero.jsx: 500 32-48px/1.08 Newsreader, -.02em; the lede 400 19px/1.55,
// 17px on phones, 12px under the title, at most 700px) (user 2026-12-09, "use the same heading and subheading size as the course detail
// for these pages": fee structure, disclaimer, accommodation)
const TITLE_COURSE = 'cu:m-0 cu:max-w-[820px] cu:[font:500_clamp(32px,3.4vw,48px)/1.08_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.02em] cu:text-[#2A1A0C] cu:text-balance';
const LEDE_COURSE = 'cu:mt-3 cu:mx-auto cu:mb-0 cu:max-w-[700px] cu:[font:400_19px/1.55_var(--f)] cu:text-[#3A2410] cu:text-pretty cu:max-[640px]:text-[17px]';

// crumbs: [[href, label], …]; a crumb without an href stays plain text; the first, when it is Home ('/'), is the home icon
// phones (up to 760px) get the course page's Back link in its place (user 2026-12-10, "we are removing the breadcrumbs idea and moving
// to a back button idea like the course detail page", phones only as there): `BackLink`, at the start of the line on every hero, to
// the last linked crumb before the page (Home when there is none); the breadcrumb itself shows from 761px
export function Breadcrumb({ crumbs, center = false, className = '', style }) {
  const last = crumbs.length - 1;
  const up = crumbs.slice(0, last).filter(([href]) => href).pop()?.[0] || '/';
  return (
    <>
    <BackLink href={up} className={className} style={style} />
    <nav className={`${className} cu:max-[760px]:hidden`} aria-label="Breadcrumb" style={style}>
      <ol className={`${CRUMB_OL} ${center ? 'cu:justify-center' : ''}`}>
        {crumbs.map(([href, t], i) => (
          <Fragment key={t}>
            {i > 0 && <li aria-hidden="true" className={CRUMB_SEP}>{SEP}</li>}
            {i === 0 && href === '/'
              ? <li><a className={CRUMB_HOME} href="/" aria-label={t} title={t}>{HOME}</a></li>
              : (
                <li className={i === last ? 'cu:min-w-0 cu:max-w-[48ch] cu:max-[640px]:max-w-full' : undefined}>
                  {/* every crumb before the last is a link to its page (user 2026-12-09, "the bread crumb should be clickable and should
                      navigate to its respective page"); the last is the page itself, plain text marked aria-current, never a link (user
                      2026-12-09, "the recitals is the current page so it wont be clickable"; Solomon's 4fafd5e), as is any crumb
                      without an href */}
                  {href && i < last
                    ? <a className={CRUMB_A} href={href}>{t}</a>
                    : <span className="cu:block cu:truncate" title={i === last ? t : undefined} aria-current={i === last ? 'page' : undefined}>{t}</span>}
                </li>
              )}
          </Fragment>
        ))}
      </ol>
    </nav>
    </>
  );
}

export const HERO_GRAIN = "cu:before:content-[''] cu:before:fixed cu:before:inset-0 cu:before:-z-1 cu:before:pointer-events-none cu:before:bg-[url(/assets/img/patterns/grain.png)] cu:before:[background-size:220px] cu:before:mix-blend-soft-light cu:before:opacity-40";

// no monument drawing any more (user 2026-12-09, "remove the bg image from the hero, the same goes for all the pages that use this
// same bg"): the beige ground and its grain stay; every PageHero and the course page hero render this, so they lose it together.
// Set SHOW_ART to true to bring it back everywhere. Back on the course listings only, through PageHero's `art` (client feedback, user
// 2026-12-17, "Restore the background image of the hero banner", Course Listing): /courses and the category pages.
const SHOW_ART = false;
export function HeroArt({ className = '', show = SHOW_ART }) {
  if (!show) return null;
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
// the breadcrumb sits 32px over the title (16px to 760px), as the course page's (user 2026-12-09, "and the spacing between the bread
// crumb and the title too"; was 18px)
// with `media`, from 1024px, the text column is as tall as the picture: the breadcrumb level with its top and the title and byline
// level with its foot, the space between them auto (at least the 32px), so the breadcrumb stays at the top whatever the title's length
// (user 2026-12-09, "change the spacing to auto so the bread crumb always on top no matter what the content length is"); the space
// between the title and the byline under it is auto too (at least 16px), so the title sits midway (user 2026-12-09, "add auto in
// between the title and the by vajiram")
// (the props' types for TypeScript callers, the study materials page, which otherwise read every prop without a default as required)
/** @param {{ id?: string, crumbs?: any, eyebrow?: any, title: any, align?: string, size?: string, media?: any, inner?: string, art?: boolean, help?: { t: string, p: string, short?: string, label?: string, cta: string, href?: string, talk?: string }, children?: any }} props */
// `help` ({ t, p, cta, href, talk }): the course listings' "Not sure which course fits?" on phones and tablets, where the side index's help
// card is hidden (client feedback, user 2026-12-18, "In mobile this should show in the hero banner itself … we dont need to keep it as a
// banner it only need to convey the context and the cta should be there"): one row after Klarna's "Need more help? [Chat with us]" (Mobbin; user 2026-12-18, "Klarna one-row"): the question left, a sm primary "Talk to us" button right; a pill since "Make it fully rounded and refine the styling so it feels less like an input field" (client, user 2026-12-18): no ring, a warm gradient fill and a soft shadow, a white headset disc at the left, the button nested 6px in (earlier the same day: a banner card with an arrow disc, "the user might miss it … make it look like a banner still being compact"; was a line and a link button, before that a full-width primary button; none from 1024px
export default function PageHero({ id = 'pageHero', crumbs, eyebrow, title, align = 'center', size, media, inner = '', art, help, children }) {
  const left = align === 'left';
  const course = size === 'course';
  // phones (up to 760px) start every hero's text at the left edge, under the Back link, centred or not on desktop (user 2026-12-10, "when
  // we added the back button the text on the hero section is centre aligned … make the hero content left aligned"): the box, the eyebrow,
  // the title and the lede
  const text = (
      <div className={`cu:w-full ${left ? 'cu:text-left' : 'cu:text-center cu:max-[760px]:text-left'} ${media ? 'cu:min-[1024px]:flex cu:min-[1024px]:flex-col cu:min-[1024px]:self-stretch' : ''} ${inner}`}>
        {crumbs?.length > 0 && <Breadcrumb crumbs={crumbs} center={!left} className={`rv cu:mb-8 cu:max-[760px]:mb-[20px] ${media ? 'cu:min-[1024px]:mb-auto! cu:min-[1024px]:pb-8' : ''}`} style={{ '--d': '.02s' }} />}
        {eyebrow && <SectionLabel align={left ? 'start' : 'center'} className="cu:mb-(--hd-lbl) cu:max-[760px]:justify-start!">{eyebrow}</SectionLabel>}
        <h1 id={`${id}H`} className={`rv ${course ? TITLE_COURSE : TITLE} ${course && !left ? 'cu:mx-auto cu:max-[760px]:mx-0' : ''}`} style={{ '--d': '.1s' }}>{title}</h1>
        {children && <p className={`rv ${course ? LEDE_COURSE : LEDE} ${left ? 'cu:mx-0!' : 'cu:max-[760px]:mx-0!'} ${media ? 'cu:min-[1024px]:mt-auto! cu:min-[1024px]:pt-4' : ''}`} style={{ '--d': '.18s' }}>{children}</p>}
        {help && (
          <div className={`rv cu:hidden cu:max-[1023px]:flex cu:items-center cu:gap-3 cu:w-full cu:max-w-[520px] cu:box-border cu:mt-5 cu:max-[640px]:mt-4 cu:p-1.5 cu:rounded-full cu:bg-[linear-gradient(90deg,#FCE3D0,#FDF0E4)] cu:shadow-[0_8px_20px_-14px_rgba(120,45,10,.45)] cu:text-left ${left ? '' : 'cu:mx-auto cu:max-[760px]:mx-0'}`} style={{ '--d': '.26s' }}>
            <span aria-hidden="true" className="cu:flex-none cu:grid cu:place-items-center cu:size-10 cu:rounded-full cu:bg-white cu:text-(--brand) cu:shadow-[0_2px_6px_-2px_rgba(120,45,10,.25)]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M4 13a8 8 0 0 1 16 0" /><path d="M4 13v3a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 2" /><path d="M20 13v3a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2" /><path d="M17 18v.5a2.5 2.5 0 0 1-2.5 2.5H12" /></svg>
            </span>
            <p className="cu:m-0 cu:flex-1 cu:min-w-0 cu:[font:600_15px/1.3_var(--f)] cu:text-(--ink) cu:text-pretty">{help.t}</p>
            <Button href={help.href || '/#contact'} size="sm" shadow={false} className="btn--fit cu:flex-none" aria-label={help.label} {...(help.talk && { 'data-talk': help.talk })}>{help.short || help.cta}</Button>
          </div>
        )}
      </div>
  );
  return (
    <SectionWrapper id={id} labelledBy={`${id}H`} compact className={ROOT}>
      <HeroArt show={art} />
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
