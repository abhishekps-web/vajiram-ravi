import Button from '@/components/ui/button';
import PageHero from '@/components/ui/page-hero';
import { T_CAPS, T_BODY } from '@/components/ui/type';
import { MAGAZINE_PAGE as P } from '@/lib/data/magazines';
import { IssueCover } from '@/components/sections/magazine/magazine-cover';
import { VideoFacade, Linked } from '@/components/sections/magazine/magazine-ui';
import { DL_DISC, DL_ROLL, fileName } from '@/components/sections/magazine/magazine-actions';

// The hero is the study-material pages' own (user 2026-12-05, "we followed the same course detail pattern in the magazine pages, it
// is not good for this, we need a separate feel in the hero"): the shared PageHero that /answer-sheets, /upsc-study-materials/infographics and
// /gs-postal-books open with (the beige ground, the monuments at the sides, breadcrumb, title and lede centred), so the magazines
// read as study materials, not as a course. The latest issue follows as a publisher's "current issue" card hung over the hero's
// edge: the cover with the next two issues fanned behind it, the official intro, the one action, and the three figures.

export const CHEVRON = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>;
export const BACK_T = 'cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:group-hover:[background-size:100%_1px] cu:group-focus-visible:[background-size:100%_1px]';
// the latest cover centred, the previous issue peeking out on its right and the one before on its left (user 2026-12-05, "align
// it in the middle, instead of showing the back books at the right, show one at the right and one at the left"); they spread a
// little on hover
const STACK_R ='cu:[transform:translateX(25%)_rotate(4deg)] cu:fine:group-hover:[transform:translateX(29%)_rotate(5deg)]';
const STACK_L = 'cu:[transform:translateX(-25%)_rotate(-4deg)] cu:fine:group-hover:[transform:translateX(-29%)_rotate(-5deg)]';
// the course fee card's paper (white, the #EADBC4 hairline, its light shadow), three columns: cover, copy, figures; top-aligned, so opening
// Read more only grows the card downward and the label and title stay put (user 2026-12-09, "when I click the read more button the
// Latest summary and August 2026 changes its position": centred, they rose as the text grew)
const CARD = [
  'cu:grid cu:grid-cols-[300px_minmax(0,1fr)_220px] cu:gap-x-12 cu:items-start cu:p-8 cu:pr-10 cu:rounded-(--r-card) cu:bg-white',
  'cu:border cu:border-solid cu:border-[#EADBC4] cu:shadow-[0_14px_32px_-22px_rgba(45,18,4,.22)]',
  'cu:max-[1100px]:grid-cols-[200px_minmax(0,1fr)] cu:max-[1100px]:gap-x-8 cu:max-[760px]:grid-cols-[minmax(0,1fr)] cu:max-[760px]:p-6 cu:max-[640px]:px-5',
].join(' ');
const FIGS = [
  'cu:m-0 cu:p-0 cu:list-none cu:flex cu:flex-col cu:border-0 cu:border-solid cu:border-[#EADBC4] cu:min-[1101px]:sticky cu:min-[1101px]:top-[calc(var(--hdr-h,68px)+var(--hdr-gap,12px)+24px)]',
  // below 1101px a row of three across the card's foot; on phones one row per figure, label left and value right, hairlines
  // between (user 2026-12-08, "this part needs fix": two by two left the third figure alone on its own row)
  'cu:max-[1100px]:col-span-2 cu:max-[1100px]:grid cu:max-[1100px]:grid-cols-3 cu:max-[1100px]:mt-7 cu:max-[1100px]:pt-6 cu:max-[1100px]:pl-0 cu:max-[1100px]:border-l-0 cu:max-[1100px]:border-t',
  'cu:max-[760px]:col-span-1 cu:max-[640px]:grid-cols-1 cu:max-[640px]:mt-6 cu:max-[640px]:pt-1',
].join(' ');
// the figures' column from 1101px: the full-height hairline and its padding on this wrapper, the figures sticky inside it (user
// 2026-12-09, "keep the image and the stats at the right and left side sticky when opened readmore"); below 1101px it steps aside
// (display: contents) and the figures run across the card's foot as before
const FIGS_COL = 'cu:self-stretch cu:pl-10 cu:border-0 cu:border-l cu:border-solid cu:border-[#EADBC4] cu:max-[1100px]:contents';
const FIG = [
  'cu:min-w-0 cu:py-4 cu:border-0 cu:border-t cu:border-solid cu:border-[#EADBC4] cu:first:border-t-0 cu:first:pt-0 cu:last:pb-0',
  'cu:max-[1100px]:py-0 cu:max-[1100px]:border-t-0 cu:max-[1100px]:px-6 cu:max-[1100px]:border-l cu:max-[1100px]:first:pl-0 cu:max-[1100px]:first:border-l-0',
  'cu:max-[640px]:flex cu:max-[640px]:items-baseline cu:max-[640px]:justify-between cu:max-[640px]:gap-4 cu:max-[640px]:px-0 cu:max-[640px]:first:pl-0 cu:max-[640px]:py-3 cu:max-[640px]:first:pt-3 cu:max-[640px]:last:pb-0 cu:max-[640px]:border-l-0 cu:max-[640px]:border-t cu:max-[640px]:first:border-t-0',
].join(' ');

