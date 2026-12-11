import TalkToUs from '@/components/sections/home/talk-to-us';
import TalkForm, { bindTalkForm, SupportForm, bindSupportForm, FORM_CARD } from '@/components/ui/talk-form';
import { TIMES_OFFICIAL } from '@/lib/data/talk-to-us';
import Tabs, { initTabs } from '@/components/ui/tabs';
import Button from '@/components/ui/button';
import { VisitCard } from '@/components/sections/home/contact-us';
import { Breadcrumb } from '@/components/ui/page-hero';
import { CONTACT_PAGE as P, CENTRE } from '@/lib/data/contact';

const FORM_ID = 'c-';
const SUPPORT_ID = 's-';
// the jaali drifts a little against the pointer (user 2026-12-11, "a slight bg pattern movement while hovering"): the closing CTA's
// mouse follow (page-motion.js), `--bgx` / `--bgy` set by `initPatternFollow`; Talk to us' one-off hover shift is off here, since the
// section fills the screen and the pointer is nearly always in it already
// the content starts at the section's top, as every page hero's (user 2026-12-11, "make sure the top and side paddings are correct and
// following the order"): centred in the screen-tall section, the breadcrumb sat 44px lower than on every other page at 1440; with the
// pages' own padding (58.5 / 52 / 41.6px, PageHero's 28px on phones) it sits where theirs does: 155 / 148 / 138px down, 96 on phones
const SCREEN = 'cu:max-[640px]:overflow-clip! cu:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))] cu:min-[1101px]:[@media(max-height:800px)]:pb-[clamp(20px,calc(50vh-330px),58px)]! cu:min-[1101px]:[@media(max-height:800px)]:pt-[clamp(24px,calc(50vh-320px),58px)]! cu:flex cu:flex-col cu:justify-start cu:max-[640px]:pt-7! cu:*:w-full cu:before:[translate:var(--bgx,0px)_var(--bgy,0px)] cu:fine:hover:before:[transform:none]! cu:min-[1101px]:after:absolute cu:min-[1101px]:after:inset-y-0 cu:min-[1101px]:after:left-0 cu:min-[1101px]:after:w-1/2 cu:min-[1101px]:after:-z-1 cu:min-[1101px]:after:pointer-events-none cu:min-[1101px]:after:[background:var(--ground-jaali)] cu:min-[1101px]:after:[background-size:100%_100%,36px_36px,auto]';
const COLS = 'cu:min-[1101px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]! cu:min-[1101px]:gap-x-[clamp(96px,10vw,160px)]! cu:min-[1101px]:[&>div:last-child]:max-w-[600px]! cu:min-[1101px]:items-stretch! cu:min-[1101px]:[&>div:first-child>div:last-child]:flex-1 cu:[&>div:first-child>.h2]:m-0 cu:min-[1101px]:[&_h1]:text-(--ink)! cu:max-[1100px]:[&>div:first-child]:contents cu:max-[1100px]:[&>div:last-child]:order-1 cu:max-[1100px]:[&>div:first-child>div:last-child]:order-2 cu:max-[1100px]:[&>div:first-child>div:last-child]:mt-0! cu:max-[640px]:[&>div:first-child>div:last-child]:relative cu:max-[640px]:[&>div:first-child>div:last-child]:isolate cu:max-[640px]:[&>div:first-child>div:last-child]:pt-[42px] cu:max-[640px]:[&>div:first-child>div:last-child]:pb-[18px] cu:max-[640px]:[&>div:first-child>div:last-child]:before:absolute cu:max-[640px]:[&>div:first-child>div:last-child]:before:top-0 cu:max-[640px]:[&>div:first-child>div:last-child]:before:bottom-[-400px] cu:max-[640px]:[&>div:first-child>div:last-child]:before:left-1/2 cu:max-[640px]:[&>div:first-child>div:last-child]:before:w-screen cu:max-[640px]:[&>div:first-child>div:last-child]:before:-translate-x-1/2 cu:max-[640px]:[&>div:first-child>div:last-child]:before:-z-1 cu:max-[640px]:[&>div:first-child>div:last-child]:before:pointer-events-none cu:max-[640px]:[&>div:first-child>div:last-child]:before:[background:var(--ground-jaali)] cu:max-[640px]:[&>div:first-child>div:last-child]:before:[background-size:100%_100%,36px_36px,auto]';

