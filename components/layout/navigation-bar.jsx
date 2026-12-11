import '@/app/tailwind-sections.css';
import Button from '@/components/ui/button';
import { buttonHTML } from '@/components/ui/button';
import { $, $$, esc, reduce, SITE } from '@/lib/site';
import { CATS, CAT_D, STAGES } from '@/lib/data/courses';
import { BAR_LINKS, DRAWER_LINKS, DRAWER_MENU, MORE_ORDER, STUDY_MENU, TOPPERS_MENU } from '@/lib/data/navigation';
import TalkModal from '@/components/layout/talk-modal';

const MORE_GAP = 40;

const EASE = 'cubic-bezier(.2, .7, .2, 1)';

const LINK = 'cu:flex cu:items-center cu:h-[34px] cu:px-[13px] cu:rounded-full cu:border-0 cu:bg-transparent cu:cursor-pointer cu:whitespace-nowrap cu:no-underline cu:[font-family:var(--btn-font)] cu:font-medium cu:text-base cu:leading-[var(--btn-lh)] cu:tracking-[var(--btn-ls)] cu:text-[var(--ink)] cu:transition-colors cu:duration-200 cu:hover:bg-[rgba(194,65,12,.1)] cu:hover:text-[var(--brand)] cu:aria-expanded:bg-[rgba(194,65,12,.1)] cu:aria-expanded:text-[var(--brand)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-[var(--brand)] cu:data-[over]:hidden cu:data-[current]:text-[var(--brand)]';

const MEGA = 'cu:absolute cu:-left-2.5 cu:w-[calc(100vw-2*var(--chrome-cap)-48px)] cu:top-[calc(100%+8px)] cu:grid cu:box-border cu:overflow-hidden cu:rounded-b-[24px] cu:bg-white cu:shadow-[inset_0_1px_0_rgba(45,18,4,.08),0_30px_60px_-24px_rgba(60,24,6,.45)] cu:invisible cu:[clip-path:inset(0_-60px_100%_-60px)] cu:[transition:clip-path_.32s_var(--ease),visibility_0s_.32s] cu:group-data-[open]/mega:visible cu:group-data-[open]/mega:[clip-path:inset(0_-60px_-80px_-60px)] cu:group-data-[open]/mega:[transition:clip-path_.4s_var(--ease),visibility_0s] cu:motion-reduce:transition-none';

const CHEVRON = 'cu:flex-none cu:fill-none cu:stroke-current cu:[stroke-width:1.8] cu:[stroke-linecap:round] cu:[stroke-linejoin:round] cu:transition-[rotate] cu:duration-300 cu:ease-[cubic-bezier(.22,1,.36,1)] cu:motion-reduce:transition-none';

const LANG_WRAP = 'cu:group/lang cu:relative cu:flex cu:items-center cu:h-11 cu:p-1 cu:rounded-full cu:bg-[#FCF7F0] cu:transition-[background-color,box-shadow] cu:duration-300 cu:motion-safe:animate-[nav-lang-in_.7s_var(--ease)_.15s_both]';
const LANG_WRAP_BAR = 'cu:max-[600px]:p-0';
const LANG_THUMB = 'cu:absolute cu:inset-y-1 cu:left-1 cu:w-[calc(50%-4px)] cu:rounded-full cu:bg-[var(--brand)] cu:transition-transform cu:duration-[.45s] cu:ease-[cubic-bezier(.34,1.4,.5,1)] cu:group-data-[cur=hi]/lang:translate-x-full cu:motion-reduce:transition-none';
const LANG_THUMB_BAR = 'cu:max-[600px]:hidden';
const LANG_BTN = 'cu:relative cu:z-[1] cu:min-w-11 cu:h-full cu:px-3 cu:rounded-full cu:border-0 cu:bg-transparent cu:cursor-pointer cu:text-[var(--ink)] cu:transition-[color,translate] cu:duration-[.25s] cu:aria-pressed:text-white cu:fine:hover:aria-[pressed=false]:text-[var(--brand)] cu:fine:hover:aria-[pressed=false]:-translate-y-px cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-[var(--brand)] cu:motion-reduce:transition-none';
const LANG_BTN_BAR = 'cu:max-[600px]:aria-pressed:hidden cu:max-[600px]:h-11 cu:max-[600px]:px-1.5';
const LANG_EN = 'cu:[font:600_15px/1_var(--f)] cu:tracking-[.02em]';
const LANG_EN_BAR = 'cu:max-[480px]:text-[13.5px]';
const LANG_HI = 'cu:[font:400_20px/1_var(--f-hi)] cu:pt-0.5';
const LANG_HI_BAR = 'cu:max-[480px]:text-[17px]';

function LangSwitch({ bar }) {
  return (
    <div className={`${LANG_WRAP} ${bar ? LANG_WRAP_BAR : 'cu:flex-none'}`} data-lang-sw="" data-cur="en" role="group" aria-label="Language / भाषा">
      <span className={`${LANG_THUMB} ${bar ? LANG_THUMB_BAR : ''}`} aria-hidden="true" />
      <button className={`${LANG_BTN} ${LANG_EN} ${bar ? `${LANG_BTN_BAR} ${LANG_EN_BAR}` : ''}`} type="button" data-lang="en" lang="en" aria-pressed="true" title="English">EN</button>
      <button className={`${LANG_BTN} ${LANG_HI} ${bar ? `${LANG_BTN_BAR} ${LANG_HI_BAR}` : ''}`} type="button" data-lang="hi" lang="hi" aria-pressed="false" title="हिन्दी">हिं</button>
    </div>
  );
}

