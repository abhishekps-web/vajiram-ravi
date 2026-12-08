import SectionWrapper from '@/components/ui/section-wrapper';
import TalkForm, { bindTalkForm } from '@/components/ui/talk-form';
import { TALK_GROUND } from '@/components/sections/home/talk-to-us';
import '@/app/tailwind-sections.css';
import { CONTACT_PAGE as P, CENTRE, WHATSAPP } from '@/lib/data/contact';

const FORM_ID = 'c-';

const GRID = 'cu:grid cu:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] cu:gap-x-10 cu:max-w-[1200px] cu:mx-auto cu:max-[900px]:grid-cols-1';
const ROW = `${GRID} cu:w-full cu:min-[901px]:items-center`;
const SECTION = `cu:flex cu:flex-col cu:justify-center cu:min-[901px]:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))] cu:min-[901px]:[#contactPage&]:py-[clamp(16px,3svh,64px)]! ${TALK_GROUND} cu:[.fx-on_&:not(:has(h1.in))]:before:opacity-0 cu:[.fx-on_&:not(:has(h1.in))]:before:[transform:translateY(18px)]`;
const HEAD = 'cu:max-[900px]:mb-8';
const TITLE = 'cu:m-0 cu:[font:400_clamp(40px,4.6vw,64px)/1.02_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.025em] cu:text-white cu:text-balance';
const LEDE = 'cu:mt-4 cu:mb-0 cu:max-w-[420px] cu:[font:500_18px/1.55_var(--f)] cu:text-[rgba(255,255,255,.92)] cu:text-pretty';

const PANEL = [
  'cu:group/p cu:[interpolate-size:allow-keywords] cu:[border-bottom:1px_solid_rgba(255,255,255,.3)] cu:first:[border-top:1px_solid_rgba(255,255,255,.3)]',
  'cu:[&::details-content]:h-0 cu:[&::details-content]:overflow-clip cu:[&::details-content]:[transition:height_.45s_var(--ease),content-visibility_.45s_allow-discrete]',
  'cu:open:[&::details-content]:h-auto cu:motion-reduce:[&::details-content]:transition-none',
].join(' ');
const SUMMARY = [
  'cu:flex cu:items-center cu:justify-between cu:gap-4 cu:py-5 cu:[@media(max-height:820px)]:py-3 cu:pr-1 cu:cursor-pointer cu:list-none cu:[&::-webkit-details-marker]:hidden',
  'cu:[font:500_22px/1.3_var(--f)] cu:[@media(max-height:820px)]:text-[20px] cu:text-white',
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-white cu:focus-visible:rounded-[6px]',
].join(' ');
const SIGN = "cu:relative cu:shrink-0 cu:size-9 cu:rounded-full cu:bg-[rgba(255,255,255,.16)] cu:text-white cu:[transition:background-color_.25s_var(--ease),color_.25s_var(--ease)] cu:before:content-[''] cu:after:content-[''] cu:before:absolute cu:after:absolute cu:before:inset-x-[11px] cu:before:top-1/2 cu:before:h-[2px] cu:before:-mt-px cu:before:rounded-full cu:before:bg-current cu:after:inset-y-[11px] cu:after:left-1/2 cu:after:w-[2px] cu:after:-ml-px cu:after:rounded-full cu:after:bg-current cu:after:[transition:transform_.35s_var(--ease)] cu:group-open/p:after:[transform:scaleY(0)] cu:fine:group-hover/p:bg-white cu:fine:group-hover/p:text-(--brand)";
const BODY = 'cu:pb-8 cu:[@media(max-height:820px)]:pb-5';
const BIG = 'cu:inline-block cu:[font:600_22px/1.3_var(--f)] cu:text-white cu:no-underline cu:underline-offset-4 cu:decoration-[rgba(255,255,255,.5)] cu:hover:underline cu:focus-visible:outline-none cu:focus-visible:underline';
const LINK = 'cu:text-white cu:font-semibold cu:underline cu:decoration-[rgba(255,255,255,.45)] cu:underline-offset-4 cu:[transition:text-decoration-color_.25s_var(--ease)] cu:hover:decoration-white cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-white';
const TEXT = 'cu:m-0 cu:[font:400_16.5px/1.65_var(--f)] cu:text-[rgba(255,255,255,.88)]';
const SUB = 'cu:mt-6 cu:mb-1 cu:[font:600_16.5px/1.4_var(--f)] cu:text-white';
const MAP = 'cu:block cu:w-full cu:aspect-[16/7] cu:mt-6 cu:[border:0] cu:rounded-(--r-box,16px) cu:bg-[rgba(255,255,255,.2)] cu:max-[640px]:aspect-[4/3]';

function Panel({ title, children, d, open = false }) {
  return (
    <details className={`rv ${PANEL}`} style={{ '--d': d }} open={open}>
      <summary className={SUMMARY}>{title}<span className={SIGN} aria-hidden="true" /></summary>
      <div className={BODY}>{children}</div>
    </details>
  );
}

export default function ContactPage() {
  return (
    <SectionWrapper id="contactPage" labelledBy="contactH" tight className={SECTION}>
      <div className={ROW}>
        <div className={HEAD}>
          <h1 id="contactH" className={`rv ${TITLE}`} style={{ '--d': '.05s' }}>{P.heading}</h1>
          <p className={`rv ${LEDE}`} style={{ '--d': '.12s' }}>{P.intro}</p>
        </div>
        <div>
          <Panel title={P.write} d=".08s" open>
            <TalkForm p={FORM_ID} source="contact-page" className="cu:w-full cu:max-w-[640px] cu:shadow-none! cu:[@media(max-height:820px)]:pt-6! cu:[@media(max-height:820px)]:pb-5!" />
          </Panel>
          <Panel title={P.call} d=".14s">
            <a className={BIG} href={CENTRE.phone.href}>{CENTRE.phone.label}</a>
            <p className={`${TEXT} cu:mt-2`}>
              <a className={LINK} href={WHATSAPP} target="_blank" rel="noopener">{P.whatsapp}<span className="cu:sr-only"> {P.newTab}</span></a>
              {' · '}
              <a className={LINK} href={`mailto:${CENTRE.email}`}>{CENTRE.email}</a>
            </p>
            <p className={SUB}>{P.hoursTitle}</p>
            {P.hours.map((h) => <p key={h} className={TEXT}>{h}</p>)}
          </Panel>
          <Panel title={P.visit} d=".2s">
            <p className={`${TEXT} cu:text-white! cu:font-semibold`}>{CENTRE.name}</p>
            <p className={TEXT}>{CENTRE.address}</p>
            <p className={TEXT}>{CENTRE.near.join(' ')}</p>
            <p className={`${TEXT} cu:mt-3`}><a className={LINK} href={CENTRE.maps} target="_blank" rel="noopener noreferrer">{P.maps}<span className="cu:sr-only"> {P.newTab}</span></a></p>
            <iframe className={MAP} src={CENTRE.embed} title={`Map: ${CENTRE.name}, ${CENTRE.address}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Panel>
        </div>
      </div>
    </SectionWrapper>
  );
}

export function initContactForm() {
  if (document.getElementById(`${FORM_ID}form`)) bindTalkForm(FORM_ID);
}
