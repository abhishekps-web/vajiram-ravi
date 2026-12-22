import SectionWrapper from '@/components/ui/section-wrapper';
import SectionHead from '@/components/ui/section-head';
import { T_H2_COURSE, T_ITEM } from '@/components/ui/type';
import CourseCard from '@/components/ui/course-card';
import Button from '@/components/ui/button';
import SideIndex from '@/components/ui/side-index';
import ReasonCards from '@/components/ui/reason-cards';
import CarouselDots from '@/components/ui/carousel-dots';
import { FitPanel } from '@/components/sections/course/course-fit';
import { ICONS, BESIDE } from '@/components/sections/course/course-why';
import CourseOverview, { Figure, ZoomDialog } from '@/components/sections/course/course-overview';
import CourseIncluded from '@/components/sections/course/course-included';
import CourseJoin from '@/components/sections/course/course-join';
import CourseFaq from '@/components/sections/course/course-faq';
import { Breadcrumb } from '@/components/ui/page-hero';
import ChoiceTabs, { ChoiceNone } from '@/components/sections/course/choice-tabs';
import { isUpcoming } from '@/lib/course-format';
import { CATEGORY_PAGE } from '@/lib/data/course-categories';
import '@/app/tailwind-sections.css';

// A course category's page (user 2026-12-17; the first is GS Foundation, /courses/upsc-general-studies), where "View all" on /courses
// leads. The order is the student's decision (user 2026-12-17, "improve the IA make it 10x better … improve the ui 10x stay with in the
// same design system … too texty"): which course, what each one gives, the subjects, whether it suits them, why here, how to join. No
// hero band since user 2026-12-18 (`Head` below: breadcrumb and h1 over the cards); before that the courses index's PageHero (user
// 2026-12-17), and before that the course page's orange hero with a photo and a facts strip. Its sections are listed in that page's side rail
// (`SideIndex`, user 2026-12-17, "show this a category rail just like in the course index page"; they were the course page's tabs), and its
// Talk to us card is the banner under them ("add a banner under this"); no Categories list ("remove this"). The section is `#course` and carries the course page's hooks, so What you get's tabs run on the course page's behaviour.
const BUILT = new Date();   // the batch start a card shows is the next one at build time, as in Related courses
const BLOCK = `rv cu:@container cu:pt-8 cu:first:pt-0 cu:max-[640px]:pt-7`;
// a sand panel, as the featured courses' on /courses
const PANEL = `rv cu:@container cu:mt-8 cu:px-8 cu:py-11 cu:rounded-(--r-card,16px) cu:bg-[#F9F0E4] cu:max-[640px]:mt-7 cu:max-[640px]:-mx-(--px) cu:max-[640px]:px-(--px) cu:max-[640px]:rounded-none cu:max-[640px]:py-10`;
const SUB = 'cu:[font:600_22px/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.015em] cu:text-(--ink) cu:text-balance cu:max-[640px]:text-[20px]';
const TEXT = 'cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty';
// the note's second step, a newspaper, on the course icons' 48px grid (course-why.jsx)
const STEP_ICONS = {
  ...ICONS,
  news: (
    <>
      <path d="M34 15V8a3 3 0 0 0-3-3H8a3 3 0 0 0-3 3v30a5 5 0 0 0 5 5h28a5 5 0 0 0 5-5V18a3 3 0 0 0-3-3h-6v23a4.5 4.5 0 0 0 4.5 4.5" />
      <path d="M11 12h17v8H11ZM11 27h17M11 34h11" />
      <path d="M40 8l2.5-2.5M43 11.5l3.5-.5" />
    </>
  ),
};

// `head`: a head of the block's own in place of SectionHead (the course cards' one is /courses' group head)
const Block = ({ id, title, lead, band, centre, leadGap, head, className = '', children }) => (
  <div id={id} className={`${band || BLOCK} ${className}`} style={{ '--d': '.05s' }} role="region" aria-labelledby={`${id}H`}>
    {head || <SectionHead titleFont={T_H2_COURSE} id={`${id}H`} title={title} lead={lead} {...(leadGap && { leadGap })} leadWidth={centre ? 'cu:max-w-[62ch]' : 'cu:max-w-[76ch]'} titleClassName={centre ? 'cu:text-center' : ''} leadClass={centre ? 'cu:mx-auto cu:text-center cu:text-balance' : ''} />}
    {children}
  </div>
);