function Logo() {
  const box = 'cu:flex cu:items-center cu:gap-[calc(var(--lh)*.167)] cu:[--lh:52px] cu:max-[1023.98px]:[--lh:49px] cu:max-[760px]:[--lh:41px] cu:transition-transform cu:duration-300 cu:ease-[cubic-bezier(.22,1,.36,1)] cu:group-hover/logo:scale-[1.03] cu:group-focus-visible/logo:scale-[1.03]';
  return (
    <a className="cu:group/logo cu:flex cu:flex-none cu:items-center cu:h-[52px] cu:max-[760px]:h-11 cu:mr-3.5 cu:rounded-lg cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-[var(--brand)] cu:max-[1023.98px]:flex-[0_1_auto] cu:max-[1023.98px]:min-w-0 cu:max-[1023.98px]:mr-auto" href="#top" aria-label="Vajiram & Ravi home">
      <span className={box}>
        <img className="cu:block cu:h-(--lh) cu:w-auto cu:flex-none" src="/assets/img/brand/logo-emblem.webp" alt="" width="222" height="227" />
        <img className="cu:block cu:h-[calc(var(--lh)*.476)] cu:w-auto cu:min-w-0" src="/assets/img/brand/logo-text.webp" alt="Vajiram & Ravi, Institute for IAS Examination" width="707" height="127" />
      </span>
    </a>
  );
}

function MegaMenu({ id, wrapId, btnId, label, wide, plain, more }) {
  const size = '';
  return (
    <div className="cu:group/mega cu:static cu:data-[over]:hidden" id={wrapId} data-more={more}>
      <button className={`${LINK} cu:gap-1.5`} id={btnId} type="button" aria-expanded="false" aria-controls={id}>
        <span>{label}</span>
        <svg className={`${CHEVRON} cu:group-data-[open]/mega:rotate-180`} viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
      </button>
      <div className={`${MEGA} ${size}`} id={id} />
    </div>
  );
}

