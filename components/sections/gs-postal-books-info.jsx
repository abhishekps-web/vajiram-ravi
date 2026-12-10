import SectionWrapper from '@/components/ui/section-wrapper';
import { GS_BOOKS_INSIDE as W } from '@/lib/data/gs-postal-books';
import '@/app/tailwind-sections.css';

const ICONS = {
  subject: <><path d="M8 40V10a3 3 0 0 1 3-3h7v33" /><path d="M18 7h9v33h-9" /><path d="m30 12 7-2 6 28-7 2Z" /><path d="M5 40h38" /></>,
  expert: <><path d="m30 6 12 12-20 20-12 2 2-12Z" /><path d="m26 10 12 12" /><path d="m10 38 9-9" /><circle cx="21" cy="27" r="2.5" /></>,
  simple: <><path d="M24 6a12 12 0 0 0-7 21.7V33h14v-5.3A12 12 0 0 0 24 6Z" /><path d="M18 38h12" /><path d="M20 43h8" /><path d="M24 15v9m-4.5-4.5h9" /></>,
  visual: <><circle cx="24" cy="24" r="6" /><circle cx="8" cy="10" r="4" /><circle cx="40" cy="10" r="4" /><circle cx="8" cy="38" r="4" /><circle cx="40" cy="38" r="4" /><path d="m11 13 8 6m18-6-8 6m-18 16 8-6m18 6-8-6" /></>,
  pyq: <><path d="M12 4h17l9 9v31H12Z" /><path d="M29 4v9h9" /><path d="M20 22a5 5 0 1 1 7 4.6c-1.6.7-2 1.6-2 3.4" /><path d="M25 36v.5" /></>,
  update: <><path d="M40 18A17 17 0 0 0 9 15" /><path d="M8 6v9h9" /><path d="M8 30a17 17 0 0 0 31 3" /><path d="M40 42v-9h-9" /></>,
  exams: <><path d="M6 18 24 7l18 11Z" /><path d="M10 22v14m9-14v14m10-14v14m9-14v14" /><path d="M5 40h38" /><path d="M4 44h40" /></>,
};

// **bold** and [text](href) in the official copy: bold in ink, links brand and underlined, opening the official site in a new tab
const LINK = 'cu:text-(--brand) cu:underline cu:decoration-[rgba(194,65,12,.35)] cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:hover:decoration-(--brand) cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
function rich(s) {
  return s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).filter(Boolean).map((t, i) => {
    if (t.startsWith('**')) return <b key={i} className="cu:font-semibold cu:text-(--ink,#1E1A17)">{t.slice(2, -2)}</b>;
    const m = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <a key={i} className={LINK} href={m[2]} target="_blank" rel="noopener">{m[1]}<span className="vh"> (opens in a new tab)</span></a>;
    return t;
  });
}
const PARA = 'rv cu:m-0 cu:text-center cu:text-pretty cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body,#4A4A4A) cu:max-[640px]:text-left';

const TITLE = 'h2 h2--sec rv cu:mt-0! cu:text-center! cu:mx-auto! cu:max-w-none! cu:text-balance';
const HEAD = 'cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title)]! cu:tracking-[-.01em]!';