// the site's own course cards: three to a row from an 800px column, as on /courses, so the fourth starts the next (user 2026-12-17, "3 in
// a on column and 1 in the next"), two by two below, one swipe row with dots on phones. No headings over
// them (user 2026-12-17, "we can remove this as this is already mentioned in the card")
// Its head (user 2026-12-18, "use this copy as the body and create a title for this body", on every category page): the category's own
// `heading` as the section title, its "Choose your … course" line as the body under it, then any intro the About did not take. The
// head is /courses' own group head (user 2026-12-18, "this should match in the category details page too"): its title (`.cf-group__t`,
// 500 Newsreader up to 40px), its line under it (`.cf-group__sub`, 8px under), the All / New / Upcoming pills 20px under that and the
// cards 12px under the pills, as there; the head's own 16px foot under the breadcrumb (user 2026-12-18, "make the space consistent")
// a course's pill: Upcoming while a batch date is still ahead at build time (as its card's "Notify me"), else New
// the cards' title and the lines under it. Below 1024px both are in the page head (`Head`), under Back, in the same type as here (user
// 2026-12-18, "the body does not work well with mobile find a way and fix it": the /courses line as a 22px heading over the pills ran to
// three lines), so the pills sit right under the section tabs
const headParas = (c) => [c.title, ...(c.lead ? [c.lead] : [])];
const statusOf = (it) => (isUpcoming(it, BUILT) ? 'upcoming' : 'new');
const Courses = ({ c }) => {
  const st = c.list.map(statusOf);
  const counts = { all: st.length, new: st.filter((x) => x === 'new').length, upcoming: st.filter((x) => x === 'upcoming').length };
  return (
  <Block id="choose" head={
    <header className="cf-group__head">
      <h2 id="chooseH" className="cf-group__t cu:max-[1023px]:sr-only">{c.heading}</h2>
      {headParas(c).map((p) => <p key={p} className="cf-group__sub cu:max-w-[76ch] cu:max-[1023px]:hidden">{p}</p>)}
    </header>
  }>
    <ChoiceTabs tabs={CATEGORY_PAGE.status.tabs} counts={counts} copy={CATEGORY_PAGE.status} controls="choiceCards" none="choiceNone" />
    <ul id="choiceCards" className="cu:grid cu:grid-cols-2 cu:gap-4 cu:mt-3 cu:@min-[800px]:grid-cols-3 cu:mb-0 cu:p-0 cu:list-none cu:min-[641px]:mx-0 cu:max-[640px]:w-screen cu:max-[359px]:[&_.cf-card\_\_pic]:aspect-[7/5] cu:@min-[800px]:@max-[940px]:[&_.cf-card\_\_pic]:aspect-[8/5] cu:@min-[800px]:@max-[940px]:[&_.cf-cover\_\_t]:text-[18px]! cu:@min-[620px]:@max-[800px]:[&_.cf-card\_\_pic]:aspect-[5/2] cu:@min-[800px]:@max-[940px]:[&_.btn]:[--btn-px:11px]! cu:@min-[800px]:@max-[940px]:[&_.btn]:[--btn-gap:8px]! cu:@min-[800px]:@max-[940px]:[&_.btn]:[--btn-disc:30px]! cu:@min-[800px]:@max-[940px]:[&_.btn]:[--btn-fs:14.5px]! cu:max-[640px]:flex cu:max-[640px]:gap-3 cu:max-[640px]:-mx-(--px) cu:max-[640px]:px-(--px) cu:max-[640px]:pb-2 cu:max-[640px]:overflow-x-auto cu:max-[640px]:overflow-y-hidden cu:max-[640px]:snap-x cu:max-[640px]:snap-mandatory cu:max-[640px]:scroll-px-(--px) cu:max-[640px]:[scrollbar-width:none] cu:max-[640px]:[&::-webkit-scrollbar]:hidden">
      {c.list.map((it, i) => <li key={it.id} data-status={st[i]} className="rv cu:flex cu:min-w-0 cu:[&>*]:w-full cu:max-[640px]:shrink-0 cu:max-[640px]:basis-[84%] cu:max-[640px]:snap-start cu:max-[640px]:[&>*]:[animation:none]" style={{ '--d': `${0.08 + i * 0.07}s` }}><CourseCard it={it} now={BUILT} notify /></li>)}
    </ul>
    <ChoiceNone id="choiceNone" copy={CATEGORY_PAGE.status} />
    <div className="cu:flex cu:justify-center cu:mt-3 cu:min-[641px]:hidden"><CarouselDots className="why__dots" tone="light" label="Choose a course" labels={c.list.map((it) => `Show ${it.t}`)} controls="choiceCards" /></div>
  </Block>
  );
};