const LINK = 'cu:text-white cu:font-semibold cu:underline cu:decoration-1 cu:underline-offset-4 cu:decoration-white/60 cu:[transition:text-decoration-color_.3s_var(--ease)] cu:fine:hover:decoration-white cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-white cu:rounded-[2px] cu:whitespace-nowrap cu:min-[1101px]:text-(--ink)! cu:max-[640px]:text-(--ink)! cu:min-[1101px]:decoration-(--ink)/40! cu:max-[640px]:decoration-(--ink)/40! cu:min-[1101px]:fine:hover:decoration-(--brand)! cu:max-[640px]:fine:hover:decoration-(--brand)! cu:min-[1101px]:focus-visible:outline-(--brand)! cu:max-[640px]:focus-visible:outline-(--brand)!';
// both forms share one cell and the box keeps the taller one's height, so switching tabs moves nothing (user 2026-12-11, "there
// is a jump while switching the tabs": the column is centred in a full-screen section, so a 64px shorter form moved the tabs 32px)
const PANELS = 'cu:relative cu:z-[1] cu:grid cu:items-start';
// the tabs inside the form card (user 2026-12-11, "if we are able to merge this tab course counselling and help and support inside the
// card will be able to save space"; the course fee card's plan tabs are the precedent): one white card (`CARD`, the form's own surface
// and gold frame) behind the tabs and both forms, which are `bare`; the column keeps the taller form's height so nothing beside it
// moves, and the card's height follows the form shown (`initContactForm`)
const CARD = `${FORM_CARD} cu:absolute cu:inset-x-0 cu:top-0 cu:h-full cu:pointer-events-none`;
const TABS_IN = 'cu:relative cu:z-[1] cu:mb-3';
const TIGHT = 'cu:pt-[34px]! cu:max-[600px]:pt-[30px]!';
const PANEL = 'cu:[grid-area:1/1] cu:min-w-0 cu:data-off:invisible';
const LBL = 'cu:m-0 cu:flex cu:items-center cu:gap-2 cu:[font:700_13px/1.2_var(--f)] cu:tracking-[.08em] cu:uppercase cu:text-white/80 cu:min-[1101px]:text-[#6B5A4E]! cu:max-[640px]:text-[#6B5A4E]!';
// a small white icon before each label (user 2026-12-11, "and maybe icons"): the homepage Contact us card's phone and mail (home/contact-us.jsx,
// copied: that file is the homepage's), 16px on the label's line, so each group is found at a glance
const PHONE = 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z';
const MAIL = ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7'];
const Ico = ({ d }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="cu:flex-none cu:fill-none cu:stroke-current cu:[stroke-width:2] cu:[stroke-linecap:round] cu:[stroke-linejoin:round]">
    {[].concat(d).map((x) => <path key={x} d={x} />)}
  </svg>
);

