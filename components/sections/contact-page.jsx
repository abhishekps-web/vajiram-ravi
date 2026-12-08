import TalkToUs from '@/components/sections/home/talk-to-us';
import { VisitCard } from '@/components/sections/home/contact-us';
import { bindTalkForm } from '@/components/ui/talk-form';
import { CONTACT_PAGE as P } from '@/lib/data/contact';

const FORM_ID = 'c-';

export default function ContactPage() {
  return <TalkToUs p={FORM_ID} source="contact-page" fit heading="h1" title={P.talkTitle} intro={P.talkIntro} or={P.or} aside={<VisitCard fit />} />;
}

export function initContactForm() {
  if (document.getElementById(`${FORM_ID}form`)) bindTalkForm(FORM_ID);
}
