import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import '@/app/tailwind-sections.css';

// Related articles (user 2026-12-09, "we need a similar section to show case the related articles", after front.com/blog's "Related
// articles"; on /fee-structure since user 2026-12-09, "remove this section form /upsc-syllabus/ and add this section in fee structure";
// its posts lib/data/related-posts.js): a section after the page, its title,
// then a row of cards that scrolls sideways, each the post's official cover (5:3, from vajiramandravi.com,
// public/assets/img/articles/related/) with its title under it. Three or fewer share the row from 901px with no arrows; more run 3 across with a quarter of the next card showing (the reference's
// cut-off fourth card says the row scrolls), 2 and a quarter from 900px, 82% on phones (swipe, no arrows). The prev / next arrows are the
// homepage carousels' (Batches, Topper talks; user 2026-12-09, "change the button position refer home page"): two outline icon buttons,
// from 1024px in the page gutter on either side of the row, centred on the covers; centred under the row from 761 to 1023px; hidden
// below. A card is one link; another site's opens in a new tab. On the plain beige #F3E8D6 (`--hero-beige`; user 2026-12-09, "add a
// dark beige bg colour", then "remove the bg pattern"). `items`: [title, href, image].
const TITLE = 'cu:m-0 cu:[font:500_clamp(26px,2.5vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance';
const CARD = 'cu:group cu:flex cu:flex-col cu:gap-4 cu:no-underline cu:text-(--ink) cu:rounded-(--r-card,16px) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)';
const FRAME = 'cu:block cu:aspect-[5/3] cu:overflow-hidden cu:rounded-(--r-card,16px) cu:bg-white cu:border cu:border-solid cu:border-[#EADBC4] cu:[transition:translate_.5s_var(--ease-out,cubic-bezier(.16,1,.3,1)),box-shadow_.5s_var(--ease-out,cubic-bezier(.16,1,.3,1))] cu:fine:group-hover:-translate-y-1 cu:fine:group-hover:shadow-[0_18px_34px_-24px_rgba(60,25,5,.45)]';
const IMG = 'cu:block cu:w-full cu:h-full cu:object-cover cu:[transition:scale_.6s_var(--ease-out,cubic-bezier(.16,1,.3,1))] cu:fine:group-hover:scale-[1.04]';
const NAME = 'cu:[font:500_22px/1.25_var(--f-title,Newsreader,Georgia,serif)] cu:max-[640px]:text-[20px] cu:text-pretty cu:[transition:color_.25s_var(--ease)] cu:fine:group-hover:text-(--brand)';