// the seven subjects as the institute's own books: seen, not listed; a swipe row on phones. Under them why the foundation matters, as three
// steps on one dashed path: understand, connect, write (user 2026-12-17, "find a better layout", "centre align the texts"; it was a white
// box with a tick list). STEP_LINE is the dashes from the disc before to this one
const STEP_LINE = "cu:before:content-[''] cu:before:absolute cu:before:top-[38px] cu:before:right-[calc(50%+52px)] cu:before:w-[calc(100%-104px)] cu:before:border-0 cu:before:border-t-2 cu:before:border-dashed cu:before:border-[#DDB896] cu:max-[640px]:before:top-[30px] cu:max-[640px]:before:right-[calc(50%+36px)] cu:max-[640px]:before:w-[calc(100%-72px)]";
const Subjects = ({ s }) => (
  <Block id="subjects" title={s.title} lead={s.lead} centre band={PANEL}>
    <ul className="cu:grid cu:grid-cols-7 cu:gap-4 cu:mt-8 cu:mx-0 cu:mb-0 cu:p-0 cu:list-none cu:@max-[760px]:flex cu:@max-[760px]:gap-4 cu:@max-[760px]:-mx-(--px) cu:@max-[760px]:px-(--px) cu:@max-[760px]:pt-2 cu:@max-[760px]:mt-4 cu:@max-[760px]:pb-5 cu:@max-[760px]:overflow-x-auto cu:@max-[760px]:overflow-y-hidden cu:@max-[760px]:snap-x cu:@max-[760px]:scroll-px-(--px) cu:@max-[760px]:[scrollbar-width:none] cu:@max-[760px]:[&::-webkit-scrollbar]:hidden">
      {s.covers.map(([t, img], i) => (
        <li key={t} className="rv cu:group cu:min-w-0 cu:text-center cu:@max-[760px]:shrink-0 cu:@max-[760px]:w-[128px] cu:@max-[760px]:snap-start" style={{ '--d': `${0.08 + i * 0.06}s` }}>
          <img className="cu:block cu:w-full cu:h-auto! cu:aspect-[340/470] cu:object-fill cu:rounded-[4px] cu:shadow-[0_14px_22px_-14px_rgba(60,25,5,.6),0_0_0_1px_rgba(60,25,5,.08)] cu:[transition:transform_.5s_var(--spring,ease),box-shadow_.45s_var(--ease)] cu:fine:group-hover:[transform:translateY(-8px)_rotate(-1.5deg)] cu:fine:group-hover:shadow-[0_26px_30px_-18px_rgba(60,25,5,.6),0_0_0_1px_rgba(60,25,5,.08)] cu:motion-reduce:transition-none" src={`/assets/img/books/${img}.webp`} alt="" width="340" height="477" decoding="async" loading="lazy" />
          <span className={`cu:block cu:mt-3.5 cu:text-balance ${T_ITEM}`}>{t}</span>
        </li>
      ))}
    </ul>
    <div className="cu:mt-14 cu:text-center cu:max-[640px]:mt-9">
      <h3 className={`rv cu:m-0 ${SUB}`}>{s.note.t}</h3>
      <p className={`rv cu:mx-auto cu:mt-2.5 cu:mb-0 cu:max-w-[62ch] cu:text-balance! ${TEXT}`} style={{ '--d': '.06s' }}>{s.note.p}</p>
      <ol className="cu:grid cu:grid-cols-3 cu:max-w-[940px] cu:mt-9 cu:mx-auto cu:mb-0 cu:p-0 cu:list-none cu:max-[640px]:mt-7">
        {s.note.points.map(([icon, t], i) => (
          <li key={t} className={`rv cu:relative cu:px-4 cu:max-[640px]:px-1.5 ${i ? STEP_LINE : ''}`} style={{ '--d': `${0.12 + i * 0.12}s` }}>
            <span className="cu:relative cu:grid cu:place-items-center cu:size-[76px] cu:mx-auto cu:rounded-full cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white cu:text-(--brand) cu:shadow-[0_14px_24px_-18px_rgba(60,25,5,.55)] cu:max-[640px]:size-[60px]">
              <svg className="cu:size-9 cu:max-[640px]:size-7" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{STEP_ICONS[icon]}</svg>
            </span>
            <span className={`cu:block cu:mx-auto cu:mt-4 cu:max-w-[20ch] cu:text-balance ${T_ITEM} cu:max-[640px]:mt-3 cu:max-[640px]:text-[15px]`}>{t}</span>
          </li>
        ))}
      </ol>
    </div>
  </Block>
);

