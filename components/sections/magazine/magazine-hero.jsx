import Button from '@/components/ui/button';
import { MAGAZINE_PAGE as P } from '@/lib/data/magazines';
import { IssueCover } from '@/components/sections/magazine/magazine-archive';

// The hero is the course page's dark brand band (user 2026-12-05, "course-page band"): breadcrumb (Back on phones), title, lede,
// then the latest issue (its line and one button) and the three figures. The latest cover stands where the course page has its
// fee card and hangs 48px below the band, an object on the page rather than a picture in it.

const HOME = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 10.5 12 3.5l8.5 7" /><path d="M5.5 9v10.5h13V9" /><path d="M10 19.5v-5.5h4v5.5" /></svg>;
const SEP = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m9 6 6 6-6 6" /></svg>;
export const CHEVRON =<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>;
const BACK_ARROW = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M19 12H5" /><path d="m11 18-6-6 6-6" /></svg>;
const BACK = 'rv cu:group cu:inline-flex cu:min-[761px]:hidden! cu:items-center cu:gap-1.5 cu:min-h-6 cu:[font:600_14px/20px_var(--f)] cu:text-[#FFD48A] cu:no-underline cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-[#FFD48A] cu:[&_svg]:size-4 cu:[&_svg]:shrink-0';
export const BACK_T ='cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:group-hover:[background-size:100%_1px] cu:group-focus-visible:[background-size:100%_1px]';
// fanned wide enough that each issue's own month and cover art show, not only a red edge like the front one's (user 2026-12-05,
// "do not use the same copy of recitals", then "fan them wider")
const STACK_1 = 'cu:[transform:translateX(18%)_rotate(4deg)] cu:fine:group-hover:[transform:translateX(22%)_rotate(5deg)]';
const STACK_2 = 'cu:[transform:translateX(36%)_rotate(8deg)] cu:fine:group-hover:[transform:translateX(42%)_rotate(10deg)]';
const BAND = [
  'cu:relative cu:pb-10 cu:text-[#FFF8EE] cu:max-[1100px]:pb-8',
  "cu:before:content-[''] cu:before:absolute cu:before:-z-1 cu:before:left-[-100vw] cu:before:right-[-100vw] cu:before:bottom-0",
  'cu:before:top-[calc(var(--sec-y)*-.65_-_var(--hdr-h)_-_var(--hdr-gap))] cu:before:bg-[linear-gradient(115deg,#8A300B_0%,#6A2408_55%,#511B06_100%)]',
].join(' ');