// The official "Benefits of UPSC General Studies Books" (user 2026-12-09, "these section is missing … add this too"): the title, the
// official opening paragraph and the benefits' lead, the seven benefits as the reason cards, then the official closing line. Was "What’s
// in every book", our six-card rewrite of the same points. Copy: GS_BOOKS_INSIDE, verbatim.
export function GsBooksInside() {
  return (
    <SectionWrapper id="inside" labelledBy="gsbInsideH" compact className="cu:bg-[#FFFAF3] cu:pt-0!">
      {/* the title and the official paragraphs on a full-bleed dark beige band with the postal books picture (user 2026-12-11, "use a dark
          beige bg and use a image in the layout"; as the PYQ page's introduction band): --hero-beige, the site's compact section space
          inside it above and below (the section's own top padding dropped so the band meets the books above it), the words left aligned
          on the left and the picture (the homepage Resources card's cutout of the books in their postal box) on the right, centred on
          them; stacked from 900px down, the picture under the words at most 320px wide */}
      <div className="cu:relative cu:isolate cu:py-[calc(var(--sec-y)*.65)] cu:before:absolute cu:before:inset-y-0 cu:before:left-[calc(50%-50vw)] cu:before:w-screen cu:before:-z-1 cu:before:bg-(--hero-beige,#F3E8D6) cu:before:content-['']">
        <div className="cu:grid cu:grid-cols-[minmax(0,1fr)_minmax(0,400px)] cu:gap-14 cu:items-center cu:max-w-[1240px] cu:mx-auto cu:max-[900px]:grid-cols-1 cu:max-[900px]:gap-8">
          {/* on phones (760px and narrower) the paragraph's first three lines, the rest behind Read more (user 2026-12-11, "add a read more
              button here in the mobile"): the PYQ introduction's Read more, its markup and initMagazineIntro (site-wide), which eases the
              text open and turns the chevron; from 761px the whole paragraph shows and the button is hidden */}
          <div id="gsbBandText" data-mag-intro="" className="cu:min-w-0 cu:group/intro">
            {/* its own title (user 2026-12-11, "use this head for the points and find a different heading for the content in the image":
                "Benefits of UPSC General Studies Books" moved down to the points), over the official opening paragraph */}
            <h2 id="gsbBandH" className={`${TITLE} ${HEAD} cu:text-left! cu:mx-0!`} style={{ '--d': '.12s' }}>{W.bandTitle}</h2>
            <div data-mag-intro-text="">
              <p className={`${PARA} cu:mt-(--hd-in) cu:text-left! cu:max-[760px]:line-clamp-3 cu:group-data-[open]/intro:line-clamp-none`} style={{ '--d': '.18s' }}>{rich(W.paras[0])}</p>
            </div>
            <button type="button" data-mag-intro-btn="" data-more={W.more} data-less={W.less} aria-expanded="false" aria-controls="gsbBandText" className="cu:group cu:hidden cu:max-[760px]:inline-flex cu:mt-2 cu:min-h-7 cu:items-center cu:gap-1 cu:py-0 cu:px-1.5 cu:-mx-1.5 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:600_14px/20px_var(--f)] cu:text-(--brand) cu:rounded-md cu:focus-visible:outline-2 cu:focus-visible:outline-offset-0 cu:focus-visible:outline-(--brand) cu:[&_svg]:size-4 cu:[&_svg]:[transition:rotate_.6s_cubic-bezier(.45,0,.2,1)] cu:motion-reduce:[&_svg]:transition-none cu:aria-expanded:[&_svg]:rotate-180">
              <span className="cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:group-hover:[background-size:100%_1px] cu:group-focus-visible:[background-size:100%_1px]">{W.more}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>
            </button>
          </div>
          <img className="rv cu:block cu:w-full cu:h-auto cu:max-[900px]:max-w-[320px]! cu:max-[900px]:mx-auto! cu:[filter:drop-shadow(0_18px_24px_rgba(60,30,5,.18))]" style={{ '--d': '.2s' }} src={W.image} alt="" width="640" height="624" loading="lazy" decoding="async" />
        </div>
      </div>
      {/* the seven benefits as rows in one warm panel, not cards (user 2026-12-11, "use a layout like this instead of cards and make the
          content short"): the course page's "Who it's for" panel (course/course-fit.jsx), #FDF1E4 with a faint brand ring, each row the
          brand icon beside a 600 17px title and a one-line text, two across (the seventh on its own), one column on phones; the icon
          lifts and tilts on hover */}
      {/* "Benefits of UPSC General Studies Books" over the points, centred, with the official line that leads into them ("…toughest
          competitive exams:") under it; the band's picture had sat beside it before (user 2026-12-11) */}
      <h2 id="gsbInsideH" className={`${TITLE} ${HEAD} cu:mt-[calc(var(--sec-y)*.65)]! cu:max-[640px]:text-left!`} style={{ '--d': '.12s' }}>{W.title}</h2>
      <p className={`${PARA} cu:mt-(--hd-in) cu:max-w-[820px] cu:mx-auto`} style={{ '--d': '.18s' }}>{rich(W.paras[1])}</p>
      <ul className="rv cu:grid cu:grid-cols-2 cu:gap-x-10 cu:gap-y-[26px] cu:max-w-[1000px] cu:mx-auto cu:mb-0 cu:mt-(--hd-gap) cu:py-[30px] cu:px-8 cu:list-none cu:rounded-(--r-card,16px) cu:bg-[#FDF1E4] cu:shadow-[0_0_0_1px_rgb(194_65_12/.14)] cu:max-[640px]:grid-cols-1 cu:max-[640px]:gap-5 cu:max-[640px]:py-[22px] cu:max-[640px]:px-5" style={{ '--d': '.24s' }}>
        {W.points.map((r, i) => (
          <li key={r.t} className="rv cu:group cu:flex cu:items-start cu:gap-4" style={{ '--d': `${0.28 + (i % 2) * 0.06 + Math.floor(i / 2) * 0.06}s` }}>
            <svg className="cu:shrink-0 cu:size-7 cu:mt-px cu:text-(--brand) cu:[transition:transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:translateY(-3px)_rotate(-4deg)]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{ICONS[r.icon]}</svg>
            <div>
              <h3 className="cu:m-0 cu:[font:600_17px/1.3_var(--f)] cu:text-(--ink)">{r.t}</h3>
              <p className="cu:mt-1 cu:mb-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{r.d}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className={`${PARA} cu:mt-(--hd-gap) cu:max-w-[820px] cu:mx-auto`} style={{ '--d': '.3s' }}>{rich(W.closing)}</p>
    </SectionWrapper>
  );
}