// the course page's "Why choose this programme" cards: the disc on the left, the words beside it (user 2026-12-17, "see how the icon is
// placed in this card")
// side by side from a 700px column (user 2026-12-17, "try horizontal layout for the cards"), a smaller disc and title so the words keep
// their room; one under the other on tablets, a swipe row on phones
const ACROSS = 'cu:min-[641px]:grid-cols-1! cu:@min-[700px]:grid-cols-3! cu:@min-[700px]:gap-4! cu:@min-[700px]:[&_article]:p-5! cu:@min-[700px]:[&_article]:gap-x-3.5! cu:@min-[700px]:[&_article>span]:size-11! cu:@min-[700px]:[&_article_svg]:size-6! cu:@min-[700px]:[&_h3]:text-[18px]!';
const Fit = ({ f, id = 'fit' }) => (
  <Block id={id} title={f.title} lead={f.lead}>
    <div className="cu:mt-(--hd-gap)">
      <ReasonCards id={`${id}Cards`} items={f.items.map(([icon, t, d]) => ({ icon, t, d }))} icons={ICONS} dotsLabel={f.dots || `Choose a card in ${f.title}`} className={`${ACROSS} ${BESIDE}`} />
    </div>
  </Block>
);

// the course page's "Who it's for" panel of six (user 2026-12-17, "use a section like this")
const Why = ({ w, id = 'why-choose' }) => (
  <Block id={id} title={w.title} lead={w.lead}>
    <FitPanel items={w.items} icons={ICONS} />
  </Block>
);

// a live section that is prose, a list or links (the other category pages, user 2026-12-18, "make sure all the content in their page is
// shown in our page too"): its paragraphs in the body type, its list with the overview's brand diamonds, two columns from a 700px column
// when it is long; a run is a string or { a, href } (another site's link opens in a new tab)
const LINK = 'cu:text-(--brand) cu:font-semibold cu:underline cu:underline-offset-4 cu:decoration-[rgba(194,65,12,.35)] cu:fine:hover:decoration-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)';
const Run = ({ r }) => (typeof r === 'string' ? r : /^https?:/.test(r.href)
  ? <a className={LINK} href={r.href} target="_blank" rel="noopener">{r.a}<span className="cu:sr-only"> (opens in a new tab)</span></a>
  : <a className={LINK} href={r.href}>{r.a}</a>);