// the phones and the email as labelled groups, not a sentence (user 2026-12-11, "all are placed as a text paragraph … if you refer
// other pages then it's not given like this"): each a caps label over its values, the label the institute's below, the values the
// address's type, so the three read as one list; side by side from 641px, stacked on phones
// the lead under the title: --hd-in (16px) under it, the title's own --hd-gap (24px) above the rows (the section puts the title's
// --hd-gap above this column, so the lead pulls up by the difference)
// grouping by proximity (user 2026-12-11, "reduce the gap in between the text, the grouping is not properly visible", "call us and number
// needs to be closer, contact us and for any further questions needs to be closer"): measured by the letters at 1440, title to lead
// about 16px and label to value about 9px, against 35px from the lead to the labels and from the values to the visit card (all four
// were 24-35px). The lead sits 4px into the title's line box (the title has no descenders)
const LEAD = 'cu:mt-[calc(-4px-var(--hd-gap))] cu:mb-(--hd-gap) cu:max-w-[540px] cu:[font:400_17px/1.6_var(--f)] cu:text-white/85 cu:text-balance cu:min-[1101px]:text-[#4A3F35]! cu:max-[640px]:text-[#4A3F35]! cu:max-[1100px]:mt-0!';
const GROUPS = 'cu:m-0 cu:min-[1101px]:mb-(--hd-gap) cu:grid cu:grid-cols-[auto_auto] cu:justify-start cu:gap-x-[clamp(40px,5vw,72px)] cu:gap-y-6 cu:max-[640px]:grid-cols-1 cu:min-[1101px]:max-[1279px]:mb-2!';
const VAL = 'cu:mt-2 cu:mb-0 cu:ms-0 cu:flex cu:flex-col cu:items-start cu:gap-1';
const VLINK = `${LINK} cu:[font:500_16px/1.3_var(--f)]! cu:py-1 cu:-my-1`;

