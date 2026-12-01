import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import TalkForm, { bindTalkForm } from '@/components/ui/talk-form';
import { CONTACT_PAGE as P } from '@/lib/data/contact';
import '@/app/tailwind-sections.css';

const FORM_ID = 'c-';

const INNER = [
  'cu:grid cu:grid-cols-[minmax(0,1fr)_minmax(0,600px)] cu:gap-x-[56px] cu:gap-y-(--hd-gap) cu:items-start cu:min-[1101px]:items-center cu:*:min-w-0',
  'cu:min-[1101px]:max-[1279px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] cu:min-[1101px]:max-[1279px]:gap-x-[48px]',
  'cu:max-[1100px]:grid-cols-[minmax(0,1fr)]',
].join(' ');

export default function ContactPage() {
  const R = P.reach;
  return (
    <SectionWrapper id="reach" labelledBy="reachH" tight>
      <div className={INNER}>
        <div className="cu:text-left">
          <SectionLabel>{R.label}</SectionLabel>
          <h2 id="reachH" className="h2 h2--sec rv" style={{ '--d': '.12s' }}>{R.title}</h2>
          <p className="intro rv cu:max-w-[560px]!" style={{ '--d': '.2s' }}>{R.intro}</p>
        </div>
        <TalkForm p={FORM_ID} source="contact-page" className="rv" style={{ '--d': '.28s' }} />
      </div>
    </SectionWrapper>
  );
}

export function initContactForm() {
  if (document.getElementById(`${FORM_ID}form`)) bindTalkForm(FORM_ID);
}