const Runs = ({ p }) => (typeof p === 'string' ? p : p.map((r, i) => <Run key={i} r={r} />));
const Text = ({ t }) => (
  <Block id={t.id} title={t.title} lead={t.lead}>
    {t.paragraphs?.map((p, i) => <p key={i} className={`rv cu:mt-4 cu:first-of-type:mt-(--hd-gap) cu:mb-0 cu:max-w-[76ch] ${TEXT}`}><Runs p={p} /></p>)}
    {t.list && (
      <ul className={`cu:grid cu:gap-x-10 cu:gap-y-3 cu:mt-(--hd-gap) cu:mb-0 cu:p-0 cu:list-none ${t.list.length > 5 ? 'cu:@min-[700px]:grid-cols-2' : 'cu:max-w-[76ch]'}`}>
        {t.list.map((p, i) => (
          <li key={i} className={`rv cu:relative cu:pl-5 ${TEXT}`} style={{ '--d': `${0.04 + (i % 6) * 0.04}s` }}>
            <span className="cu:absolute cu:left-0.5 cu:top-[.62em] cu:size-[7px] cu:bg-(--brand) cu:rotate-45" aria-hidden="true"></span><Runs p={p} />
          </li>
        ))}
      </ul>
    )}
    {t.after?.map((p, i) => <p key={i} className={`rv cu:mt-4 cu:mb-0 cu:max-w-[76ch] ${TEXT}`}><Runs p={p} /></p>)}
    {/* a section's fee, highlighted (user 2026-12-18, "need to highlight this", Postal Course): the figure in the brand serif, what it covers
        and its note beside it, on the fee card's tint with a brand rule at the left */}
    {t.fee && (
      <p className="rv cu:flex cu:flex-wrap cu:items-center cu:gap-x-5 cu:gap-y-1 cu:w-fit cu:max-w-full cu:mt-6 cu:mb-0 cu:py-3.5 cu:pl-5 cu:pr-6 cu:rounded-(--r-card,8px) cu:bg-[#FFF6EC] cu:border cu:border-solid cu:border-[#EADBC4] cu:border-l-[3px] cu:border-l-(--brand)">
        <b className="cu:[font:500_30px/1_var(--f-title,Newsreader,Georgia,serif)] cu:text-(--brand)">{t.fee.value}</b>
        <span className="cu:flex cu:flex-col cu:gap-0.5">
          <span className="cu:[font:600_16px/1.35_var(--f)] cu:text-(--ink)">{t.fee.label}</span>
          {t.fee.note && <span className="cu:[font:400_14px/1.4_var(--f)] cu:text-(--body)">{t.fee.note}</span>}
        </span>
      </p>
    )}
    {/* the About's infographic (CATEGORY_PAGE.infographic), as the overview-style About shows it: under the text, opening large */}
    {t.image && <div className="cu:max-w-[920px]"><Figure image={t.image} /></div>}
    {t.image?.zoom && <ZoomDialog image={t.image} />}
  </Block>
);

// one live section, by its kind (lib/data/course-categories.js, `blocks`): the page's sections are the live page's, in its order
const Section = ({ b, v }) => {
  switch (b.type) {
    case 'overview': return <CourseOverview v={{ ...v, overview: b }} />;
    case 'included': return <CourseIncluded v={{ ...v, included: b }} />;
    case 'subjects': return <Subjects s={b} />;
    case 'cards': return <Fit f={b} id={b.id} />;
    case 'panel': return <Why w={b} id={b.id} />;
    case 'text': return <Text t={b} />;
    case 'steps': return <div className="cu:pt-8 cu:max-[640px]:pt-7"><CourseJoin v={{ ...v, join: b }} /></div>;
    default: throw new Error(`Course category: no section kind "${b.type}"`);
  }
};

// The page's head, in place of the courses index's hero band (client feedback, user 2026-12-18: "remove this element so it feels less
// like a secondary page" and "add the breadcrumbs and title here", over "Choose your … course"): the shared breadcrumb (Back on phones),
// left at the content column's edge, --hd-gap over the cards' title. The page's h1 (its title) is read by search engines and screen
// readers only (user 2026-12-18, "remove" on the visible title: the breadcrumb's last crumb already names the page). From 1024px the head
// is the column's first row, level with the side rail's top; below, it comes before the rail's sticky tab row. Under 1024px, where the
// rail's help card is hidden, the hero's "Talk to a counsellor" button follows Back
// below 1024px (user 2026-12-18, "the back and talk to counsellor button sits near and the heading is in the bottom"): Back, the cards'
// title and its line, then the counsellor button, as on the other inner pages' heroes, and the section tabs under them; the cards' own h2 (in
// `Courses`) stays for screen readers there, so this copy is hidden from them
const Head = ({ v }) => (
  <div className="cu:order-[-2] cu:min-w-0 cu:pb-4 cu:min-[1024px]:col-start-2 cu:min-[1024px]:row-start-1 cu:max-[1023px]:pt-7 cu:max-[1023px]:pb-6">
    <Breadcrumb crumbs={[...CATEGORY_PAGE.crumbs, [null, v.title]]} className="rv" style={{ '--d': '.02s' }} />
    <h1 id="courseHeroH" className="cu:sr-only">{v.title}</h1>
    <div className="rv cu:hidden cu:max-[1023px]:block cu:mt-4" style={{ '--d': '.06s' }} aria-hidden="true">
      <p className="cf-group__t">{v.courses.heading}</p>
      {headParas(v.courses).map((p) => <p key={p} className="cf-group__sub">{p}</p>)}
    </div>
    <div className="rv cu:hidden cu:max-[1023px]:flex cu:mt-5" style={{ '--d': '.1s' }}>
      <Button href="/#contact" variant="outline" size="sm" iconEnd="arrow" className="btn--fit" aria-label={CATEGORY_PAGE.help.label} data-talk="expert">{CATEGORY_PAGE.help.cta}</Button>
    </div>
  </div>
);