// the visit card (user 2026-12-11, "need to work on the view", "make the alignment match with the .com", "reduce the width of the
// delhi institute card", "reduce the height"): from 641px the column is as wide as the rows (w-fit, flex-none over the aside's
// flex-1) and the card takes that width without widening it (w-0 + min-w-full), so it ends where the email does; the map a 140-180px
// strip as tall as the details (no 220px floor), the details 20px in, the address 18px; the hours and Get directions share a row where
// they fit and stack where not; on phones the map stacks under the details at 2:1 (the card's 4:3 put the form 250px down)
// second to the form (user 2026-12-11, "this card [the form] needs to get more importance, now both are sharing the same"): not the
// homepage's white card but a white tint on the orange (10%, a 20% white hairline, no shadow) with white type, the label in the
// rows' caps style, and the white sm Button; the form stays the one white card on the screen
// a solid card, not glass, and second to the form (user 2026-12-11, "may be the glass morphism effect is also an issue"; then "this brings
// back the issue … it reduce the focus of the course counselling card" of the homepage's white card): the brand's own dark orange
// (--brand #C2410C), no shadow or hairline, white type (5.2:1 on it; the 10% white glass gave 2.6-3.2:1), the label at 80% white, Get
// directions the white sm button; the form is the one white card on the screen
const QUIET = 'cu:bg-(--brand)! cu:shadow-none! cu:border-0! cu:[&>div:first-child>p:first-child]:text-white/80! cu:[&_h2]:text-white! cu:min-[1101px]:bg-[#F9F0E4]! cu:max-[640px]:bg-[#F9F0E4]! cu:min-[1101px]:[box-shadow:inset_0_0_0_1px_#EADBC4]! cu:max-[640px]:[box-shadow:inset_0_0_0_1px_#EADBC4]! cu:min-[1101px]:[&>div:first-child>p:first-child]:text-(--brand)! cu:max-[640px]:[&>div:first-child>p:first-child]:text-(--brand)! cu:min-[1101px]:[&_h2]:text-(--ink)! cu:max-[640px]:[&_h2]:text-(--ink)! cu:min-[1101px]:[&_p]:text-(--ink)! cu:max-[640px]:[&_p]:text-(--ink)!';
const VISIT = 'cu:mt-(--hd-gap) cu:min-[1101px]:mt-auto cu:min-[641px]:w-0! cu:min-[641px]:min-w-full cu:min-[641px]:grid-cols-[190px_minmax(0,1fr)]! cu:min-[641px]:min-h-[190px] cu:min-[641px]:[&>div:last-child]:order-first cu:[&>div:first-child]:p-5! cu:min-[641px]:[&>div:first-child]:p-6! cu:[&_h2]:mt-[10px]! cu:[&_h2]:leading-[1.25]! cu:[&>div:last-child]:min-h-0! cu:[&_h2]:text-[clamp(19px,1.45vw,21px)]! cu:max-[640px]:[&>div:last-child]:aspect-[2/1]! cu:min-[641px]:[&>div:last-child>iframe]:top-[-110px]! cu:min-[641px]:[&>div:last-child>iframe]:h-[calc(100%+220px)]! cu:min-[641px]:[&>div:last-child>iframe]:left-[-205px]! cu:min-[641px]:[&>div:last-child>iframe]:w-[500px]! cu:min-[1101px]:max-[1279px]:grid-cols-[140px_minmax(0,1fr)]! cu:min-[1101px]:max-[1279px]:min-h-0! cu:min-[1101px]:max-[1279px]:[&>div:first-child]:p-5! cu:min-[1101px]:max-[1279px]:[&_h2]:text-[18px]! cu:min-[1101px]:max-[1279px]:[&_h2]:mt-2!';
// the map on the card's left, the details on its right, from 641px (user 2026-12-11, relaying the review "prefering move map to left";
// phones keep the details first, the map under them);
// the map is slid left inside its strip (user 2026-12-11, "not able to see the things in it", "prefering move map to left"): the frame is twice the strip less 80px
// wide, its centre (the pin) 40px in from the strip's left edge at every width, and 60px up, so Google's Maps button is out of view; from 641px only (the phone map is full width and reads as it is) and its "Vajiram and Ravi" label has room on its right; Google's logo and Terms stay in view
// the hours and Get directions are their own group, 20px under the place, 16px apart (user 2026-12-11, "spacing gap typography and
// hirecharchy can be increased")
// the breadcrumb (user 2026-12-11, relaying Hrishikesh: "add breadcrumbs for contact us page"): the shared Breadcrumb, Home / Contact us,
// in a row of its own above the grid (TalkToUs `top`), so the title and the form card still share one top; 24px over the title (16 under
// Back on phones, as on About); white on the orange: links white with a 40% white underline, the current page and the separators 80% / 60%
// white, no brand hover (it would vanish on the orange); Back's label in ink as on every page (user 2026-12-11, "make the text black"), its disc white with a brand chevron (the brand disc is about 1.6:1 on this orange)
const CRUMBS = 'cu:mb-8 cu:min-[1101px]:[@media(max-height:800px)]:mb-[clamp(16px,4vh,32px)]! cu:max-[760px]:mb-[20px] cu:[&_ol]:text-white/80! cu:[&_a]:text-white! cu:[&_a]:decoration-white/40! cu:[&_a:hover]:decoration-white! cu:[&_a:focus-visible]:outline-white! cu:[&_li[aria-hidden]]:text-white/60! cu:text-white! cu:[&>span:first-child]:bg-white! cu:[&>span:first-child]:text-(--brand)! cu:focus-visible:outline-white! cu:min-[1101px]:[&_ol]:text-[#6B5A4E]! cu:min-[1101px]:[&_a]:text-(--ink)! cu:min-[1101px]:[&_a]:decoration-(--ink)/30! cu:min-[1101px]:[&_a:hover]:decoration-(--brand)! cu:min-[1101px]:[&_a:focus-visible]:outline-(--brand)! cu:min-[1101px]:[&_li[aria-hidden]]:text-[#8A776A]!';

const FOOT = 'cu:mt-5 cu:flex cu:flex-wrap cu:items-center cu:gap-x-6 cu:gap-y-4 cu:min-[1101px]:max-[1279px]:mt-4 cu:min-[1101px]:max-[1279px]:gap-y-2';
const HRS = 'cu:m-0 cu:[font:600_15px/1.5_var(--f)] cu:text-white';