function MoreMenu() {
  return (
    <div className="cu:group/more cu:relative cu:flex cu:items-center cu:[&[hidden]]:hidden" id="navMore" hidden>
      <button className={`${LINK} cu:gap-1.5`} id="moreBtn" type="button" aria-expanded="false" aria-controls="moreMenu" aria-haspopup="true">
        <span>More</span>
        <svg className={`${CHEVRON} cu:group-data-[open]/more:rotate-180`} viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
      </button>
      <ul className="cu:absolute cu:top-[calc(100%+14px)] cu:right-0 cu:z-[70] cu:min-w-[220px] cu:m-0 cu:p-2 cu:list-none cu:bg-white cu:rounded-[24px] cu:shadow-[0_0_0_1px_rgba(122,42,10,.06),0_24px_48px_-20px_rgba(60,25,5,.35)] cu:invisible cu:opacity-0 cu:-translate-y-1.5 cu:pointer-events-none cu:[transition:opacity_.2s_ease,translate_.3s_cubic-bezier(.22,1,.36,1),visibility_0s_linear_.3s] cu:group-data-[open]/more:visible cu:group-data-[open]/more:opacity-100 cu:group-data-[open]/more:translate-y-0 cu:group-data-[open]/more:pointer-events-auto cu:group-data-[open]/more:delay-0 cu:motion-reduce:transition-none cu:[&>li+li]:mt-0.5" id="moreMenu">
        {BAR_LINKS.map(({ k, href, t }) => (
          <li key={k} className="cu:[&[hidden]]:hidden" data-more={k} hidden>
            <a className="cu:block cu:w-full cu:box-border cu:py-[11px] cu:px-3.5 cu:rounded-2xl cu:text-[var(--ink)] cu:no-underline cu:whitespace-nowrap cu:[font-family:var(--btn-font)] cu:font-medium cu:text-[17px] cu:leading-[1.2] cu:transition-colors cu:duration-200 cu:hover:bg-[rgba(194,65,12,.08)] cu:hover:text-[var(--brand)] cu:focus-visible:bg-[rgba(194,65,12,.08)] cu:focus-visible:text-[var(--brand)] cu:focus-visible:outline-none cu:focus-visible:shadow-[inset_0_0_0_2px_var(--brand)] cu:data-[current]:bg-[rgba(194,65,12,.08)] cu:data-[current]:text-[var(--brand)]" href={href}>{t}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const DRAWER_LINK = 'cu:py-3 cu:px-3.5 cu:rounded-xl cu:text-[var(--ink)] cu:no-underline cu:[font-family:var(--btn-font)] cu:font-medium cu:text-lg cu:leading-[var(--btn-lh)] cu:tracking-[var(--btn-ls)] cu:transition-colors cu:duration-200 cu:hover:bg-[var(--sand)] cu:focus-visible:bg-[var(--sand)] cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-[var(--brand)] cu:data-[current]:bg-[var(--sand)] cu:data-[current]:text-[var(--brand)]';
const SUB_K = 'cu:flex cu:items-center cu:gap-2.5 cu:mt-3 cu:mb-0.5 cu:px-3.5 cu:[font:600_15.5px/1.3_var(--f)] cu:text-[var(--brand)]';
const SUB_A = 'cu:block cu:py-2 cu:px-3.5 cu:rounded-[10px] cu:text-[var(--ink)] cu:no-underline cu:[font:500_15.5px/1.35_var(--f)] cu:transition-colors cu:duration-200 cu:hover:bg-[var(--sand)] cu:hover:text-[var(--brand)] cu:focus-visible:bg-[var(--sand)] cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-[var(--brand)]';
const SUB_IN = 'cu:pl-[43px]';
const SUB_D = 'cu:block cu:mt-0.5 cu:[font:400_13px/1.4_var(--f)] cu:text-[#6B5D52]';

function DmIcon({ k }) {
  return <svg className="cu:size-[19px] cu:flex-none cu:fill-none cu:stroke-[var(--brand)] cu:[stroke-width:1.7] cu:[stroke-linecap:round] cu:[stroke-linejoin:round]" viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: MX_ICONS[k] }} />;
}

const DM_NEW = 'cu:ml-2 cu:inline-block cu:align-[2px] cu:pt-[3px] cu:pb-px cu:px-[7px] cu:rounded-full cu:bg-[#FFD48A] cu:text-[#7A2A0A] cu:[font:700_9.5px/1.4_var(--f)] cu:tracking-[.1em] cu:uppercase';

function DrawerMenu({ id, label, href }) {
  const STAGE_IC = ['foundation', 'prelims', 'mains', 'interview', 'mentorship'];
  const STUDY_IC = ['news', 'practice', 'books', 'guide'];
  const groups = id === 'courses'
    ? STAGES.map((s, i) => [s.k, STAGE_IC[i], s.cats.map(c => ({ t: CATS[c].t, h: cfHref(c) }))])
    : id === 'toppers'
      ? [['', null, TOPPERS_MENU.map(([, t, , n, h]) => ({ t, h, meta: `${n} ranks`, icon: 'award' }))]]
      : STUDY_MENU.map(([k, items], i) => [k, STUDY_IC[i], items.map(([t, , , own], j) => ({ t, h: own || null, isNew: i === 0 && j === 0 }))]);
  const total = CATS.reduce((n, c) => n + c.courses.length, 0);
  const all = id === 'courses' ? [`View all ${total} courses`, '/courses'] : id === 'toppers' ? null : [DRAWER_MENU.allStudy, '/study-materials'];
  const ext = { target: '_blank', rel: 'noopener' };
  return (
    <div className="cu:group/dm" data-dm>
      <button type="button" className={`${DRAWER_LINK} cu:flex cu:w-full cu:items-center cu:justify-between cu:border-0 cu:bg-transparent cu:cursor-pointer cu:text-left cu:aria-expanded:text-[var(--brand)]`} aria-expanded="false" aria-controls={`dm-${id}`} data-dm-btn data-href={href}>
        {label}
        <svg className={`${CHEVRON} cu:group-has-[[aria-expanded=true]]/dm:rotate-180`} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
      </button>
      <div id={`dm-${id}`} className="cu:grid cu:grid-rows-[0fr] cu:invisible cu:[transition:grid-template-rows_.35s_var(--ease),visibility_0s_.35s] cu:group-has-[[aria-expanded=true]]/dm:grid-rows-[1fr] cu:group-has-[[aria-expanded=true]]/dm:visible cu:group-has-[[aria-expanded=true]]/dm:[transition:grid-template-rows_.35s_var(--ease),visibility_0s] cu:motion-reduce:transition-none!">
        <div className="cu:min-h-0 cu:overflow-hidden">
          <div className="cu:mb-2">
            {groups.map(([k, ic, items]) => (
              <section key={k || id}>
                {k && <p className={SUB_K}><DmIcon k={ic} />{k}</p>}
                <ul className="cu:m-0 cu:p-0 cu:list-none">
                  {items.map(it => <li key={it.t}>
                    <a className={`${SUB_A} ${it.icon ? 'cu:flex cu:items-start cu:gap-2.5' : SUB_IN}`} href={it.h || SITE} {...(it.h ? {} : ext)}>
                      {it.icon && <span className="cu:mt-px"><DmIcon k={it.icon} /></span>}
                      <span className="cu:min-w-0">
                        {it.t}{it.meta && <span className={`${CAT_N} cu:ml-2`}>{it.meta}</span>}{it.isNew && <span className={DM_NEW}>New</span>}
                        {it.d && <span className={SUB_D}>{it.d}</span>}
                      </span>
                    </a>
                  </li>)}
                </ul>
              </section>
            ))}
            {all && <a className={`${SUB_A} cu:mt-2 cu:inline-flex! cu:items-center cu:gap-1.5 cu:font-semibold! cu:text-[var(--brand)]! cu:underline cu:underline-offset-[3px] cu:decoration-1`} href={all[1] || SITE} {...(all[1] ? {} : ext)}>{all[0]}<svg className="cu:size-3.5 cu:flex-none cu:fill-none cu:stroke-current cu:stroke-2 cu:[stroke-linecap:round] cu:[stroke-linejoin:round]" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg></a>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NavigationBar() {
  return (
    <>
      <div className="nav-band cu:absolute cu:top-0 cu:inset-x-0 cu:z-[2] cu:h-[calc(var(--hdr-h)+var(--hdr-gap))] cu:pointer-events-none" aria-hidden="true" />
      <div className="notch-shield" aria-hidden="true" />
      <header className="cu:fixed cu:z-50 cu:top-[var(--hdr-pt)] cu:left-[calc(var(--chrome-px)+10px)] cu:min-[901px]:left-[calc(var(--chrome-cap)+34px)] cu:right-[calc(var(--chrome-px)+10px)] cu:min-[901px]:right-[calc(var(--chrome-cap)+34px)] cu:flex cu:items-center cu:justify-between cu:pointer-events-none cu:*:pointer-events-auto cu:after:absolute cu:after:-inset-y-2 cu:after:-inset-x-2.5 cu:after:-z-10 cu:after:rounded-[24px] cu:max-[900px]:after:rounded-[20px] cu:after:pointer-events-none cu:after:bg-[#FFFAF3] cu:min-[761px]:data-[top]:after:opacity-0 cu:has-data-[open]:after:opacity-100! cu:has-data-[open]:after:bg-white! cu:data-[mega]:after:rounded-b-none! cu:data-[mega]:after:shadow-none! cu:not-data-[top]:after:shadow-[0_6px_18px_-8px_rgba(40,25,10,.22),0_1px_3px_rgba(40,25,10,.08)] cu:after:transition-[opacity,box-shadow,background-color,border-radius] cu:after:duration-[.25s] cu:after:ease-out cu:max-[760px]:after:bg-[#FFFAF3] cu:motion-reduce:after:transition-none cu:max-[1023.98px]:justify-start cu:max-[1023.98px]:gap-2 cu:max-[760px]:flex-wrap cu:max-[760px]:gap-0" id="nav" data-top="">
        <div className="cu:relative cu:flex cu:items-center cu:gap-1.5 cu:h-[54px] cu:py-px cu:pl-3 cu:pr-2.5 cu:max-[1023.98px]:contents">
          <Logo />
          <nav className="cu:flex cu:items-center cu:gap-0.5 cu:max-[1600px]:gap-0 cu:max-[1023.98px]:hidden" id="navLinks" aria-label="Main">
            <MegaMenu id="mega" wrapId="explore" btnId="exploreBtn" label="All courses" wide />
            <MegaMenu id="megaTp" wrapId="toppersNav" btnId="toppersBtn" label="Toppers" plain more="toppers" />
            <MegaMenu id="megaSm" wrapId="studyNav" btnId="studyBtn" label="Study materials" />
            <a className={LINK} href="/upcoming-batches" data-more="batches">Upcoming batches</a>
            <a className={LINK} href="/faqs" data-more="faq">FAQs</a>
            <a className={LINK} href="/contact-us" data-more="contact">Contact us</a>
            <MoreMenu />
          </nav>
          <button className="cu:group/burger cu:hidden cu:max-[1023.98px]:block cu:relative cu:flex-none cu:order-2 cu:size-11 cu:max-[760px]:size-10 cu:p-0 cu:rounded-xl cu:border-0 cu:bg-transparent cu:cursor-pointer cu:text-[var(--ink)] cu:transition-colors cu:duration-200 cu:hover:bg-[rgba(38,38,38,.06)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-current cu:max-[760px]:ml-auto" id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="drawer">
            <span className="cu:absolute cu:inset-x-[13px] cu:top-[17px] cu:h-[2px] cu:rounded-full cu:bg-current cu:transition-[translate,rotate] cu:duration-[.25s] cu:ease-[cubic-bezier(.2,.7,.2,1)] cu:group-aria-expanded/burger:translate-y-[4px] cu:group-aria-expanded/burger:rotate-45 cu:max-[760px]:inset-x-[11px] cu:motion-reduce:transition-none" />
            <span className="cu:absolute cu:inset-x-[13px] cu:top-[25px] cu:h-[2px] cu:rounded-full cu:bg-current cu:transition-[translate,rotate] cu:duration-[.25s] cu:ease-[cubic-bezier(.2,.7,.2,1)] cu:group-aria-expanded/burger:-translate-y-[4px] cu:group-aria-expanded/burger:-rotate-45 cu:max-[760px]:inset-x-[11px] cu:motion-reduce:transition-none" />
          </button>
        </div>
        <div className="cu:flex cu:items-center cu:gap-2.5 cu:pr-3 cu:max-[1023.98px]:order-1 cu:max-[760px]:hidden" id="navEnd">
          <LangSwitch bar />
          <Button className="talk" size="sm" shadow={false} href="#contact" iconEnd="arrow" data-talk="expert">Let's talk</Button>
        </div>
        <div className="cu:fixed cu:z-[49] cu:top-[calc(100px+var(--sat,0px))] cu:inset-x-[var(--chrome-px)] cu:grid cu:p-2.5 cu:rounded-[20px] cu:bg-white cu:shadow-[0_18px_48px_rgba(38,38,38,.16)] cu:max-h-[calc(100svh-116px-var(--sat,0px))] cu:overflow-y-auto cu:overscroll-contain cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:max-[900px]:top-[92px] cu:max-[900px]:max-h-[calc(100svh-108px)] cu:max-[760px]:static cu:max-[760px]:order-3 cu:max-[760px]:basis-full cu:max-[760px]:mt-2 cu:max-[760px]:p-0 cu:max-[760px]:pt-2 cu:max-[760px]:pb-1 cu:max-[760px]:max-h-[calc(100svh-120px)] cu:max-[760px]:overflow-y-auto cu:max-[760px]:rounded-none cu:max-[760px]:bg-transparent cu:max-[760px]:shadow-none cu:max-[760px]:border-0 cu:max-[760px]:border-t cu:max-[760px]:border-solid cu:max-[760px]:border-[rgba(45,18,4,.08)] cu:[&[hidden]]:hidden" id="drawer" data-lenis-prevent="" hidden>
        {DRAWER_LINKS.map(([href, t, menu]) => menu
          ? <DrawerMenu key={href} id={menu} label={t} href={href} />
          : <a key={href} className={DRAWER_LINK} href={href}>{t}</a>)}
        <div className="cu:hidden cu:max-[760px]:flex cu:items-center cu:gap-3 cu:mt-2 cu:pt-3 cu:px-1 cu:pb-1 cu:border-t cu:border-[var(--sand)]">
          <LangSwitch />
          <Button className="cu:flex-[1_1_auto] cu:min-w-0" size="sm" shadow={false} href="#contact" iconEnd="arrow" data-talk="expert">Let's talk</Button>
        </div>
        </div>
      </header>
      <div className="cu:fixed cu:inset-0 cu:z-[49] cu:pointer-events-none cu:invisible cu:opacity-0 cu:bg-[rgba(0,0,0,.4)] cu:backdrop-blur-[10px] cu:[transition:opacity_.3s_var(--ease),visibility_0s_.3s] cu:data-[open]:visible cu:data-[open]:opacity-100 cu:data-[open]:[transition:opacity_.3s_var(--ease),visibility_0s] cu:motion-reduce:transition-none" id="megaScrim" aria-hidden="true" />
      <TalkModal />
    </>
  );
}


const CAT_N = 'cu:whitespace-nowrap cu:[font:600_13px/1.3_var(--f)] cu:tracking-[.02em] cu:text-[#E57512]';
// the All courses menu opens the course finder (app/courses) at that category's section (user 2026-11-23); CATS order -> its section keys
const CF_KEY = ['gs', 'optional', 'csat', 'interview', 'mentorship', 'mains-ts', 'prelims-ts', 'optional-ts'];
const cfHref = c => `/courses#cat=${CF_KEY[c] || 'all'}`;

const MX_CAP = 'cu:m-0 cu:mb-3 cu:px-3 cu:[font:500_14px/1.3_var(--f)] cu:text-[#6B5D52]';
const MX_CAT = 'cu:group/cat cu:flex cu:items-center cu:justify-between cu:gap-3 cu:py-2.5 cu:px-3 cu:rounded-[var(--r-card,8px)] cu:text-[var(--ink)] cu:no-underline cu:[font:500_16px/1.3_var(--f)] cu:transition-colors cu:duration-200 cu:fine:hover:bg-[#FCF7F0] cu:data-[on]:bg-[#FCF7F0] cu:data-[on]:text-[var(--brand)] cu:focus-visible:outline-2 cu:focus-visible:-outline-offset-2 cu:focus-visible:outline-[var(--brand)]';
const MX_ITEM = 'cu:group/it cu:flex cu:items-center cu:justify-between cu:gap-3 cu:h-full cu:py-3 cu:text-[var(--ink)] cu:no-underline cu:transition-colors cu:duration-200 cu:fine:hover:text-[var(--brand)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-[var(--brand)]';
const MX_GO = '<svg class="cu:size-4 cu:flex-none cu:fill-none cu:stroke-[var(--brand)] cu:stroke-2 cu:[stroke-linecap:round] cu:[stroke-linejoin:round] cu:opacity-0 cu:transition-[opacity,translate] cu:duration-200 cu:fine:group-hover/it:opacity-100 cu:fine:group-hover/it:translate-x-0.5" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>';
const MX_FOOT_A = 'cu:group/fa cu:inline-flex cu:items-center cu:gap-1.5 cu:rounded-[3px] cu:text-[var(--brand)] cu:underline cu:underline-offset-[3px] cu:decoration-1 cu:[font:600_14.5px/1.3_var(--f)] cu:transition-colors cu:duration-200 cu:fine:hover:text-[var(--brand-d,#A8380A)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-[var(--brand)]';
const MX_NEW = '<span class="cu:self-center cu:-translate-y-[1.5px] cu:pt-[3px] cu:pb-px cu:px-[7px] cu:rounded-full cu:bg-[#FFD48A] cu:text-[#7A2A0A] cu:[font:700_9.5px/1.4_var(--f)] cu:tracking-[.1em] cu:uppercase">New</span>';
const MX_LIVE = '<span class="cu:inline-flex cu:items-center cu:gap-[5px] cu:py-0.5 cu:pr-[7px] cu:pl-1.5 cu:rounded-full cu:bg-[#FFD48A] cu:text-[#7A2A0A] cu:[font:700_9.5px/1.4_var(--f)] cu:tracking-[.1em]"><i class="cu:relative cu:size-1.5 cu:rounded-full cu:bg-[#C2410C]" aria-hidden="true"><i class="cu:absolute cu:inset-0 cu:rounded-full cu:bg-[#C2410C] cu:animate-ping cu:motion-reduce:hidden"></i></i>Live</span>';
const MX_ICONS = {"foundation":"<path d=\"M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z\"/><path d=\"M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z\"/>","prelims":"<rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","mains":"<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>","interview":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>","mentorship":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z\"/>","news":"<path d=\"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9h4\"/><path d=\"M18 14h-8M15 18h-5\"/><rect x=\"10\" y=\"6\" width=\"8\" height=\"4\"/>","practice":"<path d=\"M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z\"/><path d=\"m15 5 4 4\"/>","books":"<path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z\"/><path d=\"M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5\"/>","guide":"<path d=\"M9 3 3 6v15l6-3 6 3 6-3V3l-6 3z\"/><path d=\"M9 3v15M15 6v15\"/>","award":"<circle cx=\"12\" cy=\"8\" r=\"6\"/><path d=\"M15.5 13.5 17 22l-5-3-5 3 1.5-8.5\"/>"};
const mxIcon = k => k ? `<svg class="cu:size-[19px] cu:flex-none cu:fill-none cu:stroke-[var(--brand)] cu:[stroke-width:1.7] cu:[stroke-linecap:round] cu:[stroke-linejoin:round]" viewBox="0 0 24 24" aria-hidden="true">${MX_ICONS[k]}</svg>` : '';
const MX_CHEV = '<svg class="cu:size-3.5 cu:flex-none cu:fill-none cu:stroke-current cu:stroke-2 cu:[stroke-linecap:round] cu:[stroke-linejoin:round] cu:opacity-0 cu:-translate-x-1 cu:transition-[opacity,translate] cu:duration-200 cu:group-data-[on]/cat:opacity-100 cu:group-data-[on]/cat:translate-x-0" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>';
const MX_EXT = '<svg class="cu:size-3 cu:flex-none cu:fill-none cu:stroke-current cu:stroke-2 cu:[stroke-linecap:round] cu:[stroke-linejoin:round]" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>';

const mxHref = (href, ext) => ext ? `href="${href}" target="_blank" rel="noopener"` : `href="${href}"`;

function megaPanel({ photo, capCats, cats, foot, plain }) {
  const catList = cats.map((c, i) => plain
    ? `<li><a class="${MX_CAT} cu:justify-start! cu:items-start! cu:py-3" href="${c.href}" data-mega-close><span class="cu:mt-0.5">${mxIcon(c.icon)}</span><span class="cu:grid cu:gap-1"><span class="cu:flex cu:flex-wrap cu:items-baseline cu:gap-x-2.5"><span>${esc(c.label)}</span><span class="${CAT_N}">${esc(c.meta)}</span></span><span class="cu:[font:400_14px/1.4_var(--f)] cu:text-[#6B5D52]">${esc(c.desc)}</span></span></a></li>`
    : `<li><a class="${MX_CAT}" href="${c.href}" data-mx-cat="${i}"${i === 0 ? ' data-on' : ''} data-mega-close><span class="cu:flex cu:items-center cu:gap-3">${mxIcon(c.icon)}<span>${esc(c.label)}</span>${c.live ? MX_LIVE : ''}</span>${MX_CHEV}</a></li>`).join('');
  const panes = plain ? '' : cats.map((c, i) => `<div data-mx-pane="${i}"${i === 0 ? '' : ' hidden'}>
      ${c.list ? `<ul class="cu:columns-3 cu:gap-x-8 cu:max-[1300px]:gap-x-6 cu:m-0 cu:p-0 cu:list-none">${c.list.map(it => `<li class="cu:break-inside-avoid"><a class="cu:block cu:py-1.5 cu:rounded-[3px] cu:text-[var(--ink)] cu:no-underline cu:[font:500_16px/1.3_var(--f)] cu:transition-colors cu:duration-200 cu:fine:hover:text-[var(--brand)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-[var(--brand)]" href="${it.href}" data-mega-close>${esc(it.t)}</a></li>`).join('')}</ul>` : c.groups ? `<div class="cu:grid cu:grid-cols-3 cu:gap-x-8 cu:max-[1300px]:gap-x-6">${c.groups.map(g => `<section class="cu:min-w-0"><a class="cu:group/pg cu:flex cu:items-center cu:justify-between cu:gap-2 cu:pb-2.5 cu:mb-1.5 cu:border-b cu:border-[rgba(194,65,12,.14)] cu:rounded-[3px] cu:text-[var(--ink)] cu:no-underline cu:[font:600_15.5px/1.3_var(--f)] cu:transition-colors cu:duration-200 cu:fine:hover:text-[var(--brand)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-[var(--brand)]" href="${g.href}" data-mega-close>${esc(g.t)}${MX_GO.replace('group-hover/it', 'group-hover/pg').replace('group-hover/it', 'group-hover/pg')}</a><ul class="cu:grid cu:m-0 cu:p-0 cu:list-none">${g.items.map(t => `<li><a class="cu:block cu:py-1.5 cu:rounded-[3px] cu:text-[#4A4038] cu:no-underline cu:[font:400_14.5px/1.35_var(--f)] cu:transition-colors cu:duration-200 cu:fine:hover:text-[var(--brand)] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-[var(--brand)]" href="${g.href}" data-mega-close>${esc(t)}</a></li>`).join('')}</ul></section>`).join('')}</div>` : `<ul class="cu:grid cu:grid-cols-2 cu:gap-x-10 cu:m-0 cu:p-0 cu:list-none">${c.items.map(it => `<li><a class="${MX_ITEM}" ${mxHref(it.href, it.ext)} data-mega-close><span class="cu:grid cu:gap-0.5 cu:min-w-0"><span class="cu:flex cu:flex-wrap cu:items-baseline cu:gap-x-2"><span class="cu:[font:500_16px/1.3_var(--f)]">${esc(it.t)}</span>${it.isNew ? MX_NEW : ''}</span>${it.d || it.tag ? `<span class="cu:[font:400_13px/1.4_var(--f)] cu:text-[#6B5D52]">${esc([it.tag, it.d].filter(Boolean).join(' · '))}</span>` : ''}</span>${it.ext ? MX_EXT : MX_GO}</a></li>`).join('')}</ul>`}
    </div>`).join('');
  const footRow = foot.map(([k, links]) => `<p class="cu:flex cu:flex-wrap cu:items-center cu:gap-x-3 cu:gap-y-1.5 cu:m-0">${k ? `<span class="cu:[font:400_14px/1.3_var(--f)] cu:text-[#6B5D52]">${esc(k)}</span>` : ''}${links.map(l => `<a class="${MX_FOOT_A}" ${mxHref(l.href, l.ext)} data-mega-close>${esc(l.t)}<svg class="cu:size-3.5 cu:flex-none cu:fill-none cu:stroke-current cu:stroke-2 cu:[stroke-linecap:round] cu:[stroke-linejoin:round] cu:transition-transform cu:duration-200 cu:group-hover/fa:translate-x-0.5" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a>`).join('')}</p>`).join('');
  return `<div class="cu:grid ${plain ? 'cu:grid-cols-1' : 'cu:grid-cols-[290px_minmax(0,1fr)_272px] cu:max-[1300px]:grid-cols-[250px_minmax(0,1fr)_248px]'} cu:grid-rows-[minmax(0,1fr)_auto]"${plain ? '' : ' data-mx'}>
    ${photo ? `<div class="cu:col-start-3 cu:row-start-1 cu:row-span-2 cu:flex cu:flex-col cu:min-h-[340px] cu:bg-[var(--sand,#FFF2E6)] cu:border-l cu:border-[rgba(194,65,12,.12)]" data-mega-col>
      <img class="cu:block cu:mx-[22px] cu:mt-[22px] cu:w-[calc(100%-44px)] cu:h-[120px] cu:flex-none cu:rounded-[var(--r-card,8px)] cu:object-cover ${photo.imgPos || ''}" src="${photo.img}" alt="" loading="lazy" decoding="async">
      <div class="cu:flex cu:flex-col cu:flex-1 cu:gap-4 cu:pt-5 cu:px-[22px] cu:pb-[22px]">
        <div class="cu:grid cu:gap-1.5"><p class="cu:m-0 cu:[font:500_22px/1.2_var(--f-title)] cu:tracking-[-.01em] cu:text-[var(--ink)] cu:[text-wrap:balance]">${esc(photo.title)}</p>${photo.text ? `<p class="cu:m-0 cu:[font:400_14px/1.5_var(--f)] cu:text-[#4A4038] cu:[text-wrap:pretty]">${esc(photo.text)}</p>` : ''}</div>
        ${buttonHTML({ ...photo.cta, variant: 'outline', size: 'sm', iconEnd: 'arrow', fullWidth: true, className: 'cu:self-stretch cu:mt-auto cu:grid-cols-[minmax(0,1fr)_var(--btn-disc)]! cu:[&>:first-child]:col-start-1! cu:[&>:nth-child(2)]:col-start-2!', attrs: { 'data-mega-close': '', ...(photo.cta.attrs || {}) } })}
      </div>
    </div>` : ''}
    <div class="cu:pt-6 cu:pb-5 cu:px-3" data-mega-col>
      <p class="${MX_CAP}">${esc(capCats)}</p>
      <ul class="cu:grid ${plain ? 'cu:grid-cols-2 cu:gap-x-3 cu:max-w-[720px]' : 'cu:gap-0.5'} cu:m-0 cu:p-0 cu:list-none">${catList}</ul>
    </div>
    ${plain ? '' : `<div class="cu:col-start-2 cu:row-start-1 cu:row-span-2 cu:pt-3 cu:pb-7 cu:px-9 cu:max-[1300px]:px-7 cu:bg-[#FCF7F0]" data-mega-col>${panes}</div>`}
    ${foot.length ? `<div class="cu:col-start-1 cu:row-start-2 cu:grid cu:content-start cu:gap-3 cu:py-3.5 cu:px-6">${footRow}</div>` : ''}
  </div>`;
}

function coursesMenu() {
  return megaPanel({
    photo: {
      img: '/assets/img/photos/why-6-classroom-online-800.webp',
      imgPos: 'cu:object-[36%_50%]',
      title: 'Not sure where to start?',
      text: 'A counsellor will match you to a programme for your stage, with no pressure to enroll.',
      cta: { href: '#contact', label: 'Talk to a counsellor', attrs: { 'data-talk': 'expert' } },
    },
    capCats: 'Courses',
    cats: STAGES.map((st, i) => ({ label: st.k, icon: ['foundation', 'prelims', 'mains', 'interview', 'mentorship'][i], href: cfHref(st.cats[0]), items: st.cats.map(c => ({ t: CATS[c].t, d: CAT_D[c], href: cfHref(c) })) })),
    foot: [['', [{ t: `View all ${CATS.reduce((n, c) => n + c.courses.length, 0)} courses`, href: '/courses' }]]],
  });
}


function toppersMenu() {
  return megaPanel({
    capCats: 'Exams',
    plain: true,
    cats: TOPPERS_MENU.map(([k, t, line, n, href]) => ({ label: t, icon: 'award', href, meta: `${n} ranks`, desc: line })),
    foot: [],
  });
}

function studyMenu() {
  return megaPanel({
    photo: {
      img: '/assets/img/photos/why-4-study-material-800.webp',
      title: 'Study materials',
      text: 'Notes, current affairs and practice questions, free to read and download.',
      cta: { href: '/study-materials', label: 'Explore free resources' },
    },
    capCats: 'Categories',
    cats: STUDY_MENU.map(([k, items], i) => ({ label: k, icon: ['news', 'practice', 'books', 'guide'][i], href: items[0][3] || SITE, items: items.map(([t, d, n, href], j) => ({ t, d, tag: n, isNew: i === 0 && j === 0, href: href || SITE, ext: !href })) })),
    foot: [['', [{ t: 'View all study materials', href: '/study-materials' }]]],
  });
}

const bindMegaPanel = root => {
  const cats = $$('[data-mx-cat]', root), panes = $$('[data-mx-pane]', root);
  const pick = i => {
    cats.forEach(c => c.toggleAttribute('data-on', c.dataset.mxCat === i));
    panes.forEach(p => {
      const on = p.dataset.mxPane === i;
      if (on && p.hidden && !reduce) p.animate([{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: EASE });
      p.hidden = !on;
    });
  };
  cats.forEach(c => {
    c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pick(c.dataset.mxCat); });
    c.addEventListener('focus', () => pick(c.dataset.mxCat));
    c.addEventListener('click', e => {
      if (c.hasAttribute('data-on') || matchMedia('(hover: hover)').matches) return;
      e.preventDefault(); e.stopPropagation(); pick(c.dataset.mxCat);
    });
  });
};

let drawer, burger, scrim;
const megas = [];

const rise = (els, dy, step) => {
  if (reduce) return;
  els.forEach((el, i) => el.animate([{ opacity: 0, translate: `0 ${dy}px` }, { opacity: 1, translate: '0 0' }],
    { duration: 400, delay: i * step + 40, easing: EASE, fill: 'backwards' }));
};

export const setDrawer = open => {
  if (!drawer) return;
  const was = !drawer.hidden;
  drawer.hidden = !open;
  burger.setAttribute('aria-expanded', open);
  if (!open) $$('[data-dm-btn]', drawer).forEach(b => b.setAttribute('aria-expanded', 'false'));
  if (open !== was) {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
  }
  if (open && !was) {
    if (!reduce) drawer.animate([{ opacity: 0, translate: '0 -8px' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: EASE });
    rise([...drawer.children], 6, 25);
  }
};

export const setMega = open => megas.forEach(m => m.set(open && m === megas[0]));

const navMega = (wrap, btn, href) => {
  const isOpen = () => wrap.hasAttribute('data-open');
  const set = open => {
    if (open) megas.forEach(m => m !== api && m.set(false));
    const was = isOpen();
    wrap.toggleAttribute('data-open', open);
    btn.setAttribute('aria-expanded', open);
    scrim?.toggleAttribute('data-open', megas.some(m => m.isOpen()));
    $('#nav')?.toggleAttribute('data-mega', megas.some(m => m.isOpen()));
    if (open && !was) rise($$('[data-mega-col]', wrap), 8, 35);
  };
  let t;
  btn.addEventListener('click', e => {
    if (href && e.detail > 0 && matchMedia('(hover: hover)').matches) { location.assign(href); return; }   // a mouse click goes to the page (the menu already opens on hover); touch and keyboard toggle the menu
    set(!isOpen());
  });
  wrap.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(t); set(true); } });
  wrap.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') t = setTimeout(() => set(false), 160); });
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) set(false); });
  wrap.addEventListener('focusout', e => { if (!wrap.contains(e.relatedTarget)) set(false); });
  btn.addEventListener('keydown', e => {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault(); set(true);
    $('[data-mega-col] a', wrap)?.focus();
  });
  wrap.addEventListener('click', e => { if (e.target.closest('[data-mega-close]')) set(false); });
  const api = { set, isOpen };
  megas.push(api);
  return api;
};