// Read more / Show less under a `[data-mag-intro]` box (the hero intro; Yojana's Why section), run by `initMagazineIntro`
export function ReadMoreButton({ controls, className = 'cu:mt-1' }) {
  return (
    <button type="button" data-mag-intro-btn="" data-more={P.more} data-less={P.less} aria-expanded="false" aria-controls={controls} className={`cu:group ${className} cu:inline-flex cu:min-h-7 cu:items-center cu:gap-1 cu:py-0 cu:px-1.5 cu:-mx-1.5 cu:border-0 cu:bg-transparent cu:cursor-pointer cu:[font:600_14px/20px_var(--f)] cu:text-(--brand) cu:rounded-md cu:focus-visible:outline-2 cu:focus-visible:outline-offset-0 cu:focus-visible:outline-(--brand) cu:[&_svg]:size-4 cu:[&_svg]:[transition:rotate_.6s_cubic-bezier(.45,0,.2,1)] cu:motion-reduce:[&_svg]:transition-none cu:aria-expanded:[&_svg]:rotate-180`}>
      <span className={BACK_T}>{P.more}</span>{CHEVRON}
    </button>
  );
}

// the official intro in its own order inside the hero card: its opening paragraphs, then an official heading and the paragraphs under it
// (introHead: the index of the first paragraph under the heading); all shown, no Read more, which would hide the heading
function IntroWithHead({ v, at, title, H, id, first = 'cu:mt-0' }) {
  return v.intro.map((p, i) => (
    <div key={i}>
      {i === at && <H id={id} className={`cu:mt-6 cu:mb-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance`}>{title}</H>}
      <p className={`${!i ? first : i === at ? 'cu:mt-(--hd-in)' : 'cu:mt-3'} cu:mb-0 cu:text-pretty ${T_BODY}`}><Linked p={p} /></p>
    </div>
  ));
}