export default function MagazineHero({ v }) {
  const L = v.latest;
  const [t1, t2] = v.h1;
  return (
    <div className="cu:grid cu:grid-cols-[minmax(0,1fr)_minmax(0,420px)] cu:gap-x-12 cu:items-end cu:max-[1100px]:grid-cols-[minmax(0,1fr)_minmax(0,260px)] cu:max-[1100px]:gap-x-10 cu:max-[760px]:grid-cols-[minmax(0,1fr)]">
      <header className={BAND}>
        <span className="cu:pointer-events-none cu:absolute cu:-z-1 cu:right-[-30vw] cu:top-[-120px] cu:size-[620px] cu:rounded-full cu:bg-[radial-gradient(closest-side,rgba(194,65,12,.12),transparent)] cu:max-[1100px]:hidden" aria-hidden="true"></span>
        <a href={P.back.href} className={BACK} style={{ '--d': '0.02s' }} data-course-back="">
          {BACK_ARROW}
          <span className={BACK_T}>{P.back.label}</span>
        </a>
        <nav aria-label="Breadcrumb" className="rv cu:max-[760px]:hidden" style={{ '--d': '0.02s' }}>
          <ol className="cu:flex cu:flex-wrap cu:items-center cu:gap-x-1 cu:gap-y-1 cu:m-0 cu:p-0 cu:list-none cu:[font:600_14px/20px_var(--f)] cu:[&>li]:flex cu:[&>li]:items-center cu:[&>li]:h-5 cu:text-[rgba(255,248,238,.6)]">
            <li><a className="cu:flex cu:items-center cu:text-[#FFD48A] cu:rounded-sm cu:[&_svg]:size-4 cu:[&_svg]:-mt-px cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-[#FFD48A]" href="/" aria-label={P.home} title={P.home}>{HOME}</a></li>
            <li aria-hidden="true" className="cu:[&_svg]:size-3.5 cu:text-[rgba(255,248,238,.45)]">{SEP}</li>
            <li>{P.crumb}</li>
            <li aria-hidden="true" className="cu:[&_svg]:size-3.5 cu:text-[rgba(255,248,238,.45)]">{SEP}</li>
            <li><span aria-current="page">{v.name}</span></li>
          </ol>
        </nav>
        <h1 id="magH" className="rv cu:mt-10 cu:max-[640px]:mt-8 cu:mb-0 cu:max-w-[820px] cu:[font:500_clamp(32px,3.4vw,48px)/1.08_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.02em] cu:text-balance" style={{ '--d': '0.1s' }}>
          {t1}: <span className="cu:text-[#FFD48A]">{t2}</span>
        </h1>
        <p className="rv cu:mt-3 cu:mb-0 cu:max-w-[640px] cu:[font:400_19px/1.55_var(--f)] cu:text-[rgba(255,248,238,.82)] cu:text-pretty cu:max-[640px]:text-[17px]" style={{ '--d': '0.18s' }}>{v.lede}</p>
        {/* the official intro (verbatim), as the client artifact's hero has it: the first two lines, the rest behind Read more (the
            team's Figma hero; user 2026-12-05, "follow this exact IA"). `initMagazineIntro` toggles `data-open`. */}
        {v.intro?.length > 0 && (
          <div id="magIntro" data-mag-intro="" className="rv cu:group/intro cu:mt-4 cu:max-w-[640px]" style={{ '--d': '0.22s' }}>
            {v.intro.map((p, i) => (
              <p key={i} className={i ? 'cu:hidden cu:mt-3 cu:mb-0 cu:group-data-[open]/intro:block cu:[font:400_14.5px/1.5_var(--f)] cu:text-[rgba(255,248,238,.72)] cu:text-pretty' : 'cu:m-0 cu:line-clamp-2 cu:group-data-[open]/intro:line-clamp-none cu:[font:400_14.5px/1.5_var(--f)] cu:text-[rgba(255,248,238,.72)] cu:text-pretty'}>{p}</p>
            ))}
            <button type="button" data-mag-intro-btn="" data-more={P.more} data-less={P.less} aria-expanded="false" aria-controls="magIntro" className="cu:group cu:mt-1 cu:inline-flex cu:min-h-7 cu:items-center cu:gap-1 cu:p-0 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:600_14px/20px_var(--f)] cu:text-[#FFD48A] cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-[#FFD48A] cu:[&_svg]:size-4 cu:[&_svg]:transition-transform cu:[&_svg]:duration-300 cu:group-data-[open]/intro:[&_svg]:rotate-180">
              <span className={BACK_T}>{P.more}</span>{CHEVRON}
            </button>
          </div>
        )}

        <div className="rv cu:mt-7 cu:flex cu:flex-wrap cu:items-center cu:gap-x-5 cu:gap-y-3" style={{ '--d': '0.26s' }}>
          {/* no date or size line beside the button (user 2026-12-05: "do we need this", then "remove the PDF 29.2 MB"); the size
              stays in the button's accessible name and on each archive card */}
          <Button href={L.pdf} target="_blank" iconEnd="arrow" ariaLabel={`${P.read(L.label.split(' ')[0])}, ${P.pdf} ${L.mb} MB (${P.newTab})`}>{P.read(L.label.split(' ')[0])}</Button>
        </div>

        <ul className="rv cu:mt-9 cu:flex cu:flex-wrap cu:gap-y-5 cu:m-0 cu:p-0 cu:list-none cu:max-[760px]:mt-8 cu:max-[640px]:grid cu:max-[640px]:grid-cols-2 cu:max-[640px]:gap-y-6" style={{ '--d': '0.32s' }}>
          {v.strip.map(([k, val]) => (
            <li key={k} className="cu:min-w-0 cu:pr-8 cu:mr-8 cu:border-0 cu:border-r cu:border-solid cu:border-[rgba(255,248,238,.16)] cu:last:pr-0 cu:last:mr-0 cu:last:border-r-0 cu:max-[640px]:mr-0 cu:max-[640px]:pr-4 cu:max-[640px]:even:pr-0 cu:max-[640px]:even:pl-5 cu:max-[640px]:even:border-r-0">
              <span className="cu:block cu:[font:500_13px/1.35_var(--f)] cu:text-[rgba(255,248,238,.6)]">{k}</span>
              <b className="cu:block cu:mt-1.5 cu:whitespace-nowrap cu:[font:500_24px/1.2_var(--f-title,Georgia),serif] cu:tracking-[-.01em] cu:text-[#FFF8EE]">{val}</b>
            </li>
          ))}
        </ul>
      </header>

      {/* the latest issue as an object on the band (user 2026-12-05, "feels like something is placed … is it blending"): the next two
          issues peek out behind it, as the Yellow Books do on the course page (a new one every month, a series), a warm light and
          the jaali (the course page's orange How to join box) behind the stack. Its foot sits on the figures' line, inside the band, so
          the whole stack is on the first screen wherever the hero's text is (user 2026-12-05, "make the recitals book view also fit the
          viewport"; it hung 48px over the band's edge before) */}
      <a href={L.pdf} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" className="rv cu:group cu:relative cu:z-1 cu:block cu:mb-10 cu:pr-[28%] cu:max-[1100px]:mb-8 cu:max-[760px]:hidden" style={{ '--d': '0.2s' }}>
        <span className="cu:pointer-events-none cu:absolute cu:-z-1 cu:left-[-45%] cu:right-[-40%] cu:top-[-30%] cu:bottom-[-10%] cu:opacity-[.16] cu:bg-[url(/assets/img/patterns/jaali.svg)] cu:[mask:radial-gradient(closest-side,#000_20%,transparent_100%)]" />
        <span className="cu:pointer-events-none cu:absolute cu:-z-1 cu:left-[-25%] cu:right-[-15%] cu:top-[-15%] cu:bottom-[5%] cu:bg-[radial-gradient(closest-side,rgba(255,170,90,.28),rgba(255,170,90,0))]" />
        {v.issues.slice(1, 3).reverse().map((it, k) => (
          <span key={it.key} className={`cu:absolute cu:inset-y-0 cu:left-0 cu:w-[72%] cu:origin-bottom cu:[transition:transform_.5s_var(--spring,ease)] cu:motion-reduce:transition-none ${k ? STACK_1 : STACK_2}`}>
            <IssueCover issue={it} name={v.name} back />
          </span>
        ))}
        <span className="cu:relative cu:block">
          <IssueCover issue={L} name={v.name} eager big />
        </span>
      </a>
    </div>
  );
}

// Read more / Show less on the hero intro; binds once per box
export function initMagazineIntro() {
  document.querySelectorAll('[data-mag-intro]').forEach((box) => {
    if (box.dataset.bound) return;
    box.dataset.bound = '1';
    const btn = box.querySelector('[data-mag-intro-btn]');
    const label = btn?.querySelector('span');
    if (!btn || !label) return;
    // a photograph beside the text (Why monthly) keeps the height it had closed, so opening the rest does not stretch it
    const hold = box.closest('section')?.querySelector('[data-rm-hold]');
    btn.addEventListener('click', () => {
      const open = !box.hasAttribute('data-open');
      if (hold) {
        if (open) { hold.style.height = hold.offsetHeight + 'px'; hold.setAttribute('data-held', ''); }
        else { hold.style.height = ''; hold.removeAttribute('data-held'); }
      }
      box.toggleAttribute('data-open', open);
      btn.setAttribute('aria-expanded', String(open));
      label.textContent = open ? btn.dataset.less : btn.dataset.more;
    });
  });
}