export function initNavMenus() {
  drawer = $('#drawer'); burger = $('#burger'); scrim = $('#megaScrim');
  if (!drawer || !burger) return;
  burger.addEventListener('click', () => setDrawer(drawer.hidden));
  const subs = $$('[data-dm-btn]', drawer);
  subs.forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    subs.forEach(o => o.setAttribute('aria-expanded', o === b && open));
    if (open) rise($$('section, a', $('#' + b.getAttribute('aria-controls'))), 6, 18);
  }));
  $$('a', drawer).forEach(a => a.addEventListener('click', () => setDrawer(false)));
  $('#mega').innerHTML = coursesMenu();
  $('#megaSm').innerHTML = studyMenu();
  $('#megaTp').innerHTML = toppersMenu();
  $$('[data-mx]').forEach(bindMegaPanel);
  navMega($('#explore'), $('#exploreBtn'), '/courses');
  navMega($('#toppersNav'), $('#toppersBtn'), '/toppers');
  navMega($('#studyNav'), $('#studyBtn'), '/study-materials');
  addEventListener('keydown', e => { if (e.key === 'Escape') { setMega(false); setDrawer(false); } });
}

export function initNavCurrent() {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return;
  const norm = h => (h || '').replace(/\/+$/, '');
  $$('#nav a[href^="/"]').forEach(a => {
    if (norm(a.getAttribute('href')) !== path) return;
    a.setAttribute('aria-current', 'page');
    a.setAttribute('data-current', '');
  });
  if (path === '/courses' || path.startsWith('/courses/')) $('#exploreBtn')?.setAttribute('data-current', '');
  if ($$('#megaSm a[href^="/"]').some(a => norm(a.getAttribute('href')) === path)) $('#studyBtn')?.setAttribute('data-current', '');
  if (path === '/toppers' || path.startsWith('/toppers/')) $('#toppersBtn')?.setAttribute('data-current', '');
}