export default function MagazineHero({ v }) {
  const L = v.latest;
  const W = v.watch;
  // the cover column: the latest issue (a link to its PDF), a yearly booklet's (no link), or a PDF-less series' drawn cover (The
  // Analyst: a link to its playlist)
  const Stack = v.edition ? 'div' : 'a';
  const stackLink = W ? W.href : L?.pdf;
  const month = L?.label.split(' ')[0];
  // h1: [before, accent] reads "before: accent" (The Recitals); [before, accent, after] reads as written ("Yojana Magazine Summary
  // PDF for UPSC"); the accent in the brand colour, as on the beige grounds elsewhere
  const [t1, t2, t3] = v.h1;
  const title = <>{t3 === undefined ? <>{t1}: </> : t1}{t2 && <span className="cu:text-(--brand)">{t2}</span>}{t3}</>;
  return (
    <>
      <PageHero id="magHero" crumbs={[['/', P.home], ['/study-materials', P.crumb], [`/upsc-study-materials/${v.slug}`, v.name]]} title={title} inner="cu:pb-14 cu:max-[760px]:pb-10 cu:min-[641px]:[&_h1]:text-[clamp(40px,4.2vw,60px)]!">{v.lede}</PageHero>

      {/* on phones the card sits Kevin's compact space (.65 --sec-y, 42px) under the hero text, the same as from the card to the next title
          (user 2026-12-11, "make sure the top and bottom padding is consistent"; was 32px over, 42px under): the hero's 32px bottom
          padding plus its 40px room, less this overlap */}
      <div className="cu:relative cu:z-1 cu:-mt-14 cu:px-(--px) cu:max-[760px]:-mt-10 cu:max-[640px]:mt-[calc(var(--sec-y)*.65-72px)] cu:min-[641px]:max-[760px]:mt-[calc(var(--sec-y)*.65-92px)]">
        <article className={`rv ${CARD}${v.strip ? '' : W?.video ? ' cu:min-[1101px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] cu:max-[1100px]:grid-cols-[minmax(0,1fr)]' : ' cu:min-[1101px]:grid-cols-[300px_minmax(0,1fr)]'}`} aria-labelledby="magLatestH" style={{ '--d': '0.24s' }}>
          {/* the latest cover, the next two issues fanned behind it (a new one every month, a series); decorative, the button is the link.
              A yearly booklet's hero has no Read (its parts are the archive's first cards, just below; user 2026-12-08), so its stack is
              no link and does not spread on hover: it would be a mouse-only way in that the keyboard cannot reach */}
          {/* a video series (The Analyst): the official page's embedded video in the cover's place (user 2026-12-08, "use an embedded yt
              video instead of the daily video"); its thumbnail and the YouTube mark until played, then the player in place
              (initMagazineVideo), so YouTube's player loads only when asked for, as on the course page's topper videos. Sticky 24px under
              the header beside the longer intro from 1101px, as the covers' stack is (user 2026-12-10, "make the yt embedded sticky") */}
          {W?.video && (
            <div className="cu:self-start cu:min-[1101px]:sticky cu:min-[1101px]:top-[calc(var(--hdr-h,68px)+var(--hdr-gap,12px)+24px)] cu:max-[1100px]:col-span-full cu:max-[1100px]:mb-7 cu:max-[640px]:mb-6">
              <VideoFacade id={W.video} title={W.videoTitle} play={P.play} eager />
            </div>
          )}
          {!W?.video && (
          /* sticky inside its own cell, which stretches to the cover's grid row: from 761 to 1100px the figures are a row under the
             cover, and a stack sticky in the whole card slid down over them (user 2026-12-10, "overlay issue in this screen size");
             held to its row it stops above them and still follows the longer intro (user, "now the stickiness is missing") */
          <div className="cu:self-stretch cu:max-[760px]:hidden">
          <Stack data-stick="" {...(v.edition ? {} : { href: stackLink, target: '_blank', rel: 'noopener', tabIndex: -1 })} aria-hidden="true" className={`${v.edition ? '' : 'cu:group'} cu:relative cu:block cu:sticky cu:top-[calc(var(--hdr-h,68px)+var(--hdr-gap,12px)+24px)]`}>
            <span className="cu:relative cu:block cu:w-[62%] cu:mx-auto">
              {v.issues.slice(1, 3).map((it, k) => (
                <span key={it.key} className={`cu:absolute cu:inset-0 cu:origin-bottom cu:[transition:transform_.5s_var(--spring,ease)] cu:motion-reduce:transition-none ${k ? STACK_L : STACK_R}`}>
                  <IssueCover issue={it} name={v.coverName} back a4={v.a4} />
                </span>
              ))}
              <span className="cu:relative cu:block">
                <IssueCover issue={v.poster || L} name={v.coverName} eager big a4={v.a4} />
              </span>
            </span>
          </Stack>
          </div>
          )}

          <div className="cu:min-w-0">
            {/* phones: the cover stack is hidden (it would push Read off the first screen), so the latest cover sits as an 88px
                thumbnail to the left of the label and title (user 2026-12-10, "why there is no image in the mobile view", then
                "thumbnail by title"); the one cover, no fanned issues; decorative and out of the tab order like the stack, a tap opens
                the issue as the stack does (a yearly booklet's is no link) */}
            {/* introHead: the official page's own order inside the card, its opening paragraphs (under the h1 there, no heading of
                their own), then its heading and the paragraph under it (The Analyst; user 2026-12-11, "follow this exact section heading and
                content order"): no caps label or title on top, all shown, no Read more (it would hide the heading) */}
            {/* introHeading: the card keeps its own title (Economic Survey's "Economic Survey 2023-24") and the official heading sits
                inside it, an h3 under the card's h2 (Economic Survey's "Economic Survey 2024"; user 2026-12-11, the content-parity check) */}
            {v.introHead && !v.introHeading ? <IntroWithHead v={v} at={v.introHead} title={v.heading} H="h2" id="magLatestH" /> : <>
            <div className="cu:max-[760px]:flex cu:max-[760px]:items-center cu:max-[760px]:gap-4">
              {!W?.video && (
                <Stack data-stick="" {...(v.edition ? {} : { href: stackLink, target: '_blank', rel: 'noopener', tabIndex: -1 })} aria-hidden="true" className="cu:block cu:flex-none cu:w-[88px] cu:min-[761px]:hidden">
                  <IssueCover issue={v.poster || L} name={v.coverName} eager a4={v.a4} />
                </Stack>
              )}
              <div className="cu:min-w-0">
                {/* tag: false, no caps label (The Analyst; user 2026-12-11, "Video and handout maybe this is no needed") */}
                {v.tag !== false && <p className={`cu:m-0 ${T_CAPS}`}>{v.tag || `${P.latestTag} ${v.unit}`}</p>}
                {/* the hero card's title stays 30px (the section titles went to 36px, user 2026-12-09, "except the hero section") */}
                <h2 id="magLatestH" className={`${v.tag === false ? 'cu:mt-0' : 'cu:mt-2'} cu:mb-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance`}>{!v.heading && !v.edition && v.archive?.topics && L.topic
                  /* the issue's topic over its month, as its archive card (user 2026-12-10, "show the name of the version also Citizen
                     Empowerment", again after the restore: "add the name of the magazine here like earlier"; Yojana and Kurukshetra, whose
                     cards carry topics): read as "Citizen Empowerment, August 2026". The month in the card's figure-label type, 500 14.5px warm grey
                     (user 2026-12-10, "i think there need a separation in colour or size": in body type it read as the intro's first line), 2px under the title, so its letters sit as far below the title as the caps label
                     sits above it, about 15px (user 2026-12-10, "now there is a spacing issue": at 6px it drifted toward the intro) */
                  ? <><span className="cu:block">{L.topic}</span><span className="cu:block cu:mt-0.5 cu:[font:500_14.5px/1.4_var(--f)] cu:tracking-normal cu:text-[#6B5A4E]"><span className="cu:sr-only">, </span>{L.label}</span></>
                  : v.heading || v.edition || L.label}</h2>
              </div>
            </div>
            {/* the official intro (verbatim), the first two lines shown and the rest behind Read more (the team's Figma hero;
                user 2026-12-05, "follow this exact IA"); `initMagazineIntro` toggles `data-open` */}
            {/* a short intro beside its cover is shown whole (introOpen: The Analyst; user 2026-12-08, "why read more when you have
                enough space") */}
            </>}
            {v.introHead && v.introHeading && <IntroWithHead v={v} at={v.introHead} title={v.introHeading} H="h3" first="cu:mt-(--hd-in)" />}
            {!v.introHead && v.introOpen && v.intro.map((p, i) => <p key={i} className={`${i ? 'cu:mt-3' : 'cu:mt-(--hd-in)'} cu:mb-0 cu:text-pretty ${T_BODY}`}><Linked p={p} /></p>)}
            {!v.introHead && !v.introOpen && v.intro?.length > 0 && (
              <div id="magIntro" data-mag-intro="" className="cu:group/intro cu:mt-(--hd-in)">
                {/* the paragraphs in a box of their own, the one that eases open and shut, so Show less / Read more follows its
                    edge instead of being clipped by it (user 2026-12-09, "when show less is clicked … the text has bit of a problem") */}
                <div data-mag-intro-text="">
                {v.intro.map((p, i) => (
                  <p key={i} className={`${i ? 'cu:hidden cu:mt-3 cu:group-data-[open]/intro:block' : `cu:m-0 ${v.introLines === 5 ? 'cu:line-clamp-5' : 'cu:line-clamp-2'} cu:group-data-[open]/intro:line-clamp-none`} cu:mb-0 cu:text-pretty ${T_BODY}`}><Linked p={p} /></p>
                ))}
                </div>
                <ReadMoreButton controls="magIntro" />
              </div>
            )}
            {/* Read (the primary action), Download and Share, as each archive card has them (user 2026-12-05, after the team's
                Figma); the size stays in Read's accessible name; magazine-actions.jsx runs the two buttons. A yearly booklet (GS Mains
                Probable) has none here: its parts were cards in this card (2026-12-07), removed by the user 2026-12-08 ("remove the
                part 1 and part 2 columns from there, we can see it just below"): the archive's first two cards, with the Latest pill */}
            {/* a yearly booklet: one specific download per part of the latest edition, under the intro and its Read more (user
                2026-12-08, "add a download option just above the read more to download the latest version, so the CTA must be
                specific"; Read more opens the paragraph above it, so it stays right under its text, and the buttons come next, as on
                the magazines): "Download Part 1" primary, the other parts outline, every one with the download glyph in its disc (the footer's Back to top pattern, user 2026-12-08: "its not our pattern"); the edition and size in each accessible name; no `btn--fit`, so on phones each fills the width, the system's full-width CTA (user
                2026-12-10, "make this cta fill width, only for this page"; this block draws on GS Mains Probable alone) */}
            {/* one named download in place of the parts (Economic Survey: the official "ECONOMIC SURVEY 2023-24 PDF" link) */}
            {v.download && (
              <div className="cu:flex cu:flex-wrap cu:items-center cu:gap-3 cu:mt-6 cu:[#magIntro+&]:mt-5 cu:max-[640px]:justify-center">
                <Button discIcons={DL_DISC} className={`${DL_ROLL} btn--fit`} href={v.download.pdf} target="_blank" ariaLabel={P.downloadLabel(v.download.label, v.download.mb)} data-mag-dl={v.download.pdf} data-mag-file={fileName(v.coverName, v.download.label)}>{P.downloadPdf}</Button>
              </div>
            )}
            {v.edition && !v.download && (
              <div className="cu:flex cu:flex-wrap cu:items-center cu:gap-3 cu:mt-6 cu:[#magIntro+&]:mt-5 cu:max-[640px]:justify-center">
                {v.parts.map((pt, i) => (
                  <Button key={pt.key} variant={i ? 'outline' : 'primary'} shadow={!i}
                    discIcons={DL_DISC} className={DL_ROLL}
                    href={pt.pdf} target="_blank" ariaLabel={P.downloadLabel(pt.label, pt.mb)} data-mag-dl={pt.pdf} data-mag-file={fileName(v.coverName, pt.label)}>
                    {pt.part ? P.downloadPart(pt.part) : P.download}
                  </Button>
                ))}
              </div>
            )}
            {/* a PDF-less series: its one action, the official playlist (The Analyst) */}
            {W && (
              <div className="cu:flex cu:flex-wrap cu:items-center cu:gap-3 cu:mt-6 cu:[#magIntro+&]:mt-5 cu:max-[640px]:justify-center">
                <Button className="btn--fit" href={W.href} target="_blank" iconEnd="arrow" ariaLabel={`${W.label}: ${W.title} (${P.newTab})`}>{W.label}</Button>
              </div>
            )}
            {/* phones: the card's buttons fit their labels, left aligned with the text (user 2026-12-10, "CTA Left Aligned"; centred
                before); 20px under Read more, whose 28px box adds 4px under its label, so the gap reads 24px, the same as from the
                button to the figures' hairline (user 2026-12-10, "Fix the y spacing consistant") */}
            {L && !v.edition && !W && (
            <div className="cu:flex cu:flex-wrap cu:items-center cu:gap-3 cu:mt-6 cu:[#magIntro+&]:mt-5 cu:max-[640px]:justify-center">
              <Button className="btn--fit" href={L.pdf} target="_blank" iconEnd="arrow" ariaLabel={`${P.read(month, v.unit)}, ${P.pdf} ${L.mb} MB (${P.newTab})`}>{P.read(month, v.unit)}</Button>
              {/* Read only: the Download and Share beside it removed (user 2026-12-09, "keep the read cta remove the download and share"); every archive card, the latest included, keeps Download PDF */}
            </div>
            )}
          </div>

          {v.strip && (
          <div className={FIGS_COL}>
          <ul className={FIGS} data-stick="">
            {v.strip.map(([k, val]) => (
              <li key={k} className={FIG}>
                {/* the course overview figures' pair (30px serif over a 14.5px warm-grey label; 24px on phones), larger than the
                    Why monthly strip's 24px (user 2026-12-05, "increase the size") */}
                {/* on phones, where each figure is a row, the label in the card text's size and colour (user 2026-12-11, "the text size is
                    small use the same text size as the copy in the same container", then "here too") */}
                <span className="cu:block cu:[font:500_14.5px/1.4_var(--f)] cu:text-[#6B5A4E] cu:max-[640px]:[font:400_16.5px/1.55_var(--f)] cu:max-[640px]:tracking-[-.01em] cu:max-[640px]:text-(--body)">{k}</span>
                <b className="cu:block cu:mt-1.5 cu:max-[640px]:mt-0 cu:shrink-0 cu:whitespace-nowrap cu:[font:500_30px/1.1_var(--f-title,Georgia),serif] cu:tracking-[-.02em] cu:text-(--ink) cu:max-[640px]:text-[24px]">{val}</b>
              </li>
            ))}
          </ul>
          </div>
          )}
        </article>
      </div>
    </>
  );
}