function Reach() {
  const R = P.reach;
  const I = P.institute;
  const B = P.boxes;
  // from 1101px the column, and the visit card with it, runs the grid column's full width, up to the gap before the form (user
  // 2026-12-11, relaying Hrishikesh: "reduce the space in-between by make the address block making more width"); below that it
  // stays as wide as the Call us / Email us rows
  return (
    <div className="cu:min-[641px]:w-fit cu:min-[1101px]:w-full cu:flex-none! cu:min-[1101px]:flex cu:min-[1101px]:flex-col">
      <p className={LEAD}>{R.lead}</p>
      <dl className={GROUPS}>
        <div>
          <dt className={LBL}><Ico d={PHONE} />{B.phone.title}</dt>
          <dd className={VAL}>
            {R.phones.map((ph) => <a key={ph.href} href={ph.href} className={VLINK} aria-label={`${B.phone.title} on ${ph.label}`}>{ph.label}</a>)}
          </dd>
        </div>
        <div className="cu:min-w-0">
          <dt className={LBL}><Ico d={MAIL} />{B.email.title}</dt>
          <dd className={VAL}>
            <a href={`mailto:${R.email}`} className={VLINK} aria-label={`${B.email.title} at ${R.email}`}>{R.email}</a>
          </dd>
        </div>
      </dl>
      {/* the visit as the homepage's own card (user 2026-12-11, "adding a map is also a better idea but the placements should be
          proper"): VisitCard's fit variant, the details on the left and the map with its marker on the right, as Upwork's, Homerun's and
          Slack's office cards; its phone and email rows off (they are above), Get directions under the hours, and the map plain with its
          pin centred (the homepage's 220px marker card does not fit a 248px map; the map is a pointer-only link to Google Maps) */}
      <VisitCard fit h="h2" label={I.label} near={false} meta={false} pop={false} hours={false} className={`${VISIT} ${QUIET}`}>
        <div className={FOOT}>
          <p className={HRS}>{CENTRE.hours}</p>
        <Button variant="white" size="sm" iconEnd="arrow" className="cu:min-[1101px]:[--btn-bg:transparent]! cu:max-[640px]:[--btn-bg:transparent]! cu:min-[1101px]:[--btn-bg-hover:rgba(194,65,12,.08)]! cu:max-[640px]:[--btn-bg-hover:rgba(194,65,12,.08)]! cu:min-[1101px]:[--btn-fg:var(--brand)]! cu:max-[640px]:[--btn-fg:var(--brand)]! cu:min-[1101px]:[--btn-fg-hover:var(--brand)]! cu:max-[640px]:[--btn-fg-hover:var(--brand)]! cu:min-[1101px]:[--btn-edge:inset_0_0_0_1.5px_rgba(194,65,12,.45)]! cu:max-[640px]:[--btn-edge:inset_0_0_0_1.5px_rgba(194,65,12,.45)]! cu:min-[1101px]:[--btn-edge-hover:inset_0_0_0_1.5px_var(--brand)]! cu:max-[640px]:[--btn-edge-hover:inset_0_0_0_1.5px_var(--brand)]! cu:min-[1101px]:[--btn-shadow:0_0_0_0_transparent]! cu:max-[640px]:[--btn-shadow:0_0_0_0_transparent]! cu:min-[1101px]:[--btn-shadow-hover:0_0_0_0_transparent]! cu:max-[640px]:[--btn-shadow-hover:0_0_0_0_transparent]!" href={CENTRE.maps} target="_blank" rel="noopener noreferrer" ariaLabel={`${I.directions} to ${CENTRE.address} (opens in a new tab)`}>{I.directions}</Button>
        </div>
      </VisitCard>
    </div>
  );
}