export function initNavScrolled() {
  const nav = $('#nav');
  if (!nav) return;
  let tick = false;
  const update = () => { tick = false; nav.toggleAttribute('data-top', scrollY <= 2); };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

export function initNavMore() {
  const wrap = $('#navMore'), btn = $('#moreBtn'), menu = $('#moreMenu'), links = $('#navLinks'), end = $('#navEnd');
  if (!wrap || !btn || !menu || !links || !end) return;
  const barLink = k => links.querySelector(`:scope > [data-more="${k}"]`);
  const twin = k => menu.querySelector(`[data-more="${k}"]`);
  const isOpen = () => wrap.hasAttribute('data-open');
  const setOpen = open => {
    wrap.toggleAttribute('data-open', open);
    btn.setAttribute('aria-expanded', open);
    if (open) setMega(false);
  };
  const free = () => {
    const kids = [...links.children].filter(e => !e.hidden && e.getClientRects().length && getComputedStyle(e).display !== 'none');
    const right = Math.max(...kids.map(e => e.getBoundingClientRect().right));
    return end.getBoundingClientRect().left - right;
  };
  const fit = () => {
    MORE_ORDER.forEach(k => { barLink(k)?.removeAttribute('data-over'); const t = twin(k); if (t) t.hidden = true; });
    wrap.hidden = true;
    if (getComputedStyle(links).display !== 'none') {
      for (const k of MORE_ORDER) {
        if (free() >= MORE_GAP) break;
        barLink(k)?.setAttribute('data-over', '');
        const t = twin(k); if (t) t.hidden = false;
        wrap.hidden = false;
      }
    }
    if (wrap.hidden && isOpen()) setOpen(false);
  };
  let frame = 0;
  const refit = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(fit); };
  btn.addEventListener('click', e => { e.stopPropagation(); setOpen(!isOpen()); });
  menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', e => { if (isOpen() && !wrap.contains(e.target)) setOpen(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { setOpen(false); btn.focus(); } });
  wrap.addEventListener('focusout', e => { if (isOpen() && !wrap.contains(e.relatedTarget)) setOpen(false); });
  ['#exploreBtn', '#toppersBtn', '#studyBtn'].forEach(s => $(s)?.addEventListener('click', () => setOpen(false)));
  addEventListener('resize', refit);
  document.fonts?.ready.then(refit);
  fit();
}

export function initLangSwitch() {
  $$('[data-lang-sw]').forEach(w => $$('button[data-lang]', w).forEach(b => b.addEventListener('click', () => {
    w.dataset.cur = b.dataset.lang;
    $$('button[data-lang]', w).forEach(x => x.setAttribute('aria-pressed', x === b));
  })));
}