// the hero's video (The Analyst): a click swaps the thumbnail for the youtube-nocookie player, playing; binds once
let videoBound = false;
export function initMagazineVideo() {
  if (videoBound) return;
  videoBound = true;
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mag-video] > button');
    if (!btn) return;
    const box = btn.parentElement;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${box.dataset.magVideo}?autoplay=1&rel=0`;
    f.title = box.dataset.magVideoTitle || 'YouTube video';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.className = 'cu:absolute cu:inset-0 cu:size-full cu:border-0';
    Object.assign(f.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', border: '0' });
    btn.replaceWith(f);
    f.focus();
  });
}

// Read more / Show less on the hero intro; binds once per box
const EASE = 'cubic-bezier(.45,0,.2,1)';
// the hero card's cover stack and figures are sticky beside a long intro (user 2026-12-09). With Read more closed their cells are 0
// to 19px taller than they are, so on scroll they held for those pixels and moved on, a jump (user 2026-12-11, "i am experiencing a
// jump while scrolling"). Closed, each takes its cell's full height, so it has no room and never holds; opening grows that room with
// the text's eased height and closing shrinks it, so nothing snaps (turning the sticky on and off snapped up to 19px, "show less show
// more animation there is jump"). Measured closed only: at load, once the fonts are in, after Show less and on resize.
function fitStick() {
  document.querySelectorAll('[data-mag] article').forEach((card) => {
    if (card.querySelector('[data-mag-intro][data-open]')) return;
    const els = [...card.querySelectorAll('[data-stick]')];
    els.forEach((el) => { el.style.minHeight = ''; });
    els.forEach((el) => {
      if (getComputedStyle(el).position !== 'sticky') return;
      const p = el.parentElement;
      const cs = getComputedStyle(p);
      const h = p.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      if (h > el.offsetHeight) el.style.minHeight = `${h}px`;
    });
  });
}

export function initMagazineIntro() {
  if (!window.__magFit) {
    window.__magFit = true;
    let raf = 0;
    const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fitStick); };
    window.addEventListener('resize', later);
    document.fonts?.ready.then(later);
  }
  fitStick();
  document.querySelectorAll('[data-mag-intro]').forEach((box) => {
    if (box.dataset.bound) return;
    box.dataset.bound = '1';
    const btn = box.querySelector('[data-mag-intro-btn]');
    const label = btn?.querySelector('span');
    if (!btn || !label) return;
    // a photograph beside the text (Why monthly) keeps the height it had closed, so opening the rest does not stretch it
    const hold = box.closest('section')?.querySelector('[data-rm-hold]');
    // a photograph already held at its own shape (Yojana's Why, user 2026-12-10) stays held after Show less
    const keep = hold?.hasAttribute('data-held');
    // the eased box: the paragraphs alone where they have their own wrapper (the hero card), else the whole box
    const pane = box.querySelector('[data-mag-intro-text]') || box;
    // the text opens and closes smoothly (user 2026-12-09, "add a smooth transition when opening read more"): the box's height
    // eases from where it is to the new height (.6s, an even ease-in-out, clipped meanwhile; user 2026-12-09, "readmore and showless
    // animation transition should be smooth": out-expo put half the height in the first 50ms), the paragraphs it reveals fade up
    // and fade out again on close, and the chevron turns on the same timing (on aria-expanded, which changes at the click); closing keeps
    // the full text until the height has eased down, then clamps it, so no line jumps. A click mid-way turns it from where it is.
    // None of it under reduced motion.
    let open = box.hasAttribute('data-open');
    let run = null;
    let fades = [];
    // Show less brings back the view Read more was clicked in (user 2026-12-11, "after clicking read less i should see the same view
    // i clicked read more"): where the box sat on screen at Read more is kept, and Show less scrolls the page back there over the
    // same .6s as the text closes, so the reader is not left further down the page
    let at = null;
    let glide = 0;
    const goTo = (y) => (window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y));
    const glideEase = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    btn.addEventListener('click', () => {
      open = !open;
      cancelAnimationFrame(glide);
      if (open) at = box.getBoundingClientRect().top;
      else if (at !== null) {
        const y0 = window.scrollY;
        const y1 = Math.max(0, y0 + box.getBoundingClientRect().top - at);
        at = null;
        if (Math.abs(y1 - y0) > 1) {
          if (matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(() => goTo(y1));
          else {
            const t0 = performance.now();
            const step = (now) => { const t = Math.min(1, (now - t0) / 600); goTo(y0 + (y1 - y0) * glideEase(t)); if (t < 1) glide = requestAnimationFrame(step); };
            glide = requestAnimationFrame(step);
          }
        }
      }
      // the photograph is held at its closed height while open; on close it lets go only once the text has eased back down (user
      // 2026-12-10, "when clicking show less the image has an issue": let go at the click, it stretched to the still-open text and
      // shrank with it)
      const release = () => { if (hold && !open) { hold.style.height = ''; if (!keep) hold.removeAttribute('data-held'); } };
      if (hold && open) { hold.style.height = hold.offsetHeight + 'px'; hold.setAttribute('data-held', ''); }
      btn.setAttribute('aria-expanded', String(open));
      label.textContent = open ? btn.dataset.less : btn.dataset.more;
      const from = pane.getBoundingClientRect().height;
      if (run) { run.onfinish = null; run.cancel(); }
      fades.forEach((f) => f.cancel());
      fades = [];
      box.toggleAttribute('data-open', open);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { pane.style.overflow = ''; release(); return; }
      const to = pane.getBoundingClientRect().height;
      if (!open) box.setAttribute('data-open', '');
      // clipped while it eases, with room for the focus ring of a Read more opened from the keyboard (user 2026-12-09, "Fix the focus
      // state for the Read More link button": the ring was cut off for the .6s)
      pane.style.overflow = 'clip';
      pane.style.overflowClipMargin = '6px';
      run = pane.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 600, easing: EASE });
      // only the paragraphs Read more reveals fade: those marked `data-rm-extra` where some paragraphs stay shown (Yojana's Why shows
      // two; user 2026-12-10, "when clicking show less the … summary text blinks": every `p + p` faded out, the shown second one too,
      // and came back at the end), else every paragraph after the first (the hero intro)
      const marked = box.querySelectorAll('[data-rm-extra]');
      const extras = marked.length ? [...marked] : [...box.querySelectorAll('p + p')];
      if (open) extras.forEach((q, i) => q.animate([{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }], { duration: 480, delay: 120 + i * 60, easing: EASE, fill: 'backwards' }));
      else fades = extras.map((q) => q.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: EASE, fill: 'forwards' }));
      run.onfinish = () => {
        if (!open) { box.removeAttribute('data-open'); fitStick(); }
        release();
        fades.forEach((f) => f.cancel());
        fades = [];
        pane.style.overflow = '';
        pane.style.overflowClipMargin = '';
        run = null;
      };
    });
  });
}