// At least the screen less the header tall (user 2026-12-09, "increase the height of this section so that when scrolling the footer
// does not show up"): scrolled to from the side index, it fills the screen under the header, its content centred in it (user 2026-12-09, "align the content to the center").
// `id`: the section's id; /fee-structure passes fee-related so its On this page / chip row can point at it (user 2026-12-09). It lands
// 24px under the header.
export default function RelatedPosts({ id = 'related-posts', title, items }) {
  if (!items?.length) return null;
  // three or fewer (user 2026-12-09, the three posts): they share the row from 901px, centred, nothing scrolls, so no arrows there (user 2026-12-09, "centre align this")
  const few = items.length <= 3;
  return (
    <SectionWrapper id={id} labelledBy="relPostsH" compact className="cu:bg-(--hero-beige,#F3E8D6) cu:scroll-mt-[calc(var(--hdr-h,76px)+var(--hdr-gap,14px))] cu:min-h-[calc(100svh-var(--hdr-h,76px)-var(--hdr-gap,14px))] cu:flex cu:flex-col cu:justify-center" data-related-posts>
      <h2 id="relPostsH" className={`rv ${TITLE}`} style={{ '--d': '.05s' }}>{title}</h2>
      <div className="cu:relative cu:mt-(--hd-gap) cu:[container-type:inline-size] cu:[--cw:calc((100cqw-72px)/3.25)]">
      <ul className={`${few ? 'cu:min-[901px]:justify-center ' : ''}rv cu:flex cu:gap-6 cu:max-[640px]:gap-4 cu:m-0 cu:-mx-2 cu:px-2 cu:pt-2 cu:pb-4 cu:max-[1023px]:-mx-(--px) cu:max-[1023px]:px-(--px) cu:list-none cu:overflow-x-auto cu:overflow-y-hidden cu:snap-x cu:snap-mandatory cu:scroll-px-2 cu:max-[1023px]:scroll-px-(--px) cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)`}
        style={{ '--d': '.16s' }} tabIndex={0} role="region" aria-roledescription="carousel" aria-label={title} data-rp-track>
        {items.map(([t, href, img]) => {
          const ext = /^https?:/.test(href);
          return (
            <li key={href} className={few ? 'cu:shrink-0 cu:snap-start cu:basis-[calc((100%-48px)/3)] cu:max-[900px]:basis-[calc((100%-48px)/2.25)] cu:max-[640px]:basis-[82%]' : 'cu:shrink-0 cu:snap-start cu:basis-[calc((100%-72px)/3.25)] cu:max-[900px]:basis-[calc((100%-48px)/2.25)] cu:max-[640px]:basis-[82%]'}>
              <a href={href} className={CARD} {...(ext ? { target: '_blank', rel: 'noopener' } : {})}>
                <span className={FRAME}><img src={img} alt="" width="720" height="432" loading="lazy" decoding="async" className={IMG} /></span>
                <span className={NAME}>{t}{ext && <span className="vh"> (opens in a new tab)</span>}</span>
              </a>
            </li>
          );
        })}
      </ul>
      <div className={`${few ? 'cu:min-[901px]:hidden! ' : ''}rv cu:flex cu:justify-center cu:gap-3 cu:mt-1 cu:max-[760px]:hidden cu:min-[1024px]:absolute cu:min-[1024px]:inset-x-[calc(var(--px)*-1)] cu:min-[1024px]:top-2 cu:min-[1024px]:h-[calc(var(--cw)*.6)] cu:min-[1024px]:z-2 cu:min-[1024px]:m-0 cu:min-[1024px]:justify-between cu:min-[1024px]:items-center cu:min-[1024px]:px-[max(4px,calc((var(--px)-44px)/2))] cu:min-[1024px]:pointer-events-none cu:min-[1024px]:[&>*]:pointer-events-auto cu:[&_.btn:disabled]:opacity-40 cu:[&_.btn:disabled]:pointer-events-none!`} style={{ '--d': '.24s' }}>
        <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label="Previous articles" disabled data-rp-prev="" />
        <Button variant="outline" size="sm" iconOnly iconStart="arrow" label="Next articles" data-rp-next="" />
      </div>
      </div>
    </SectionWrapper>
  );
}

// One set of document listeners (user 2026-12-09, "the buttons in related post are not working"): binding the buttons themselves once
// after hydration missed a row rendered after that (a Fast Refresh, or the section moving pages in an open tab), whose new buttons had
// no handlers; delegated, any row on the page works. The previous arrow starts disabled in the markup (the row opens at its start).
let bound = false;
export function initRelatedPosts() {
  if (bound) return;
  bound = true;
  const parts = (el) => {
    const box = el.closest("[data-related-posts]");
    return box && { track: box.querySelector("[data-rp-track]"), prev: box.querySelector("[data-rp-prev]"), next: box.querySelector("[data-rp-next]") };
  };
  const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  const step = (track) => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
  const sync = (p) => {
    if (!p?.track) return;
    const max = p.track.scrollWidth - p.track.clientWidth;
    p.prev.disabled = p.track.scrollLeft <= 2;
    p.next.disabled = p.track.scrollLeft >= max - 2;
  };
  const go = (p, dir) => p.track.scrollBy({ left: dir * step(p.track), behavior: smooth() });
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.("[data-rp-prev], [data-rp-next]");
    const p = b && parts(b);
    if (p) go(p, b.matches("[data-rp-prev]") ? -1 : 1);
  });
  document.addEventListener("keydown", (e) => {
    if (!e.target.matches?.("[data-rp-track]") || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    go(parts(e.target), e.key === "ArrowRight" ? 1 : -1);
  });
  document.addEventListener("scroll", (e) => {
    if (e.target.matches?.("[data-rp-track]")) requestAnimationFrame(() => sync(parts(e.target)));
  }, { capture: true, passive: true });
  const all = () => document.querySelectorAll("[data-related-posts]").forEach((b) => sync(parts(b)));
  addEventListener("resize", all, { passive: true });
  all();
}