// where a section lands (`html` already keeps the header's height clear): just under the header, and under the rail's tab row below 1024px
const LAND = 'cu:[&>[role=region]]:scroll-mt-3! cu:max-[1023px]:[&>[role=region]]:scroll-mt-10! cu:[&_:is(#overview,#included,#subjects,#fit,#why-choose,#join,#faq)]:scroll-mt-3! cu:[&_#choose]:scroll-mt-11! cu:max-[1023px]:[&_:is(#overview,#included,#subjects,#fit,#why-choose,#join,#faq)]:scroll-mt-10! cu:max-[1023px]:[&_#choose]:scroll-mt-16!';

export default function CourseCategory({ v }) {
  return (
    // the rail's own offsets, as /faqs sets them: no filter bar above it here
    <SectionWrapper id="course" labelledBy="courseHeroH" compact noTop className="cu:isolate cu:[overflow-x:clip] cu:[--cf-bar-h:0px] cu:[--cf-top:calc(var(--hdr-h)+var(--hdr-gap))]">
      <div className="cu:grid cu:grid-cols-[minmax(0,1fr)] cu:items-start cu:pt-12 cu:min-[1024px]:grid-cols-[240px_minmax(0,1fr)] cu:min-[1024px]:gap-x-10 cu:min-[1181px]:grid-cols-[280px_minmax(0,1fr)] cu:min-[1181px]:gap-x-16 cu:max-[1023px]:pt-0">
        <Head v={v} />
        {/* the rail spans the head's row and the sections' (from 1024px); its phone tab row on the page's cream, flush under the head (it
            sat on the hero's beige, 8px up into it) */}
        <SideIndex title={CATEGORY_PAGE.index} items={v.chapters.map(([, id, label]) => ({ id, label }))} prefix="" hashKey="section" tabs line={0.25} className="cu:min-[1024px]:col-start-1 cu:min-[1024px]:row-start-1 cu:min-[1024px]:row-span-2 cu:max-[1023px]:mt-0! cu:max-[1023px]:bg-[#FFFAF3]!" style={{ '--d': '.2s' }}>
          <div className="cf-help">
            <p className="cf-help__k">{CATEGORY_PAGE.help.k}</p>
            <p className="cf-help__t cu:text-balance">{CATEGORY_PAGE.help.t}</p>
            <p className="cf-help__p">{CATEGORY_PAGE.help.p}</p>
            <Button href="/#contact" iconEnd="arrow" fullWidth className="cu:[grid-template-columns:var(--btn-px)_minmax(0,1fr)_var(--btn-disc)]! cu:max-[1180px]:[--btn-px:12px]! cu:max-[1180px]:[--btn-gap:6px]! cu:max-[1180px]:[--btn-fs:15px]! cu:max-[1180px]:[--btn-disc:34px]!" data-talk="expert">{CATEGORY_PAGE.help.cta}</Button>
          </div>
        </SideIndex>
        <div className={`cu:flex cu:min-w-0 cu:flex-col cu:gap-8 cu:max-[640px]:gap-7 cu:min-[1024px]:col-start-2 cu:min-[1024px]:row-start-2 ${LAND}`}>
          <Courses c={v.courses} />
          {/* every category page is this template (user 2026-12-18, "make the gs foundation as a component … when we change some thing here
              it would reflect in rest of all the pages"): the sections are the live page's, in its order (`v.blocks`); the admission card and
              FAQs are the course page's own (user 2026-12-17, "use the same as in the course detail page") */}
          {v.blocks.map((b) => <Section key={b.id} b={b} v={v} />)}
          {v.faq?.length > 0 && <CourseFaq v={v} />}
        </div>
      </div>
    </SectionWrapper>
  );
}

// the FAQs as search engines read them, as on /fee-structure
export const categoryLd = (v) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: (v.faq || []).flatMap((g) => g.items).map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
}).replace(/</g, '\\u003c');