function Forms() {
  const F = P.forms;
  return (
    <div className="rv cu:relative cu:w-full cu:min-w-0 cu:min-[1101px]:self-start cu:min-[1101px]:-mt-[52px] cu:min-[1101px]:[@media(max-height:800px)]:mt-[calc(-20px-clamp(16px,4vh,32px))]! cu:max-[1100px]:max-w-[720px] cu:max-[1100px]:justify-self-center" style={{ '--d': '.28s' }} data-contact-forms="">
      <div className={TABS_IN} data-tabs-in="">
        <Tabs items={F.tabs.map((t) => ({ id: t.id, label: t.label, domId: `cf-tab-${t.id}` }))} value="counsel" label={F.label} className="cu:[&_.tab]:px-5! cu:max-[374px]:[&_.tab]:px-3! cu:max-[359px]:[&_.tab]:px-[9px]! cu:max-[359px]:[&_[role=tablist]]:gap-1.5! cu:max-[374px]:[&_.tab]:text-[14px]! cu:rounded-none! cu:bg-transparent! cu:p-0! cu:[&_[role=tablist]]:gap-2! cu:[&_.tabs__list]:rounded-full! cu:[&_[role=tablist]>span]:rounded-full! cu:[&_[role=tablist]>span]:bg-white! cu:[&_.tab]:rounded-full! cu:[&_.tab]:h-11! cu:[&_.tab]:text-white! cu:[&_.tab]:shadow-[inset_0_0_0_1px_rgb(255_255_255/.6)] cu:fine:[&_.tab:hover]:bg-white/10! cu:fine:[&_.tab:hover]:shadow-[inset_0_0_0_1px_#fff] cu:[&_.tab:focus-visible]:outline-white! cu:[&_.tab:focus-visible]:outline-offset-2! cu:[&_.tab[aria-selected=true]]:text-(--brand)! cu:[&_.tab[aria-selected=true]]:shadow-none! cu:[&_.tab[aria-selected=true]:hover]:bg-transparent! cu:[&_.tabs__list]:isolate cu:max-[359px]:[&_[role=tab]]:whitespace-normal! cu:max-[359px]:[&_[role=tab]]:leading-[1.15]! cu:max-[359px]:[&_[role=tab]]:text-center!" />
      </div>
      <div className="cu:relative" data-forms-box="">
        <div className={CARD} data-card="" aria-hidden="true" />
      <div className={PANELS}>
        <div role="tabpanel" id="cf-panel-counsel" aria-labelledby="cf-tab-counsel" data-panel="counsel" className={PANEL}>
          <TalkForm p={FORM_ID} source="contact-page" emailRequired times={TIMES_OFFICIAL} bare h="h2" className={`cu:w-full cu:max-w-none! ${TIGHT}`} />
        </div>
        <div role="tabpanel" id="cf-panel-support" aria-labelledby="cf-tab-support" data-panel="support" data-off="" inert className={PANEL}>
          <SupportForm p={SUPPORT_ID} bare h="h2" className={`cu:w-full cu:max-w-none! ${TIGHT}`} />
        </div>
      </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return <TalkToUs p={FORM_ID} source="contact-page" heading="h1" title={P.talkTitle} intro="" eyebrow={false} aside={<Reach />} className={SCREEN} innerClassName={COLS} top={<Breadcrumb crumbs={[['/', 'Home'], ['/contact-us', 'Contact us']]} className={CRUMBS} />} form={<Forms />} />;
}

function initPatternFollow(sec) {
  if (!sec || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let w = 1, h = 1, tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const loop = () => {
    x += (tx - x) * 0.06; y += (ty - y) * 0.06;
    sec.style.setProperty('--bgx', `${(-x * 14).toFixed(2)}px`);
    sec.style.setProperty('--bgy', `${(-y * 10).toFixed(2)}px`);
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(loop) : 0;
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(loop); };
  // still while the pointer is on the white form card (user 2026-12-11, "no need of hover effect transition when i am inside the
  // contact card white"): it holds where it is and follows again back on the orange
  const at = (e) => { if (e.target.closest?.('[data-panel], [data-tabs-in]')) return; const r = sec.getBoundingClientRect(); w = r.width; h = r.height; tx = (e.clientX - r.left) / w * 2 - 1; ty = (e.clientY - r.top) / h * 2 - 1; go(); };
  sec.addEventListener('pointermove', at);
  sec.addEventListener('pointerleave', () => { tx = 0; ty = 0; go(); });
}

export function initContactForm() {
  if (document.getElementById(`${FORM_ID}form`)) bindTalkForm(FORM_ID);
  const box = document.querySelector('[data-contact-forms]');
  if (!box || box._bound) return;
  box._bound = true;
  bindSupportForm(SUPPORT_ID);
  initPatternFollow(box.closest('section'));
  // the swap (user 2026-12-11, "add a smooth seamless transition while switching the height and tab"): the old form fades out while
  // the new one fades in, and the card's foot glides from one form's height to the other's; the column keeps the taller form's height,
  // so the tabs and the details beside it never move. The card follows the shown form as it grows (the query line grows as it is
  // typed). At once under reduced motion.
  const panels = [...box.querySelectorAll('[data-panel]')];
  const card = box.querySelector('[data-card]');
  const inner = box.querySelector('[data-forms-box]');
  const head = box.closest('section')?.querySelector('h1')?.parentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const T = { duration: 420, easing: 'cubic-bezier(.2, .7, .2, 1)' };
  let cur = panels.find((p) => !p.hasAttribute('data-off'))?.dataset.panel;
  let anims = [];
  const show = () => panels.find((p) => p.dataset.panel === cur);
  const tall = (p) => Math.round(p.getBoundingClientRect().bottom - inner.getBoundingClientRect().top);
  // stacked (up to 1100px) the form is the last thing in the section, so the column follows the card too: kept at the taller form's
  // height it left the shorter Help & support card over an empty band of orange (user 2026-12-11, "in the mobile when i click help and
  // support lots of bottom space in the bottom of the card"); beside the details (from 1101px) it keeps the taller height, so they stay put
  const stacked = matchMedia('(max-width: 1100px)');
  const fit = () => {
    if (anims.length) return;
    const h = tall(show());
    card.style.height = `${h}px`;
    if (stacked.matches) { inner.style.height = `${h}px`; if (head) head.style.height = ''; return; }
    inner.style.height = `${Math.max(...panels.map(tall))}px`;
    if (head) head.style.height = `${box.offsetTop + inner.offsetTop + tall(panels[0]) - head.offsetTop}px`;
  };
  fit();
  document.fonts?.ready.then(fit);
  if (window.ResizeObserver) { const ro = new ResizeObserver(fit); panels.forEach((p) => ro.observe(p)); }
  stacked.addEventListener?.('change', fit);
  addEventListener('resize', fit);
  initTabs(box.querySelector('.tabs'), {
    onSelect: (id) => {
      if (id === cur) return;
      const from = show(), to = panels.find((p) => p.dataset.panel === id);
      const hF = card.getBoundingClientRect().height;
      cur = id;
      anims.forEach((x) => x.cancel()); anims = [];
      panels.forEach((p) => { p.inert = p !== to; if (p !== to && p !== from) p.setAttribute('data-off', ''); });
      to.removeAttribute('data-off');
      const hT = tall(to);
      if (!from || reduce.matches || !to.animate) { from?.setAttribute('data-off', ''); anims = []; fit(); return; }
      card.style.height = `${hT}px`;
      if (stacked.matches) inner.style.height = `${hT}px`;
      anims = [
        from.animate([{ opacity: 1 }, { opacity: 0 }], T),
        to.animate([{ opacity: 0 }, { opacity: 1 }], T),
        card.animate([{ height: `${hF}px` }, { height: `${hT}px` }], T),
        ...(stacked.matches ? [inner.animate([{ height: `${hF}px` }, { height: `${hT}px` }], T)] : []),
      ];
      anims[0].onfinish = () => { from.setAttribute('data-off', ''); anims = []; fit(); };
    },
  });
}
