import TalkToUs from '@/components/sections/home/talk-to-us';
import TalkForm, { bindTalkForm, SupportForm, bindSupportForm } from '@/components/ui/talk-form';
import Tabs, { initTabs } from '@/components/ui/tabs';
import { CONTACT_PAGE as P, CENTRE } from '@/lib/data/contact';

const FORM_ID = 'c-';
const SUPPORT_ID = 's-';
const SCREEN = 'cu:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))] cu:flex cu:flex-col cu:justify-center cu:*:w-full';
const COLS = 'cu:min-[1101px]:grid-cols-[minmax(0,1fr)_minmax(0,600px)]! cu:min-[1101px]:gap-x-[clamp(48px,7vw,120px)]! cu:[&>div:first-child>.h2]:m-0';

const TXT = 'cu:m-0 cu:max-w-[540px] cu:[font:400_clamp(18px,1.5vw,21px)/1.6_var(--f)] cu:text-white cu:text-pretty';
const LINK = 'cu:text-white cu:font-semibold cu:underline cu:decoration-1 cu:underline-offset-4 cu:decoration-white/60 cu:[transition:text-decoration-color_.3s_var(--ease)] cu:fine:hover:decoration-white cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-white cu:rounded-[2px] cu:whitespace-nowrap';
const RULE = 'cu:block cu:h-px cu:max-w-[540px] cu:my-[clamp(28px,4svh,48px)] cu:bg-[linear-gradient(90deg,rgba(255,255,255,.7),rgba(255,255,255,.15))] cu:origin-left cu:[transition:transform_1s_var(--ease)_.5s] cu:[.fx-on_.rv:not(.in)_&]:scale-x-0';
const MAP = 'cu:group/map cu:relative cu:flex-none cu:size-[clamp(140px,11vw,168px)] cu:rounded-[28px] cu:overflow-hidden cu:bg-[#F3E8D6] cu:shadow-[0_18px_36px_-22px_rgba(43,18,6,.6)] cu:[transition:translate_.4s_var(--ease),box-shadow_.4s_var(--ease)] cu:fine:hover:-translate-y-1 cu:fine:hover:shadow-[0_24px_44px_-22px_rgba(43,18,6,.7)] cu:max-[480px]:size-[120px] cu:max-[480px]:rounded-[22px]';
const LBL = 'cu:m-0 cu:[font:700_13px/1.2_var(--f)] cu:tracking-[.08em] cu:uppercase cu:text-white/80';
const ADDR = 'cu:mt-3 cu:mb-0 cu:not-italic cu:[font:400_clamp(18px,1.5vw,21px)/1.5_var(--f)] cu:text-white';

function Reach() {
  const R = P.reach;
  const I = P.institute;
  return (
    <div>
      <p className={TXT}>
        {R.before}{' '}
        {R.phones.map((ph, i) => (
          <span key={ph.href}><a href={ph.href} className={LINK}>{ph.label}</a>{i < R.phones.length - 1 ? ', ' : ' '}</span>
        ))}
        {R.or}{' '}<a href={`mailto:${R.email}`} className={LINK}>{R.email}</a>
      </p>
      <span aria-hidden="true" className={RULE} />
      <div className="cu:flex cu:items-center cu:gap-[clamp(20px,2.4vw,36px)]">
        <div className={MAP}>
          <iframe src={CENTRE.embed} title={I.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="cu:absolute cu:inset-0 cu:size-full cu:border-0" />
        </div>
        <div className="cu:min-w-0">
          <h2 className={LBL}>{I.label}</h2>
          <address className={ADDR}>
            {I.lines.map((l) => <span key={l} className="cu:block">{l}</span>)}
          </address>
          <a href={CENTRE.maps} target="_blank" rel="noopener noreferrer" className={`${LINK} cu:inline-block cu:mt-3 cu:[font:600_15px/1.4_var(--f)]`} aria-label={`${I.directions} to ${CENTRE.address} (opens in a new tab)`}>{I.directions}</a>
        </div>
      </div>
    </div>
  );
}

function Forms() {
  const F = P.forms;
  return (
    <div className="rv cu:w-full cu:min-w-0 cu:max-[1100px]:max-w-[720px] cu:max-[1100px]:justify-self-center" style={{ '--d': '.28s' }} data-contact-forms="">
      <Tabs items={F.tabs.map((t) => ({ id: t.id, label: t.label, domId: `cf-tab-${t.id}` }))} value="counsel" label={F.label} variant="fill" className="cu:mb-4 cu:[&_.tabs__list]:isolate" />
      <div role="tabpanel" id="cf-panel-counsel" aria-labelledby="cf-tab-counsel" data-panel="counsel">
        <TalkForm p={FORM_ID} source="contact-page" className="cu:w-full cu:max-w-none!" />
      </div>
      <div role="tabpanel" id="cf-panel-support" aria-labelledby="cf-tab-support" data-panel="support" hidden>
        <SupportForm p={SUPPORT_ID} className="cu:w-full cu:max-w-none!" />
      </div>
    </div>
  );
}

export default function ContactPage() {
  return <TalkToUs p={FORM_ID} source="contact-page" heading="h1" title={P.talkTitle} intro="" eyebrow={false} aside={<Reach />} className={SCREEN} innerClassName={COLS} form={<Forms />} />;
}

export function initContactForm() {
  if (document.getElementById(`${FORM_ID}form`)) bindTalkForm(FORM_ID);
  const box = document.querySelector('[data-contact-forms]');
  if (!box || box._bound) return;
  box._bound = true;
  bindSupportForm(SUPPORT_ID);
  initTabs(box.querySelector('.tabs'), {
    onSelect: (id) => box.querySelectorAll('[data-panel]').forEach((el) => { el.hidden = el.dataset.panel !== id; }),
  });
}
